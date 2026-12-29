# Semester IV Ledger

A clean, distraction-free syllabus tracker for **PSNACET (Autonomous), Dindigul — Regulations 2022, B.Tech Information Technology (Semester IV)**.

Designed with a **Midnight Blue** workspace and warm **Butter Cream** cards so you can focus on mastering every unit instead of fighting a cluttered app.

## Features

- **Complete Sem IV Syllabus (22.5 CGPA Credits):** All 6 theory courses, 3 practical laboratories, and optional `NC2471` (toggleable, non-CGPA) — with case studies, course objectives/outcomes, official textbooks, and web references.
- **4-Stage Mastery Tracking:** Cycle every topic through `Not Started → Studied → Practiced → Mastered`. Overall progress is **credit-weighted** so higher-credit courses are prioritized naturally.
- **Smart "Study Next" Queue & Exam Countdown:** Automatically highlights your next priority topics and tracks days remaining until your exam date.
- **Notes & Confidence Drawer:** Click any topic to save notes, formulas, key exam points, confidence rating (`1–5`), `Important / PYQ` markers, and revision counts.
- **Active Recall Revision Deck:** Collects flagged, low-confidence (`1–2/5`), and spaced-review-due topics into flip-cards (`Space` to reveal notes, reschedule `Tomorrow / 3d / 10d`).
- **Focus Timer & Daily Checklist:** Built-in `25m Focus`, `50m Deep`, and `5m Break` timer that logs minutes per subject, paired with a lightweight Today's List.
- **Instant Search & Offline Persistence:** Press `/` or `Ctrl+K` to jump to any topic. Everything saves automatically to `localStorage` with one-click **Backup (JSON)**, **Restore**, **Print**, and **Reset**.

## Courses Included

| Code | Course Title | Category | Credits |
| --- | --- | --- | --- |
| `IT2411` | Object Oriented Software Engineering | PCC | 3 |
| `CS2C11` | Artificial Intelligence and Machine Learning | PCC | 3 |
| `CS2C14` | Foundations of Data Science | PCC | 3 |
| `IT2413` | Web Essentials | PCC | 4 |
| `IT2C25` | Introduction to Operating Systems | PCC | 3 |
| `GE2421` | Environmental Sciences and Sustainability | BSC | 2 |
| `IT2481` | Operating Systems Laboratory | PCC | 1.5 |
| `IT2482` | Artificial Intelligence and Machine Learning Laboratory | PCC | 1.5 |
| `IT2483` | Data Science Laboratory | PCC | 1.5 |
| `NC2471` | NCC Credit Course Level 2 *(optional, non-CGPA)* | EEC | 3# |

> Lab experiment lists and `NC2471` modules were not detailed in the source syllabus PDF, so each includes editable readiness milestones and an **+ Add topic** button to add your own items.

## Run Locally

No build step or dependencies required.

1. Clone this repository:
   ```bash
   git clone https://github.com/nova-vika/sem4-syllabus-tracker.git
   cd sem4-syllabus-tracker
   ```
2. Open `index.html` directly in any modern browser.

## Project Structure

```text
sem4-syllabus-tracker/
├── index.html        # App shell, mobile bar, search modal & drawer hosts
├── styles.css        # Midnight Blue & Butter Cream editorial styling + print CSS
├── syllabus-data.js  # Complete Semester IV syllabus dataset
├── app.js            # Mastery engine, revision deck, focus timer & localStorage
└── README.md
```

## Keyboard Shortcuts

- `/` or `Ctrl+K` — Quick search across all courses and units
- `Space` — Reveal notes in the Revision Deck
- `Esc` — Close open drawer or search modal

## Privacy & Storage

All progress, notes, custom topics, and focus logs stay locally in your browser (`localStorage`). Use **Backup** in the sidebar to export a JSON snapshot anytime.
