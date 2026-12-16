// Keeps the Seafood Sam's Supabase projects (free plan) from pausing.
// Supabase pauses free projects after about a week with too little database
// activity. This makes one small read per project every hour through the
// REST API. It writes nothing: as the anonymous role, row level security
// returns zero rows, but the query still runs on the database.
// The publishable keys below are the same public keys the apps already use.

const PROJECTS = [
  {
    name: "Sandwich",
    url: "https://kzjzmakstojywzzwzjhx.supabase.co",
    key: "sb_publishable_kRZwg8S_TcMln5wd1i1clQ_OFGLxV79",
  },
  {
    name: "Falmouth",
    url: "https://mihsoeydazkqhcwftnsl.supabase.co",
    key: "sb_publishable_hDVT8rvLMijlyPxi_8Ywag_AF7GIW2T",
  },
];

export default async () => {
  const results = await Promise.all(
    PROJECTS.map(async (p) => {
      try {
        const res = await fetch(`${p.url}/rest/v1/items?select=id&limit=1`, {
          headers: { apikey: p.key, "User-Agent": "rakt-keepalive" },
        });
        return `${p.name}: ${res.status}`;
      } catch (err) {
        return `${p.name}: error ${err.message}`;
      }
    }),
  );
  console.log(`Supabase keep-alive -> ${results.join(", ")}`);
};

// Every hour, on the hour (UTC).
export const config = { schedule: "0 * * * *" };
