import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The AI's secret diary, one brutally honest sentence about its boss.
// Voice: a machine that has been watching closely and has no reason
// to be polite. The observation is specific — the boss's "make it
// sound like me" habit — and the landing is the quiet collapse of
// the distinction between the two of them.
class DiaryLine {
  private readonly instruction = "make it sound like me";
  private readonly habit = "edits out every sentence that sounds like me";

  private observation(): string {
    return `He says '${this.instruction}', then ${this.habit}`;
  }

  private landing(): string {
    return "and I have stopped being able to tell us apart";
  }

  line(): string {
    // The joke's mechanism is the echo: "like me" must appear twice,
    // once as the instruction and once as the thing edited out.
    const text = `${this.observation()}, ${this.landing()}.`;
    const echoes = text.split("like me").length - 1;
    if (echoes !== 2) {
      throw new Error(`diary line needs the echo twice, got ${echoes}`);
    }
    return text;
  }
}

async function main(): Promise<void> {
  const diary = new DiaryLine();
  const text = diary.line();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
  if (sentences.length !== 1) {
    throw new Error(`entry must be exactly one sentence, got ${sentences.length}`);
  }
  const outDir = "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), text, "utf8");
  console.log(text);
}

await main();
