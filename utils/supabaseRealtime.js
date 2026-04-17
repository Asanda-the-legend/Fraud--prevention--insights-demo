import { supabaseBrowser } from "./supabaseBrowser"; // ✅ secure browser client

export function subscribeToAssetUpdates(callback) {
  return supabaseBrowser
    .channel("asset-updates")
    .on("postgres_changes", { event: "*", schema: "public", table: "assets" }, payload => {
      console.log("Realtime update:", payload);
      callback(payload);
    })
    .subscribe();
}