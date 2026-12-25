// Case studies — anonymized.
//
// Clients are described by type and region only, never by name, logo or
// product URL. Every fact is drawn from the project records in `site.ts`
// (portfolio) or from the project's own code and docs (`architecture`,
// `engineering`). Do not add metrics that have not been confirmed.
//
// Voice: plain-spoken, solution- and architecture-led. Say what the
// problem was, what we designed, and what runs today. AI is one tool
// among several, mentioned only where it was genuinely part of the build.

export type CaseStudy = {
  slug: string;
  /** Anonymized client description, e.g. "Healthcare software provider, Europe". */
  client: string;
  /** Short name used in page titles and search results. */
  title: string;
  /** Plain, outcome-led headline. */
  headline: string;
  sector: "Healthcare" | "Consumer technology" | "Research & education" | "Productivity";
  services: string[];
  summary: string;
  challenge: string;
  approach: string[];
  outcomes: string[];
  /** Optional: main components of the system, as built. Drawn from the project's own code. */
  architecture?: { component: string; detail: string }[];
  /** Optional: reliability, security and release-engineering details, as built. */
  engineering?: string[];
  /** Optional confirmed headline figure. */
  metric?: { value: string; label: string };
  technologies: string[];
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "clinic-management-platform",
    title: "Clinic Management Platform",
    client: "Healthcare software provider, Europe",
    headline: "A unified clinic management platform in production with 100+ doctors",
    sector: "Healthcare",
    services: ["Solution Architecture", "Desktop Applications"],
    summary:
      "Clinics were running scheduling, records and daily operations across separate tools. We designed and built a single platform for the whole doctor and patient workflow, and took it from a blank page to production.",
    challenge:
      "Each part of a clinic's day lived in a different place, so staff re-entered the same data and nobody had the full picture. The replacement had to run on the hardware clinics already owned, perform under peak clinical load, and meet European data-protection requirements.",
    approach: [
      "Designed one data model for doctors, patients and appointments, instead of bolting modules together.",
      "Chose a cross-platform desktop architecture so clinics could keep their existing machines.",
      "Put records on PostgreSQL for consistency and a clear audit trail.",
      "Led a team of five engineers from the first architecture sketch to the production release.",
    ],
    outcomes: [
      "In daily use by more than 100 doctors and clinics.",
      "One system for doctor and patient management, end to end.",
      "Built from scratch to production by a team of five.",
    ],
    metric: { value: "100+", label: "doctors and clinics in production" },
    technologies: ["Electron", "React", "Node.js", "PostgreSQL"],
    featured: true,
  },
  {
    slug: "clinical-documentation-platform",
    title: "Clinical Documentation Platform",
    client: "Healthcare technology company, United States",
    headline: "Clinical notes, medical codes and EHR entry on one platform",
    sector: "Healthcare",
    services: ["AI Enablement", "SaaS Product Engineering", "Desktop Applications"],
    summary:
      "Clinicians were spending hours a day on session notes and medical coding in separate tools. We built a platform that records the session, drafts the note in the practice's own format, suggests diagnosis and procedure codes with a rationale, and writes the result back into the practice's EHR.",
    challenge:
      "Notes, coding and the EHR lived in different places, so every session meant entering the same information more than once. Generic transcription tools couldn't produce notes in the format each practice uses. Audio could not be lost when a clinic's connection dropped, and patient data had to be handled to US healthcare requirements.",
    approach: [
      "Made the recording the first thing that is saved. Audio is captured in 10-second chunks, kept locally and uploaded through resumable sessions, so a dropped connection delays a note instead of losing it.",
      "Put three speech-to-text providers in a fallback chain, and generated notes with several frontier model families, with prompts versioned and rolled out in stages.",
      "Shipped 14 built-in note types for behavioral health and general medicine, including SOAP, DAP, EMDR and psychiatric intake and follow-up, plus custom templates clinicians build themselves.",
      "Produced ICD-10-CM and CPT code suggestions as their own step, each with a rationale and, for diagnoses, a confidence level.",
      "Wrote finished notes back into eight EHR systems through browser automation, with the clinician choosing the appointment and note type before anything is sent.",
    ],
    architecture: [
      { component: "Web app", detail: "React and Redux single-page app that clinicians use day to day." },
      { component: "Desktop", detail: "Electron apps for macOS and Windows, including a menu-bar companion that starts a session in one click and keeps recordings safe offline." },
      { component: "Backend", detail: "Python and Django REST API on PostgreSQL, with Celery workers on separate queues for interactive and batch work, and websockets for live status." },
      { component: "Audio", detail: "Chunked, resumable uploads to cloud object storage. The final chunk triggers transcription, which calls back to start note generation." },
      { component: "AI", detail: "Speech-to-text with provider fallback. Note generation and coding on frontier language models, with prompts managed and versioned outside the code." },
      { component: "Integrations", detail: "Eight EHRs through browser automation, a nightly pull of each clinician's schedule, insurance eligibility checks, an AI voice receptionist, billing and e-signature." },
    ],
    engineering: [
      "EHR credentials are stored in encrypted fields, and business associate agreements are signed as part of onboarding.",
      "Audit logging on template changes and recording errors. Records are only soft-deleted, so clinical history is never removed by a cascade.",
      "Failed uploads retry automatically and are recovered on the next launch. The clinician is told the recording is saved offline, not that it failed.",
      "Error monitoring is configured so model prompts and responses are not captured in error reports.",
      "Signed and notarized desktop builds with auto-update, and separate development, staging and production environments.",
    ],
    outcomes: [
      "Clinicians spend hours less on documentation each day.",
      "Note, codes and EHR entry handled in one flow instead of three tools.",
      "Running in production, with continuous development since late 2023.",
    ],
    metric: { value: "3 hrs", label: "of documentation saved per clinician, daily" },
    technologies: ["React", "Electron", "Python", "Django", "PostgreSQL", "Celery", "Speech recognition", "LLMs"],
    featured: true,
  },
  {
    slug: "workplace-wellbeing-desktop-app",
    title: "Enterprise Desktop Software",
    client: "Global consumer electronics brand",
    headline: "Enterprise desktop software for a global hardware brand",
    sector: "Consumer technology",
    services: ["Desktop Applications", "Custom Software"],
    summary:
      "A global hardware brand wanted software that helps people build healthier work habits. We built a desktop app for macOS and Windows that runs quietly in the background, along with its cloud backend and a dashboard for organizations rolling it out to teams. It has shipped continuously since 2020.",
    challenge:
      "The app had to run all day on very different machines without slowing anyone down, and know when a reminder would interrupt a call. It also had to respect privacy on a device people use for everything, and ship to a large audience under the brand's own product standards.",
    approach: [
      "Built the app on Electron with an Angular interface, and shared one TypeScript library between the desktop app and the backend.",
      "Added small native modules where Electron can't see enough: Swift and Objective-C on macOS to detect camera and microphone use, and a C# helper service on Windows for idle detection and Focus Assist.",
      "Made reminders context-aware, so they hold off during meetings, using Google and Outlook calendar connections and live camera and microphone state.",
      "Shipped breathing, eye and body exercises and eye-break timers, plus an optional posture coach that runs pose detection locally.",
      "Built the cloud side on AWS: a serverless API, managed sign-in, and an organization dashboard for business customers.",
    ],
    architecture: [
      { component: "Desktop app", detail: "Electron main process with separate windows for the dashboard, exercises and notification overlays." },
      { component: "Interface", detail: "Angular and Angular Material, with charts for activity and habit views." },
      { component: "Native layer", detail: "Swift and Objective-C modules on macOS, and C# and C++ on Windows, for media, idle and focus detection." },
      { component: "Cloud", detail: "AWS Lambda API with Cognito sign-in, DynamoDB and DocumentDB, email and notifications, and infrastructure defined in CDK and Terraform." },
      { component: "Admin", detail: "Angular dashboard for organizations deploying the app across teams." },
    ],
    engineering: [
      "Input hooks record only that activity happened, never what was typed. Local data is encrypted with a key held in the operating system's secure storage.",
      "Designed to stay under 1% CPU while running in the background.",
      "Signed Windows installers and notarized macOS builds for Intel and Apple silicon.",
      "Auto-update checks every 30 minutes and waits until the user isn't in a meeting or an exercise. Releases move through dev, alpha and public channels.",
      "A CI pipeline builds, signs and publishes each platform, uploads crash-reporting source maps for every release, and generates open-source license declarations automatically.",
    ],
    outcomes: [
      "Released under the client's own brand on macOS and Windows.",
      "In continuous release since 2020.",
      "Well-being features built into the working day, with reminders that respect meetings and focus time.",
      "Team-level reporting for organizations through the admin dashboard.",
    ],
    technologies: ["Electron", "Angular", "TypeScript", "Swift", "C#", "AWS Lambda", "MediaPipe"],
    featured: true,
  },
  {
    slug: "voice-driven-clinical-workflow",
    title: "Voice-Driven Clinical Workflow",
    client: "Clinical software company",
    headline: "From the consultation to a finished note in the EHR, without the keyboard",
    sector: "Healthcare",
    services: ["AI Enablement", "Custom Software", "Desktop Applications"],
    summary:
      "Typing notes during consultations was pulling doctors' attention away from patients. We built an app that listens to the consultation, turns it into a structured clinical note, and puts that note into the clinic's EHR, whether the EHR runs in a browser or on the desktop.",
    challenge:
      "Clinical software that needs a keyboard and mouse makes the doctor look at a screen instead of the patient. A fix had to keep pace with the consultation instead of leaving the note for later, and it had to work with the EHRs clinics already use, many of which have no API to write to.",
    approach: [
      "Captured the consultation in one-minute audio segments and sent each to cloud speech-to-text as it completed, with retries and a second provider as fallback, so the transcript builds during the visit.",
      "Generated the note section by section, in parallel, with large language models, so the full note is ready shortly after the consultation ends.",
      "Wrote notes into EHRs without needing their APIs: a browser extension fills fields in web-based EHRs, and a signed local helper types into desktop EHRs, with field mapping kept in configuration.",
      "Kept a dictation mode for clinicians who prefer to speak the note directly.",
    ],
    architecture: [
      { component: "Desktop app", detail: "Electron with a Vue 3 and PrimeVue interface. Notes are stored locally in SQLite." },
      { component: "Speech", detail: "Cloud speech-to-text on one-minute segments, with a second provider as fallback." },
      { component: "Note generation", detail: "Python serverless functions on Azure calling Azure OpenAI, one call per note section." },
      { component: "API", detail: "Node.js and Express service with token-based auth over a SQL database." },
      { component: "EHR bridge", detail: "A Manifest V3 browser extension that talks to the app over a local websocket, plus a Windows automation helper for desktop EHRs." },
    ],
    engineering: [
      "The browser extension receives notes from the app over a local connection on the same machine, so no extra cloud service sits between the app and the EHR.",
      "Speech-to-text calls retry up to five times before falling back to the second provider.",
      "Signed and notarized universal macOS builds, signed Windows installers including the bundled helper, and Linux builds.",
      "Auto-update with alpha, beta and stable channels.",
    ],
    outcomes: [
      "The note is drafted from the conversation, not typed during it.",
      "Notes go into browser-based and desktop EHRs without an EHR API.",
      "Doctors keep more of their attention on the patient.",
      "A browser-only version that streams audio over a secure websocket is in development.",
    ],
    technologies: ["Electron", "Vue", "Node.js", "Python", "Azure Functions", "Azure OpenAI", "SQLite"],
    featured: true,
  },
  {
    slug: "research-data-analysis-tool",
    title: "Research Data Analysis Platform",
    client: "University biology department, United States",
    headline: "A research analysis platform that replaces ad-hoc scripts with one governed workflow",
    sector: "Research & education",
    services: ["Custom Software", "Desktop Applications"],
    summary:
      "Researchers were assembling scripts by hand for every experiment. We built an internal desktop tool for selecting microscopic datasets, running model-based analysis on them, and comparing the results visually.",
    challenge:
      "Each experiment depended on hand-assembled scripts, data files and plotting code. The process was slow, hard to reproduce, and dependent on a few individuals.",
    approach: [
      "Built a desktop app for selecting and managing microscopic datasets.",
      "Put model-based analysis directly into the workflow, with Python under the hood.",
      "Added scientific visualization for reviewing and comparing results.",
    ],
    outcomes: [
      "Used in-house for model testing on microscopic data.",
      "Analysis runs inside one tool instead of ad-hoc scripts.",
      "Results shown as scientific visualizations.",
    ],
    technologies: ["Electron", "Python", "Data visualization"],
  },
  {
    slug: "medical-audit-analytics",
    title: "Medical Audit Analytics Platform",
    client: "Medical education institution, United Kingdom",
    headline: "Audit analytics shared across in-house teams and remote experts",
    sector: "Healthcare",
    services: ["Custom Software", "Desktop Applications"],
    summary:
      "A medical institution needed to analyze complex audit data and calculate results the same way every time. We built a purpose-made analytics tool with visual reporting that in-house staff and remote health experts use together.",
    challenge:
      "Audit results were calculated by hand, so they varied with whoever did the work. Findings also had to be shared with experts outside the organization.",
    approach: [
      "Designed a structured model for audit datasets and the calculations run on them.",
      "Built repeatable result calculation and visual reports.",
      "Set it up so in-house and remote reviewers work in the same tool.",
    ],
    outcomes: [
      "Used by the institution's team and remote health experts.",
      "Results calculated the same way every time.",
      "Audit findings shown as visual reports.",
    ],
    technologies: ["Electron", "React", "Data visualization", "Node.js"],
  },
  {
    slug: "meeting-documentation-platform",
    title: "Meeting Documentation Platform",
    client: "Productivity software company",
    headline: "Meeting capture, documentation and action tracking, with no bot in the call",
    sector: "Productivity",
    services: ["SaaS Product Engineering", "AI Enablement", "Desktop Applications"],
    summary:
      "Decisions and follow-ups were getting lost after meetings. We built a product that records meetings from the desktop without a bot joining the call, transcribes them with speaker labels, writes up the documentation, and sends the actions to the tools teams already use.",
    challenge:
      "Manual meeting notes were inconsistent and incomplete, so decisions and follow-ups were lost. Bots that join calls put people off, so capture had to happen on the user's own machine, reliably, across native apps and browser calls. And the output had to land where the work is tracked, not in another inbox.",
    approach: [
      "Built native macOS recorders that capture system audio and the microphone as separate streams, so no bot joins the call.",
      "Detected meetings automatically across native meeting apps, desktop call apps and browser calls.",
      "Ran each recording through a worker pipeline: merge the audio, transcribe, segment, assign speakers, then summarize, index and extract action items in parallel.",
      "Sent action items to CRM, issue-tracking, project and chat tools, including HubSpot, Linear, Jira, Asana, Notion and Slack.",
      "Added search across past meetings that combines vector and full-text search, and a chat over meeting history that is also available as an MCP server.",
    ],
    architecture: [
      { component: "Desktop", detail: "Electron, React and TypeScript, with Swift recorders, a rich-text editor for notes, and spreadsheet export." },
      { component: "Mobile", detail: "React Native (Expo) app with background recording on iOS and Android." },
      { component: "Audio service", detail: "Node.js service for chunked multipart uploads to object storage, with raw audio cleaned up automatically after three days." },
      { component: "Processing", detail: "Python workers on Celery and Redis for transcription with speaker labels, speaker assignment and language-model summaries." },
      { component: "Data", detail: "PostgreSQL, multi-tenant by organization with row-level security, vector and full-text search, and Google and Microsoft sign-in." },
      { component: "Collaboration", detail: "Shared team spaces with admin, editor and viewer roles, in 10 interface languages." },
    ],
    engineering: [
      "Recording reliability: fail-fast start, rollback of failed starts, escalating stop signals, and a health banner when a recorder is missing.",
      "Search moved from two separate engines onto PostgreSQL, and database storage was cut from 15 GB to 8.9 GB.",
      "Structured logging across the desktop app, audio service and workers, and a watchdog that recovers stalled chat streams.",
      "Signed and notarized macOS builds with hardened runtime and auto-update.",
    ],
    outcomes: [
      "Meetings captured without a bot in the call.",
      "Documentation and action items produced automatically and delivered to the tools teams already use.",
      "macOS and mobile apps, in 10 languages.",
    ],
    technologies: ["Electron", "React", "TypeScript", "Swift", "Python", "PostgreSQL", "React Native", "Speech recognition"],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
