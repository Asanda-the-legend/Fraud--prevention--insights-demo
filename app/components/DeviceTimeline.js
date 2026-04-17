"use client";

import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function DeviceTimeline({ claimId }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!claimId) return;

    const fetchEvents = async () => {
      const { data, error } = await supabase
        .from("device_activity")
        .select("*")
        .eq("claim_id", claimId)
        .order("event_time", { ascending: true });

      if (!error) setEvents(data || []);
      setLoading(false);
    };

    fetchEvents();
  }, [claimId]);

  if (loading) {
    return <p className="text-gray-600">Loading device activity...</p>;
  }

  return (
    <ul className="space-y-3">
      {events.length === 0 && (
        <li className="text-gray-500">No device activity recorded.</li>
      )}

      {events.map((ev) => (
        <li
          key={ev.id}
          className="p-3 bg-white rounded shadow border border-gray-200"
        >
          <strong className="text-blue-600">{ev.event_type}</strong>{" "}
          <span className="text-gray-700">
            at {new Date(ev.event_time).toLocaleString()}
          </span>

          <div className="text-sm text-gray-600 mt-1">
            Location: {ev.latitude}, {ev.longitude}
          </div>
        </li>
      ))}
    </ul>
  );
}