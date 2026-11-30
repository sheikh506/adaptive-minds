import { NextRequest, NextResponse } from "next/server";
import { EdgeTTS } from "node-edge-tts";
import { prepareSpeech } from "@/lib/voice-style";

export const dynamic = "force-dynamic";

// Default natural Western teacher voice
const DEFAULT_VOICE = "en-GB-SoniaNeural";

// Allowed natural teacher voices
const ALLOWED_VOICES = new Set([
  "en-GB-SoniaNeural", // UK soft female teacher
  "en-GB-MaisieNeural", // UK friendly female
  "en-US-JennyNeural", // US warm articulate female teacher
  "en-US-AriaNeural",  // US natural female educator
  "en-AU-NatashaNeural", // AU friendly female teacher
]);

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawText = searchParams.get("text") ?? "";
  const requestedVoice = searchParams.get("voice") ?? DEFAULT_VOICE;

  const text = prepareSpeech(rawText);
  if (!text || text.length === 0) {
    return new NextResponse("Text parameter required", { status: 400 });
  }

  // Safety length limit (500 chars)
  const clipped = text.slice(0, 500);
  const voice = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : DEFAULT_VOICE;

  try {
    const tts = new EdgeTTS({
      voice,
      lang: voice.startsWith("en-US") ? "en-US" : voice.startsWith("en-AU") ? "en-AU" : "en-GB",
      outputFormat: "audio-24khz-48kbitrate-mono-mp3",
      saveSubtitles: false,
      rate: "-4%", // Gentle, unhurried teacher cadence
      pitch: "+0Hz", // Grounded natural warm tone
      timeout: 8000,
    });

    const chunks: Buffer[] = [];
    for await (const chunk of tts.streamAudio(clipped)) {
      if (Buffer.isBuffer(chunk)) {
        chunks.push(chunk);
      }
    }

    if (chunks.length === 0) {
      return new NextResponse("Audio generation returned empty", { status: 500 });
    }

    const audioBuffer = Buffer.concat(chunks);

    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": audioBuffer.length.toString(),
        "Cache-Control": "public, max-age=604800, s-maxage=604800, stale-while-revalidate=86400, immutable",
      },
    });
  } catch (error) {
    console.error("[TTS Error]:", error);
    return new NextResponse("TTS generation failed", { status: 500 });
  }
}
