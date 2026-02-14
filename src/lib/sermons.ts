import fs from "fs";
import path from "path";

export interface Sermon {
  id: string;
  title: string;
  date: string;
  scripture: string;
  content: string;
}

const SERMONS_DIR = path.join(process.cwd(), "content", "sermons");

function ensureDir() {
  if (!fs.existsSync(SERMONS_DIR)) {
    fs.mkdirSync(SERMONS_DIR, { recursive: true });
  }
}

export function getAllSermons(): Sermon[] {
  ensureDir();
  const files = fs.readdirSync(SERMONS_DIR).filter((f) => f.endsWith(".json"));

  const sermons = files.map((file) => {
    const raw = fs.readFileSync(path.join(SERMONS_DIR, file), "utf-8");
    return JSON.parse(raw) as Sermon;
  });

  return sermons.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getSermonById(id: string): Sermon | null {
  ensureDir();
  const filePath = path.join(SERMONS_DIR, `${id}.json`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as Sermon;
}

export function createSermon(
  sermon: Omit<Sermon, "id">
): Sermon {
  ensureDir();
  const id = `${sermon.date}-${slugify(sermon.title)}`;
  const full: Sermon = { id, ...sermon };
  const filePath = path.join(SERMONS_DIR, `${id}.json`);
  fs.writeFileSync(filePath, JSON.stringify(full, null, 2), "utf-8");
  return full;
}

export function deleteSermon(id: string): boolean {
  const filePath = path.join(SERMONS_DIR, `${id}.json`);
  if (!fs.existsSync(filePath)) return false;
  fs.unlinkSync(filePath);
  return true;
}

function slugify(text: string): string {
  return text
    .replace(/[^\w\s가-힣-]/g, "")
    .replace(/\s+/g, "-")
    .toLowerCase()
    .slice(0, 50);
}
