export function generateSRTFromText(text, durationSeconds = 15) {
   // Splits text into sentences, then divides duration accordingly.
   if (!text) return "";

   const sentences = text
      .replace(/\n+/g, " ")
      .split(/(?<=[.!?])\s+/)
      .filter(Boolean)
      .slice(0, 100);

   if (!sentences.length) return "";

   const perSentence = Math.max(1, Math.floor(durationSeconds / sentences.length));

   function formatTime(seconds) {
      const ms = Math.floor((seconds % 1) * 1000);
      const total = Math.floor(seconds);
      const h = Math.floor(total / 3600)
         .toString()
         .padStart(2, "0");
      const m = Math.floor((total % 3600) / 60)
         .toString()
         .padStart(2, "0");
      const s = Math.floor(total % 60)
         .toString()
         .padStart(2, "0");
      const msStr = ms.toString().padStart(3, "0");
      return `${h}:${m}:${s},${msStr}`;
   }

   let srt = "";
   let start = 0;
   for (let i = 0; i < sentences.length; i++) {
      const end = start + perSentence;
      srt += `${i + 1}\n${formatTime(start)} --> ${formatTime(end)}\n${sentences[i].trim()}\n\n`;
      start = end;
   }

   return srt;
}
