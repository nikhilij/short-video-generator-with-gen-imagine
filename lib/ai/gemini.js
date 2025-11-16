// Server-side wrapper for calling Google's Gemini / Generative AI.
// This is a simple wrapper that prefers the official generative API endpoint
// with an API key stored in environment variables. If you don't provide
// the required env var (GOOGLE_API_KEY) the functions return dummy data to aid
// local development.

const GEMINI_ENDPOINT =
   process.env.GEMINI_API_ENDPOINT ||
   "https://generativelanguage.googleapis.com/v1beta2/models/text-bison-001:generateText";

export async function generateScriptWithGemini(payload) {
   // payload should include title, description, tone, topic, style, mood, duration
   const prompt = `Write a short video script (suitable for ${payload.duration}) for the following specifications:\nTitle: ${payload.title}\nDescription: ${payload.description}\nTopic: ${payload.topic}\nTone: ${payload.tone}\nStyle: ${payload.style}\nMood: ${payload.mood}\n---\nCreate: 1) a short, friendly script that fits the duration\n2) an image generation prompt for visual frames`;

   if (!process.env.GOOGLE_API_KEY) {
      // Return a development stub when API key is missing:
      return {
         script: `This is a mock script for "${payload.title}". Replace with real script after setting GOOGLE_API_KEY.`,
         imagePrompt: `A cinematic shot of ${payload.topic} in style ${payload.style} with ${payload.mood} mood.`,
      };
   }

   // Some Google environments provide a bearer token, others an API key.
   const headers = { "Content-Type": "application/json" };
   let endpoint = GEMINI_ENDPOINT;
   if (process.env.GOOGLE_API_KEY) {
      if (process.env.GOOGLE_API_KEY.startsWith("Bearer ") || process.env.GOOGLE_API_KEY.startsWith("ya29.")) {
         headers.Authorization = process.env.GOOGLE_API_KEY.startsWith("Bearer ")
            ? process.env.GOOGLE_API_KEY
            : `Bearer ${process.env.GOOGLE_API_KEY}`;
      } else {
         // Use key query parameter for API keys
         endpoint = `${endpoint}?key=${encodeURIComponent(process.env.GOOGLE_API_KEY)}`;
      }
   }

   const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
         prompt,
         temperature: 0.7,
         candidate_count: 1,
      }),
   });

   if (!res.ok) {
      throw new Error(`Gemini API error: ${res.status} ${await res.text()}`);
   }

   const json = await res.json();
   // The return shape depends on the model — adapt this to your chosen API.
   // Many Gemini endpoints return `candidates` or `output`. Try a few fields.
   const rawText =
      json.output?.text ||
      json.candidates?.[0]?.output ||
      json.candidates?.[0]?.content ||
      json.choices?.[0]?.message?.content ||
      JSON.stringify(json);

   // We'll try to extract an image prompt if the model follows our template.
   let imagePrompt = "";
   let script = rawText;
   const imageMarker = "image prompt:";
   if (rawText.toLowerCase().includes(imageMarker)) {
      const parts = rawText.split(new RegExp(imageMarker, "i"));
      script = parts[0].trim();
      imagePrompt = parts[1].trim();
   }

   return { script, imagePrompt };
}

export async function generateImageWithGemini(prompt) {
   // Placeholder to call Generative Image APIs. If no key, return stub URL.
   if (!process.env.GOOGLE_API_KEY) {
      return "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80";
   }

   // Gemini image API endpoint (example; your project might use a different path):
   const IMAGE_ENDPOINT =
      process.env.GEMINI_IMAGE_ENDPOINT ||
      "https://generativelanguage.googleapis.com/v1beta2/models/image-bison-001:generateImage";

   const res = await fetch(IMAGE_ENDPOINT, {
      method: "POST",
      headers: {
         Authorization: `Bearer ${process.env.GOOGLE_API_KEY}`,
         "Content-Type": "application/json",
      },
      body: JSON.stringify({
         prompt,
         image_count: 1,
         size: "768x768",
      }),
   });

   if (!res.ok) {
      throw new Error(`Gemini Image API error: ${res.status} ${await res.text()}`);
   }

   const data = await res.json();
   // Attempt to find an image URL in the result
   const url = data?.images?.[0]?.uri || data?.candidates?.[0]?.imageUri || data?.output?.images?.[0]?.uri;
   if (!url) return null;
   return url;
}
