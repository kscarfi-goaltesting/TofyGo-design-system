# Verilen koşular bitene kadar bekler, düşen işlerin adını yazar.
R=kscarfi-goaltesting/tofygo-design-system
for run in "$@"; do
  while :; do
    s=$(gh api "repos/$R/actions/runs/$run" --jq '[.status,.conclusion]|join(" ")' 2>/dev/null)
    case "$s" in completed*) break;; esac
    sleep 30
  done
  echo "$run $s"
  gh api "repos/$R/actions/runs/$run/jobs?per_page=40" --jq '.jobs[] | select(.conclusion!="success" and .conclusion!="skipped") | [.id,.name,.conclusion, ([.steps[]? | select(.conclusion=="failure") | .name] | join(" / "))] | @tsv'
done
date -u +%H:%M
