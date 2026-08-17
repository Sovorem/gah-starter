import { appendFile } from "node:fs/promises";

// one line of the match log, published by clients (msgpack) and written by the server
export interface MatchLog {
  currentTime: Date;
  message: string;
  username: string;
}

const LOG_FILE = "match.log";
const WRITE_TO_DISK_MS = 1000;

// The arena master is deliberately SLOW: it handles one log per second. That
// is what makes backpressure visible later in the course. Do not "fix" it.
function block(ms: number): void {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

export async function writeLog(log: MatchLog): Promise<void> {
  console.log("match log ստացվեց...");
  block(WRITE_TO_DISK_MS);
  const stamp = new Date(log.currentTime).toISOString();
  const line = `${stamp} ${log.username}: ${log.message}\n`;
  try {
    await appendFile(LOG_FILE, line);
  } catch (err) {
    throw new Error(`չստացվեց գրել log ֆայլը: ${err}`);
  }
}
