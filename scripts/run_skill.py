#!/usr/bin/env python3
"""Python runner and input validator for pro-deep-work-timeblocking-design."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
