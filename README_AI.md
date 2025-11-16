# AI and Cloud Integrations

This project includes integration with Google AI (Gemini), Google Cloud Text-to-Speech, and Firebase Storage. The `app/api/generate` route is the primary endpoint that runs the workflow:

- Generate script & image prompt with Gemini
- Convert script to audio using Google Cloud TTS
- Create SRT captions from the script
- Generate images using Gemini image API
- Upload artifacts to Firebase Storage

Environment variables (set locally in `.env.local`):

- `GOOGLE_API_KEY` - API key for Google Generative AI (Gemini), or set GOOGLE_APPLICATION_CREDENTIALS and service account
- `GOOGLE_APPLICATION_CREDENTIALS` - path to service account credentials for Google Cloud and Firebase
- `FIREBASE_STORAGE_BUCKET` - the bucket name to upload images and audio to
- `FIREBASE_SERVICE_ACCOUNT_KEY_JSON` - optional JSON credentials string for Firebase

Database:

- The project uses Drizzle ORM. To persist asset metadata and status we added an `assets` table in `config/schema.js`. Use `npm run db:push` to push the new schema to your database after setting `DATABASE_URL`.

API routes for monitoring status:

- `POST /api/generate` creates an asset record and returns `assetId`. This is used to start a generation lifecycle.
- `POST /api/assets/process` processes the asset, updates its statuses, and uploads artifacts.
- `GET /api/assets/:id` returns the current state of the asset and can be polled from the UI to show progress.

Progress UI:

- The Create page at `/dashboard/create-new` now shows step-by-step progress when generating an asset. It polls the `GET /api/assets/:id` route and updates the stepper until the asset status reaches `completed`.

Security and cost considerations:

- These APIs are billable. Keep your keys secret.
- Use Cloud IAM with limited permissions for production.

This README contains a minimal integration. For production, you should use revalidation, queue processing, streaming generation and feature flags.

Recommended docs used:

- Gemini / Generative API: https://ai.google.dev/gemini-api/docs
- Google AI SDK / examples: https://ai-sdk.dev/
