"use client";

import { useState } from "react";

const EXAMPLE_TRANSCRIPTS = [
  {
    label: "🚨 Urgent - Chest Pain",
    text: "Hi, this is Sarah Cohen, born 03/12/1988. I need to book an appointment because I've had chest pain for two days. Please call me back at 310-555-2211.",
  },
  {
    label: "💊 Prescription Refill",
    text: "Hello, my name is James Miller, date of birth January 5th 1975. I'm calling to request a refill on my blood pressure medication. You can reach me at 212-555-8899.",
  },
  {
    label: "📅 Appointment Booking",
    text: "Hi there, this is Maria Lopez, born on July 22nd 1990. I'd like to schedule a routine checkup. My number is 646-555-3344.",
  },
  {
    label: "💳 Billing Question",
    text: "Hi, I'm David Kim, born 09/30/1982. I received a bill that doesn't look right and I'd like someone to explain the charges. Call me at 718-555-6677.",
  },
];

interface AnalysisResult {
  intent: string;
  name: string | null;
  dob: string | null;
  phone: string | null;
  summary: string;
  urgency: "high" | "medium" | "low";
}

const INTENT_LABELS: Record<string, string> = {
  appointment_booking: "📅 Appointment Booking",
  prescription_refill: "💊 Prescription Refill",
  billing_question: "💳 Billing Question",
  urgent_medical_issue: "🚨 Urgent Medical Issue",
  general_inquiry: "💬 General Inquiry",
};

const URGENCY_STYLES: Record<string, string> = {
  high: "bg-red-100 text-red-800 border border-red-300",
  medium: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  low: "bg-green-100 text-green-800 border border-green-300",
};

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyze = async () => {
    if (!transcript.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });

      if (!response.ok) throw new Error("Failed to analyze transcript");
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
      <main className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              🏥 Clinic Phone Assistant
            </h1>
            <p className="text-gray-500">
              Paste a call transcript below to extract structured patient
              information
            </p>
          </div>

          {/* Example buttons */}
          <div className="mb-4">
            <p className="text-sm text-gray-500 mb-2">Try an example:</p>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_TRANSCRIPTS.map((ex) => (
                  <button
                      key={ex.label}
                      onClick={() => {
                        setTranscript(ex.text);
                        setResult(null);
                        setError(null);
                      }}
                      className="text-xs bg-white border border-gray-200 rounded-full px-3 py-1 hover:bg-gray-100 transition"
                  >
                    {ex.label}
                  </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <textarea
              className="w-full h-40 p-4 border border-gray-200 rounded-xl shadow-sm text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-gray-900"
              placeholder="e.g. Hi, this is Sarah Cohen, born 03/12/1988. I need to book an appointment because I've had chest pain for two days. Please call me back at 310-555-2211."
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
          />

          {/* Button */}
          <button
              onClick={analyze}
              disabled={loading || !transcript.trim()}
              className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-semibold py-3 rounded-xl transition"
          >
            {loading ? "Analyzing..." : "Analyze Transcript"}
          </button>

          {/* Error */}
          {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                {error}
              </div>
          )}

          {/* Result */}
          {result && (
              <div className="mt-6 bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-800">
                    Analysis Result
                  </h2>
                  <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${URGENCY_STYLES[result.urgency]}`}
                  >
                {result.urgency.toUpperCase()} URGENCY
              </span>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Intent</span>
                    <span className="font-medium">
                  {INTENT_LABELS[result.intent] || result.intent}
                </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Name</span>
                    <span className="font-medium">{result.name ?? "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Date of Birth</span>
                    <span className="font-medium">{result.dob ?? "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Phone</span>
                    <span className="font-medium">{result.phone ?? "—"}</span>
                  </div>
                  <div className="border-t pt-3">
                    <span className="text-gray-500">Summary</span>
                    <p className="mt-1 font-medium text-gray-800">
                      {result.summary}
                    </p>
                  </div>
                </div>

                {/* Raw JSON */}
                <details className="mt-4">
                  <summary className="text-xs text-gray-400 cursor-pointer hover:text-gray-600">
                    View raw JSON
                  </summary>
                  <pre className="mt-2 bg-gray-50 rounded-lg p-3 text-xs overflow-auto text-gray-700">
                {JSON.stringify(result, null, 2)}
              </pre>
                </details>
              </div>
          )}
        </div>
      </main>
  );
}
