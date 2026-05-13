import OpenAI from "openai"
import { NextResponse } from "next/server"

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { jobTitle } = body

    if (!jobTitle) {
      return NextResponse.json(
        { error: "Job title is required" },
        { status: 400 }
      )
    }

    const prompt = `
Generate exactly 3 thoughtful interview questions for the role: "${jobTitle}".

Rules:
- Make the questions specific to the role
- Avoid generic questions
- Focus on communication, collaboration, decision-making, and real work situations
- Return only a numbered list of 3 questions
`

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    })

    return NextResponse.json({
      questions: completion.choices[0].message.content,
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: "Failed to generate interview questions" },
      { status: 500 }
    )
  }
}