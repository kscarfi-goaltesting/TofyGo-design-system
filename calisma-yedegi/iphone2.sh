R=kscarfi-goaltesting/tofygo-design-system; r=$1
for i in $(seq 1 500); do [ "$(gh api repos/$R/actions/runs/$r --jq .status 2>/dev/null)" = completed ] && break; sleep 20; done
gh run view $r --repo $R --json conclusion,headSha,jobs --jq '.headSha[0:8]+" "+.conclusion+" | "+([.jobs[] | select(.conclusion!="skipped") | .name+": "+.conclusion] | join("; "))'
date -u +%H:%M
