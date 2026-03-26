import { firebaseClient } from "./firebaseClient";

function toNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

export async function recordPlatformStatsSnapshot(reason = "manual", extra = {}) {
  const [{ data: users }, { data: charities }, { data: draws }, { data: donations }] =
    await Promise.all([
      firebaseClient.from("users").select("*"),
      firebaseClient.from("charities").select("*"),
      firebaseClient.from("draws").select("*"),
      firebaseClient.from("donations").select("*"),
    ]);

  const subscriberUsers = (users || []).filter((u) => String(u.role || "user") !== "admin");
  const activeSubscribers = subscriberUsers.filter(
    (u) => typeof u.credits === "number" && u.credits > 0
  );

  const totalCharityRaised = (charities || []).reduce(
    (sum, c) => sum + toNumber(c.total_raised),
    0
  );
  const totalGrossRevenue = (draws || []).reduce(
    (sum, d) => sum + toNumber(d.total_revenue),
    0
  );
  const totalCompanyNet = (draws || []).reduce(
    (sum, d) => sum + toNumber(d.company_cut),
    0
  );
  const totalWinningsAwarded = subscriberUsers.reduce(
    (sum, u) => sum + toNumber(u.total_winnings),
    0
  );

  const latestDraw = (draws || [])
    .slice()
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))[0];
  const rollover = toNumber(latestDraw?.unwon_pool);
  const livePrizePool = toNumber(latestDraw?.net_revenue) * 0.5 + rollover;

  const payload = {
    created_at: new Date().toISOString(),
    reason,
    total_users: subscriberUsers.length,
    active_users: activeSubscribers.length,
    total_charities: (charities || []).length,
    total_draws: (draws || []).length,
    total_donations_records: (donations || []).length,
    total_charity_raised: totalCharityRaised,
    total_gross_revenue: totalGrossRevenue,
    total_company_net: totalCompanyNet,
    total_winnings_awarded: totalWinningsAwarded,
    rollover_pool: rollover,
    live_prize_pool: livePrizePool,
    ...extra,
  };

  const { error } = await firebaseClient.from("platform_stats").insert(payload);
  if (error) throw error;
  return payload;
}

export async function getLatestPlatformStats() {
  const { data, error } = await firebaseClient
    .from("platform_stats")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (error) return null;
  return data;
}
