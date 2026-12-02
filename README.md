# DocuVault – Secure Document Upload

Virtusa Internship Mini Project (SEC Team 10)

| Folder | What it is |
|---|---|
| `client/` | React (Vite) front end: file input, validation (PDF, PNG/JPG, Word, Excel, TXT), previews, upload progress and error states |
| `server/` | Node.js + Express back end: Multer upload, rate limiting, request size limits, CORS, Helmet security headers |

## Run

Terminal 1 (back end):

```
cd server
npm install
npm run dev
```
Runs at http://localhost:5000

Terminal 2 (front end):

```
cd client
npm install
npm run dev
```
Runs at http://localhost:5173

## Environment files

Create `server/.env`:

```
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

Create `client/.env`:

```
VITE_API_URL=http://localhost:5000/api
```