# Designing Time-Blocked Deep Work Schedules and Distraction Shields (Thiết kế lịch trình Time-Blocking cho Deep Work và chặn xao nhãng)

> **Category / Danh mục:** Career, Productivity & Creator | **Repository:** `vbc-official/pro-deep-work-timeblocking-design` | **License:** MIT

- **EN:** Builds realistic time-blocked weekly schedules that protect high-leverage Deep Work blocks, batch shallow administrative tasks, and enforce digital and environmental distraction shields.
- **VI:** **Thiết kế lịch trình Time-Blocking cho Deep Work và chặn xao nhãng** - Xây dựng thời khóa biểu tuần theo khối thời gian thực tế để bảo vệ các khung giờ làm việc sâu giá trị cao, gom việc hành chính và dựng hàng rào chống xao nhãng số.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Designing Time-Blocked Deep Work Schedules and Distraction Shields** (**Thiết kế lịch trình Time-Blocking cho Deep Work và chặn xao nhãng**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Days feel fragmented by back-to-back meetings, Slack pings, and context switching with zero uninterrupted output.
- Designing a sustainable weekly template for software engineering, writing, research, or strategic leadership.
- Establishing clear team communication expectations so deep focus blocks are respected.
- Recovering from chronic multitasking and attention residue.

**Sample Prompts (EN / VI):**
- *"Use `pro-deep-work-timeblocking-design` to execute Designing Time-Blocked Deep Work Schedules and Distraction Shields for my current project."*
- *"Áp dụng skill `pro-deep-work-timeblocking-design` (Thiết kế lịch trình Time-Blocking cho Deep Work và chặn xao nhãng) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Designing Time-Blocked Deep Work Schedules and Distraction Shields."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Attention Residue Minimization: Every quick check of Slack or email costs 15-23 minutes of cognitive recovery.
- Energy-Matched Scheduling: Place cognitively demanding Deep Work during peak biological energy hours, not leftover gaps.
- Batching Shallow Work: Compress email, Slack, admin, and routine 1:1s into dedicated afternoon or transition blocks.
- Realistic Buffers: A schedule packed at 100% capacity shatters on the first unexpected interruption.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Weekly Working Hours & Peak Energy** | Standard work schedule and hours when mental clarity is highest (e.g., 8:30 AM - 12:00 PM). |
| **Fixed Recurring Meetings** | Non-negotiable team standups, 1:1s, and syncs across the week. |
| **Core Deep Work Deliverables** | Primary high-value outputs (coding, architecture, writing, analysis) and target weekly deep hours. |
| **Primary Distraction Vectors** | Top interruption sources (Slack/Teams notifications, phone, open-office drop-ins, news/social sites). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Weekly Working Hours & Peak Energy": "<Standard work schedule and hours when mental cla>",
  "Fixed Recurring Meetings": "<Non-negotiable team standups, 1:1s, and syncs ac>",
  "Core Deep Work Deliverables": "<Primary high-value outputs (coding, architecture>",
  "Primary Distraction Vectors": "<Top interruption sources (Slack/Teams notificati>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Audit Current Time & Fragmentation Leaks
  - Map existing fixed meetings onto a weekly grid to locate contiguous blocks of 90+ minutes.
  - Identify 'Swiss-cheese' single 30-minute gaps between meetings and propose meeting consolidation.

### Step 2: Allocate Protected Deep Work Blocks
  - Reserve 1-2 daily blocks of 90-120 minutes during peak energy hours labeled with specific work outcomes.
  - Add a 30-minute daily overflow/buffer block to absorb urgent surprises without derailing focus blocks.

### Step 3: Batch Shallow Work and Communication Windows
  - Create 2-3 explicit 30-minute 'Comms & Admin' windows (e.g., 11:30 AM and 4:00 PM) for email and Slack triage.
  - Group recurring 1:1s and status syncs into adjacent afternoon slots to preserve morning focus.

### Step 4: Configure Multi-Layer Distraction Shields
  - Define OS/browser focus modes, app blockers, phone placement rules, and Slack/Teams auto-status schedules.
  - Draft a brief, polite team norm message explaining response SLAs during focus blocks.

### Step 5: Implement Shutdown Ritual & Re-Planning
  - Design a 10-minute end-of-day shutdown ritual: update task list, draft tomorrow's time blocks, and close work tabs.
  - Run a Friday 15-minute calendar audit to protect next week's Deep Work blocks before meetings fill them.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- 4-Hour Deep Work Ceiling: Most knowledge workers sustain a maximum of 3-4 hours of true Deep Work per day.
- 90-Minute Minimum Block: Never schedule a Deep Work session shorter than 60-90 minutes.
- Time-Block Flexibility Rule: When a block is disrupted, redraw the rest of the day in 2 minutes rather than abandoning the plan.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Scheduling 8 hours of back-to-back Deep Work with no breaks, transitions, or lunch buffers.
- [!] Leaving Slack/email open 'just in case' on a second monitor during focus blocks.
- [!] Blocking calendar time without telling teammates how to reach you in a genuine emergency.
- [!] Treating time-blocking as a rigid prison rather than a dynamic intention tool.

### Verification Checklist
- [ ] Ideal Weekly Time-Block Template (hourly grid) tailored to fixed meetings.
- [ ] Multi-layer Distraction Shield setup checklist (OS, browser, phone, workspace).
- [ ] Team SLA & Slack status message templates for focus blocks.
- [ ] 10-minute Daily Shutdown Ritual checklist.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/pro-deep-work-timeblocking-design.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\pro-deep-work-timeblocking-design` (Windows) or `~/.gemini/config/plugins/pro-deep-work-timeblocking-design` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/pro-deep-work-timeblocking-design/` into `.agents/skills/pro-deep-work-timeblocking-design` or `.claude/skills/pro-deep-work-timeblocking-design`.

### Repository Layout / Cấu trúc tệp
```text
pro-deep-work-timeblocking-design/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/pro-deep-work-timeblocking-design/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
