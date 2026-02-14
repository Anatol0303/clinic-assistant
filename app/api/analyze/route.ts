import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

const client = new Anthropic();

export async function POST(request: Request) {
    const { transcript } = await request.json();

    if (!transcript) {
        return NextResponse.json(
            { error: "Transcript is required" },
            { status: 400 }
        );
    }

    const message = await client.messages.create({
        model: "claude-sonnet-4-5-20250929",
        max_tokens: 1024,
        messages: [
            {
                role: "user",
                content: `You are a medical clinic phone assistant. Analyze this phone call transcript and extract structured information.

Return ONLY a valid JSON object with these fields:
- intent: one of "appointment_booking", "prescription_refill", "billing_question", "urgent_medical_issue", "general_inquiry"
- name: full name of caller (or null if not provided)
- dob: date of birth in YYYY-MM-DD format (or null if not provided)
- phone: callback phone number (or null if not provided)
- summary: brief summary of the reason for call (1-2 sentences)
- urgency: one of "high", "medium", "low"

Use "high" urgency for: chest pain, difficulty breathing, severe pain, stroke symptoms, or any life-threatening situation.
Use "medium" urgency for: concerning symptoms that need attention soon but are not immediately life-threatening.
Use "low" urgency for: routine requests like appointments, prescriptions, billing.

Transcript:
"${transcript}"

Respond with ONLY the JSON object, no explanation, no markdown.`,
            },
        ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
        return NextResponse.json({ error: "Unexpected response" }, { status: 500 });
    }

    const cleaned = content.text.replace(/```json\n?|\n?```/g, "").trim();
    const result = JSON.parse(cleaned);
    return NextResponse.json(result);
}