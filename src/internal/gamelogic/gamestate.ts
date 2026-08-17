import type { Location, Player, Unit, UnitMap } from "./gamedata.js";

// the arena master broadcasts this to every captain
export interface PlayingState {
  isPaused: boolean;
}

// One captain's view of the match: their own squad + whether the match is
// paused. Units live in a Map internally; snapshots convert to the plain
// UnitMap record that travels over the wire.
export class GameState {
  private readonly username: string;
  private readonly units = new Map<number, Unit>();
  private nextId = 1;
  private paused = false;

  constructor(username: string) {
    this.username = username;
  }

  pauseGame(): void {
    this.paused = true;
  }

  resumeGame(): void {
    this.paused = false;
  }

  isPaused(): boolean {
    return this.paused;
  }

  getUsername(): string {
    return this.username;
  }

  // ids are handed out by the state so they never collide, even after respawns
  spawnUnit(rank: Unit["rank"], location: Location): Unit {
    const unit: Unit = { id: this.nextId++, rank, location };
    this.units.set(unit.id, unit);
    return unit;
  }

  addUnit(unit: Unit): void {
    this.units.set(unit.id, unit);
    if (unit.id >= this.nextId) this.nextId = unit.id + 1;
  }

  updateUnit(unit: Unit): void {
    this.units.set(unit.id, unit);
  }

  getUnit(id: number): Unit | undefined {
    return this.units.get(id);
  }

  getUnitsSnap(): Unit[] {
    return [...this.units.values()].map((u) => ({ ...u }));
  }

  // the losing side of a team fight sends its units in that zone back to base
  removeUnitsInLocation(location: Location): void {
    for (const [id, unit] of this.units) {
      if (unit.location === location) this.units.delete(id);
    }
  }

  getPlayerSnap(): Player {
    const units: UnitMap = {};
    for (const unit of this.units.values()) units[unit.id] = { ...unit };
    return { username: this.username, units };
  }
}
