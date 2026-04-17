"use client";

interface DecisionOutputProps {
  decision: string;
}

export default function DecisionOutput({ decision }: DecisionOutputProps) {
  const bgColor =
    decision.includes("Investigation")
      ? "bg-yellow-800"
      : decision.includes("High Risk")
      ? "bg-red-800"
      : "bg-green-700";

  return (
    <div className={`${bgColor} p-8 rounded-xl text-white`}>
      <h2 className="text-3xl font-bold mb-4">Decision</h2>
      <p className="text-2xl font-semibold">{decision}</p>
    </div>
  );
}
