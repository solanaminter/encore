import { composeNightOut, type NightOut } from "./agent";
import { getPersona } from "./personas";
import { getSeeds } from "./seeds";

type BundledNightOut = NightOut & { servedFrom: "cache" };

const bundledItineraries = new Map<string, BundledNightOut>();

export function getBundledNightOut(personaId: string): BundledNightOut {
  const cached = bundledItineraries.get(personaId);
  if (cached) return cached;

  const profile = getPersona(personaId);
  const { venues, dining } = getSeeds(personaId);
  const itinerary = { ...composeNightOut(profile, venues, dining), servedFrom: "cache" as const };
  bundledItineraries.set(personaId, itinerary);
  return itinerary;
}
