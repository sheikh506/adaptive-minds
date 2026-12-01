import { NextRequest, NextResponse } from "next/server";
import { EdgeTTS } from "node-edge-tts";
import { prepareSpeech } from "@/lib/voice-style";

export const dynamic = "force-dynamic";

// Default natural Western teacher voice
const DEFAULT_VOICE = "en-US-JennyNeural";

// Allowed natural teacher voices
const ALLOWED_VOICES = new Set([
  "en-US-JennyNeural", // US cheerful female teacher
  "en-US-AnaNeural",   // US playful & gentle companion
  "en-US-AvaNeural",   // US melodic story guide
  "en-US-EmmaNeural",  // US curious STEM explorer
  "en-US-AriaNeural",  // US inspiring female coach
  "en-US-ChristopherNeural", // US encouraging male tutor
  "en-US-GuyNeural",   // US gentle male mentor
  "en-GB-SoniaNeural", // UK gentle female teacher
  "en-GB-MaisieNeural", // UK lively female storyteller
  "en-GB-LibbyNeural", // UK clear articulate narrator
  "en-GB-RyanNeural", // UK supportive male teacher
  "en-AU-NatashaNeural", // AU upbeat female teacher
  "en-CA-ClaraNeural", // CA gentle female guide
]);

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawText = searchParams.get("text") ?? "";
  const requestedVoice = searchParams.get("voice") ?? DEFAULT_VOICE;
  const requestedRate = searchParams.get("rate");
  const requestedPitch = searchParams.get("pitch");

  const text = prepareSpeech(rawText);
  if (!text || text.length === 0) {
    return new NextResponse("Text parameter required", { status: 400 });
  }

  // Safety length limit (600 chars)
  const clipped = text.slice(0, 600);
  const voice = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : DEFAULT_VOICE;

  try {
    const rate = requestedRate ? requestedRate : "-3%";
    const pitch = requestedPitch ? requestedPitch : "+0Hz";

    const tts = new EdgeTTS({
      voice,
      lang: voice.startsWith("en-US") ? "en-US" : voice.startsWith("en-AU") ? "en-AU" : voice.startsWith("en-CA") ? "en-CA" : "en-GB",
      outputFormat: "audio-24khz-96kbitrate-mono-mp3",
      saveSubtitles: false,
      rate,
      pitch,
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
