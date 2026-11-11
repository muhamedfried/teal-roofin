# Teal Roofing

## Monday.com lead submissions

The free roof-check form posts to the Vercel serverless function at
`/api/submit-lead`. Configure these environment variables in the Vercel project
settings for each deployment environment:

- `MONDAY_API_TOKEN`: a Monday.com API token. Store it as a server-side secret;
  do not add it to frontend code or a committed environment file.
- `MONDAY_BOARD_ID`: the board ID that receives form submissions.

The function creates a board item named after the submitter and fills the
submission date, full name, email, and phone number columns. For local Vite
development, the `/api` serverless function must be provided by the Vercel
development runtime; `npm run dev` alone serves only the frontend.
