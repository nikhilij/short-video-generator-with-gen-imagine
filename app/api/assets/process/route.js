import { NextResponse } from "next/server";
import { getAsset, updateAsset } from "../../../../lib/db/assets";
import { generateScriptWithGemini, generateImageWithGemini } from "../../../../lib/ai/gemini";
import { convertTextToMp3 } from "../../../../lib/ai/textToSpeech";
import { generateSRTFromText } from "../../../../lib/ai/srt";
import { uploadToFirebase, initFirebase } from "../../../../lib/storage/firebaseAdmin";

initFirebase();

export async function POST(req) {
   const body = await req.json();
   try {
      const { assetId } = body;
      if (!assetId) return NextResponse.json({ error: "assetId required" }, { status: 400 });

      const asset = await getAsset(assetId);
      if (!asset) return NextResponse.json({ error: "Asset not found" }, { status: 404 });

      // 1. Generate script
      await updateAsset(assetId, { status: "generating_script" });
      const { script, imagePrompt } = await generateScriptWithGemini(asset);
      await updateAsset(assetId, { script, imagePrompt, status: "script_generated" });

      // 2. Generate audio
      await updateAsset(assetId, { status: "converting_tts" });
      const mp3 = await convertTextToMp3(script);
      let mp3Url = null;
      if (mp3 && mp3.buffer && process.env.FIREBASE_STORAGE_BUCKET) {
         const filename = `audio/${assetId}/${Date.now()}.mp3`;
         mp3Url = await uploadToFirebase(filename, mp3.buffer, "audio/mpeg");
         await updateAsset(assetId, { audioUrl: mp3Url, status: "audio_uploaded" });
      }

      // 3. Captions
      await updateAsset(assetId, { status: "generating_captions" });
      const srt = generateSRTFromText(script, parseInt(asset.duration, 10) || 15);
      let srtUrl = null;
      if (srt && process.env.FIREBASE_STORAGE_BUCKET) {
         srtUrl = await uploadToFirebase(`captions/${assetId}/${Date.now()}.srt`, Buffer.from(srt), "text/plain");
         await updateAsset(assetId, { captionsUrl: srtUrl, status: "captions_generated" });
      }

      // 4. Image generation
      let imageUrl = null;
      if (imagePrompt) {
         await updateAsset(assetId, { status: "generating_image" });
         imageUrl = await generateImageWithGemini(imagePrompt);
         if (imageUrl && process.env.FIREBASE_STORAGE_BUCKET) {
            const r = await fetch(imageUrl);
            const buf = Buffer.from(await r.arrayBuffer());
            const imageStoreUrl = await uploadToFirebase(`images/${assetId}/${Date.now()}.jpg`, buf, "image/jpeg");
            await updateAsset(assetId, { imageUrl: imageStoreUrl || imageUrl, status: "image_generated" });
         } else {
            await updateAsset(assetId, { imageUrl, status: "image_generated" });
         }
      }

      await updateAsset(assetId, { status: "completed" });

      return NextResponse.json({ ok: true });
   } catch (err) {
      console.error(err);
      await updateAsset(body.assetId, { status: "error", script: String(err?.message || err) });
      return NextResponse.json({ error: err.message }, { status: 500 });
   }
}
