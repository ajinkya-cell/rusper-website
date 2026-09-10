# 🎬 Rusper (Flow-Dictate) — The Ultimate Video Demo & Feature Showcase Script

> **Video Concept**: High-energy, frictionless product demonstration showing how a developer/power user uses Rusper in **Push-to-Talk Capsule Mode** to write code, edit text in-place, expand prompts, switch 5 prompt engines, and dictate jargon with zero monthly fees.
> **Format**: Screencast + Facecam (or voiceover), showing the native Windows floating capsule HUD injecting text at sub-300ms speed.

---

## ⏱️ Video Timeline Breakdown (3 to 4 Minutes Total)

```
0:00 - 0:25 ⚡ Scene 1: The Hook & Sub-300ms Speed Test
0:25 - 0:55 🧠 Scene 2: Spoken Prompt Expansion ("Make it 50 words")
0:55 - 1:40 ✂️ Scene 3: Voice Smart Editing (Highlight & Transform In-Place)
1:40 - 2:30 🎭 Scene 4: The 5 Prompt Engines Live Showdown
2:30 - 3:05 📚 Scene 5: Custom Vocabulary & Phonetics ("cube cuddle" -> kubectl)
3:05 - 3:30 🚀 Scene 6: Outro, $0 BYOK Model & Free Download
```

---

## 🎬 Scene-by-Scene Walkthrough & Exact Spoken Scripts

---

### ⚡ Scene 1: The Hook & Sub-300ms Push-to-Talk Speed
**Goal**: Hook the viewer immediately with raw speed in an empty code editor or Slack window.

* **On-Screen Setup**: Open **VS Code** with a blank `notes.md` or an empty comment block in a `.ts` file.
* **Your Physical Action**: Hold down your hotkey (`ScrollLock` / `Insert` / `Alt+Space`). The floating capsule HUD appears with audio waveforms. Speak naturally and release immediately.

🗣️ **What You Say into the Microphone:**
> *"Hold hotkey... Rusper is a native Rust desktop voice companion that converts speech into clean text in under 300 milliseconds without paying 20 dollars a month to SaaS wrappers... Release."*

✨ **What Rusper Injects Instantly on Release:**
> Rusper is a native Rust desktop voice companion that converts speech into clean text in under 300 milliseconds without paying $20 a month to SaaS wrappers.

🎙️ **Your Voiceover Commentary to Audience:**
> *"Look at that latency. No loading spinners, no 3-second delay, and no Electron eating 500MB of RAM. It's written in native Rust and runs on Groq LPUs for ~25MB of memory."*

---

### 🧠 Scene 2: Spoken Prompt Expansion (Developer Mode)
**Goal**: Show how spoken directives like *"make it 50 words"* turn a seed idea into a structured technical spec.

* **On-Screen Setup**: Move cursor to a new line in VS Code or an AI chat box (Cursor / ChatGPT / Claude).
* **Your Physical Action**: Hold Push-to-Talk hotkey. Speak a short technical request with a spoken length directive at the end, then release.

🗣️ **What You Say into the Microphone:**
> *"Create a Redis caching layer for user session tokens with automatic TTL invalidation make it 50 words."*

✨ **What Rusper Injects Instantly on Release:**
> Design a Redis caching layer for user session tokens using `ioredis`. Implement a write-through strategy storing serialized JWTs with a strict 3600-second TTL. Add an automatic invalidation middleware that purges cache keys on user logout, password reset, or permission update, falling back to PostgreSQL on cache misses.

🎙️ **Your Voiceover Commentary to Audience:**
> *"Notice what happened: Rusper stripped out the command 'make it 50 words', took my seed idea, and expanded it into an exact 50-word engineering specification with code tokens and edge cases."*

---

### ✂️ Scene 3: Voice Smart Editing (Highlight & Transform In-Place)
**Goal**: Demonstrate in-place rewriting across any Windows app without manual copy-pasting.

#### Test 3A: Transforming Raw Code / Formatting
* **On-Screen Setup**: Type or have this messy error log sitting in your editor:
  ```
  error at line 42: null pointer exception when accessing user.email in auth handler
  ```
* **Your Physical Action**: Highlight that line with your mouse (`Ctrl+A` or drag). Press your **Smart Edit hotkey** (or push-to-talk while selected).

🗣️ **What You Say into the Microphone:**
> *"Turn this error into a TypeScript defensive guard clause with optional chaining."*

✨ **What Rusper Injects In-Place:**
```typescript
if (!user?.email) {
  throw new Error("AuthHandlerError: Missing user email at line 42");
}
```

#### Test 3B: Condensing Verbose Text
* **On-Screen Setup**: Highlight a long, rambling paragraph in an email or Notion doc:
  > *"Hey team, just wanted to quickly check in regarding the status of the deployment for the migration script that we talked about earlier this week because we really need to get it out before Friday afternoon so clients don't run into issues over the weekend."*
* **Your Physical Action**: Highlight the text. Hold hotkey, speak, release.

🗣️ **What You Say into the Microphone:**
> *"Make this a 1-sentence urgent Slack update with bullet points."*

✨ **What Rusper Injects In-Place:**
> 🚨 **Deployment Update Needed:** Please confirm the migration script status today so we can deploy ahead of Friday's deadline and protect weekend client stability.

---

### 🎭 Scene 4: The 5 Prompt Engines Live Showdown
**Goal**: Show how changing personas in the Dashboard changes the formatted output of the exact same spoken thought.

* **The Test Spoken Input**:
  > *"Ugh, the Stripe webhook is completely broken because the signature validation failed on timestamp mismatch, wait no, actually the clock on our server was just out of sync by 5 minutes, let's add NTP sync to our Dockerfile."*

#### 1. Engine: Developer & Technical Spec
* **Spoken**: (Speak the test input)
* **Injected Result**:
  > Fix Stripe webhook `timestamp_mismatch` signature failure by adding an NTP time synchronization daemon to the `Dockerfile` to eliminate the 5-minute server clock drift.

#### 2. Engine: Banger (Emotion Stripping & Verbal Backtracking)
* **Spoken**: (Speak the test input with all the venting and *“wait no actually”*)
* **Injected Result**:
  > Add NTP synchronization to the Dockerfile to resolve the 5-minute server clock drift causing Stripe webhook signature validation errors.

#### 3. Engine: Professional Email & Workplace
* **Spoken**: (Speak the test input)
* **Injected Result**:
  > Hi Team,
  >
  > We identified the root cause of the recent Stripe webhook validation issue: our container clock had drifted by 5 minutes. We are adding NTP synchronization to our Dockerfile to ensure accurate timestamps moving forward.

#### 4. Engine: Executive Summary & Action Items
* **Spoken**: (Speak the test input)
* **Injected Result**:
  > **Root Cause Analysis: Stripe Webhook Failure**
  > • **Issue:** Signature timestamp mismatch caused by 5-minute host clock drift.
  > • **Resolution:** Implement NTP synchronization directly within the Docker container build.

#### 5. Engine: Clean Verbatim
* **Spoken**: (Speak the test input)
* **Injected Result**:
  > The Stripe webhook is completely broken because the signature validation failed on timestamp mismatch. Actually, the clock on our server was just out of sync by 5 minutes. Let's add NTP sync to our Dockerfile.

---

### 📚 Scene 5: Custom Vocabulary & Phonetic Sound-Alike Mapping
**Goal**: Show that Rusper never mishears niche programming stacks or abbreviations.

* **On-Screen Setup**: Open terminal or VS Code.
* **Your Physical Action**: Hold Push-to-Talk hotkey. Intentionally speak conversational sound-alikes for tech tools, then release.

🗣️ **What You Say into the Microphone:**
> *"Run cube cuddle get pods and verify the pie torch model weights in super base and post gres."*

✨ **What Rusper Injects Instantly on Release:**
```bash
kubectl get pods && verify PyTorch model weights in Supabase and PostgreSQL
```

🎙️ **Your Voiceover Commentary to Audience:**
> *"Notice how 'cube cuddle' became `kubectl`, 'pie torch' became `PyTorch`, 'super base' became `Supabase`, and 'post gres' became `PostgreSQL` automatically through the built-in phonetic rules."*

---

### 🛡️ Scene 6: Hardware Safeguards & Silence Protection
**Goal**: Show that sneezes, background noise, or coughs never paste hallucinations.

* **Your Physical Action**: Hold hotkey, clear your throat / cough / say *"uhhh..."* and release.
* **Result**: The capsule briefly shows "No speech detected" and your cursor stays completely untouched. Zero unwanted text injected.

---

### 🚀 Scene 7: Outro, Zero Subscription & Available for Hire
**Goal**: Explain the BYOK model, direct download link, and plug your engineering availability.

🗣️ **Closing Script:**
> *"I built Rusper in 30 days because I was tired of paying $20 a month for slow, bloated voice apps. Rusper is 100% free forever. You plug in your own free Groq API key, and your voice streams directly over encrypted HTTPS with zero middleware servers and zero telemetry.*
>
> *You can download the Windows installer right now at **github.com/ajinkya-cell/rusper**.*
>
> *I'm Ajinkya—I'm a software engineer available for full-time roles and high-velocity contract work. If you need someone who builds low-latency systems and polished tools fast, check out my portfolio and reach out. Thanks for watching!"*

---

## 📋 Quick Cheat Sheet: Top 10 Spoken Prompts for Testing

| Test Category | What to Say (Push to Talk) | Expected Behavior |
| :--- | :--- | :--- |
| **1. Speed Test** | *"Create an async Rust Tokio task that listens on port 8080."* | Immediate code/spec injection at cursor. |
| **2. Prompt Expansion** | *"Build a rate limiting middleware with token bucket algorithm make it 40 words."* | Strips "make it 40 words" and expands spec to ~40 words. |
| **3. Backtrack Resolution** | *"Let's deploy to staging on Tuesday, wait no, let's do Wednesday morning after the database backup."* | Erases Tuesday, outputs: *"Deploy to staging on Wednesday morning after the database backup."* |
| **4. In-Place Translation** | (Highlight JavaScript function) *"Translate this to Python with type hints."* | Replaces highlighted JS with typed Python. |
| **5. In-Place Refactoring** | (Highlight messy code) *"Simplify this into a single ternary operator."* | Replaces code with concise ternary expression. |
| **6. Phonetic Jargon** | *"Deploy the taw ree desktop app with grock whisper turbo."* | Outputs: *"Deploy the Tauri desktop app with Groq Whisper Turbo."* |
| **7. Tone Polish** | *"Tell the client their request is out of scope make it professional."* | Generates polite, structured scope renegotiation message. |
| **8. Jira Ticket Spec** | *"Bug report: login button unresponsive on Safari mobile iOS 17."* | Formats into structured Steps/Expected/Actual Markdown. |
| **9. Terminal Shell** | *"Find all files modified in the last 24 hours ending in dot log."* | Injects: `find . -type f -name "*.log" -mtime -1` |
| **10. 1-Key Undo** | (After any paste) Press `Ctrl + Z` | Reverts the pasted injection cleanly in one keystroke. |
