// evidencePack.js
// Generates role-aware evidence packs with safe defaults

export function generateEvidencePack(
  role,
  claims = [],        // ✅ default to empty array to prevent .map() errors
  auditLogs = [],      // ✅ default to empty array
  systemLogs = []      // ✅ default to empty array
) {
  let pack = {};

  if (role === "customer") {
    pack = {
      role: "customer",
      claims,
      devices: claims.map(c => c.device || null),
      timestamp: new Date().toISOString()
    };
  }

  if (role === "investigator") {
    pack = {
      role: "investigator",
      claims,
      riskScores: claims.map(c => c.riskScore || null),
      geolocation: claims.map(c => c.geolocation || null),
      timestamp: new Date().toISOString()
    };
  }

  if (role === "admin") {
    pack = {
      role: "admin",
      claims,
      auditLogs,
      systemLogs,
      timestamp: new Date().toISOString()
    };
  }

  return pack;
}
