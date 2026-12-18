#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="483"
SKILL_SLUG="pro-deep-work-timeblocking-design"
REPO_URL="https://github.com/vbc-official/pro-deep-work-timeblocking-design.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Weekly Working Hours & Peak Energy" "Standard work schedule and hours when mental clarity is highest (e.g., 8:30 AM - 12:00 PM)."
  printf '  - %s: %s\n' "Fixed Recurring Meetings" "Non-negotiable team standups, 1:1s, and syncs across the week."
  printf '  - %s: %s\n' "Core Deep Work Deliverables" "Primary high-value outputs (coding, architecture, writing, analysis) and target weekly deep hours."
  printf '  - %s: %s\n' "Primary Distraction Vectors" "Top interruption sources (Slack/Teams notifications, phone, open-office drop-ins, news/social sites)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Ideal Weekly Time-Block Template (hourly grid) tailored to fixed meetings."
  printf '%s\n' "2. [ ] Multi-layer Distraction Shield setup checklist (OS, browser, phone, workspace)."
  printf '%s\n' "3. [ ] Team SLA & Slack status message templates for focus blocks."
  printf '%s\n' "4. [ ] 10-minute Daily Shutdown Ritual checklist."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
