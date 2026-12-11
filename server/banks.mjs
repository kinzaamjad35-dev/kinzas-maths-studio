// Which original subject banks are present in the content folder (data/science/<subject>/original_papers.json).
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
export const contentDir = () => process.env.CONTENT_DIR || path.join(here, '..', 'data');
export const SCIENCE = ['biology', 'chemistry', 'physics'];
export function scienceReady() {
  return SCIENCE.filter(s => existsSync(path.join(contentDir(), 'science', s, 'original_papers.json')));
}
