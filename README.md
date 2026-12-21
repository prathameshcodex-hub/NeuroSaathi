# 🧠 NeuroSaathi
### An AI-Powered Cognitive Companion for Elderly People Living with Dementia

<p align="center">
  <strong>Memory • Connection • Accessibility • Care</strong>
</p>

---

## 🌿 Overview

**NeuroSaathi** is a human-centred technology project designed to support elderly people living with dementia and their caregivers through accessible cognitive activities, familiar memories, daily engagement and digital companionship.

The project explores how technology can make everyday interactions simpler, more comfortable and more inclusive for elderly users while helping caregivers stay connected with their loved ones.

Our vision is to create a platform that prioritizes dignity, independence, familiarity and meaningful human connection.

> **Our Guiding Principle:** Assist, Personalize and Support - Never Replace Clinical Diagnosis.

---

## 🎯 The Problem We Aim to Address

People living with dementia may experience difficulties with memory, communication, daily routines and familiar interactions.

Caregivers also need accessible ways to stay informed about daily activities and maintain meaningful connections with their loved ones.

NeuroSaathi aims to bring these experiences together in one accessible platform.

---

## ✨ Key Features

### 👵 1. Patient Experience

A simplified interface designed around elderly users.

- Easy-to-understand patient dashboard.
- Large and readable interface elements.
- Simple navigation and accessible controls.
- Daily activity and routine overview.
- Quick access to cognitive activities and personal memories.

### 🧩 2. Cognitive Games

Interactive cognitive activities designed around visual memory and pattern recognition.

**Currently implemented games:**

- **Memory Match:** A visual card-matching game designed to practise short-term recall.
- **Sequence Challenge:** A pattern recognition game where users observe and repeat sequences.

Both games provide different difficulty levels and simple interactions.

### ❤️ 3. Personal Memory Vault

A digital space for preserving familiar people, places and family stories.

- Family photographs and personal stories.
- Memory categories and search.
- Favourite and pinned memories.
- Caregiver-managed memory content.

### 🎙️ 4. Voice Saathi

A conversational companion interface intended to support familiar and comfortable interactions.

The current implementation uses simulated responses. Real AI integration, multilingual speech recognition and voice generation are part of the upcoming development roadmap.

### 👨‍👩‍👧 5. Caregiver Portal

A dedicated interface for caregivers to manage and monitor patient-related activities.

- Caregiver dashboard.
- Patient overview.
- Activity monitoring.
- Memory management.
- Care notes.
- Daily routine and accessibility preferences.

### 📊 6. Progress Tracking

A visual overview of recorded patient activities.

- Weekly activity tracking.
- Game session records.
- Voice Saathi interaction summaries.
- Activity breakdown and recent activity history.

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | User interface development |
| TypeScript | Type safety |
| Vite | Development server and build tooling |
| Tailwind CSS | Styling and responsive layouts |
| Lucide React | Interface icons |

### Backend and Infrastructure

| Technology | Planned Purpose |
|---|---|
| Python + FastAPI | Backend API development |
| PostgreSQL | Database management |
| SQLAlchemy | Database ORM |
| Alembic | Database migrations |
| Redis | Caching and background processing |
| Docker | Containerisation |
| Pytest | Backend testing |

*Backend technologies are planned and have not yet been integrated into the current application.*

---

## 🔐 Security & Privacy

Security is a core engineering requirement for NeuroSaathi because the platform is intended to handle sensitive personal information.

### Repository Security Foundations

- Root-level `.gitignore` for environment files and sensitive configuration.
- Gitleaks integration for automated secret scanning.
- Dependabot configuration for dependency update proposals.
- GitHub CodeQL security scanning.
- Security architecture documentation.
- Threat modelling.
- Security acceptance checklist.

### Application Security

- Secure authentication and role-based authorization.
- Encrypted data storage.
- Secure API key management.
- API rate limiting.
- Input validation and XSS protection.
- Automated security testing.
- Encrypted backups and disaster recovery.

---

## 🌐 Multilingual Support - Development Roadmap

NeuroSaathi aims to support people who are more comfortable communicating in their preferred language.

**Initial language priorities:**

- English
- Hindi
- Marathi

Future development will focus on multilingual AI conversations, speech recognition and speech generation.

Patient and caregiver language preferences will be configurable independently.

---

## 🏗️ Project Structure

```text
NeuroSaathi/
│
├── .github/
│   ├── workflows/
│   │   └── gitleaks.yml
│   └── dependabot.yml
│
├── ai/
│   └── README.md
│
├── backend/
│   └── README.md
│
├── docs/
│   ├── SECURITY-ARCHITECTURE.md
│   ├── THREAT-MODEL.md
│   ├── SCALABILITY-PLAN.md
│   └── SECURITY-ACCEPTANCE-CHECKLIST.md
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── data/
│       ├── screens/
│       ├── App.tsx
│       └── types.ts
│
├── tests/
│   └── README.md
│
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/prathameshcodex-hub/NeuroSaathi.git
```

### 2. Navigate to the frontend directory

```bash
cd NeuroSaathi/frontend
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### 5. Run validation

**ESLint:**

```bash
npm run lint
```

**Production build:**

```bash
npm run build
```

---

## 🧪 Testing & Quality

Current frontend validation includes:

- ESLint checks.
- Vite production builds.
- Manual interface and interaction testing.

Upcoming testing areas:

- Backend unit and integration tests.
- API security testing.
- XSS and injection testing.
- Load and stress testing.
- Database recovery testing.
- Accessibility and responsive design testing.

---

## 🗺️ Development Roadmap

| Phase | Development Area | Status |
|---|---|---|
| 1 | Frontend application and patient/caregiver experience | Completed |
| 2 | Initial security documentation and repository safeguards | Initial setup completed |
| 3 | Secure backend architecture and APIs |