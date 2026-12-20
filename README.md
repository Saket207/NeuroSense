<div align="center">

<img src="public/logo.jpeg" alt="NeuroSense logo" width="110">

# NeuroSense (न्यूरोसेंस)

**Spot memory changes early and kindly, in your own language.**

A voice-first memory screening app for older people in India.<br>
The elder only talks. No reading, no writing, no maths questions.

Built by **Team BioByte** for the **BioForge Hackathon**

![React 19](https://img.shields.io/badge/React-19-200110?logo=react)
![Vite 8](https://img.shields.io/badge/Vite-8-200110?logo=vite)
![FastAPI](https://img.shields.io/badge/FastAPI-Python-200110?logo=fastapi)
![PyTorch](https://img.shields.io/badge/PyTorch-model-200110?logo=pytorch)
![PennyLane](https://img.shields.io/badge/PennyLane-8_qubits-200110)
![Supabase](https://img.shields.io/badge/Supabase-database-200110?logo=supabase)
![Android](https://img.shields.io/badge/Android-Capacitor-200110?logo=android)

</div>

> [!IMPORTANT]
> NeuroSense is a student prototype. It is a **screening aid, not a diagnosis**, and it has not been tested in a clinic. Always ask a doctor.

## Watch the demo

<a href="https://cdn.jsdelivr.net/gh/Saket207/NeuroSense@a56f963488fab4553b263157abf0a4bac6a5ef6a/docs/demo.mp4">
  <img src="docs/screenshots/demo-poster.jpg" alt="Play the NeuroSense demo video" width="100%">
</a>

<p align="center"><b>Click the picture to play.</b> 4 minutes, with voice and captions. You can also <a href="docs/demo.mp4">open the file on GitHub</a>.</p>

## Contents

[The problem](#the-problem) ·
[What it does](#what-it-does) ·
[Screenshots](#screenshots) ·
[How it works](#how-it-works) ·
[The two checks](#the-two-checks) ·
[Model results](#model-results) ·
[What is real and what is demo](#what-is-real-and-what-is-demo) ·
[Run it](#run-it-on-your-computer) ·
[Demo Studio](#demo-studio) ·
[API](#api) ·
[Folders](#folders) ·
[Tests](#tests) ·
[Deploy](#deploy) ·
[Privacy](#privacy-and-safety) ·
[Next steps](#next-steps)

## The problem

Many memory tests ask an older person to subtract numbers, read a page or copy a drawing. Someone who had little schooling can do badly on these tests even when their memory is fine. The test also feels like an exam, and that makes people nervous.

NeuroSense asks different things:

| Usual test | NeuroSense |
|---|---|
| "Take 7 away from 100, and keep going" | "What is the name of your daughter?" |
| Needs reading and writing | The question is spoken, and the answer is spoken |
| Same questions for everyone | Questions come from the person's own life, checked by the family |
| One score, no reason given | A score with the reasons, the doubts and a summary for the doctor |

## What it does

**For the elder**

- **Voice check:** describe one picture aloud. The app looks at how the person speaks.
- **Family Life Memory Check:** answer spoken questions about your own life, with gentle hints.
- **Daily check-in:** about one minute a day. It compares you with your own earlier days, never with other people.
- **Four short games:** Logic Puzzle, Memory Treasure, Selective Attention and Speed Visualisation.
- **Story Mode:** childhood, music and daily routine memories, told as small chapters.

**For the family**

- A caretaker sign-in with a 4-digit PIN, separate from the elder's calm screen.
- A five-step setup where the family adds life facts and answers questions about daily life.
- Medicines, appointments and several family members on one phone.
- A WhatsApp button that opens a ready-made message with the login details.

**For the doctor**

- A Doctor View, opened with the family PIN, so the elder does not see medical words by accident.
- A patient list, past results, charts, notes and a report that can be printed.

**For places with weak internet**

- Results are saved on the device first (IndexedDB) and sent to the cloud when the network is back. The voice analysis itself needs the backend.

## Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/app-home.jpg" width="250" alt="Home screen with the wellness index"><br><b>Home</b><br>Both checks in one place</td>
    <td align="center"><img src="docs/screenshots/app-voice.jpg" width="250" alt="Voice check with the picture to describe"><br><b>Voice check</b><br>Describe the picture aloud</td>
    <td align="center"><img src="docs/screenshots/app-report.jpg" width="250" alt="Detailed clinical report"><br><b>Report</b><br>The score with its reasons</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/app-progress.jpg" width="250" alt="Progress charts"><br><b>Progress</b><br>Three views (sample numbers)</td>
    <td align="center"><img src="docs/screenshots/app-game.jpg" width="250" alt="Speed Visualisation game"><br><b>Games</b><br>Every tap is timed</td>
    <td align="center"><img src="docs/screenshots/app-doctor.jpg" width="250" alt="Doctor patient list"><br><b>Doctor View</b><br>Opened with the family PIN</td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/life-memory-question.jpg" width="49%" alt="A question in the Life Memory Check">
  <img src="docs/screenshots/website.jpg" width="49%" alt="The NeuroSense website">
</p>

All names and results in these pictures are made-up demo data.

## How it works

```mermaid
flowchart TD
    A["Web app<br>React 19 + Vite"] --> D
    B["Android app<br>Capacitor"] --> D
    A --- L[("On the device<br>IndexedDB")]
    D["FastAPI backend"] --> V & M
    subgraph V["Voice check"]
        direction TB
        V1["Faster-Whisper<br>speech to text"] --> V2["22 voice and<br>language values"]
        V2 --> V3["Hybrid model<br>PyTorch + 8 qubits"]
        V3 --> V4["Run 30 times<br>to measure doubt"]
    end
    subgraph M["Life Memory Check"]
        direction TB
        M1["Match the answer<br>with the family's fact"] --> M2["Full or part marks<br>depending on hints"]
        M2 --> M3["Mix with family report,<br>naming and speech"]
    end
    V --> R["Report for the family and doctor"]
    M --> R
    R --> S[("Supabase<br>database and files")]
```

A voice check runs as a background job, so a slow phone does not time out:

1. The app sends the recording to `POST /api/screenings` and gets a job id at once.
2. The backend changes the speech to text, works out the values and runs the model.
3. The app follows the progress with Supabase Realtime. If that is not set up, it asks `GET /api/screenings/{id}` instead.

**Tech used**

| Part | Tools |
|---|---|
| Web app | React 19, TypeScript, Vite 8, Tailwind CSS 4, Framer Motion, Three.js, Recharts |
| Backend | FastAPI, Uvicorn, PyAV, NumPy, SciPy |
| Speech and language | Faster-Whisper, spaCy |
| Model | PyTorch, PennyLane, scikit-learn |
| Data | Supabase (Postgres, Storage, Realtime), IndexedDB |
| Phone | Capacitor for Android, plus a separate Flutter app in `mobile/` |
| Hosting | Vercel config for the web app, Docker for Render |

## The two checks

### 1. Voice check

The elder describes the "Cookie Theft" picture, a scene often used in speech tests. The app first checks that the room is quiet.

From the recording, the backend builds **22 values**:

| Group | Count | Examples |
|---|---|---|
| Sound | 7 | pitch change, pause length, speaking speed |
| Grammar | 9 | nouns compared with verbs, number of pronouns |
| Meaning | 6 | how many things in the picture were mentioned |

The model then reads them:

```mermaid
flowchart LR
    A["22 values"] --> B["Encoder<br>22 → 16 → 8"] --> C["8-qubit circuit<br>AngleEmbedding (Y)<br>3 entangling layers"] --> D["Decoder"] --> E["Probability<br>+ doubt"]
```

The quantum part runs on a **simulator** (PennyLane on a normal computer), not on a real quantum machine.

The app has rules that stop it from sounding too sure:

- Fewer than 15 words or 10 seconds of speech: no score, only "please speak more".
- The model runs 30 times with dropout, and the spread is shown as the doubt.
- Values far outside the training data are held at the edge (±3σ) and listed in the report.
- If there is no reference data for a language, the risk level is **not shown**. Today only English has a reference, and it is a first version.

### 2. Family Life Memory Check

The family adds facts such as a hometown, children's names or a recent trip. The app then asks about them aloud.

| How the elder remembers | Marks |
|---|---|
| Without help | 1.00 (0.60 if partly right) |
| After a family hint | 0.50 |
| By choosing from a list | 0.25 |
| Not remembered | 0.00 |

The matching accepts other spellings, sound-alike names and small number mistakes (for example, a year that is off by two). Questions on **recent events count 1.5 times**, because new memories often fade before old ones.

These parts make the **Cognitive Stability Index (CSI)**, from 0 to 100:

| Part | Weight |
|---|---|
| Life memory | 40% |
| What the family sees every day | 30% |
| Naming pictures | 20% |
| Speech sounds | 10% |

| CSI | Meaning |
|---|---|
| 75 and above | No concerning signs found in this screening |
| 55 to 74 | Signs worth a clinical check |
| Below 55 | Clear signs needing clinical evaluation |

Three more rules:

- For people with under 5 years of schooling, the limits move down to 70 and 50.
- If the family reports a danger, such as a gas stove left on, the result is never green.
- If the confidence is below 50%, the answer is "inconclusive, please test again".

These are the backend's rules. The app looks for the backend at `localhost:8001`. If no answer comes back in time, the app uses a **simpler match and a simpler score**, so the test can still be finished offline.

We chose these weights and limits ourselves. Doctors have not approved them yet. They are all in [`backend/scoring_config.json`](backend/scoring_config.json).

## Model results

We trained the voice model on 156 recordings. Three speech-to-text tools wrote out each one, which gives 468 rows. Half are people with Alzheimer's and half are not.

There are two ways to test it, and they give different numbers:

| Test | Accuracy | ROC-AUC | Can you trust it? |
|---|---|---|---|
| Random split, 94 rows | 88.3% | 0.943 | Too hopeful. The same recording can be in both training and test |
| **Split by person, 5 runs** | **79.6%** | **0.876** | **Yes. The model never saw the test people** |

**So the fair number is about 80%.** We also compared it with common models on the same fair test:

| Model | Accuracy | ROC-AUC |
|---|---|---|
| **Quantum hybrid (ours)** | 79.6% | 0.876 |
| Logistic Regression | 80.4% | 0.871 |
| SVM | 80.0% | 0.880 |
| Random Forest | 79.6% | 0.887 |
| XGBoost | 79.4% | 0.873 |

All five are about equal. On this small data set, the quantum layer does not beat the normal models. We built it to learn and to test the idea.

**Known limits**

- The training speech was **Chinese**. We correct for English, but the live app has not been tested on a labelled group of Indian speakers.
- The training data came with ready-made values. Our code works out the same 22 values in its own way, so they may not match exactly.
- 6 of the 22 values cannot be read from live audio yet. They stay at the middle value and are left out of the explanation.

Full details: [model audit](docs/MODEL_PROVENANCE_AUDIT.md) · [all test numbers](docs/benchmark_results.json) · [training notebook](final.ipynb)

## What is real and what is demo

| Part | Status |
|---|---|
| Speech to text, 22 values, model result | Real, worked out from the recording |
| Life memory matching and CSI score | Real, worked out from the answers (a simpler version when the backend is off) |
| Daily check-in, games, saving on the device | Real |
| Patients in Doctor View | Made-up sample cases |
| Numbers and charts in the Progress tab | Fixed sample numbers. Connecting them to real results is a next step |
| ABHA health card and QR code | Sample only. It is not connected to the government ABHA system |
| WhatsApp | Opens WhatsApp with a ready message. The user presses send |
| People in website photos | AI-generated ([image credits](docs/IMAGE_CREDITS.md)) |

**Languages:** website, questions and voice prompts are written for **English, Hindi and Kannada**. Tamil, Telugu, Malayalam, Bengali and Marathi are listed in the code but are not fully translated.

## Run it on your computer

You need **Node.js 22**, **pnpm 10**, **Python 3.11** and [**Git LFS**](https://git-lfs.com) (the trained model is stored with it).

### 1. Get the code

```bash
git lfs install
git clone https://github.com/Saket207/NeuroSense.git
cd NeuroSense
```

### 2. Start the website

```bash
npm install -g pnpm@10
pnpm install
pnpm dev
```

Open **http://localhost:8443**. The website, the games and a simple Life Memory Check work without the backend. The voice check needs it.

### 3. Start the backend

Open a second terminal:

```bash
cd backend
python -m venv .venv

.venv\Scripts\activate          # Windows
source .venv/bin/activate       # macOS or Linux

pip install -r requirements.txt
python main.py
```

The backend runs on **http://localhost:8001**. See every endpoint at http://localhost:8001/docs. The first start is slow because it downloads the speech model.

### 4. Add Supabase (optional)

Without Supabase, the app keeps its data on your device. To use the cloud:

1. Make a free project at [supabase.com](https://supabase.com).
2. Read the [privacy note](#privacy-and-safety) first, then run [`backend/database/supabase_schema.sql`](backend/database/supabase_schema.sql) in the SQL editor.
3. Copy `.env.example` to `.env`, and `backend/.env.example` to `backend/.env`, and fill in your keys.

| File | Setting | Use |
|---|---|---|
| `.env` | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | Public values for the web app |
| `.env` | `VITE_API_BASE_URL` | Backend address, if it is not on your computer |
| `backend/.env` | `SUPABASE_URL`, `SUPABASE_ANON_KEY` | Your project |
| `backend/.env` | `SUPABASE_SERVICE_ROLE_KEY` | **Secret.** Never put it in a `VITE_` setting |
| `backend/.env` | `NEUROSENSE_WHISPER_MODEL` | `tiny` is light, `base` is more accurate |
| `backend/.env` | `ALLOWED_ORIGINS` | Websites that may call the backend |

### 5. Make the Android app (optional)

```bash
pnpm build
pnpm exec cap sync android
pnpm exec cap open android
```

This opens Android Studio. GitHub can also build the APK: go to **Actions → Build & Release Android APK → Run workflow**.

## Demo Studio

Open **http://localhost:8443/?demo=1** to try everything with made-up people.

- **9 people** in three languages: Savitri, David and Eleanor (English), Ramesh, Abdul and Kavita (Hindi), Lakshmi, Kamala and Narayan (Kannada).
- **Autofill Everything** completes the five-step family setup.
- **Three ways to answer:** demo audio, your own file or the microphone.
- **Pipeline Inspector** shows each step: the text, the match, the marks and the final sum.
- **What-If panel** shows how noise, schooling or a safety problem changes the result.

The demo only fills in the answers. The normal code works out the scores.

## API

| Method | Path | What it does |
|---|---|---|
| `GET` | `/api/health` | Is the backend running? |
| `POST` | `/api/screenings` | Send a recording and start a voice check |
| `GET` | `/api/screenings/{recording_id}` | Progress and result |
| `POST` | `/api/analyze-audio` | Same check, but waits for the answer |
| `POST` | `/api/match-life-memory` | Compare one answer with a family fact |
| `POST` | `/api/compute-life-memory-score` | Life memory score |
| `POST` | `/api/compute-informant-score` | Family report score |
| `POST` | `/api/score-screening` | Final CSI score |
| `GET` | `/api/languages` | Languages and voice prompts |
| `GET` | `/api/model-info` | Model details |
| `GET` | `/api/scoring-config-hash` | Fingerprint of the scoring rules |

The sign-in and patient endpoints are in [`backend/main.py`](backend/main.py).

## Folders

```text
NeuroSense/
├── src/                      Web app
│   ├── homepage/             Public website
│   ├── components/
│   │   ├── alois/            Phone screens: home, progress, profile, medicines
│   │   ├── lifeMemory/       Life Memory Check
│   │   ├── familySetup/      Five-step family setup
│   │   ├── cognitiveGames/   Four games
│   │   └── doctor/           Doctor View
│   ├── demo/                 Demo Studio
│   └── services/             Storage, recording, languages, API calls
├── backend/
│   ├── main.py               API
│   ├── screening_engine.py   Voice check from start to end
│   ├── life_memory_matcher.py   Answer matching
│   ├── unified_scorer.py     CSI score
│   ├── explainability.py     Why the model gave this result
│   ├── language_calibration.py  Correction for each language
│   ├── models/               Trained model and its test results
│   ├── database/             Supabase SQL
│   └── tests/
├── android/                  Android app (Capacitor)
├── mobile/                   Separate Flutter app (older version)
├── demo/                     Demo people and their audio
├── docs/                     Audit, design notes, screenshots, video
└── final.ipynb               Training notebook
```

## Tests

```bash
npx tsc --noEmit        # check types
pnpm build              # build the website

# from the main folder, with the backend environment active
python backend/tests/test_life_memory_matcher.py
python backend/tests/test_unified_scorer.py
python backend/tests/test_demo_isolation.py
```

| Test | What it checks |
|---|---|
| Life memory matcher | More than 140 answers in English, Hindi and Kannada |
| Unified scorer | Weights, safety rule, schooling rule, low confidence, disclaimer |
| Demo isolation | The scoring code knows nothing about the demo people |

More scripts for the model, the voice values and the job queue are in `backend/test_*.py`.

## Deploy

- **Website:** import the repository in Vercel. [`vercel.json`](vercel.json) sends `/api/*` to the backend, so change the backend address there to your own.
- **Backend:** make a Docker web service on Render with [`backend/Dockerfile`](backend/Dockerfile). Use `/api/health` as the health check. See the [backend guide](backend/README.md).
- **Database:** Supabase, with the SQL file from the setup above.

## Privacy and safety

Voice recordings are personal health data, so please read this before you use real people's voices.

> [!WARNING]
> The SQL file now makes the `neurosense-recordings` storage **public**, which is fine only for demo audio. Before you store any real recording, make it private in Supabase (**Storage → neurosense-recordings → Edit bucket**) and delete the policy "Public Access NeuroSense Recordings".

- Patient tables use Row Level Security, so a signed-in user reads only their own rows.
- The Supabase service key stays on the backend.
- The WhatsApp message contains login details. Send it only to the person it is for.
- The family PIN keeps medical words away from the elder. It is not strong security.

## Next steps

- [ ] Make voice recordings private, with short-lived links
- [ ] Use the same backend address everywhere, so the hosted Life Memory Check gets the full scoring
- [ ] Collect labelled recordings from Indian speakers, with consent
- [ ] Add reference data for Hindi and Kannada
- [ ] Read all 22 values from live audio
- [ ] Fill the Progress tab from saved results
- [ ] Ask doctors to review the weights and limits
- [ ] Finish the other five languages

## More to read

- [Project guide](NEUROSENSE_PROJECT_GUIDE.md)
- [Technical reference](NEUROSENSE_FEATURE_TECHNICAL_REFERENCE.md)
- [Model audit](docs/MODEL_PROVENANCE_AUDIT.md)
- [Demo checks](docs/DEMO_VERIFICATION.md)

Some older documents describe earlier plans. If they differ from this page, trust this page and the code.

## Team

**Team BioByte**, BioForge Hackathon

Maintained by **Saket Kumar** ([@Saket207](https://github.com/Saket207)). Found a problem? Please [open an issue](https://github.com/Saket207/NeuroSense/issues).

---

<p align="center"><sub>NeuroSense is a screening aid made for learning and research. It is not a medical device and does not diagnose any disease. Tiredness, hearing loss, low mood and medicines can change the result. Please talk to a doctor.</sub></p>
