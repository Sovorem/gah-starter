#!/usr/bin/env bash
# Մի քանի arena master server background-ում միաժամանակ աշխատեցնելու script (Ctrl+C-ն բոլորը կանգնեցնում է)
set -uo pipefail

if [ -z "${1:-}" ]; then
  echo "Օգտագործում՝ $0 <instance-ների քանակ>"
  exit 1
fi

count="$1"
pids=()

stop_all() {
  echo
  echo "Բոլոր server instance-ները կանգնեցվում են..."
  for pid in "${pids[@]}"; do
    kill -TERM "$pid" 2>/dev/null || true
  done
  exit 0
}
trap stop_all INT TERM

for ((i = 0; i < count; i++)); do
  npx tsx ./src/server/index.ts &
  pids+=("$!")
done

wait
