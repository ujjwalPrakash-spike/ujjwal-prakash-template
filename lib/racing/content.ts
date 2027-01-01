// Adapts the editable racing, team and partnership collections to typed public page data.
import type { DriverData, CarData } from "@/lib/team/members";
import type { FinishStatus, RaceEvent, RaceResult, RaceStatus, RacingProgramme, Partnerships } from "./types";
import { readDocument, readCollection, optionalText, requiredText, records, texts, localImage, dateValue, positionValue, numberValue, emailAddress, websiteUrl } from "./content-reader";

export function getRacingProgramme(): RacingProgramme {
  const data = readDocument("racing-programme", "index.json");
  return {
    name: requiredText(data.name, "programme name"),
    description: requiredText(data.description, "programme description"),
    demoMode: data.demoMode !== false,
  };
}

export function getRaceEvents(): RaceEvent[] {
  return readCollection("race-events").map(({ id, data }): RaceEvent => {
    const start = dateValue(data.start, `${id} start`);
    const end = dateValue(data.end, `${id} end`);
    if (new Date(end) <= new Date(start)) throw new Error(`CMS event ${id}: end must follow start`);
    const status: RaceStatus = data.status === "completed" || data.status === "cancelled" ? data.status : "scheduled";
    const results: RaceResult[] = records(data.results).map((row) => {
      const finishStatus: FinishStatus = row.finishStatus === "dnf" || row.finishStatus === "dns" || row.finishStatus === "dsq" ? row.finishStatus : "finished";
      return {
        carNumber: requiredText(row.carNumber, "result car number"),
        drivers: requiredText(row.drivers, "result drivers"),
        finishStatus,
        overallPosition: finishStatus === "finished" ? positionValue(row.overallPosition) : undefined,
        classPosition: finishStatus === "finished" ? positionValue(row.classPosition) : undefined,
        points: numberValue(row.points),
      };
    });
    return {
      id,
      name: requiredText(data.name, "race name"),
      series: requiredText(data.series, "championship"),
      round: requiredText(data.round, "round"),
      venue: requiredText(data.venue, "venue"),
      location: requiredText(data.location, "location"),
      start, end, status, results,
      image: localImage(data.image),
      imageAlt: optionalText(data.imageAlt),
      detailsUrl: websiteUrl(data.detailsUrl),
    };
  }).sort((a,b) => a.start.localeCompare(b.start));
}

export function getTeamCars(): CarData[] {
  return readCollection("car").map(({id, data}) => ({
    id,
    title: requiredText(data.giantTitle, "car display title"),
    model: requiredText(data.modelName, "car model"),
    number: requiredText(data.number, "car number"),
    racingClass: optionalText(data.badge) ?? "",
    line: requiredText(data.description, "car description"),
    image: localImage(data.carCutoutImage),
    imageAlt: optionalText(data.imageAlt) ?? "",
    specs: records(data.specs).map((spec) => ({
      label: requiredText(spec.label, "specification label"),
      value: typeof spec.value === "number" ? String(spec.value) : requiredText(spec.value, "specification value"),
      unit: optionalText(spec.unit),
    })),
  }));
}

export function getTeamDrivers(): DriverData[] {
  return readCollection("drivers").map(({id, data}) => ({
    id,
    name: requiredText(data.name, "driver name"),
    number: requiredText(data.number, "driver car number"),
    department: optionalText(data.nationality) ?? "Driver line-up",
    role: optionalText(data.role) ?? "Race driver",
    description: optionalText(data.bio) ?? "",
    image: localImage(data.image),
    imageAlt: optionalText(data.imageAlt) ?? "",
    highlights: records(data.stats).map((row) => ({
      label: requiredText(row.label, "driver statistic label"),
      detail: requiredText(row.value, "driver statistic value"),
    })),
  }));
}

export function getPartnerships(): Partnerships {
  const data = readDocument("partnerships", "index.json");
  return {
    headline: requiredText(data.headline, "partnership headline"),
    introduction: requiredText(data.introduction, "partnership introduction"),
    email: emailAddress(data.email),
    partners: records(data.partners).map((partner) => ({
      name: requiredText(partner.name, "partner name"),
      category: requiredText(partner.category, "partner category"),
      logo: localImage(partner.logo),
      website: websiteUrl(partner.website),
    })),
    opportunities: records(data.opportunities).map((opportunity) => ({
      title: requiredText(opportunity.title, "opportunity title"),
      description: requiredText(opportunity.description, "opportunity description"),
      benefits: texts(opportunity.benefits),
    })),
  };
}
