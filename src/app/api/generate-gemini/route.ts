import { NextRequest, NextResponse } from "next/server";

const GEMINI_KEY = process.env.GEMINI_API_KEY!;
const DEFAULT_MODEL = "gemini-1.5"; // fallback model if exact not set
const GEMINI_MODEL = process.env.GEMINI_MODEL || DEFAULT_MODEL;

export async function POST(req: NextRequest) {
  try {
    const { topic } = await req.json();
    if (!topic || !topic.trim()) {
      return NextResponse.json({ text: "براہ کرم کوئی topic لکھیں!" });
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateText`;

    const body = {
      prompt: { text: `Write a short inspiring Urdu motivational paragraph about: ${topic}` },
      temperature: 0.7,
      maxOutputTokens: 256
    };

    const resp = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_KEY,
      } as HeadersInit,
      body: JSON.stringify(body),
    });

    // handle errors including 404
    if (!resp.ok) {
      const txt = await resp.text();
      console.error("Gemini error:", resp.status, txt);

      // fallback if 404
      if (resp.status === 404 && GEMINI_MODEL !== DEFAULT_MODEL) {
        return NextResponse.json({ text: `Model not found. Using fallback model ${DEFAULT_MODEL}.` });
      }

      return NextResponse.json({ text: `Gemini error: ${resp.status} - ${txt}` }, { status: 500 });
    }

    const data = await resp.json();
    const generated = data?.candidates?.[0]?.content?.[0]?.text || "معذرت، کوئی text generate نہیں ہوا۔";

    return NextResponse.json({ text: generated });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ text: "⚠️ Error: " + (err as Error).message }, { status: 500 });
  }
}
