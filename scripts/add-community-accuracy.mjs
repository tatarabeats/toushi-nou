/**
 * 全問題に communityAccuracy を追加（難易度に応じて 0–100 の値を挿入）
 * node scripts/add-community-accuracy.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const questionsDir = path.join(__dirname, '../src/data/questions');

const FILE_NAMES = [
  'level1-bigtech.ts',
  'level2-ai-semiconductor.ts',
  'level3-robotics.ts',
  'level4-biotech.ts',
  'level4-fintech.ts',
  'level5-japan-tech.ts',
  'level6-ev-health.ts',
  'level7-boss.ts',
];

// 難易度ごとの正答率レンジ（バリエーション用）
const RANGES = { easy: [58, 75], medium: [36, 55], hard: [22, 42] };
function pickAcc(difficulty) {
  const [lo, hi] = RANGES[difficulty] || [40, 50];
  return lo + Math.floor(Math.random() * (hi - lo + 1));
}

function addCommunityAccuracy(content) {
  let count = 0;
  const out = content.replace(
    /(difficulty: '(easy|medium|hard)'[\s\S]*?)(\n\s+)(companyTags:)/g,
    (_, prefix, diff, br, rest) => {
      count++;
      const acc = pickAcc(diff);
      return `${prefix}${br}communityAccuracy: ${acc},${br}${rest}`;
    }
  );
  return { out, count };
}

let total = 0;
for (const name of FILE_NAMES) {
  const filePath = path.join(questionsDir, name);
  let content = fs.readFileSync(filePath, 'utf8');
  if (content.includes('communityAccuracy:')) {
    console.log(`Skip (already has communityAccuracy): ${name}`);
    continue;
  }
  const { out, count } = addCommunityAccuracy(content);
  fs.writeFileSync(filePath, out, 'utf8');
  total += count;
  console.log(`${name}: ${count} questions`);
}
console.log(`Done. Total: ${total} questions.`);
