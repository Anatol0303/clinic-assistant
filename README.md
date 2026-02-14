# 🏥 Clinic Phone Assistant

An AI-powered web application that analyzes simulated clinic phone call transcripts and extracts structured patient information.

## What it does

- Accepts a phone call transcript as text input
- Identifies caller intent (appointment booking, prescription refill, billing question, urgent medical issue)
- Extracts structured information: name, date of birth, callback number, reason for call
- Outputs clean structured JSON
- Flags urgency level (high / medium / low) based on symptoms

## Tech Stack

- **Next.js 15** (App Router) — full-stack React framework
- **TypeScript** — type safety
- **Tailwind CSS** — styling
- **Anthropic Claude API** (claude-sonnet-4-5) — AI analysis

## How to run locally

1. Clone the repository
2. Install dependencies:
```bash
   npm install
```
3. Create `.env.local` in the root folder:
```
   ANTHROPIC_API_KEY=your_api_key_here
```
4. Run the development server:
```bash
   npm run dev
```
5. Open [http://localhost:3000](http://localhost:3000)

## How I approached the problem

The core of the app is a single API route (`app/api/analyze/route.ts`) that receives a transcript, sends it to Claude with a carefully crafted prompt, and returns structured JSON.

The prompt instructs Claude to:
- Classify the caller's intent into one of 5 categories
- Extract name, DOB, and phone number in standardized formats
- Write a brief summary of the reason for call
- Assign urgency level based on medical keywords (chest pain, difficulty breathing, etc.)

The frontend (`app/page.tsx`) is a simple React component with example transcripts to demonstrate different scenarios.

## AI tools used

- **Claude (claude.ai)** — used throughout the entire development process:
    - Helped design the prompt engineering strategy for structured JSON extraction
    - Generated the initial Next.js project structure and all component code
    - Debugged API integration issues in real time
    - Suggested edge case handling (missing fields returning null, JSON cleanup)
- **Anthropic Claude API** — powers the actual transcript analysis in production

This project was built as a learning exercise in using AI as a development tool, not just as a feature.

## What I would improve with more time

- **Voice input** — integrate Whisper API to accept actual audio files instead of text
- **Multi-turn conversations** — handle transcripts where information is spread across the dialogue
- **Better edge case handling** — callers who don't provide all information, heavy accents in transcription, etc.
- **Authentication** — secure the API route so it can't be called without authorization
- **Database** — store analyzed calls for review by clinic staff
- **API key security** — move to server-side environment variables with proper secret management (currently safe in Next.js API routes, but worth hardening)
- **Testing** — add unit tests for the prompt and edge cases

## Example

**Input:**
> "Hi, this is Sarah Cohen, born 03/12/1988. I need to book an appointment because I've had chest pain for two days. Please call me back at 310-555-2211."

**Output:**
```json
{
  "intent": "urgent_medical_issue",
  "name": "Sarah Cohen",
  "dob": "1988-03-12",
  "phone": "310-555-2211",
  "summary": "Patient reporting chest pain lasting two days and requesting an appointment.",
  "urgency": "high"
}
```