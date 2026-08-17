import readline from "node:readline";
import { LOCATIONS, RANKS } from "./gamedata.js";
import type { GameState } from "./gamestate.js";

// Everything the two REPLs share: reading a line of "words", the help
// screens, the welcome flow, status printing and the chat-spam generator.

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

export function getInput(prompt = "> "): Promise<string[]> {
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      const words = answer.trim().split(/\s+/).filter((w) => w.length > 0);
      resolve(words);
    });
  });
}

const CLIENT_HELP = [
  "* move <location> <unitID> <unitID> <unitID>...",
  "    օրինակ:",
  `    move ${LOCATIONS[1]} 1`,
  "* spawn <location> <rank>",
  "    օրինակ:",
  `    spawn ${LOCATIONS[0]} ${RANKS[0]}`,
  "* status",
  "* spam <n>",
  "    օրինակ:",
  "    spam 5",
  "* quit",
  "* help",
];

const SERVER_HELP = ["* pause", "* resume", "* quit", "* help"];

export function printClientHelp(): void {
  console.log("Հնարավոր հրամանները:");
  for (const line of CLIENT_HELP) console.log(line);
}

export function printServerHelp(): void {
  console.log("Հնարավոր հրամանները:");
  for (const line of SERVER_HELP) console.log(line);
}

export async function clientWelcome(): Promise<string> {
  console.log("Բարի գալուստ Gah client!");
  const [username] = await getInput("Մուտքագրիր քո username-ը:\n");
  if (!username) {
    throw new Error("Պետք է մուտքագրես username: Ցտեսություն:");
  }
  console.log(`Բարև, ${username}!`);
  printClientHelp();
  return username;
}

export function printQuit(): void {
  console.log("GG! Կհանդիպենք հաջորդ match-ում: (╯°□°)╯︵ ┻━┻");
}

// chat spam — used by the `spam <n>` command to flood the match logs
const SPAM_LINES = [
  "GL HF! Գահը մերն է լինելու:",
  "Mid-ում high ping ունեմ, բայց hold եմ անում:",
  "Ով base-ը թողեց, GG wp:",
  "Boss-ին jungle-ում solo չեն վերցնում:",
  "Lag ունեմ, բայց team fight-ը շահելու ենք:",
  "Top lane-ը մաքուր է, push ենք անում:",
];

export function getSpamLog(): string {
  const i = Math.floor(Math.random() * SPAM_LINES.length);
  return SPAM_LINES[i]!;
}

export async function commandStatus(gs: GameState): Promise<void> {
  if (gs.isPaused()) {
    console.log("match-ը pause-ի մեջ է");
    return;
  }
  console.log("match-ը pause-ի մեջ չէ");
  const p = gs.getPlayerSnap();
  console.log(`Դու ${p.username}-ն ես, ունես ${Object.keys(p.units).length} unit`);
  for (const unit of Object.values(p.units)) {
    console.log(`* ${unit.id}: ${unit.location}, ${unit.rank}`);
  }
}
