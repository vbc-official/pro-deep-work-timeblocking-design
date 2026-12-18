import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "483",
  "slug": "pro-deep-work-timeblocking-design",
  "title": "Designing Time-Blocked Deep Work Schedules and Distraction Shields",
  "description": "Builds realistic time-blocked weekly schedules that protect high-leverage Deep Work blocks, batch shallow administrative tasks, and enforce digital and environmental distraction shields.",
  "category": "Career, Productivity & Creator",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Weekly Working Hours & Peak Energy",
      "detail": "Standard work schedule and hours when mental clarity is highest (e.g., 8:30 AM - 12:00 PM)."
    },
    {
      "field": "Fixed Recurring Meetings",
      "detail": "Non-negotiable team standups, 1:1s, and syncs across the week."
    },
    {
      "field": "Core Deep Work Deliverables",
      "detail": "Primary high-value outputs (coding, architecture, writing, analysis) and target weekly deep hours."
    },
    {
      "field": "Primary Distraction Vectors",
      "detail": "Top interruption sources (Slack/Teams notifications, phone, open-office drop-ins, news/social sites)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Audit Current Time & Fragmentation Leaks",
      "actions": [
        "Map existing fixed meetings onto a weekly grid to locate contiguous blocks of 90+ minutes.",
        "Identify 'Swiss-cheese' single 30-minute gaps between meetings and propose meeting consolidation."
      ]
    },
    {
      "stepTitle": "Allocate Protected Deep Work Blocks",
      "actions": [
        "Reserve 1-2 daily blocks of 90-120 minutes during peak energy hours labeled with specific work outcomes.",
        "Add a 30-minute daily overflow/buffer block to absorb urgent surprises without derailing focus blocks."
      ]
    },
    {
      "stepTitle": "Batch Shallow Work and Communication Windows",
      "actions": [
        "Create 2-3 explicit 30-minute 'Comms & Admin' windows (e.g., 11:30 AM and 4:00 PM) for email and Slack triage.",
        "Group recurring 1:1s and status syncs into adjacent afternoon slots to preserve morning focus."
      ]
    },
    {
      "stepTitle": "Configure Multi-Layer Distraction Shields",
      "actions": [
        "Define OS/browser focus modes, app blockers, phone placement rules, and Slack/Teams auto-status schedules.",
        "Draft a brief, polite team norm message explaining response SLAs during focus blocks."
      ]
    },
    {
      "stepTitle": "Implement Shutdown Ritual & Re-Planning",
      "actions": [
        "Design a 10-minute end-of-day shutdown ritual: update task list, draft tomorrow's time blocks, and close work tabs.",
        "Run a Friday 15-minute calendar audit to protect next week's Deep Work blocks before meetings fill them."
      ]
    }
  ],
  "rules": [
    "4-Hour Deep Work Ceiling: Most knowledge workers sustain a maximum of 3-4 hours of true Deep Work per day.",
    "90-Minute Minimum Block: Never schedule a Deep Work session shorter than 60-90 minutes.",
    "Time-Block Flexibility Rule: When a block is disrupted, redraw the rest of the day in 2 minutes rather than abandoning the plan."
  ],
  "pitfalls": [
    "Scheduling 8 hours of back-to-back Deep Work with no breaks, transitions, or lunch buffers.",
    "Leaving Slack/email open 'just in case' on a second monitor during focus blocks.",
    "Blocking calendar time without telling teammates how to reach you in a genuine emergency.",
    "Treating time-blocking as a rigid prison rather than a dynamic intention tool."
  ],
  "checklist": [
    "Ideal Weekly Time-Block Template (hourly grid) tailored to fixed meetings.",
    "Multi-layer Distraction Shield setup checklist (OS, browser, phone, workspace).",
    "Team SLA & Slack status message templates for focus blocks.",
    "10-minute Daily Shutdown Ritual checklist."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
