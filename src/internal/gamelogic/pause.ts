import type { GameState, PlayingState } from "./gamestate.js";

// consumer side: the arena master paused or resumed the match
export function handlePause(gs: GameState, ps: PlayingState): void {
  console.log();
  if (ps.isPaused) {
    console.log("==== Pause հայտնաբերվեց ====");
    gs.pauseGame();
  } else {
    console.log("==== Resume հայտնաբերվեց ====");
    gs.resumeGame();
  }
  console.log("------------------------");
}
