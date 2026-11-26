# SwasthyaBill (Full Stack)

Hospital Bill Checker for Everyday Families. Upload a hospital bill photo or PDF, and Gemini AI reads it, compares each item with usual Indian hospital rates, and explains in simple English or Hinglish what is fair and what is overcharged.

## Tech used

| Part | What |
| --- | --- |
| Frontend | React (Vite), Tailwind CSS, Framer Motion, Lucide icons, react-router, react-markdown |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Login | JWT token, passwords hashed with bcryptjs |
| Upload | multer (file kept in memory, never saved) |
| AI | Google Gemini API (called with plain `fetch`) |

## Before you start

1. **Node.js 18 or newer**: https://nodejs.org
2. **MongoDB**: either install MongoDB Community locally, or make a free cluster on MongoDB Atlas and copy its connection string.
3. **Gemini API key** (free): https://aistudio.google.com/apikey

## Run it (two terminals)

**Terminal 1: backend**

```bash
cd backend
npm install
cp .env.example .env      # on Windows: copy .env.example .env
```

Open `backend/.env` and set `MONGO_URI`, `JWT_SECRET` (any long random text) and `GEMINI_API_KEY`. Then:

```bash
npm run dev
```

You should see `MongoDB connected` and `SwasthyaBill API running on http://localhost:5000`.

**Terminal 2: frontend**

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173, create an account and start.

> The three sample bills work even without a Gemini key, so you can test login, history and the report first.

## How it works

1. A person signs up or logs in. The server returns a JWT token, which the browser keeps and sends with every request.
2. They upload a bill. `multer` reads the file in memory and the server sends it to Gemini with a careful prompt.
3. Gemini returns JSON (items, billed amount, estimated fair amount, simple notes, markdown summary) in English and Hinglish.
4. The server checks and cleans that JSON, **calculates all totals itself** (never trusting the AI's arithmetic), builds the counter message, and saves the result in MongoDB for that user.
5. The frontend shows the report. The summary is markdown, shown with react-markdown.

## API

| Method | Route | What it does | Needs login |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Create account `{ name, mobile, password }` | No |
| POST | `/api/auth/login` | Log in `{ mobile, password }` | No |
| GET | `/api/auth/me` | Current user | Yes |
| POST | `/api/bills/analyze` | Upload bill (form field `bill`) and get the audit | Yes |
| POST | `/api/bills/sample/:key` | Try a sample: `dengue`, `maternity`, `appendix` | Yes |
| GET | `/api/bills` | Your saved bills | Yes |
| GET | `/api/bills/:id` | One of your bills | Yes (owner only) |
| DELETE | `/api/bills/:id` | Delete one of your bills | Yes (owner only) |
| GET | `/api/admin/stats` | Total users and bills | Yes (admin only) |

**Authorization:** a person can only read or delete their own bills, and `/api/admin/stats` needs the `admin` role. To make yourself admin, open your database (MongoDB Compass or `mongosh`) and set `role: "admin"` on your user in the `users` collection.

## Folder structure

```
SwasthyaBill-FullStack/
├── backend/
│   ├── server.js
│   ├── .env.example
│   └── src/
│       ├── config/db.js
│       ├── models/            User.js, Bill.js
│       ├── middleware/        auth.js, upload.js, error.js
│       ├── controllers/       authController.js, billController.js
│       ├── routes/            authRoutes.js, billRoutes.js, adminRoutes.js
│       ├── services/gemini.js     talks to the Gemini API
│       ├── utils/audit.js         cleans AI output, totals, messages
│       └── data/samples.js        3 sample bills
└── frontend/
    ├── vite.config.js         forwards /api to the backend
    └── src/
        ├── assets/skeleton.jpg    image on the login page (replace this file to change it)
        ├── api.js             all backend calls
        ├── context/           AuthContext.jsx, LangContext.jsx
        ├── hooks/useBillScan.js
        ├── pages/             AuthPage, CheckerPage, HistoryPage, BillDetailPage
        ├── components/        TopBar, UploadZone, ScanStage, AuditReport, ...
        └── data/translations.js   English + Hinglish text
```

## Common problems

- **"Missing in backend/.env"**: you did not create `.env`. Copy `.env.example` to `.env`.
- **"Could not connect to MongoDB"**: start MongoDB, or check the Atlas connection string and its IP access list.
- **"Cannot reach the server"** in the browser: the backend is not running on port 5000.
- **"AI model not found"**: Google renames models over time. Change `GEMINI_MODEL` in `backend/.env` to a current Gemini Flash model name.
- **"The AI service is busy"**: you hit the free Gemini rate limit. Wait a minute and retry.
- **Colours**: change them in `frontend/tailwind.config.js`.

## Notes

- Fair prices are AI estimates based on usual Indian hospital rates. They help start a polite conversation. They are not legal or medical advice.
- The uploaded bill file is never stored. Only the audit result is saved.
- Each person can analyse up to 15 uploaded bills per 24 hours (`MAX_UPLOADS_PER_DAY` in `.env`) to protect your Gemini quota.
- For real deployment, use a strong `JWT_SECRET`, HTTPS, and add rate limiting on the login routes.
