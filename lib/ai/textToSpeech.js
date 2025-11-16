import fs from "fs/promises";
import path from "path";
import { v4 as uuidv4 } from "uuid";

// Because `@google-cloud/text-to-speech` depends on credentials, we provide a
// fallback for local development when credentials are not configured.
let TextToSpeechClient;
try {
   // only import the library server-side when available
   TextToSpeechClient = require("@google-cloud/text-to-speech").TextToSpeechClient;
} catch (err) {
   TextToSpeechClient = null;
}

export async function convertTextToMp3(
   script,
   voice = { languageCode: "en-US", name: "en-US-Neural2-J", ssmlGender: "FEMALE" }
) {
   // If the client isn't available, return a stub path and base64 sample
   if (!TextToSpeechClient || !process.env.GOOGLE_APPLICATION_CREDENTIALS) {
      return {
         filename: `/audio/mock-${Date.now()}.mp3`,
         base64: null,
         buffer: Buffer.from(""),
      };
   }

   const client = new TextToSpeechClient();
   const request = {
      input: { text: script },
      // Select the language and SSML voice
      voice,
      audioConfig: { audioEncoding: "MP3" },
   };

   const [response] = await client.synthesizeSpeech(request);
   const audioContent = response.audioContent;
   const filename = `/tmp/${uuidv4()}.mp3`;
   await fs.writeFile(filename, audioContent, "binary");
   const buffer = Buffer.from(audioContent, "binary");
   return { filename, buffer, base64: buffer.toString("base64") };
}
