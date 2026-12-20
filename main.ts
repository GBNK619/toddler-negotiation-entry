import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

// A toddler's bedtime negotiation, compressed into a single line.
function buildEntry(): string {
  const opening = "One more story, but a short one,";
  const condition = "only the parts where the dragon wins and nobody sleeps.";
  return `${opening} ${condition}`;
}

function validate(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 120) {
    throw new Error(`Entry must be 1..120 characters; got ${trimmed.length}.`);
  }
  if (trimmed.length !== 88) {
    throw new Error(`Entry must be exactly 88 characters; got ${trimmed.length}.`);
  }
  return trimmed;
}

function publish(text: string): void {
  const destination = (process.env.MAKEFUN_OUTPUT_DIR || "/output") + "/entry.txt";
  const folder = destination.slice(0, destination.lastIndexOf("/")) || "/";
  mkdirSync(folder, { recursive: true });
  writeFileSync(destination, text, { encoding: "utf8" });
}

const invokedDirectly =
  process.argv[1] !== undefined &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (invokedDirectly) {
  publish(validate(buildEntry()));
}
