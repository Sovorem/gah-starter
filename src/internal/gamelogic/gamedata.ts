// Gah — the static game data every other module builds on: the arena zones,
// the unit ranks with their power, and the message shapes that travel over
// RabbitMQ (SquadMove, TeamFightCall). Nothing here talks to the network.

export const LOCATIONS = ["top", "mid", "bot", "jungle", "river", "base"] as const;
export type Location = (typeof LOCATIONS)[number];

export const RANK_POWER = {
  minion: 1,
  hero: 5,
  boss: 10,
} as const satisfies Record<string, number>;
export type UnitRank = keyof typeof RANK_POWER;
export const RANKS = Object.keys(RANK_POWER) as UnitRank[];

export function isValidLocation(value?: string): value is Location {
  return value !== undefined && (LOCATIONS as readonly string[]).includes(value);
}

export function isValidRank(value?: string): value is UnitRank {
  return value !== undefined && value in RANK_POWER;
}

export interface Unit {
  id: number;
  rank: UnitRank;
  location: Location;
}

// unit id -> unit; this is the JSON shape a Player carries over the wire
export type UnitMap = Record<number, Unit>;

export interface Player {
  username: string;
  units: UnitMap;
}

// published by a client every time its captain moves part of the squad
export interface SquadMove {
  player: Player;
  units: Unit[];
  toLocation: Location;
}

// published by the client that detects a fight; resolved by ONE consumer
export interface TeamFightCall {
  attacker: Player;
  defender: Player;
}
