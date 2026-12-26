# bekle.sh <koşu…>: hepsi bitince her birinin sonucunu ve düşen işleri yazar.
R=kscarfi-goaltesting/tofygo-design-system
for r in "$@"; do
  for i in $(seq 1 150); do
    s=$(gh api repos/$R/actions/runs/$r --jq .status 2>/dev/null)
    [ "$s" = completed ] && break
    sleep 20
  done
  gh run view $r --repo $R --json name,headSha,conclusion,jobs --jq '"'$r' "+.name+" "+.headSha[0:8]+" "+.conclusion+" | "+([.jobs[] | select(.conclusion!="skipped" and .conclusion!="success") | .name+": "+.conclusion] | join("; "))'
done
date -u +%H:%M
