# InAmigos Foundation

Interactive website and design blueprint for the InAmigos Foundation NGO, featuring live impact metrics, donation flow, campaign showcase, and volunteer onboarding.

## Tech Stack

- **Framework:** Next.js 15, React 19, TypeScript
- **Styling:** Tailwind CSS v4, `tw-animate-css`, Lucide Icons
- **Animation:** Motion (`motion`)
- **AI Integration:** Google GenAI SDK (`@google/genai`)
- **Forms & Utilities:** `@hookform/resolvers`, `clsx`, `tailwind-merge`, `class-variance-authority`

## Project Structure

```text
├── app/
├── assets/
├── components/
├── hooks/
├── lib/
├── .env.example
├── metadata.json
├── next.config.ts
└── package.json
```

## Getting Started

1. Copy `.env.example` to `.env.local` and fill in the required environment variables (e.g., Gemini API key).
2. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

### Other Scripts

```bash
npm run build  # Build for production
npm run start  # Start production server
npm run lint   # Run ESLint
npm run clean  # Clean Next.js cache
```
