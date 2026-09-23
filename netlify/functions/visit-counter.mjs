import { getStore } from "@netlify/blobs";

const headers = {
  "Cache-Control": "no-store",
  "Content-Type": "application/json"
};

export default async () => {
  const store = getStore("visitor-counter");
  const savedCounter = await store.get("homepage", { type: "json" });
  const currentCount = Number(savedCounter?.count || 0);
  const nextCount = currentCount + 1;

  await store.setJSON("homepage", {
    count: nextCount,
    updatedAt: new Date().toISOString()
  });

  return new Response(JSON.stringify({ count: nextCount }), { headers });
};

