# FocusFlow - ADHD Entrepreneur OS

<img src="https://img.shields.io/badge/Next.js-14-black?style=flat&logo=next.js" /> <img src="https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat&logo=tailwind-css" /> <img src="https://img.shields.io/badge/SQLite-Database-003B57?style=flat&logo=sqlite" />

## Problem FocusFlow Solves

**ADHD founders can't maintain complex tools like Notion, Asana, or Monday.**

Most productivity tools are designed for neurotypical users who can handle infinite customization, complex workflows, and overwhelming dashboards. For ADHD entrepreneurs:

- **Analysis paralysis** from too many options
- **Out of sight, out of mind** — complex systems get abandoned
- **Shiny object syndrome** — constantly switching tools
- **Overwhelm** from seeing everything at once

FocusFlow is built specifically for ADHD brains:
- **One thing at a time** — no overwhelming lists
- **Gamified wins** — dopamine hits for achievement
- **Simple by design** — intentionally limited features
- **Mobile-first** — fits in your pocket

## Target Market

- **ADHD entrepreneurs** building side hustles and startups
- **Freelancers** with project-based work
- **Creative professionals** who struggle with traditional task management
- **Anyone** who finds Notion/Asana overwhelming

Market size: ~4-5% of adults have ADHD, with millions self-diagnosing. The productivity tool market is $100B+.

## Business Model

| Tier | Price | Features |
|------|-------|----------|
| **Free** | $0 | 10 tasks max, basic timer, personal use |
| **Pro** | $29/month | Unlimited tasks, AI insights, team features, priority support |

**Why $29/month?** ADHD founders value simplicity over price. They're already paying for 5+ tools they never use. One tool they actually use is worth it.

## Features

### Task Management
- Add tasks with single input (no complex forms)
- Mark complete/incomplete with satisfying animation
- Delete with swipe or button
- Priority: Just get it out of your head

### Focus Timer
- Pomodoro-style with presets: 15, 25, 45 minutes
- Start/Stop with one tap
- Links to current task
- Encouraging messages during focus

### Achievements (4 Badges)
1. 🎯 **First Steps** — Complete your first task
2. ⚡ **Momentum Builder** — Complete 5 tasks
3. 🧘 **Deep Focus** — Complete a 25-minute focus session
4. 🔥 **On Fire** — 3-day streak

### Streak Tracking
- Tracks daily engagement
- Visual streak counter
- Encourages consistency over perfection

### Mobile-First Design
- Works perfectly on phones
- Touch-friendly controls
- Fast load times
- No app store needed (PWA-ready)

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Database:** SQLite (better-sqlite3)
- **Language:** TypeScript

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Navigate to project
cd /home/node/.openclaw/workspace/focusflow

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`

### Database
SQLite database is automatically created at `data/focusflow.db` on first run.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | List all tasks |
| POST | `/api/tasks` | Create new task |
| PATCH | `/api/tasks/:id` | Update task (complete/uncomplete) |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/achievements` | Get user achievement progress |
| GET | `/api/stats` | Get stats for header display |

## Development

```bash
# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## License

MIT — Built with 💚 for ADHD founders everywhere.

---

*"Small steps, big wins."* — FocusFlow
