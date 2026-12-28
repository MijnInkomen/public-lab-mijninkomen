import pg, { Client, Pool } from "pg";
import { type publiekeEndpointType, type roadmapEndpointType } from "./server.ts";

// De feature en epic structuur die de server creërt vanuit de github structuur
export type epicType = featureType & {
  code: string,
  features: featureType[],
  status: epicOpslag["status"],
  tertialen?: string[],
  progressie?: {
    naam: typeof EPIC_PROGRESSIE_TYPES[number],
    beschrijving: string,
  },
  release?: typeof EPIC_RELEASES[number],
  ouder?: {
    code: string,
    beschrijving: string,
  },
  points?: number,
  eigenaars?: string[],
  onderdelen?: string[],
};
export type featureType = {
  title: string,
  description: string,
  labels: string[],
  isOpen: boolean,
};

type epicOpslag = {
  id: string,
  parent_id: null,
  issue_type: "epic",
  code: string,
  title: string,
  description: string,
  periods: string[] | null,
  progression_name: typeof EPIC_PROGRESSIE_TYPES[number] | null,
  progression_description: string | null,
  release: typeof EPIC_RELEASES[number] | null,
  jira_parent_code: string | null,
  jira_parent_description: string | null,
  story_points: number | null,
  owners: string[] | null,
  subjects: string[] | null,
  open: boolean,
  status: typeof EPIC_STATUSSEN[number],
};
type featureOpslag = {
  id: string,
  parent_id: string,
  issue_type: "feature"
  code: null,
  title: string,
  description: string,
  periodes: null,
  progression_name: null,
  progression_description: null,
  release: null,
  jira_parent_code: null,
  jira_parent_description: null,
  story_points: null,
  owners: null,
  subjects: null,
  open: boolean,
  status: null,
};

export type roadmapEpicType = {
  code: string,
  title: string,
  description: string,
  status: epicOpslag["status"],
  periods: string[] | null,
  progression:{
    name: typeof EPIC_PROGRESSIE_TYPES[number] | null,
    description: string | null,
  } | null,
  release: typeof EPIC_RELEASES[number] | null,
  parent: {
    code: string | null,
    description: string | null,
  } | null,
  storyPoints: number | null,
  owners: string[] | null,
  subjects: string[] | null,
  labels: string[],
  isOpen: boolean,
  features: roadmapFeatureType[],
};
export type roadmapFeatureType = {
  title: string,
  description: string,
  isOpen: boolean,
}

// De structuur van de epics die naar de ontwikkeling pagina gaan
export type publiekeEpicType = {
  title: string,
  description: string | null,
  status: string,
  isOpen: boolean,
  owners: string[] | null,
};

export const EPIC_STATUSSEN = ["In Behandeling", "Trechter", "Refinement", "PI Ready"] as const;
export const EPIC_RELEASES = ["Inari", "Junin", "Kivu"] as const;
export const EPIC_PROGRESSIE_TYPES = ["ON_TRACK", "AT_RISK_TAME", "AT_RISK_DEPENDENCEIS", "AT_RISK_DANGEROUS"] as const;

const MAAK_TABLE = `
  CREATE TABLE IF NOT EXISTS issues (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_id uuid,
    issue_type text NOT NULL
      CHECK (issue_type IN ('epic', 'feature')),
    code text,
    title text NOT NULL,
    description text,
    periods text[],
    progression_name text,
    progression_description text,
    release text
      CHECK (release IN ('Inari', 'Junin', 'Kivu', NULL)),
    jira_parent_code text,
    jira_parent_description text,
    story_points real,
    owners text[],
    subjects text[],
    open boolean NOT NULL,
    status text
      CHECK (status IN ('In Behandeling', 'Trechter', 'Refinement', 'PI Ready', NULL)),
    CONSTRAINT fk_features_epics FOREIGN KEY (parent_id)
      REFERENCES issues(id)
  );

  CREATE TABLE IF NOT EXISTS labels (
    name text PRIMARY KEY
  );

  CREATE TABLE IF NOT EXISTS issue_labels (
    issue_id uuid NOT NULL,
    label text NOT NULL,
    CONSTRAINT fk_issue FOREIGN KEY (issue_id)
      REFERENCES issues(id),
    CONSTRAINT fk_label FOREIGN KEY (label)
      REFERENCES labels(name),
    PRIMARY KEY (issue_id, label)
  );

  CREATE INDEX IF NOT EXISTS is_afgemaakt
    ON issues (id, open);
  CREATE INDEX IF NOT EXISTS welke_labels
    ON issue_labels (issue_id, label);
`;

export function slaEpicOp(epic: epicType) {
  const {
    title, description, status, isOpen, code, tertialen,
    progressie, release, ouder, points, eigenaars, onderdelen
  } = epic;

  return {
    text: `
      INSERT INTO issues (issue_type, code, title, description, periods, progression_name, progression_description,
      release, jira_parent_code, jira_parent_description, story_points, owners, subjects, open, status)
      VALUES ('epic', $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
      RETURNING id;
    `,
    values: [
      code, title, description, tertialen, progressie?.naam, progressie?.beschrijving, release,
      ouder?.code, ouder?.beschrijving, points, eigenaars, onderdelen, isOpen, status
    ]
  };
}

export function slaFeatureOp(epicId: string, feature: featureType) {
  const { title, description, isOpen } = feature;
  return {
    text: `
      INSERT INTO issues (issue_type, parent_id, title, description, open)
      VALUES ('feature', $1, $2, $3, $4)
      RETURNING id;
    `,
    values: [epicId, title, description, isOpen]
  };
}

export async function slaLabelsOp(client: Client, issueId: string, labels: string[]) {
  if (labels.length === 0) {
    return;
  }

  const labelIdxes = Array.from({length: labels.length}, (_, idx) => "$" + (idx + 1).toString());
  const issueIdx = labels.length + 1;
  const values = [...labels, issueId];
  await client.query(`
    INSERT INTO labels VALUES ${labelIdxes.map((idx) => `(${idx})`).join()}
      ON CONFLICT DO NOTHING;
    `,
    labels
  );

  await client.query(`
    INSERT INTO issue_labels
    VALUES ${labelIdxes.map((idx) => `($${issueIdx}, ${idx})`).join()};
    `,
    values
  );
}

export class Opslag {
  pool: Pool
  intialized: boolean = false;
  constructor(connectionString: string) {
    this.pool = new pg.Pool({ connectionString });
    this.pool.query(MAAK_TABLE).then(() => this.intialized = true);
  }

  async slaIssuesOp(epics: epicType[]) {
    console.log(epics)
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN;');
      await client.query(`TRUNCATE TABLE issues CASCADE;`);
      await client.query('TRUNCATE TABLE labels CASCADE;');
      await client.query('TRUNCATE TABLE issue_labels;');
      for (const epic of epics) {
        let result = await client.query(slaEpicOp(epic));
        const epicId = result.rows[0].id;
        await slaLabelsOp(client, epicId, epic.labels);

        for (const feature of epic.features) {
          result = await client.query(slaFeatureOp(epicId, feature));
          const featureId = result.rows[0].id;
          await slaLabelsOp(client, featureId, feature.labels);
        }
      }

      await client.query('COMMIT;');
    } catch (e) {
      console.log(e)
      await client.query("ROLLBACK;");
    } finally {
      client.release();
    }
  }

  async haalPubliekeEpicsOp(epicType: publiekeEndpointType): Promise<publiekeEpicType[]> {
    const client = await this.pool.connect();
    let result: publiekeEpicType[] = [];
    try {
      const response = await client.query<publiekeEpicType>(`
        SELECT title, description, owners, status, open as isOpen FROM issues
        JOIN issue_labels ON issues.id = issue_labels.issue_id
        JOIN labels ON issue_labels.label = labels.name
        WHERE issue_type = 'epic' AND labels.name = 'publiek'
          AND open = ${epicType === "huidig" ? "FALSE" : "TRUE"};
      `);
      result = response.rows;
    } catch (e) {
      console.error(e);
    } finally {
      client.release();
    }

    return result;
  }

  async haalRoadmapOp(type: roadmapEndpointType): Promise<roadmapEpicType[]> {
    type epicQueryType = Pick<epicOpslag,
      "id" | "code" | "title" | "description" | "periods" | "progression_name" | "progression_description" |
      "release" | "jira_parent_code" | "jira_parent_description" | "story_points" | "owners" | "status" |
      "subjects"
    > & {isOpen: epicOpslag["open"]};

    const client = await this.pool.connect();
    let result = new Map<string, roadmapEpicType>();
    try {
      const epics = (await client.query<epicQueryType>(`
        SELECT id, code, title, description, periods, progression_name, progression_description,
          release, jira_parent_code, jira_parent_description, story_points, owners, subjects,
          open as isOpen, status FROM issues
        JOIN issue_labels ON issues.id = issue_labels.issue_id
        JOIN labels ON issue_labels.label = labels.name
        WHERE issue_type = 'epic' AND labels.name = $1;
      `, [type])).rows;
      epics.forEach((epic) => {
        const {
          id, progression_name, progression_description, jira_parent_code, jira_parent_description,
          story_points, ...epicData
        } = epic;

        result.set(epic.id, {
          ...epicData,
          progression: {
            name: progression_name,
            description: progression_description,
          },
          parent: {
            code: jira_parent_code,
            description: jira_parent_description,
          },
          storyPoints: story_points,
          labels: [],
          features: [],
        });
      });

      type featureQueryType = roadmapFeatureType & {parent_id: string};
      const features = (await client.query<featureQueryType>(`
        SELECT parent_id, title, description, open as isOpen FROM issues
        WHERE issue_type = 'feature' AND parent_id = ANY ($1)
        ORDER BY parent_id;
      `, [epics.map((epic) => epic.id)])).rows;

      for (const feature of features) {
        const parentEpic = result.get(feature.parent_id);
        if (!parentEpic) {
          continue;
        }
        parentEpic.features.push({
          title: feature.title,
          description: feature.description,
          isOpen: feature.isOpen
        });
      }

      type labelQueryType = {issue_id: string, name: string};
      const labels = (await client.query<labelQueryType>(`
        SELECT name, issue_id FROM labels
        JOIN issue_labels ON labels.name = issue_labels.label
        JOIN issues ON issue_labels.issue_id = issues.id
        WHERE issue_id = ANY ($1)
        ORDER BY issue_id;
      `, [epics.map((epic) => epic.id)])).rows;

      for (const label of labels) {
        const parentEpic = result.get(label.issue_id);
        if (!parentEpic) {
          continue;
        }

        parentEpic.labels.push(label.name);
      }
    } catch (e) {
      console.error(e);
    } finally {
      client.release();
    }

    return [...result.values()];
  }
}
