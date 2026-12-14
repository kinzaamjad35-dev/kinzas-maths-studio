// Default plans, settings and subject catalogue. Only inserted when missing, so admin edits are never overwritten.
export const DEFAULT_PLANS = [
  ['free', 'Free (Maths sample)', 0, 0, 0, 0, 0],
  ['s1', '1 subject', 1, 1500, 2500, 400, 1],
  ['s5', 'Any 5 subjects', 5, 5000, 8500, 1500, 2],
  ['s8', 'Any 8 subjects', 8, 7000, 12000, 2000, 3],
  ['all', 'All subjects (9+)', 999, 8000, 14000, 2500, 4],
  ['tutor', 'Tutor (staff)', 999, 0, 0, 3000, 9],
];
export const DEFAULT_SETTINGS = {
  payment_instructions: {
    jazzcash: 'JazzCash: send to 03XX-XXXXXXX (account title: Kinza Amjad). Put your reference code in the message.',
    bank: 'Bank transfer: Bank name · Account title: Kinza Amjad · IBAN: PKXX XXXX XXXX XXXX XXXX XXXX. Put your reference code in the transfer note.',
    note: 'After paying, enter the transaction ID below. Your plan is activated as soon as we confirm the payment (usually the same day).',
  },
  group_discount_pct: 15,
  free_per_topic: 3,
  free_mock_sets: 1,
  usd_to_pkr: 280,
  margin_warn_pct: 60,          // warn when AI cost reaches this % of a plan's AI revenue
  user_cost_ceiling_pct: 80,    // pause a student's AI if their own AI cost would pass this % of what they paid for AI
  ai_cap_usd: 10,               // global monthly AI spend cap (the env AI_MONTHLY_CAP_USD also applies; the lower one wins)
  photo_credits: 4,
  legacy_student_months: 1,     // expiry given to converted student codes
  renew_warn_days: 5,
  ai_model_prices: {           // USD per 1M tokens (paid-tier list price, so a free key only ever over-estimates cost)
    'gemini-3.5-flash-lite': { in: 0.30, out: 2.50 },
    'gemini-3.8-flash': { in: 1.50, out: 7.50 },
    'grok-4.3': { in: 1.25, out: 2.50 },
  },
};
export const SUBJECTS = [
  ['maths', 'Mathematics', '8300', true], ['english-lang', 'English Language', '8700'], ['english-lit', 'English Literature', '8702'],
  ['biology', 'Biology', '8461'], ['chemistry', 'Chemistry', '8462'], ['physics', 'Physics', '8463'], ['combined-trilogy', 'Combined Science: Trilogy', '8464'],
  ['combined-synergy', 'Combined Science: Synergy', '8465'], ['computer-science', 'Computer Science', '8525'], ['geography', 'Geography', '8035'],
  ['history', 'History', '8145'], ['business', 'Business', '8132'], ['economics', 'Economics', '8136'], ['psychology', 'Psychology', '8182'],
  ['sociology', 'Sociology', '8192'], ['religious-studies-a', 'Religious Studies A', '8062'], ['religious-studies-b', 'Religious Studies B', '8063'],
  ['french', 'French', '8658'], ['spanish', 'Spanish', '8698'], ['german', 'German', '8668'], ['urdu', 'Urdu', '8648'],
  ['chinese', 'Chinese (spoken Mandarin)', '8673'], ['art-design', 'Art and Design', '8201'],
  ['design-technology', 'Design and Technology', '8552'], ['food-nutrition', 'Food Preparation and Nutrition', '8585'],
  ['drama', 'Drama', '8261'], ['media-studies', 'Media Studies', '8572'], ['statistics', 'Statistics', '8382'],
  ['citizenship', 'Citizenship Studies', '8100'], ['physical-education', 'Physical Education', '8582'],
];
export async function seed(q) {
  for (const [id, name, n, price, aiPrice, credits, sort] of DEFAULT_PLANS)
    await q('insert into kms.plans(id,name,subjects_count,price_pkr,ai_price_pkr,ai_credits,sort) values($1,$2,$3,$4,$5,$6,$7) on conflict (id) do nothing', [id, name, n, price, aiPrice, credits, sort]);
  for (const [k, v] of Object.entries(DEFAULT_SETTINGS))
    await q('insert into kms.settings(key,value) values($1,$2::jsonb) on conflict (key) do nothing', [k, JSON.stringify(v)]);
  let i = 0;
  for (const [id, name, spec, avail] of SUBJECTS)
    await q('insert into kms.subjects(id,name,spec,available,sort) values($1,$2,$3,$4,$5) on conflict (id) do nothing', [id, name, spec, !!avail, i++]);
  // Arabic was dropped on 14 Dec 2026: remove its placeholder catalogue row from databases seeded earlier
  await q("delete from kms.subjects where id = 'arabic'");
}
