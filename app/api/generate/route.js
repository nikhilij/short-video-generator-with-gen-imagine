import { NextResponse } from "next/server";
import { generateScriptWithGemini, generateImageWithGemini } from "../../../lib/ai/gemini";
import { convertTextToMp3 } from "../../../lib/ai/textToSpeech";
import { uploadToFirebase, initFirebase } from "../../../lib/storage/firebaseAdmin";
import { generateSRTFromText } from "../../../lib/ai/srt";
import { createAsset } from "../../../lib/db/assets";

initFirebase();

export async function POST(req) {
   const body = await req.json();
   try {
      // Create an asset that will be processed; client can poll it for status updates.
      const asset = await createAsset({
         title: body.title || "Untitled",
         description: body.description || null,
         tone: body.tone || null,
         topic: body.topic || null,
         style: body.style || null,
         mood: body.mood || null,
         duration: body.duration || "15s",
         status: "queued",
      });

      return NextResponse.json({ assetId: asset.id });
   } catch (err) {
      console.error(err);
      return NextResponse.json({ error: err.message }, { status: 500 });
   }
}
