# bash ci-log.sh <koşu> <iş adı> <çıktı>  → işin günlüğünü zaman damgasız yazar
R=kscarfi-goaltesting/tofygo-design-system
J=$(gh api "repos/$R/actions/runs/$1/jobs?per_page=60" --jq ".jobs[] | select(.name==\"$2\") | .id" | head -1)
gh api repos/$R/actions/jobs/$J/logs 2>&1 | sed -E 's/^[0-9TZ:.-]+ //; s/\x1b\[[0-9;]*m//g' > $3; wc -l < $3
