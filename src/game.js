// The game that the app and the website keep; see advice.js for its fields.
export const NEW_GAME = { round: 6, cash: null, status: "", players: 1, build: null, handed: {}, towers: [], undo: null };

export function changeGame(game, change) {
  const next = { ...game, ...change };
  // The game gives you the towers of teammates who leave.
  if (change.players) next.towers = next.towers.map((t) => (t.mate < next.players ? t : { ...t, mate: 0 }));
  return next;
}

/** What to keep for the next start. */
export const saveText = ({ round, players, build, handed, towers }) => JSON.stringify({ round, players, build, handed, towers });
