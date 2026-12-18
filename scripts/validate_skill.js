#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
