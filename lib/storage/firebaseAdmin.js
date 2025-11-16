import admin from "firebase-admin";
import { readFileSync } from "fs";

let app;
export function initFirebase() {
   if (admin.apps.length) return admin.apps[0];
   const key = process.env.FIREBASE_SERVICE_ACCOUNT_KEY_JSON;
   if (!key) {
      // if no env var provided, attempt to find GOOGLE_APPLICATION_CREDENTIALS
      const cred = process.env.GOOGLE_APPLICATION_CREDENTIALS;
      if (!cred) {
         console.warn("No Firebase credentials provided; storage upload will be disabled.");
         return null;
      }
   }

   let serviceAccount;
   try {
      if (key) {
         serviceAccount = JSON.parse(key);
      } else if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
         serviceAccount = JSON.parse(readFileSync(process.env.GOOGLE_APPLICATION_CREDENTIALS, { encoding: "utf8" }));
      }
   } catch (err) {
      console.warn("Failed to parse Firebase service account credentials:", err.message);
      return null;
   }

   app = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
   });

   return app;
}

export async function uploadToFirebase(filename, buffer, contentType = "audio/mpeg") {
   const app = initFirebase();
   if (!app) return null;
   const bucket = admin.storage().bucket();
   const file = bucket.file(filename);
   await file.save(buffer, { contentType, resumable: false });
   await file.makePublic();
   return file.publicUrl();
}
