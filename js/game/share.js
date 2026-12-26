// Spoiler-free share text for a finished run.
import { districtFor } from './districts.js';

export function shareText({ runNumber, summary, streak } = {}) {
  const safe = summary?.safeCount || 0;
  const total = summary?.total ?? 10;
  const ending = summary?.status === 'escaped' ? '🌅' : summary?.status === 'outoffuel' ? '⏱️' : '🟥';
  const name = summary?.district?.name || districtFor(safe).name;
  let line = summary?.status === 'escaped'
    ? `Left the city, ${safe}/${total}`
    : `Reached ${name}, ${safe}/${total}`;
  if (streak > 0) line += ` · Streak ${streak}`;
  return `Detour #${runNumber}\n${'🟩'.repeat(safe)}${ending}\n${line}`;
}
