// Original subject banks present in the content folder: data/<group>/<subject>/original_papers.json.
// Each bank belongs to a group (a screen in the app): science (Biology, Chemistry, Physics, Combined Science: Trilogy, Combined Science: Synergy), english (English Language, English Literature), computing (Computer Science), business (Business, Economics), humanities (History, Geography, Religious Studies A), social (Psychology, Sociology, Citizenship Studies), statistics (Statistics), practical (Physical Education, Design and Technology, Food Preparation and Nutrition), arts (Media Studies, Drama, Art and Design), languages (Urdu, French, Spanish, German, Chinese), …
// Adding a subject = add one line here + drop its exported folder into data/<group>/<subject>/.
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
export const contentDir = () => process.env.CONTENT_DIR || path.join(here, '..', 'data');
export const BANKS = {
  biology: { group: 'science', name: 'Biology' },
  chemistry: { group: 'science', name: 'Chemistry' },
  physics: { group: 'science', name: 'Physics' },
  'combined-trilogy': { group: 'science', name: 'Combined Science: Trilogy' },
  'combined-synergy': { group: 'science', name: 'Combined Science: Synergy' },
  'english-lang': { group: 'english', name: 'English Language' },
  'english-lit': { group: 'english', name: 'English Literature' },
  'computer-science': { group: 'computing', name: 'Computer Science' },
  business: { group: 'business', name: 'Business' },
  economics: { group: 'business', name: 'Economics' },
  history: { group: 'humanities', name: 'History' },
  geography: { group: 'humanities', name: 'Geography' },
  'religious-studies-a': { group: 'humanities', name: 'Religious Studies A' },
  'religious-studies-b': { group: 'humanities', name: 'Religious Studies B' },
  psychology: { group: 'social', name: 'Psychology' },
  sociology: { group: 'social', name: 'Sociology' },
  citizenship: { group: 'social', name: 'Citizenship Studies' },
  statistics: { group: 'statistics', name: 'Statistics' },
  'physical-education': { group: 'practical', name: 'Physical Education' },
  'design-technology': { group: 'practical', name: 'Design and Technology' },
  'food-nutrition': { group: 'practical', name: 'Food Preparation and Nutrition' },
  'media-studies': { group: 'arts', name: 'Media Studies' },
  'drama': { group: 'arts', name: 'Drama' },
  'art-design': { group: 'arts', name: 'Art and Design' },
  urdu: { group: 'languages', name: 'Urdu' },
  french: { group: 'languages', name: 'French' },
  spanish: { group: 'languages', name: 'Spanish' },
  german: { group: 'languages', name: 'German' },
  chinese: { group: 'languages', name: 'Chinese' },
};
export const GROUPS = [...new Set(Object.values(BANKS).map((b) => b.group))];
export const SCIENCE = Object.keys(BANKS).filter((s) => BANKS[s].group === 'science');
export const bankPrefix = (s) => `${BANKS[s].group}/${s}/`;
export function banksReady() {
  return Object.keys(BANKS).filter((s) => existsSync(path.join(contentDir(), BANKS[s].group, s, 'original_papers.json')));
}
export const scienceReady = banksReady;   // older name, kept for callers
// "<group>/<subject>/" → subject if that pair is a known, present bank
export function bankOf(group, subject) {
  return BANKS[subject] && BANKS[subject].group === group && banksReady().includes(subject) ? subject : null;
}
