export function renderEvidenceHTML({ claim, logs }) {
  return `
    <h1>Evidence Pack for Claim ${claim.id}</h1>

    <h2>Claim Details</h2>
    <p><strong>Description:</strong> ${claim.description}</p>
    <p><strong>Status:</strong> ${claim.status}</p>
    <p><strong>Risk Score:</strong> ${claim.risk_score}</p>
    <p><strong>Latitude:</strong> ${claim.latitude}</p>
    <p><strong>Longitude:</strong> ${claim.longitude}</p>
    <p><strong>Created At:</strong> ${claim.created_at}</p>

    <h2>Audit Log Timeline</h2>
    ${logs
      .map(
        (log) => `
      <div>
        <p><strong>Action:</strong> ${log.action}</p>
        <p><strong>Timestamp:</strong> ${log.created_at}</p>
        <pre>${JSON.stringify(log.details, null, 2)}</pre>
      </div>
      <hr />
    `
      )
      .join("")}
  `;
}