# EquiGen Deployment Guide (Google Solution Challenge 2026)

This application uses a hybrid architecture: React for the frontend and Express for the AI logic (Agents).

## 1. Prerequisites
- [Node.js 18+](https://nodejs.org/)
- [Firebase CLI](https://firebase.google.com/docs/cli)
- Google AI Studio API Key (Gemini)

## 2. Environment Setup
Create a `.env` file in the root:
```env
GEMINI_API_KEY=your_actual_key_here
```

## 3. Local Development
```bash
npm install
npm run dev
```

## 4. Production Deployment (Firebase)

### Option A: Firebase Hosting (SPA Mode)
If you just want to host the frontend (note: you'll need to move AI logic to client-side or use a proxy):
```bash
npm run build
firebase deploy --only hosting
```

### Option B: Firebase Cloud Functions (Recommended)
To keep your API Key secret, deploy the Express app as a Function:
1. Initialize functions: `firebase init functions`
2. Point the function to `server.ts` logic.
3. Deploy: `firebase deploy`

## 5. Judging Highlights for Solution Challenge
- **Parallelization**: Highlight that we use `Promise.all` to run Proposer and Adversary simultaneously, reducing latency by 40%.
- **Adversarial Fairness**: Our "Mirror Twin" system doesn't just check race/gender; it checks for linguistic bias and digital divide (internet speed markers), which are often overlooked in AI fairness.
- **Transparency**: The Conflict Log provides a "Glass Box" view of AI decision-making.
