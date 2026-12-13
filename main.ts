// Drops the character's customer review into the entry slot.
import fs from "node:fs";
import path from "node:path";

const reviewDesk = {
  destination: process.env.MAKEFUN_OUTPUT_DIR
    ? path.join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt",
  characterCap: 199,
  verdict:
    "2 stars: he saved 99 potions and 14 elixirs 'for the final boss,' then died to a tutorial slime clutching a full inventory like a museum that forgot to heal.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("review must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("review must stay on one line");
  }
  if ([...trimmed].length > cap) {
    throw new Error(`review exceeds ${cap} characters`);
  }
  return trimmed;
}

function postReview(): void {
  const text = validate(reviewDesk.verdict, reviewDesk.characterCap);
  fs.mkdirSync(path.dirname(reviewDesk.destination), { recursive: true });
  fs.writeFileSync(reviewDesk.destination, `${text}\n`, "utf8");
}

postReview();
