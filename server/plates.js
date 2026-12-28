// Plates on the leaderboard. Nobody is shown unless they ask to be, and other players can report a name.
import { validateUsername, readsLikeNumber } from '../js/game/plate.js';
import { ApiError, log } from './http.js';
import { forgetBoards } from './scores.js';

/** Different players who must report a name before it's hidden. */
export const REPORTS_TO_HIDE = 3;
const DAY = 24 * 60 * 60 * 1000;
/** Names that sound like us. */
const OURS = /^(admin|mod|moderator|staff|official|support|swerved?)[_\d]*$/;

const ownPlate = (db, device) => db.prepare('SELECT * FROM plates WHERE device_id = ?').bind(device).first();

/**
 * Puts a player's plate on the leaderboard, or changes the one that's there.
 * `ok` says who agreed: 'self' (13 or over) or 'parent'. We need one or the other, but we don't store which,
 * because that would be storing a child's age.
 */
export async function showPlate(db, device, body, now) {
  const v = validateUsername(body.plate);
  if (!v.ok) throw new ApiError(400, 'bad_name', v.reason);
  const key = v.name.toLowerCase();
  if (OURS.test(key) || readsLikeNumber(key)) throw new ApiError(400, 'bad_name', "That name isn't allowed. Try another.");
  const mine = await ownPlate(db, device);
  if (!mine && body.ok !== 'self' && body.ok !== 'parent') throw new ApiError(400, 'not_agreed', 'Someone needs to agree to this first.');
  if (mine && mine.plate === v.name) return { plate: { name: mine.plate, hidden: mine.status === 'hidden' } };
  const played = await db.prepare("SELECT 1 AS yes FROM runs WHERE device_id = ? AND mode = 'daily' AND score IS NOT NULL LIMIT 1").bind(device).first();
  if (!played) throw new ApiError(409, 'play_first', "Finish today's game first.");
  const reported = await db.prepare('SELECT COUNT(*) AS n FROM plate_reports WHERE plate_key = ?').bind(key).first();
  if (reported.n >= REPORTS_TO_HIDE && !(mine?.plate_key === key && mine.status === 'checked')) throw new ApiError(400, 'bad_name', 'Players reported that name. Try another.');
  try {
    await db.prepare(
      `INSERT INTO plates (device_id, plate, plate_key, agreed_at) VALUES (?, ?, ?, ?)
       ON CONFLICT (device_id) DO UPDATE SET plate = excluded.plate, plate_key = excluded.plate_key,
         status = CASE WHEN plates.plate_key = excluded.plate_key THEN plates.status ELSE 'shown' END`,
    ).bind(device, v.name, key, now).run();
  } catch (e) {
    if (/UNIQUE/i.test(e.message)) throw new ApiError(409, 'name_taken', 'Someone already has that name. Try another.');
    throw e;
  }
  forgetBoards(db);
  log('plate_shown', { changed: !!mine });
  return { plate: { name: v.name, hidden: false } };
}

/** Takes the name off and forgets it. */
export async function removePlate(db, device) {
  await db.prepare('DELETE FROM plates WHERE device_id = ?').bind(device).run();
  forgetBoards(db);
  return { plate: null };
}

/** One report per player per name. The reply is the same whatever happens, so it can't be used to look names up. */
export async function reportPlate(db, device, body, now) {
  if (typeof body.plate !== 'string' || body.plate.length > 12) throw new ApiError(400, 'bad_request', 'Say which name.');
  const key = body.plate.toLowerCase();
  // Only someone who has played can report, which makes a pile of fake reports slower to do.
  const played = await db.prepare("SELECT 1 AS yes FROM runs WHERE device_id = ? AND mode = 'daily' LIMIT 1").bind(device).first();
  if (!played) throw new ApiError(409, 'play_first', "Play today's game first, then you can report a name.");
  const [, hid] = await db.batch([
    db.prepare('INSERT INTO plate_reports (plate_key, device_id, created_at) SELECT plate_key, ?1, ?2 FROM plates WHERE plate_key = ?3 AND device_id <> ?1 ON CONFLICT DO NOTHING').bind(device, now, key),
    db.prepare("UPDATE plates SET status = 'hidden' WHERE plate_key = ?1 AND status = 'shown' AND (SELECT COUNT(*) FROM plate_reports WHERE plate_key = ?1) >= ?2").bind(key, REPORTS_TO_HIDE),
  ]);
  if (hid.meta.changes) { forgetBoards(db); log('plate_hidden'); }
  return { ok: true };
}

/** Nightly: forgets the names of people who haven't played for 30 days, and old reports. */
export async function tidyPlates(db, now) {
  await db.batch([
    db.prepare('DELETE FROM plates WHERE agreed_at < ? AND NOT EXISTS (SELECT 1 FROM runs WHERE runs.device_id = plates.device_id)').bind(now - 30 * DAY),
    db.prepare('DELETE FROM plate_reports WHERE created_at < ?').bind(now - 30 * DAY),
  ]);
}
