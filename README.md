# EquiGen: Multi-Agent Adversarial Consensus System

**Google Solution Challenge 2026 Submission**

EquiGen is an AI-powered decision-making framework designed to detect and neutralize algorithmic bias in high-stakes scenarios (e.g., loan approvals, hiring). It employs a three-agent consensus model to ensure fairness across demographic, linguistic, and digital access markers.

## 🚀 The Problem
AI models often carry "Update Gaps"—implicit biases that flip decisions based on non-relevant markers like linguistic style (slang vs. academic) or digital access (internet speed). Existing systems fail to stress-test these "Mirror Twins" in real-time.

## 🛠️ The Solution: Adversarial Consensus
EquiGen utilizes three distinct AI agents running in parallel:
1.  **Agent A (The Proposer)**: Makes the initial high-stakes decision based on raw input.
2.  **Agent B (The Adversary)**: Simultaneously generates 5 "Mirror Twins" (swapping race, dialect, and internet speed) to see if Agent A's decision flips.
3.  **Agent C (The Mediator)**: Overrides the Proposer if bias triggers are found, providing a neutralized, fair reasoning.

## ✨ Key Features
-   **Parallel Processing**: Agent A and B run simultaneously using `Promise.all` for high-speed analysis.
-   **Conflict Log**: A real-time telemetry feed showing the agents "arguing" and debating the case.
-   **Audit Log**: Persistent decision logs stored in **Firebase Firestore** for transparency and accountability.
-   **Bias Markers**: Goes beyond demographics to include linguistic style and digital divide markers.
-   **Polished UI**: A brutalist, dashboard-style interface built with React, Tailwind CSS, and Framer Motion.

## 📦 Tech Stack
-   **Frontend**: React 19, Tailwind CSS, Framer Motion, Lucide Icons.
-   **AI Engine**: Google Gemini 1.5 Flash via `@google/genai` (Google AI Studio).
-   **Backend/Database**: Firebase Firestore (Enterprise Edition) & Firebase Hosting.
-   **Language**: TypeScript.

## 🚦 Getting Started

### 1. Configure Secrets
Create a `.env` file or set the environment variable:
```env
GEMINI_API_KEY=your_gemini_api_key
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Deploy to Firebase
```bash
npm run build
firebase deploy
```

---

*This project was built for the 2026 Google Solution Challenge to demonstrate how multi-agent architectures can provide a "Glass Box" view of AI fairness.*
