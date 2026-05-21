export const phases = [
  {
    id: 1,
    name: 'Prompt → Vision',
    shortName: 'Vision',
    accent: '#F2D9E0',
    description:
      'Use AI to explore, articulate, and sharpen your project idea into a clear vision statement that can anchor the spec.',
    checklist: [
      'Use chat model to explore and articulate the project idea',
      'Clarify core problem, target user, and success criteria',
      'Draft a concise vision statement (2–4 sentences)',
      'Vision becomes an input to the spec — not a standalone doc',
    ],
    gate: {
      color: 'green',
      text: 'Vision is clear enough to write a spec against. If not, keep prompting.',
    },
  },
  {
    id: 2,
    name: 'Spec',
    shortName: 'Spec',
    accent: '#DDD9F5',
    description:
      'Translate the vision into a complete, audited specification covering architecture, costs, integrations, and risks.',
    checklist: [
      'Embed vision at top of spec',
      'Define architecture, services, data flows, integrations',
      'Inventory all secrets and credentials needed — names only, no values',
      'Estimate costs: API tokens, infra, scaling',
      'Run doc-currency check on every service and model',
      'Run persona review (2–3)',
      'Audit spec against spec criteria',
    ],
    promptBlock: {
      label: 'Doc-currency check prompt',
      text: `Check the current live documentation for [list each service/model/API used]. For each: record the source URL, date checked, and version or publish date. Flag anything where the docs contradict what is in the spec. If you cannot access a live doc, say so explicitly — do not skip or assume.`,
    },
    auditChecklist: [
      'Is the vision clearly represented?',
      'Are all services and tools named and justified?',
      'Are alternative options evaluated for key decisions?',
      'Is cost estimated for each major service?',
      'Are all docs current?',
      'Are secrets inventoried?',
      'Are there any single points of failure not addressed?',
    ],
    personaPicker: true,
    trafficLight: true,
    gate: {
      color: 'green',
      text: 'All personas GREEN or resolved YELLOW. No open RED items. If RED remains — stop. Pivot or abort.',
    },
  },
  {
    id: 3,
    name: 'Build Plan',
    shortName: 'Build Plan',
    accent: '#D4EDE3',
    description:
      'Decompose the spec into ordered, agent-ready tasks. No code — just clear task definitions with acceptance criteria.',
    checklist: [
      'Break spec into phases with high-level tasks',
      'No code — task descriptions, file paths, dependencies, acceptance criteria only',
      'Include mandatory secrets handling task',
      'Ensure every task is granular enough for a single agent',
      'Run persona review (2–3)',
      'Audit build plan',
    ],
    promptBlock: {
      label: 'Secrets handling prompt',
      text: `Add a task to the build plan: Define secrets handling. Specify where secrets are stored, how they are loaded, what is in .gitignore, what the model may or may not access or log, and which secrets are local-only vs. required in deployment (Vercel / Railway env vars). Never paste real secrets into chat — use placeholder names only.`,
    },
    auditChecklist: [
      'Does each task have acceptance criteria?',
      'Are dependencies between tasks explicit?',
      'Is phase ordering logical?',
      'Is every task granular enough for single agent pickup?',
      'Is secrets handling included as a named task?',
      'Does the plan fully cover the spec?',
    ],
    personaPicker: true,
    trafficLight: true,
    gate: {
      color: 'green',
      text: 'All personas GREEN or resolved YELLOW. Plan complete, ordered, agent-ready.',
    },
  },
  {
    id: 4,
    name: 'Linear Setup',
    shortName: 'Linear',
    accent: '#F5E8D0',
    description:
      'Translate the build plan into Linear issues with full context — structured and ready for model handoff.',
    checklist: [
      'Create project in Linear',
      'Create phase labels matching build plan',
      'Break every build plan task into Linear issues',
      'Each issue must include: title, acceptance criteria, file paths, dependencies, test expectations',
      'Tag each issue with its phase',
      'Define Linear contract with model before handoff',
    ],
    promptBlock: {
      label: 'Linear contract prompt',
      text: `Model Linear permissions: READ any task I point to plus its dependencies. UPDATE STATUS only on tasks I explicitly assign. COMMENT on completion with a short summary. CREATE tasks only when I explicitly say to. NEVER close a task without my confirmation. NEVER modify tasks I have not assigned. NEVER change priorities without asking.`,
    },
    gate: {
      color: 'green',
      text: 'All tasks in Linear, tagged by phase, with acceptance criteria. Contract defined.',
    },
  },
  {
    id: 5,
    name: 'Local Setup + Handoff',
    shortName: 'Handoff',
    accent: '#D5E8F5',
    description:
      'Prepare the local environment, verify secrets, and brief the model with a structured handoff prompt before any execution begins.',
    checklist: [
      'Create local project folder',
      'Add build plan markdown to folder',
      'Pre-flight: verify all secrets and env vars exist and load correctly',
      'Verify .gitignore covers all secret files before first commit',
      'Brief the model: project location, Linear connection, contract',
      'Ask model to re-verify current documentation for all services',
      'Ask model to evaluate service flow for optimization gaps before starting',
    ],
    promptBlock: {
      label: 'Handoff prompt',
      text: `The project lives at [local path]. It connects to Linear project [project name]. Your Linear permissions are: read tasks I assign, update status on completion, comment with summary, create tasks only when I say to, never close without my confirmation. Before starting: (1) re-check live documentation for [list services] and flag anything outdated. (2) Review the service flow and flag any optimization gaps or cost concerns. Report findings before taking any action.`,
    },
    gate: {
      color: 'green',
      text: 'Secrets verified. Model briefed and confirmed. Docs re-checked. Ready to build.',
    },
  },
  {
    id: 6,
    name: 'Execution Loop',
    shortName: 'Execute',
    accent: '#F5DDD4',
    description:
      'Assign tasks one at a time, execute, audit each output against the spec, and close the loop in Linear before moving on.',
    checklist: [
      'Assign next task from Linear ("work on LIN-[number]")',
      'Model executes the task',
      'Evaluate against acceptance criteria',
      'Run per-task audit',
      'E2E check — confirm no upstream breakage',
      'Update Linear: mark complete, add comment',
      'Repeat',
    ],
    perTaskAudit: [
      'Does output match the spec — not just the task?',
      'Did anything break upstream?',
      'Are tests passing?',
      'Is Linear updated with a summary?',
      'Were any secrets logged or exposed? (if yes — rotate immediately)',
      'Are docs updated if contracts or flows changed?',
    ],
    promptBlock: {
      label: 'Task complete prompt',
      text: `Task LIN-[number] is complete. Before marking done: confirm output matches the spec, confirm nothing upstream is broken, confirm tests pass, confirm no secrets were logged or exposed. Then update Linear with a one-paragraph summary: what was done, what files changed, any notes for the next task.`,
    },
    gate: {
      color: 'amber',
      text: 'All tasks complete. All Linear issues closed with summaries. Run final E2E before declaring project done.',
    },
  },
]

export const personas = [
  'Project manager',
  'Senior developer',
  'Software architect',
  'Security engineer',
  'DevOps SRE',
  'Cost FinOps',
  'End user',
  'QA test engineer',
  'Data engineer',
]

export const PERSONA_REVIEW_PROMPT = `Review this spec as a [persona]. Your job is not to approve it — your job is to find what is wrong, missing, or naive. List every assumption that could be false. List every failure mode not addressed. Rate viability: GREEN (proceed), YELLOW (proceed with listed changes), RED (do not proceed — explain why and what would need to change). Do not soften your assessment. If this is a bad idea from your perspective, say so in the first sentence.`

export const retroQuestions = [
  'What worked well?',
  'What caused the most friction or delay?',
  'Did the spec hold up or need major revision?',
  'Were any costs or service choices wrong?',
  'What would you change in this workflow next time?',
]
