import { RANK_POWER, type Player, type TeamFightCall, type Unit } from "./gamedata.js";
import type { GameState } from "./gamestate.js";
import { getOverlappingLocation } from "./move.js";

export enum FightOutcome {
  NotInvolved, // this client is not the one that resolves this fight
  NoUnits, // the two players share no zone (stale call)
  YouWon,
  OpponentWon,
  Draw,
}

export type FightResolution =
  | { result: FightOutcome.YouWon; winner: string; loser: string }
  | { result: FightOutcome.OpponentWon; winner: string; loser: string }
  | { result: FightOutcome.Draw; attacker: string; defender: string }
  | { result: FightOutcome.NotInvolved }
  | { result: FightOutcome.NoUnits };

// total power of a group of units, straight from the rank table
export function unitsToPowerLevel(units: Unit[]): number {
  return units.reduce((sum, unit) => sum + RANK_POWER[unit.rank], 0);
}

function unitsIn(player: Player, location: string): Unit[] {
  return Object.values(player.units).filter((u) => u.location === location);
}

function printUnits(name: string, units: Unit[]): void {
  console.log(`${name}-ի unit-երը:`);
  for (const unit of units) console.log(`  * ${unit.rank}`);
}

// Resolves a TeamFightCall for THIS client. Only the attacker's client resolves
// a fight; the defender (who published the call) and everyone else report
// NotInvolved so the message can be handed to someone else.
export function handleTeamFight(gs: GameState, rw: TeamFightCall): FightResolution {
  console.log();
  console.log("==== Team fight ====");
  console.log(`${rw.attacker.username}-ը team fight է սկսել ${rw.defender.username}-ի դեմ!`);

  const player = gs.getPlayerSnap();
  if (player.username === rw.defender.username) {
    console.log(`${player.username}, դու ես publish արել այս team fight-ը`);
    console.log("------------------------");
    return { result: FightOutcome.NotInvolved };
  }
  if (player.username !== rw.attacker.username) {
    console.log(`${player.username}, դու այս team fight-ի մասնակից չես`);
    console.log("------------------------");
    return { result: FightOutcome.NotInvolved };
  }

  const overlappingLocation = getOverlappingLocation(rw.attacker, rw.defender);
  if (!overlappingLocation) {
    console.log("Ոչ մի unit նույն զոնայում չէ, team fight չի լինի");
    console.log("------------------------");
    return { result: FightOutcome.NoUnits };
  }

  const attackerUnits = unitsIn(rw.attacker, overlappingLocation);
  const defenderUnits = unitsIn(rw.defender, overlappingLocation);
  printUnits(rw.attacker.username, attackerUnits);
  printUnits(rw.defender.username, defenderUnits);

  const attackerPower = unitsToPowerLevel(attackerUnits);
  const defenderPower = unitsToPowerLevel(defenderUnits);
  console.log(`Հարձակվողի power-ը ${attackerPower} է`);
  console.log(`Պաշտպանվողի power-ը ${defenderPower} է`);

  const finish = (winner: string, loser: string): FightResolution => {
    const name = winner;
    console.log(`${name}-ը հաղթեց team fight-ը!`);
    if (player.username === loser) {
      console.log("Դու պարտվեցիր team fight-ը!");
      gs.removeUnitsInLocation(overlappingLocation);
      console.log(`${overlappingLocation}-ի քո unit-երը վերադարձան base՝ respawn-ի`);
      console.log("------------------------");
      return { result: FightOutcome.OpponentWon, winner, loser };
    }
    console.log("------------------------");
    return { result: FightOutcome.YouWon, winner, loser };
  };

  if (attackerPower > defenderPower) {
    return finish(rw.attacker.username, rw.defender.username);
  }
  if (attackerPower < defenderPower) {
    return finish(rw.defender.username, rw.attacker.username);
  }

  console.log("Team fight-ն ավարտվեց ոչ-ոքի!");
  gs.removeUnitsInLocation(overlappingLocation);
  console.log(`${overlappingLocation}-ի քո unit-երը վերադարձան base՝ respawn-ի`);
  console.log("------------------------");
  return { result: FightOutcome.Draw, attacker: rw.attacker.username, defender: rw.defender.username };
}
