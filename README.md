Create this README.md.

# RoleProbe
RoleProbe is a simple AI-powered web application that generates thoughtful interview questions for any job role.
Users enter a job title such as:
- Customer Success Manager
- Product Designer
- Frontend Engineer
The app then uses an external AI API to generate 3 role-specific interview questions.
---
## Features
- Simple and responsive UI
- AI-generated interview questions
- Loading state while fetching results
- Error handling for failed API requests
- Reset flow to generate questions for another role
- Secure backend API route for protecting API keys
---
## Tech Stack
- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Groq API (OpenAI-compatible)

Live link: https://roleprobe.vercel.app/
---
## How It Works
1. User enters a job title
2. Frontend sends request to backend API route
3. Backend securely calls AI provider
4. AI generates interview questions
5. Questions are returned and displayed to the user
---
## Environment Variables
Create a `.env.local` file:
```env
GROQ_API_KEY=your_api_key_here
```

Run Locally

npm install
npm run dev

⸻

Future Improvements

* Save question history
* Add question categories
* Support multiple AI providers
* Add copy/share functionality
* Improve prompt engineering

⸻

Philosophy

This project focuses on clarity, simplicity, and functionality over unnecessary complexity.

The goal was to build a small but complete AI-powered product with readable code and thoughtful UX decisions.