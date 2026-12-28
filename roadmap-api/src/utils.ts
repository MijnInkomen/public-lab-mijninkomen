import { setTimeout, clearTimeout } from "node:timers";
import toml from "toml";
import { EPIC_STATUSSEN, type featureType, type epicType } from "./opslag.ts";
import type { githubFeatureType, githubEpicType, githubResponseType } from "./github.ts";

type gedbouncdeFunctie = {
  (...args: any[]): any,
  timeoutID?: number,
}

export function leesInstelling (naam: string) {
  const waarde = process.env[naam];
  if (!waarde) {
    throw new Error(`${naam} ontbreekt`);
  }
  return waarde;
};

// Creërt een functie die, wanneer aangeroepen, wachtPeriode in millieseconde wacht
// Hierna zal de callback zelf aangeroepen worden
// Als de functie vaker wordt aangeroepen voor het einde van de wachtPeriode, begint de periode opnieuw
export function creëerDebouncer(callback: Function, wachtPeriode: number) {
  const gedbouncde: gedbouncdeFunctie = (...args) => {
    if (!gedbouncde.timeoutID) {
      gedbouncde.timeoutID = setTimeout(callback, wachtPeriode, ...args);
      return;
    }

    clearTimeout(gedbouncde.timeoutID);
    gedbouncde.timeoutID = setTimeout(callback, wachtPeriode, ...args);
  }

  return gedbouncde;
}

export function verwerkGithubResponse(response: githubResponseType["repository"]): epicType[] {
  const epics: epicType[] = [];

  for (const epic of response.epics.nodes) {
    const vertaaldeEpic = vertaalGitHubEpic(epic);
    if (!vertaaldeEpic) {
        continue;
    }

    for (const feature of epic.subIssues.nodes) {
        const vertaaldeFeature = vertaalGitHubFeature(feature);
        if (!vertaaldeFeature) {
            continue;
        }

        vertaaldeEpic.features.push(vertaaldeFeature);
    }

    epics.push(vertaaldeEpic);
  }
  return epics;
}

export function vertaalGitHubFeature(issue: githubFeatureType): featureType | null {
  const feature: featureType = {
    title: issue.title,
    description: issue.body,
    labels: issue.labels.nodes.map((label) => label.name),
    isOpen: issue.state === "OPEN",
  };

  if (!feature.labels.includes("Feature")) {
    return null;
  }

  return feature
}

export function vertaalGitHubEpic(issue: githubEpicType): epicType | null {
  const deelseEpicInfo = {
    title: issue.title,
    labels: issue.labels.nodes.map((label) => label.name),
    isOpen: issue.state === "OPEN",
    features: [] as featureType[],
  };
  const status = getStatus(deelseEpicInfo.labels);
  if (!status) {
    return null;
  }

  try {
    // Github Epics moeten in hun body toml gebruiken
    // Hierdoor kunnen beide de beschrijving en gebruikers opgehaald worden uit de bodies
    // Als de body geen description en gebuikers heeft in toml, is deze oncompleet / ongeformuleerd

    type args = ["code", "tertialen", "progressie", "points", "ouder", "eigenaars", "onderdelen"];
    type tomlType = Partial<{
      [key in args[number]]: epicType[key]
    } & {"beschrijving": string}>;
    const { code, beschrijving, tertialen, progressie, points, ouder, eigenaars, onderdelen }: tomlType = toml.parse(issue.body);
    if (typeof beschrijving !== "string" || typeof code !== "string") {
      return null;
    }

    return {
      ...deelseEpicInfo,
      status,
      code,
      description: beschrijving,
      tertialen,
      progressie,
      points,
      ouder,
      eigenaars,
      onderdelen,
    };
  } catch(e) {
    console.log(issue)
    console.error(e);
    return null;
  }
}

function getStatus(labels: string[]): null | typeof EPIC_STATUSSEN[number] {
  for (const status of EPIC_STATUSSEN) {
    if (labels.includes(status)) {
      return status;
    }
  }
  return null;
}