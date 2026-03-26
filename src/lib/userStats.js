import { firebaseClient } from "./firebaseClient";

export async function recordUserStatsSnapshot(userProfile, draws = []) {
  if (!userProfile?.id) return null;

  const scores = (userProfile.scores || []).filter((s) => typeof s === "number" && s > 0);
  const recentDrawCount = (draws || []).length;
  const winsCount = (draws || []).reduce((acc, d) => {
    const myEntry = (d.participants || []).find((p) => p.email === userProfile.email);
    return acc + ((myEntry?.matchCount || 0) > 2 ? 1 : 0);
  }, 0);

  const snapshot = {
    user_id: userProfile.id,
    created_at: new Date().toISOString(),
    active_scores_count: scores.length,
    total_winnings: Number(userProfile.totalWinnings || 0),
    has_active_charity: Boolean(userProfile.activeCharityId && userProfile.activeCharityId !== "pending"),
    credits_left: Number(userProfile.credits || 0),
    recent_draws_considered: recentDrawCount,
    wins_count: winsCount,
    win_rate_percent: recentDrawCount > 0 ? Math.round((winsCount / recentDrawCount) * 100) : 0,
  };

  const { error } = await firebaseClient.from("user_stats").insert(snapshot);
  if (error) throw error;
  return snapshot;
}
