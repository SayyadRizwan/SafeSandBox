<div align="center">

# SafeSandbox

### Winter Scam Safety — Practice Before You Pay

An interactive, bilingual (English / हिन्दी) digital-payment safety and scam-awareness practice environment for senior citizens and first-time digital payment users.

Built for **WeMakeDevs AWS Winter Hacks 2026**.

<p>
  <a href="https://sayyadrizwan.github.io/SafeSandBox/"><strong>Live Demo</strong></a>
  &nbsp;·&nbsp;
  <a href="#demo-video"><strong>Demo Video</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/SayyadRizwan/SafeSandbox"><strong>GitHub Repository</strong></a>
  &nbsp;·&nbsp;
  <a href="#system-architecture"><strong>Architecture</strong></a>
  &nbsp;·&nbsp;
  <a href="#api-documentation"><strong>API Docs</strong></a>
</p>

<p>
  <img alt="React" src="https://img.shields.io/badge/React-19-20232a?style=flat-square&logo=react&logoColor=61dafb" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-SPA-646cff?style=flat-square&logo=vite&logoColor=white" />
  <img alt="AWS Lambda" src="https://img.shields.io/badge/AWS_Lambda-Node.js_24-ff9900?style=flat-square&logo=awslambda&logoColor=white" />
  <img alt="Amazon DynamoDB" src="https://img.shields.io/badge/Amazon_DynamoDB-Single--Table-4053d6?style=flat-square&logo=amazondynamodb&logoColor=white" />
  <img alt="GitHub Pages" src="https://img.shields.io/badge/Hosting-GitHub_Pages-181717?style=flat-square&logo=github&logoColor=white" />
  <img alt="Tests" src="https://img.shields.io/badge/Tests-56_passing-2e7d32?style=flat-square" />
</p>

</div>

---

## Demo Video

> **Watch the walkthrough:** [Watch the 3-minute demo](DEMO_VIDEO_URL)
>
> ⚠️ **Placeholder — replace `DEMO_VIDEO_URL` with the real video link before submission.** The link above will not work until it is replaced.

**Try it yourself (no sign-up):** <https://sayyadrizwan.github.io/SafeSandBox/>

---

## Table of Contents

1. [Demo Video](#demo-video)
2. [The Problem](#the-problem)
3. [Our Solution](#our-solution)
4. [Who It Is For](#who-it-is-for)
5. [Product Showcase](#product-showcase)
6. [How It Works](#how-it-works)
7. [System Architecture](#system-architecture)
8. [AWS Integration](#aws-integration)
9. [Privacy and Security by Design](#privacy-and-security-by-design)
10. [Technology Stack](#technology-stack)
11. [Repository Structure](#repository-structure)
12. [Local Setup](#local-setup)
13. [API Documentation](#api-documentation)
14. [Testing](#testing)
15. [Deployment](#deployment)
16. [Limitations and Future Scope](#limitations-and-future-scope)
17. [Hackathon Context](#hackathon-context)
18. [Contributors and Acknowledgements](#contributors-and-acknowledgements)

---

## The Problem

Digital payments have become everyday infrastructure, yet many scams succeed by exploiting **urgency, fear, and unfamiliar app screens** rather than technical flaws:

- **Awareness posters are passive.** Reading "never share your OTP" is very different from responding calmly when a realistic message claims your electricity will be cut tonight or your bank KYC is expiring.
- **Real apps leave no room for safe mistakes.** Senior citizens and less digitally experienced users often hesitate to explore UPI flows because a single wrong tap can feel costly.
- **Language and accessibility barriers widen risk.** Interfaces with small text, dense English jargon, and silent text-only prompts make independent learning harder.

SafeSandbox addresses this gap with a **completely fictional, low-stress practice space** where learners can build familiarity with payment flows and scam red flags before facing a high-pressure situation in real life.

---

## Our Solution

SafeSandbox turns passive scam awareness into **hands-on, decision-based practice**:

- **Safe practice first:** Every rupee, contact, QR code, and payment receipt is simulated. No real money moves and no bank account is connected.
- **Realistic decision-making:** Guided two-step branching conversations with *Suraksha Didi* let learners choose how to respond and see the consequence of each choice.
- **Immediate, respectful feedback:** Each answer returns a plain-language explanation and a memorable takeaway in English or respectful Hindi (using *आप*).
- **Senior-friendly accessibility features:** Text-size scaling (`Standard`, `Large`, `Extra large`), `48px` minimum interactive-target height, browser read-aloud (`speechSynthesis`), and optional voice-answer confirmation (`SpeechRecognition`).
- **Local-first privacy architecture:** Suspicious-message checks, fictional payments, personal progress, and recovery-summary inputs stay in the browser. Only an anonymous lesson path (scenario ID, language, question/option IDs) is sent to the AWS backend.

### Why interactive practice beats passive awareness material

| Passive material (posters, forwards, videos) | SafeSandbox |
| --- | --- |
| Tells you what not to do | Asks you what you *would* do, then shows the consequence |
| No feedback on your own choices | Per-choice feedback and a takeaway |
| One language, fixed text size | English + Hindi, adjustable text size, optional read-aloud |
| Practice only on real apps | Fictional UPI apps and contacts with a pretend ₹5,000 wallet |

### Differentiators

- Three different fictional payment interfaces, so learners are not tied to one app's layout.
- A **browser-only** scam message checker with English and Hindi rules.
- A calm **Report & Recover** guide that points to India's official reporting channels and never promises recovery of funds.
- **Server-side validation and scoring** of anonymous lesson attempts, with a strict payload allowlist, without user accounts.

---

## Who It Is For

- **Senior citizens** who want to practise digital payments and recognise scam patterns without risk.
- **First-time UPI / digital payment users** who find real payment apps intimidating.
- **Family members and community volunteers** who help others get started and want a safe place to demonstrate.
- Hindi- and English-speaking users who benefit from larger text and optional read-aloud.

---

## Product Showcase

### Screenshots

> **Status:** This repository currently contains **no screenshot files**. The table below lists the images to capture; see the [screenshot checklist](#screenshot-checklist). Until they are added, explore the live product at <https://sayyadrizwan.github.io/SafeSandBox/>.

| # | Feature | File to add (in `docs/screenshots/`) | Status |
| --- | --- | --- | --- |
| 1 | Home dashboard | `home-dashboard.png` | Screenshot pending |
| 2 | Guided learning | `guided-learning.png` | Screenshot pending |
| 3 | SafePay simulator | `safepay-simulator.png` | Screenshot pending |
| 4 | Scam Message Checker | `message-checker.png` | Screenshot pending |
| 5 | Report & Recover | `report-recover.png` | Screenshot pending |
| 6 | Progress and Community Insights | `community-insights.png` | Screenshot pending |

<!--
After adding real screenshots, replace the table above with image embeds, for example:

![Home dashboard](docs/screenshots/home-dashboard.png)
![Guided learning](docs/screenshots/guided-learning.png)
![SafePay simulator](docs/screenshots/safepay-simulator.png)
![Scam Message Checker](docs/screenshots/message-checker.png)
![Report and Recover](docs/screenshots/report-recover.png)
![Community Insights](docs/screenshots/community-insights.png)
-->

### 1. Home Dashboard (`/`)
The landing screen offers a language switch (`English` / `हिन्दी`), the text-size control, and entry points to scam-safety practice, SafePay payment practice, and personal progress. A persistent footer reminds users that this is a practice environment and no real money is transferred.

### 2. Guided Scam-Safety Lessons (`/learn`)
Eight branching scenarios covering common everyday threats, each available in English and Hindi:

| Scenario ID | Lesson Title | Level | Est. Time |
| --- | --- | --- | --- |
| `kyc` | The urgent KYC message | Beginner | 4 min |
| `collect` | A request to "receive" money | Beginner | 4 min |
| `cashback` | A surprise cashback reward | Beginner | 4 min |
| `screen-share` | A screen-sharing request | Intermediate | 5 min |
| `fake-support` | A fake customer-care number | Beginner | 4 min |
| `utility-warning` | An electricity disconnection threat | Beginner | 4 min |
| `family-emergency` | A family emergency call | Intermediate | 5 min |
| `fake-donation` | An urgent donation request | Intermediate | 5 min |

Each lesson is a short chat-style conversation with *Suraksha Didi*. Learners pick a response, see an immediate safe / needs-care result with an explanation, and can retry at any time.

### 3. Fictional UPI Payment Simulator — SafePay (`/pay`)
Learners rehearse sending pretend money from a shared **₹5,000** fictional wallet across three distinct practice interfaces — **PurplePay**, **SimplePay**, and **WalletPay** — to four fictional contacts (*Amit Sharma*, *Priya Verma*, *Rahul Patil*, *Neha Joshi*). The flow covers contact selection, amount entry, a review step, a practice receipt, transaction history, a simulated QR-scanner demo, and a one-tap wallet reset. Wallet balance and history are stored in the browser's `localStorage`. No bank, UPI network, or camera is involved.

### 4. Scam Message Checker (`/checker`)
Paste a suspicious SMS, WhatsApp text, or message to run **client-side, rule-based detection** over English and Hindi patterns:
- OTP, UPI PIN, ATM PIN, CVV, and password requests
- Collect requests or "send money to receive money" prompts
- KYC-expiry and account-blocking threats
- Electricity disconnection threats
- Fake cashback, lottery, or reward claims
- Urgent family-emergency money requests
- Suspicious links (shortened or unusual domains, raw IP-address URLs, `.apk` files), remote-access apps (e.g., AnyDesk, TeamViewer), and instructions to contact personal numbers
- High-pressure urgency wording

The checker returns one of three verdicts — **Likely Scam**, **Be Careful**, or **No Obvious Red Flags** — highlights matched phrases inline, explains each warning sign in plain language, recommends a safe next step, shows a disclaimer that *no detected red flags does not guarantee a message is safe*, and supports read-aloud. **Pasted messages are analysed in the browser and are neither saved nor sent to the backend.**

### 5. Report & Recover Guide (`/recovery`)
A calm, step-by-step guide for users who suspect fraud or have already been scammed:
- Starts by asking what happened: *shared an OTP / UPI PIN*, *sent money*, *clicked a suspicious link*, *shared personal information*, or *not sure*.
- Prominently shows India's **National Cybercrime Helpline `1930`** and the official portal **<https://cybercrime.gov.in>**.
- Presents a five-step checklist (*stop contact*, *contact bank officially*, *report via 1930 / portal*, *preserve evidence*, *secure accounts*) whose **order changes depending on the selected incident**.
- Generates a **copyable complaint summary** with explicit warnings never to type bank account numbers, card numbers, OTPs, UPI PINs, or passwords.
- Does not promise or guarantee recovery of lost funds.

### 6. Bilingual Support, Accessibility, and Voice Assistance
- **English and Hindi:** The interface, lessons, checker, and recovery guide are translated; the chosen language is remembered in `localStorage`. Hindi copy uses the respectful *आप* form.
- **Text scaling:** A global control (`Standard` 1×, `Large` 1.15×, `Extra large` 1.3×) drives the `--text-scale` CSS custom property, and the choice is remembered.
- **Touch targets and focus:** Interactive elements use a `min-height: 48px` rule with visible focus styling.
- **Read-aloud (`speechSynthesis`):** Play, pause/resume, and stop on lesson messages, results, warning cards, checker verdicts, and recovery guidance; reading speed `0.8×`, `0.95×` (default), or `1.1×`; **no auto-play**.
- **Hindi voice handling:** The app requests `hi-IN` voices and is designed not to silently fall back to an English voice when no Hindi voice is installed (it shows a notice instead). Availability depends on the user's device and browser.
- **Voice answers (`SpeechRecognition`, optional):** Where the browser supports it, learners can speak a choice and must **confirm** it before it is submitted. Tap buttons always remain available.

> Accessibility here means the features listed above. This project has **not** been formally audited against WCAG or tested with screen readers, so no conformance claim is made.

### 7. Progress Tracking and Community Insights (`/progress`)
- **Personal progress** (attempts, safe choices, choices to revisit, completion percentage) is saved in the browser's `localStorage`.
- **Community Practice Insights:** When `VITE_API_BASE_URL` is configured at build time, completing a lesson submits an anonymous attempt to AWS, and the Progress page shows aggregate completions, average safe-choice score, all-safe run rate, and the most-practised scenarios. If the API is unconfigured, unreachable, or returns an error, the app falls back to local-only mode.

### Screenshot Checklist

Create a `docs/screenshots/` folder and add real, unedited screenshots (desktop width, English UI unless noted):

- [ ] `home-dashboard.png` — Home dashboard with language switch and text-size control visible
- [ ] `guided-learning.png` — A lesson mid-conversation showing options, plus feedback after a choice
- [ ] `safepay-simulator.png` — A SafePay screen (app selection or a payment review/receipt)
- [ ] `message-checker.png` — A sample *fake* message with highlighted red flags and a verdict
- [ ] `report-recover.png` — Incident selection and checklist with `1930` / cybercrime.gov.in shown
- [ ] `community-insights.png` — Progress page with the Community Practice Insights card populated
- [ ] *(Optional)* Hindi UI and Extra-large text-size screenshots to show bilingual and accessibility support
- [ ] Use only fictional/sample content in every screenshot; do not show real phone numbers, names, or messages

---

## How It Works

1. **Choose a language and comfort settings** (`English` or `हिन्दी`, text size, optional voice speed).
2. **Select a learning path:** open a guided lesson with *Suraksha Didi*, rehearse a pretend transfer in **SafePay**, or paste a suspicious text into the **Scam Message Checker**.
3. **Make decisions and receive feedback:** answer each branching step (by tap or confirmed voice choice) and read or listen to the explanation and takeaway.
4. **Track progress locally and optionally contribute anonymously:** personal progress is stored in `localStorage`. When the API is configured, the completed lesson path (`scenarioId`, `language`, `answers`) is validated and scored by AWS Lambda and counted in DynamoDB aggregates.
5. **Act calmly if fraud happens:** use **Report & Recover** to follow prioritised steps, contact official channels (`1930` / `cybercrime.gov.in`), and copy a credential-free complaint summary.

---

## System Architecture

```mermaid
flowchart LR
    subgraph Browser["User Browser (local-first boundary)"]
        UI["React 19 + Vite SPA<br/>HashRouter, EN/HI, text scaling"]
        LS[("localStorage<br/>progress, lesson state,<br/>fictional wallet, settings")]
        Checker["Scam Message Checker<br/>rule-based, in-browser"]
        Voice["Web Speech API<br/>speechSynthesis / SpeechRecognition"]

        UI --- LS
        UI --- Checker
        UI --- Voice
    end

    subgraph Pages["GitHub Pages"]
        Host["Static hosting<br/>/SafeSandBox/<br/>GitHub Actions CI/CD"]
    end

    subgraph AWS["AWS serverless backend (ap-south-1)"]
        APIGW["Amazon API Gateway HTTP API<br/>CORS + throttling 10 rps / burst 20"]
        Lambda["AWS Lambda<br/>Node.js 24, arm64, 128 MB, 10 s<br/>validation + scoring"]
        DDB[("Amazon DynamoDB<br/>single table, provisioned 5 RCU / 5 WCU<br/>30-day TTL on attempt records")]
        Logs["Amazon CloudWatch Logs<br/>14-day retention"]
    end

    Host -. "serves HTML / JS / CSS" .-> UI
    UI -- "POST /attempts (anonymous lesson path)<br/>GET /insights" --> APIGW
    APIGW --> Lambda
    Lambda -- "PutItem / UpdateItem / GetItem / Query" --> DDB
    Lambda -. "error name + message only" .-> Logs
```

**Local vs. backend responsibility**

| Stays in the browser | Sent to AWS (only when `VITE_API_BASE_URL` is set) |
| --- | --- |
| Text pasted into the Scam Message Checker | Anonymous `scenarioId` (lesson identifier) |
| Fictional payment transactions and wallet balance | `language` (`en` or `hi`) |
| Personal progress and in-progress lesson state | `answers`: `questionId` / `optionId` pairs needed for server-side path validation |
| Recovery complaint-summary inputs | |
| Voice-recognition transcripts and speech settings | |
| Language and text-size preferences | |

`localStorage` keys used by the app: `safesandbox.progress.v1`, `safesandbox.wallet`, `safesandbox.history`, `safesandbox.language`, `safesandbox.textSize`, `safesandbox.voiceRate`, and per-lesson engine state under `safesandbox.lesson.<id>.v1` (key format as documented in `useLessonEngine.js`).

---

## AWS Integration

The backend is defined as Infrastructure as Code in [`template.yaml`](template.yaml) using AWS SAM, targeting **`ap-south-1` (Mumbai)**. It is deliberately small and conservatively sized.

| AWS Service | Resource | Configuration and role |
| --- | --- | --- |
| **Amazon API Gateway (HTTP API)** | `SafeSandboxHttpApi` | Routes `GET /health`, `POST /attempts`, and `GET /insights` to one Lambda function. `CorsConfiguration` allows `GET`, `POST`, `OPTIONS` and the `Content-Type` header for the origin set by the `AllowedOrigin` parameter (default `'*'`). `DefaultRouteSettings` throttles to `ThrottlingRateLimit: 10` and `ThrottlingBurstLimit: 20`. No authorizer is configured. |
| **AWS Lambda** | `SafeSandboxApiFunction` | `nodejs24.x`, `arm64`, `128 MB`, `10 s` timeout. The function has no npm dependencies of its own; it dynamically imports `@aws-sdk/client-dynamodb` and `@aws-sdk/lib-dynamodb`, which are expected to be provided by the Lambda Node.js runtime. It validates payloads and computes scores. |
| **Amazon DynamoDB** | `SafeSandboxTable` | Single table with `pk` / `sk` string keys, `PROVISIONED` billing at `5 RCU / 5 WCU`, and TTL enabled on the `expiresAt` attribute. Anonymous attempt records are written with a 30-day expiry. Aggregate counters use atomic `ADD` update expressions. |
| **Amazon CloudWatch Logs** | `SafeSandboxApiLogGroup` | Explicit log group `/aws/lambda/<stack-name>-api` with `RetentionInDays: 14`. Application code logs only an error's `name` and `message`, never request bodies. |
| **AWS IAM** | Inline policy `SafeSandboxDynamoAccess` | Allows only `dynamodb:GetItem`, `dynamodb:PutItem`, `dynamodb:UpdateItem`, and `dynamodb:Query`, scoped to the table's ARN. |

### Why each service is used

- **API Gateway (HTTP API):** a managed public HTTPS entry point with CORS handling and request throttling, so no servers need to be run.
- **Lambda:** runs the logic that must not be trusted to the browser — payload validation, replaying the lesson path against a server-side scenario catalog, and scoring.
- **DynamoDB:** stores short-lived anonymous attempt records and the aggregate counters behind Community Insights. A key-value access pattern fits the small, fixed set of reads and writes.

### Why a backend at all

A static site alone cannot verify submitted answers or share aggregate learning statistics across devices. The AWS backend adds **server-side validation and scoring** and **shared anonymous Community Insights**, without user accounts.

### Cost transparency

- The resources above were chosen to stay small: one 128 MB `arm64` function, a 10 rps / 20 burst throttle, a 5 RCU / 5 WCU table, and 14-day log retention.
- **This README does not guarantee zero cost.** Whether usage is covered by the AWS Free Plan or Free Tier depends on your account's plan, the terms in effect, and actual usage. Check your own account's Billing and Free Tier pages before and after deploying.
- Throttling limits request rate, but it is **not** a billing safeguard on its own.
- The template provisions no EC2, RDS, NAT Gateway, VPC, or AI/ML services.
- If you deploy your own copy and want to remove it, delete the CloudFormation stack (for example with `sam delete`).

> **No AWS AI/ML services (such as Bedrock or Polly) are used.** The scam-message rules and voice features run in the browser.

---

## Privacy and Security by Design

### Implemented safeguards

- **No real financial data or transactions:** SafePay uses a fictional wallet and fictional contacts only.
- **No credentials collected:** The app does not ask for real OTPs, UPI PINs, ATM PINs, CVVs, passwords, or bank account numbers, and repeatedly warns users not to enter them.
- **Browser-only Scam Message Checker:** Pasted text is analysed in the browser. The checker and recovery code contain no network calls and no `localStorage` writes; the only network code in the frontend is the anonymous-attempt/insights client in `src/features/progress/apiClient.js`.
- **Strict API allowlist:** `backend/src/validation.mjs` accepts only `{ scenarioId, language, answers: [{ questionId, optionId }] }`. Any other top-level key is rejected, and top-level keys matching `/(otp|pin|password|passcode|cvv|account|bank|card|phone|mobile|email|message|text|name|user)/i` are rejected with a specific error. Each answer object may contain only `questionId` and `optionId`. A client-supplied `score` is rejected as an unexpected field.
- **Body-size and shape limits:** Request bodies over **8 KB** are rejected, and `answers` must contain 1–10 items.
- **Server-side scoring:** Lambda replays the submitted path against `backend/src/scenariosCatalog.mjs`, rejects unknown scenarios, wrong question order, invalid options, incomplete paths and extra answers, and computes `correct`, `mistakes`, `score`, and `perfect` itself.
- **Anonymous application records:** Stored attempt items contain scenario ID, language, counts, score, and timestamps — no message text, user ID, or IP address — and expire after **30 days** via DynamoDB TTL. Aggregate counters have no expiry.
- **Frontend sanitisation:** `apiClient.js` rebuilds the payload from only the allowed fields before sending.
- **Least-privilege IAM and secrets hygiene:** The Lambda role is limited to four DynamoDB actions on one table. No credentials are in the repository, and `.env*` (except `.env.example`) and `.aws-sam/` are git-ignored.

### Application-level storage vs. infrastructure-level processing

The statements above describe what **SafeSandbox's application code stores**. AWS infrastructure still processes technical request metadata (for example, source IP addresses and request headers are handled by API Gateway and the network path) as a normal part of serving HTTPS requests. The template does not enable API Gateway access logging, and the Lambda code does not read or store IP addresses, but this README does **not** claim that AWS never processes them. Lambda's runtime also emits its standard platform log lines to CloudWatch Logs under the 14-day retention.

Browser speech features can also involve the browser or OS vendor. Depending on the browser, speech recognition and some synthesis voices may use the vendor's online services. SafeSandbox does not send transcripts to its own backend, but it does not control what a browser vendor does with audio.

### Honest limitations

- **The API is public and unauthenticated by design** so that learners do not need logins. Throttling limits request rate; it is **not authentication** and does not identify or block individual users. Anyone who can reach the endpoint can submit valid lesson paths, so aggregate statistics can be inflated and should be treated as indicative, not authoritative. Server-side scoring stops forged *scores*, not repeated *submissions*.
- **CORS:** `template.yaml` defaults `AllowedOrigin` to `'*'`, which allows any browser origin. Lambda responses also echo the same `ALLOWED_ORIGIN` value. Deploy with `AllowedOrigin` set to your site origin (for example `https://sayyadrizwan.github.io`) to restrict browser access. CORS only governs browsers; it does not protect the API from non-browser clients. This repository does not prove which value the currently deployed stack uses.
- **The API URL is public.** `VITE_API_BASE_URL` is compiled into the static bundle, and the GitHub Actions workflow falls back to a default endpoint if the repository variable is unset.
- **Non-atomic counter updates:** `recordAttempt` writes the attempt item and two aggregate counters using `Promise.all` (three separate writes) rather than a transaction, so a rare partial failure could leave counters slightly inconsistent.
- **Rule-based checker limits:** it cannot catch every new scam wording, and it does not read images or screenshots.
- No claim of absolute security or complete anonymity is made.

---

## Technology Stack

| Layer | Technologies (from `package.json`, lockfile, and `template.yaml`) |
| --- | --- |
| **Frontend** | React 19, React DOM, React Router DOM (`HashRouter`), Vite, Tailwind CSS 4 (`@tailwindcss/vite`), Lucide React, Web Speech API |
| **Backend** | Node.js 24 Lambda (ES modules, no bundled npm packages), AWS SDK v3 DynamoDB clients provided by the Lambda runtime |
| **AWS Infrastructure** | AWS SAM (`template.yaml`), Amazon API Gateway HTTP API, AWS Lambda (`nodejs24.x`, `arm64`), Amazon DynamoDB, Amazon CloudWatch Logs, AWS IAM |
| **Deployment and CI/CD** | GitHub Pages, GitHub Actions (`actions/checkout@v4`, `actions/setup-node@v4`, `actions/upload-pages-artifact@v3`, `actions/deploy-pages@v4`) |
| **Testing** | Node.js built-in test runner (`node --test`) with `node:assert/strict` |

> `package.json` currently declares dependencies as `latest`; the committed `package-lock.json` pins exact versions, so use `npm ci` for reproducible installs.

---

## Repository Structure

```text
SafeSandBox/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml         # CI/CD: tests, Vite build, GitHub Pages deploy
├── backend/
│   ├── package.json                 # Backend ESM manifest and test script
│   ├── src/
│   │   ├── handler.mjs              # Lambda HTTP API router (/health, /attempts, /insights)
│   │   ├── scenariosCatalog.mjs     # Server-side scenario decision graph
│   │   ├── validation.mjs           # Strict schema, path, and sensitive-field validator
│   │   ├── scoring.mjs              # Authoritative server-side scoring logic
│   │   └── store.mjs                # DynamoDB single-table store and in-memory store
│   └── tests/
│       └── backend.test.mjs         # Backend unit, catalog-parity, and mocked DynamoDB tests
├── src/
│   ├── components/                  # Shared UI (Navbar, TextSizeControl, ProgressCard, etc.)
│   ├── context/                     # LanguageContext (EN/HI) and TextSizeContext (--text-scale)
│   ├── data/                        # Scenarios entry point, fictional contacts, translations
│   └── features/
│       ├── checker/                 # Local rule-based Scam Message Checker + rules.test.js
│       ├── learning/                # Suraksha Didi chat lessons, engine, scenarios, tests
│       ├── progress/                # localStorage persistence, apiClient, CommunityInsightsCard
│       ├── recovery/                # Report & Recover flow, checklist, complaint summary
│       ├── upi/                     # SafePay simulator (PurplePay, SimplePay, WalletPay)
│       └── voice/                   # useSpeech hook, voiceSelection.js, Speak/VoiceAnswer UI
├── .env.example                     # Sample frontend API configuration
├── .gitignore                       # Ignores node_modules, dist, .vite, .aws-sam, .env*
├── index.html                       # Application HTML shell
├── package.json                     # Frontend dependencies and Vite scripts
├── template.yaml                    # AWS SAM template (HTTP API, Lambda, DynamoDB, Logs)
└── vite.config.js                   # Vite config with base: '/SafeSandBox/'
```

A `docs/screenshots/` folder is recommended for the images listed in the [screenshot checklist](#screenshot-checklist).

---

## Local Setup

### Prerequisites
- **Node.js 24** is recommended (it matches the GitHub Actions workflow and Lambda runtime).
- **npm**

### Quickstart

```bash
# 1. Clone the repository
git clone https://github.com/SayyadRizwan/SafeSandbox.git
cd SafeSandbox

# 2. Install frontend dependencies from the lockfile
npm ci

# 3. (Optional) Configure the backend API URL
cp .env.example .env.local        # PowerShell: Copy-Item .env.example .env.local
# Edit .env.local and set VITE_API_BASE_URL to your deployed HTTP API endpoint,
# or leave it empty to run in local-only mode (browser localStorage).

# 4. Start the development server
npm run dev

# 5. Run the automated tests
node --test backend/tests/backend.test.mjs src/features/progress/apiClient.test.js src/features/voice/voiceSelection.test.js src/features/checker/rules.test.js src/features/learning/engine/lessonEngine.test.js src/features/learning/engine/lessonValidator.test.js

# 6. Build the production frontend
npm run build
```

With `VITE_API_BASE_URL` empty, the app works fully offline-first: lessons, SafePay, the checker, and recovery guidance all run in the browser, and Community Insights is simply unavailable.

### Environment variables

| Variable | Where used | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Frontend build (`.env.local`, or the GitHub Actions repository variable of the same name) | Base URL of the deployed HTTP API. Empty means local-only mode. It is embedded in the public bundle, so never put secrets in it. |
| `TABLE_NAME` | AWS Lambda (set by `template.yaml`) | DynamoDB table name. If unset, the handler uses an in-memory store (used for local testing). |
| `ALLOWED_ORIGIN` | AWS Lambda (set by `template.yaml` from the `AllowedOrigin` parameter) | Value returned in the `Access-Control-Allow-Origin` response header (default `'*'`). |

---

## API Documentation

The API is served through an Amazon API Gateway HTTP API. Responses are JSON with `Cache-Control: no-store`. The API is **public and unauthenticated** (see [Honest limitations](#honest-limitations)).

### `GET /health`
Health and storage-mode check.

**Response (`200 OK`):**
```json
{
  "ok": true,
  "service": "safesandbox-api",
  "storage": "dynamodb"
}
```
*(`"memory"` is returned when `TABLE_NAME` is not set, as in local execution.)*

### `POST /attempts`
Validates and scores a completed anonymous lesson, stores a TTL-expiring attempt record, updates aggregate counters, and returns updated insights.

**Request body:**
```json
{
  "scenarioId": "kyc",
  "language": "en",
  "answers": [
    { "questionId": "message", "optionId": "check" },
    { "questionId": "official-check", "optionId": "stay-official" }
  ]
}
```

**Response (`201 Created`):**
```json
{
  "accepted": true,
  "attempt": {
    "scenarioId": "kyc",
    "language": "en",
    "questionsAnswered": 2,
    "correct": 2,
    "mistakes": 0,
    "score": 100,
    "perfect": true
  },
  "insights": {
    "totalAttempts": 1,
    "totalQuestions": 2,
    "totalCorrect": 2,
    "totalMistakes": 0,
    "averageScore": 100,
    "perfectRuns": 1,
    "perfectRate": 100,
    "languageBreakdown": { "en": 1, "hi": 0 },
    "byScenario": [
      {
        "scenarioId": "kyc",
        "attempts": 1,
        "averageScore": 100,
        "perfectRate": 100
      }
    ],
    "updatedAt": "2026-12-20T00:00:00.000Z"
  }
}
```
`averageScore` is the share of safe choices across all answered questions (`totalCorrect / totalQuestions`), not a mean of per-attempt scores.

**Validation errors (`400 Bad Request`)** are returned (as `{ "error": "<message>" }`) when the body is missing, is not valid JSON, or exceeds `8192` bytes; when the payload is not an object; when a sensitive or unexpected field is present; when `scenarioId` is unknown; when `language` is not `"en"` or `"hi"`; when `answers` is empty, has more than 10 items, or has malformed entries; or when the answer sequence is out of order, uses an invalid option, is incomplete, or has extra answers.

### `GET /insights`
Returns aggregate community learning statistics.

**Response (`200 OK`):**
```json
{
  "insights": {
    "totalAttempts": 0,
    "totalQuestions": 0,
    "totalCorrect": 0,
    "totalMistakes": 0,
    "averageScore": 0,
    "perfectRuns": 0,
    "perfectRate": 0,
    "languageBreakdown": { "en": 0, "hi": 0 },
    "byScenario": [],
    "updatedAt": null
  }
}
```

### Other responses
- `204 No Content` — `OPTIONS` preflight. In the deployed stack, preflight is answered by API Gateway's CORS configuration; the Lambda handler also contains an `OPTIONS` branch with equivalent headers.
- `404 Not Found` — unknown route: `{ "error": "Route not found." }`
- `500 Internal Server Error` — unexpected backend error: `{ "error": "Unable to process request right now." }`

### Example call

```bash
curl -s -X POST "$API_BASE_URL/attempts" \
  -H "Content-Type: application/json" \
  -d '{"scenarioId":"kyc","language":"en","answers":[{"questionId":"message","optionId":"check"},{"questionId":"official-check","optionId":"stay-official"}]}'
```

---

## Testing

The project uses Node.js's built-in test runner (`node --test`) across six test files.

```bash
node --test backend/tests/backend.test.mjs src/features/progress/apiClient.test.js src/features/voice/voiceSelection.test.js src/features/checker/rules.test.js src/features/learning/engine/lessonEngine.test.js src/features/learning/engine/lessonValidator.test.js
```

**Result when last run against this repository: 56 tests, 56 passed, 0 failed, 0 skipped.** The same command runs in the GitHub Actions workflow before every build. The test-count badge at the top is static and must be updated by hand if tests are added or removed.

| Test file | Coverage focus |
| --- | --- |
| `backend/tests/backend.test.mjs` | Server/frontend scenario-catalog parity, path validation, sensitive/spoofed field rejection, server-side scoring, mocked DynamoDB commands and TTL, Lambda routing |
| `src/features/progress/apiClient.test.js` | Local fallback when `VITE_API_BASE_URL` is empty, payload sanitisation, graceful handling of offline/error responses |
| `src/features/voice/voiceSelection.test.js` | Hindi / English voice selection and the no-silent-English-fallback behaviour |
| `src/features/checker/rules.test.js` | English and Hindi rule detection, benign-message verdicts, highlight spans |
| `src/features/learning/engine/lessonEngine.test.js` | Lesson branching, duplicate-submission prevention, progress calculation, state restore |
| `src/features/learning/engine/lessonValidator.test.js` | Lesson-graph integrity, missing translations, broken references, unreachable nodes |

There are no browser end-to-end or accessibility tests; UI behaviour, speech features, and layouts were not covered by automated tests.

---

## Deployment

### Frontend — GitHub Pages
Automated by [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml):
1. Push to `main`, or run it manually from **Actions → Run workflow**.
2. The workflow runs `npm ci`, the automated tests, and `npm run build`, then publishes `dist/` to GitHub Pages. `VITE_API_BASE_URL` comes from the repository variable of that name, or a default API endpoint written in the workflow if the variable is unset. If you fork the project, set your own variable.
3. [`vite.config.js`](vite.config.js) sets `base: '/SafeSandBox/'` to match `https://sayyadrizwan.github.io/SafeSandBox/` (GitHub Pages paths are case-sensitive), and [`src/main.jsx`](src/main.jsx) uses `HashRouter` so direct links and refreshes do not return 404 on static hosting.

### Backend — AWS SAM (`ap-south-1`)
Prerequisites: AWS CLI configured with credentials for your own account, and the AWS SAM CLI.

```bash
sam validate --region ap-south-1
sam build
sam deploy --guided --region ap-south-1
```

- Set the `AllowedOrigin` parameter to your site origin (for example `https://sayyadrizwan.github.io`) to restrict browser CORS access.
- Copy the `ApiEndpoint` output into the `VITE_API_BASE_URL` GitHub Actions variable (or `.env.local` for local development).
- Review your account's Free Plan / Free Tier terms and usage before and after deploying; see [Cost transparency](#cost-transparency).

---

## Limitations and Future Scope

### Current limitations
- **Two languages only:** English and Hindi.
- **Rule-based message analysis:** deterministic pattern rules; cannot detect every emerging scam wording or analyse images.
- **Device-dependent Hindi read-aloud:** requires a `hi-IN` voice on the user's device or browser.
- **Browser-dependent voice answers:** `SpeechRecognition` is not available in every browser.
- **Local-only personal history:** clearing browser storage resets personal progress and SafePay history.
- **Public, unauthenticated API:** see [Honest limitations](#honest-limitations); community statistics are indicative, not verified.
- **No formal accessibility audit** and no browser end-to-end tests.
- **No screenshots or demo video in the repository yet** (placeholders above).

### Future scope *(not implemented)*
- Additional Indian regional languages (for example Marathi, Tamil, Telugu, Bengali).
- More scam scenarios (for example fake job offers, investment groups, courier/customs scams).
- Formal accessibility testing with screen readers and keyboard-only navigation.
- Printable family safety checklists.
- Richer anonymous analytics (for example commonly missed warning signs per scenario).
- Pinned dependency versions in `package.json`.

---

## Hackathon Context

**SafeSandbox** was built for **WeMakeDevs AWS Winter Hacks 2026** as a winter-season scam-safety project: **Practice Before You Pay**.

- **Problem:** scams exploit urgency and unfamiliarity, and passive awareness material gives people no chance to practise.
- **Audience:** senior citizens and first-time digital payment users, with family members and volunteers as helpers.
- **Meaningful AWS use:** API Gateway, Lambda, and DynamoDB provide server-side validation and scoring of lesson paths and shared anonymous Community Insights, which a static site cannot provide. The AWS layer is optional; the product still works locally without it.
- **Privacy-conscious design:** suspicious messages, fictional payments, recovery inputs, and personal progress stay in the browser; only anonymous lesson-path identifiers are sent, and the limits of that claim are stated openly above.
- **Accessibility and language:** English and Hindi, adjustable text size, large touch targets, and optional read-aloud and voice answers.

---

## Contributors and Acknowledgements

- **Repository author:** [SayyadRizwan](https://github.com/SayyadRizwan)
- **Event:** WeMakeDevs AWS Winter Hacks 2026
- **Official reporting resources referenced in the app:** National Cybercrime Helpline `1930` and <https://cybercrime.gov.in>
- **Open-source tools:** React, Vite, React Router, Tailwind CSS, Lucide, and the Node.js test runner
- **AI coding assistance:** AI coding assistants were used during development, testing, and documentation preparation. Changes were reviewed and tested by the author.
