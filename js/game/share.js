// Spoiler-free share text for a finished run (daily or endless).
import { districtFor } from './districts.js';
import { estimatePercentile } from './percentile.js';

const ROAD_EMOJI = Object.freeze({ close: '🟧', side: '🟩', alley: '🟦', secret: '⭐' });
const ENDLESS_CAP = 20;

function endingEmoji(status) {
  if (status === 'escaped' || status === 'cleared') return '🌅';
  if (status === 'outoffuel') return '⏱️';
  return '🟥';
}

/** One emoji per safe answer by road; summaries saved before roads existed get plain green squares. */
function roadEmoji(summary) {
  const safe = summary?.safeCount || 0;
  const roads = Array.isArray(summary?.roads) && summary.roads.length === safe ? summary.roads : Array(safe).fill('side');
  return roads.map((r) => ROAD_EMOJI[r] || ROAD_EMOJI.side);
}

const starCount = (summary) => (Number(summary?.stars) || 0) + (Number(summary?.goldStars) || 0);

/**
 * Daily:   'Detour #3\n🟧🟩⭐🟥\nThe Tunnels · 3★ · Beat 72% of drivers[ · Streak N]'
 * Endless: 'Detour Endless\n🟧🟩…(max 20)+N🟥\n14 safe in a row · 3★'
 * Redemption: 'Detour #3 redemption\n…\nThe Tunnels · 3★'; yesterday: 'Detour #2, played a day late\n…'.
 * `percentile` overrides the estimate (pass the same number the results screen shows).
 */
export function shareText({ runNumber, summary, streak, percentile } = {}) {
  const emoji = roadEmoji(summary);
  const ending = endingEmoji(summary?.status);
  const stars = `${starCount(summary)}★`;

  if (summary?.mode === 'endless') {
    const extra = emoji.length > ENDLESS_CAP ? `+${emoji.length - ENDLESS_CAP}` : '';
    const line = `${emoji.slice(0, ENDLESS_CAP).join('')}${extra}${ending}`;
    return `Detour Endless\n${line}\n${emoji.length} safe in a row · ${stars}`;
  }

  const safe = summary?.safeCount || 0;
  const place = summary?.status === 'escaped' ? 'Left the city' : (summary?.district?.name || districtFor(safe).name);
  const pct = Number.isFinite(percentile) ? percentile : estimatePercentile(summary);
  if (summary?.mode === 'redemption' || summary?.mode === 'yesterday') {
    const title = summary.mode === 'redemption' ? `Detour #${runNumber} redemption` : `Detour #${runNumber}, played a day late`;
    return `${title}\n${emoji.join('')}${ending}\n${place} · ${stars}`;
  }
  let line = `${place} · ${stars} · Beat ${pct}% of drivers`;
  if (streak > 0) line += ` · Streak ${streak}`;
  return `Detour #${runNumber}\n${emoji.join('')}${ending}\n${line}`;
}
