"use client";

interface ConversionModalProps {
  onClose: () => void;
}

export default function ConversionModal({ onClose }: ConversionModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center">
      <div className="bg-[#1A2F4A] p-8 rounded shadow-lg text-white w-96">
        <h2 className="text-xl font-bold mb-4">Pilot Deployment Request</h2>
        <p className="mb-6">
          Thank you for your interest in deploying this fraud prevention demo. 
          Our team will reach out to discuss next steps.
        </p>
        <button
          onClick={onClose}
          className="bg-[#1E90FF] text-white py-2 px-4 rounded font-bold hover:bg-blue-600 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}
