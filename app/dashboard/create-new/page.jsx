"use client";
import React, { useMemo, useState } from "react";
import SelectTopics from "./_components/SelectTopics";
import SelectStyle from "./_components/SelectStyle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";

const toneOptions = ["Upbeat", "Calm", "Inspiring", "Energetic", "Playful"];

const moodPresets = [
   {
      id: "realistic",
      label: "Realistic",
      description: "Soft lighting, cinematic depth, grounded color palette.",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
   },
   {
      id: "cartoon",
      label: "Cartoon",
      description: "Bold outlines, playful characters, saturated palettes.",
      image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80",
   },
   {
      id: "aesthetic",
      label: "Aesthetic",
      description: "Dreamy highlights, soft gradients, pastel-friendly vibe.",
      image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80",
   },
   {
      id: "futuristic",
      label: "Futuristic",
      description: "Neon tones, wireframe overlays, sleek motion cues.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
   },
];

export default function CreateNew() {
   const [formData, setFormData] = useState({
      title: "",
      description: "",
      tone: toneOptions[0],
      topic: "",
      customTopic: "",
      style: "",
      mood: moodPresets[0].id,
      duration: "15s",
   });
   const [status, setStatus] = useState("");

   const updateField = (field, value) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
   };

   const finalTopic = useMemo(
      () => (formData.topic === "Custom" ? formData.customTopic : formData.topic),
      [formData.customTopic, formData.topic]
   );

   const finalStyle = formData.style;

   const moodSelection = moodPresets.find((mood) => mood.id === formData.mood);

   const payload = {
      title: formData.title,
      description: formData.description,
      tone: formData.tone,
      topic: finalTopic,
      style: finalStyle,
      mood: formData.mood,
      duration: formData.duration,
   };

   const handleSubmit = (event) => {
      event.preventDefault();
      console.log("Prepared prompt", payload);
      setStatus("Draft saved locally — ready for AI generation!");
      // Trigger generation call
      onGenerate(payload);
   };

   const [generating, setGenerating] = useState(false);
   const [preview, setPreview] = useState(null);
   const steps = [
      "queued",
      "generating_script",
      "script_generated",
      "converting_tts",
      "audio_uploaded",
      "generating_captions",
      "captions_generated",
      "generating_image",
      "image_generated",
      "completed",
   ];

   function statusIndex(status) {
      const idx = steps.indexOf(status);
      return idx === -1 ? 0 : idx;
   }

   async function onGenerate(payload) {
      setGenerating(true);
      setPreview(null);
      setStatus("Queued — creating asset...");
      try {
         // 1. Create asset record
         const createRes = await fetch("/api/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
         });
         const createJson = await createRes.json();
         if (!createRes.ok || !createJson?.assetId) {
            setStatus(`Error creating asset: ${createJson?.error || createRes.statusText}`);
            setGenerating(false);
            return;
         }

         const assetId = createJson.assetId;
         setStatus("Asset created — starting generation...");

         // Start polling the asset for status updates
         const poll = setInterval(async () => {
            try {
               const st = await fetch(`/api/assets/${assetId}`);
               const sjson = await st.json();
               setStatus(sjson.status || "processing");
               setPreview(sjson);
            } catch (err) {
               console.error(err);
            }
         }, 1100);

         // 2. Fire off processing; it will update the record as it progresses
         const processRes = await fetch("/api/assets/process", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ assetId }),
         });
         const processJson = await processRes.json();

         if (!processRes.ok) {
            setStatus(`Generation failed: ${processJson?.error || processRes.statusText}`);
         } else {
            setStatus("Generation completed — preview ready.");
         }

         // fetch final asset and show
         const final = await (await fetch(`/api/assets/${assetId}`)).json();
         setPreview(final);
         clearInterval(poll);
      } catch (err) {
         console.error(err);
         setStatus(err.message);
      } finally {
         setGenerating(false);
      }
   }

   return (
      <div className="pb-12">
         <header className="max-w-6xl mx-auto px-6 pt-6">
            <h1 className="text-center text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-violet-400">
               Create
            </h1>
         </header>

         <main className="max-w-6xl mx-auto px-6 mt-8">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
               {/* Content section */}
               <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-purple-700">Content</h2>
                  <p className="text-sm text-gray-500">What is the topic of your video?</p>
                  <div className="mt-3">
                     <SelectTopics
                        value={formData.topic}
                        customValue={formData.customTopic}
                        onValueChange={(value) => updateField("topic", value)}
                        onCustomChange={(value) => updateField("customTopic", value)}
                     />
                  </div>
               </section>

               {/* Style section */}
               <section className="mt-8 space-y-4">
                  <h2 className="text-2xl font-bold text-purple-700">Style</h2>
                  <p className="text-sm text-gray-500">Select your video style</p>
                  <div className="mt-6">
                     <SelectStyle
                        value={formData.style}
                        duration={formData.duration}
                        onValueChange={(value) => updateField("style", value)}
                        onDurationChange={(d) => updateField("duration", d)}
                     />
                  </div>
               </section>

               {/* Footer actions */}
               <div className="mt-8 flex items-center justify-between">
                  <div className="text-sm text-gray-600">{status || "No draft saved yet."}</div>
                  <div className="flex items-center gap-3">
                     <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white">
                        Save Draft & Next
                     </Button>
                     <Button
                        type="button"
                        disabled={generating}
                        onClick={() => onGenerate(payload)}
                        className="bg-violet-600 hover:bg-violet-700 text-white"
                     >
                        {generating ? "Generating…" : "Generate AI Assets"}
                     </Button>
                  </div>
               </div>
            </form>

            {preview && (
               <div>
                  <div className="mt-4">
                     <div className="flex items-center gap-2">
                        {steps.map((s, i) => {
                           const active = i <= statusIndex(preview.status);
                           return (
                              <div key={s} className="flex items-center gap-2">
                                 <div
                                    className={`w-3 h-3 rounded-full ${active ? "bg-green-500" : "bg-gray-300"}`}
                                    title={s}
                                 />
                                 <div className={`text-xs ${active ? "text-gray-900" : "text-gray-400"}`}>
                                    {s.replaceAll("_", " ")}
                                 </div>
                                 {i < steps.length - 1 && (
                                    <div
                                       className={`w-6 border-t ${active ? "border-green-500" : "border-gray-200"}`}
                                    />
                                 )}
                              </div>
                           );
                        })}
                     </div>
                  </div>
                  <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                     <h3 className="text-lg font-bold">Preview</h3>
                     <div className="mt-2">
                        <strong>Script:</strong>
                        <pre className="whitespace-pre-wrap">{preview.script}</pre>
                     </div>
                     {preview.audioUrl && (
                        <div className="mt-2">
                           <strong>Audio</strong>
                           <audio src={preview.audioUrl} controls />
                        </div>
                     )}
                  </div>
                  {preview.captionsUrl && (
                     <div className="mt-2">
                        <strong>Captions</strong>
                        <a
                           className="text-blue-600 underline"
                           href={preview.captionsUrl}
                           target="_blank"
                           rel="noreferrer"
                        >
                           Download SRT
                        </a>
                     </div>
                  )}
                  {preview.imageUrl && (
                     <div className="mt-2">
                        <strong>Image</strong>
                        <div className="mt-1">
                           <Image src={preview.imageUrl} width={320} height={180} alt="ai" className="rounded" />
                        </div>
                     </div>
                  )}
               </div>
            )}
         </main>
      </div>
   );
}
