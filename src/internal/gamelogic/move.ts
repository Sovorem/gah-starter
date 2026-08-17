import { isValidLocation, type Location, type Player, type SquadMove, type Unit } from "./gamedata.js";
import type { GameState } from "./gamestate.js";

// What a client decides when it receives another captain's SquadMove
export enum MoveOutcome {
  SamePlayer, // it was our own move — nothing to do
  Safe, // their units landed where we have nobody
  StartFight, // they walked into a zone where we have units -> team fight
}

// first zone where both players have at least one unit, or null
export function getOverlappingLocation(a: Player, b: Player): Location | null {
  const mine = new Set(Object.values(a.units).map((u) => u.location));
  for (const unit of Object.values(b.units)) {
    if (mine.has(unit.location)) return unit.location;
  }
  return null;
}

// consumer side: react to a move that another client published
export function handleMove(gs: GameState, move: SquadMove): MoveOutcome {
  console.log();
  console.log("==== Move հայտնաբերվեց ====");
  console.log(`${move.player.username}-ը ${move.units.length} unit է տեղափոխում ${move.toLocation}`);
  for (const unit of move.units) console.log(`* ${unit.rank}`);

  const player = gs.getPlayerSnap();
  if (player.username === move.player.username) {
    console.log("------------------------");
    return MoveOutcome.SamePlayer;
  }

  const overlappingLocation = getOverlappingLocation(player, move.player);
  if (overlappingLocation) {
    console.log(`Դու ${overlappingLocation}-ում unit-եր ունես — team fight ${move.player.username}-ի հետ!`);
    console.log("------------------------");
    return MoveOutcome.StartFight;
  }

  console.log(`Դու ապահով ես ${move.player.username}-ի unit-երից`);
  console.log("------------------------");
  return MoveOutcome.Safe;
}

// REPL side: `move <location> <unitID> <unitID> ...` — returns the move to publish
export function commandMove(gs: GameState, words: string[]): SquadMove {
  if (gs.isPaused()) {
    throw new Error("match-ը pause-ի մեջ է, unit տեղափոխել չես կարող");
  }
  const [, newLocation, ...idWords] = words;
  if (!newLocation || idWords.length === 0) {
    throw new Error("Օգտագործում՝ move <location> <unitID> <unitID> ...");
  }
  if (!isValidLocation(newLocation)) {
    throw new Error(`${newLocation}-ը վավեր location չէ`);
  }

  const moved: Unit[] = [];
  for (const word of idWords) {
    const unitID = Number.parseInt(word, 10);
    if (Number.isNaN(unitID)) {
      throw new Error(`${word}-ը վավեր unit ID չէ`);
    }
    const unit = gs.getUnit(unitID);
    if (!unit) {
      throw new Error(`${unitID} ID-ով unit չկա`);
    }
    const updated: Unit = { ...unit, location: newLocation };
    gs.updateUnit(updated);
    moved.push(updated);
  }

  const move: SquadMove = {
    player: gs.getPlayerSnap(),
    units: moved,
    toLocation: newLocation,
  };
  console.log(`${move.units.length} unit տեղափոխվեց ${move.toLocation}`);
  return move;
}
