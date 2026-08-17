import { isValidLocation, isValidRank } from "./gamedata.js";
import type { GameState } from "./gamestate.js";

// `spawn <location> <rank>` — put a new unit of the captain's squad on the map
export function commandSpawn(gs: GameState, words: string[]): void {
  const [, locationName, rank] = words;
  if (!locationName || !rank) {
    throw new Error("Օգտագործում՝ spawn <location> <rank>");
  }
  if (!isValidLocation(locationName)) {
    throw new Error(`${locationName}-ը վավեր location չէ`);
  }
  if (!isValidRank(rank)) {
    throw new Error(`${rank}-ը վավեր unit չէ`);
  }
  const { id } = gs.spawnUnit(rank, locationName);
  console.log(`${rank} spawn եղավ ${locationName}-ում, id-ն՝ ${id}`);
}
