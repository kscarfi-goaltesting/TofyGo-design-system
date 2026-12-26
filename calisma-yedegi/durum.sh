# Kalan koşuların tek satırlık durumu. Verilen koşu biterse ya da süre dolarsa döner: durum.sh KOŞU SANİYE
R=kscarfi-goaltesting/tofygo-design-system
end=$(( $(date +%s) + ${2:-100} ))
while [ $(date +%s) -lt $end ]; do [ "$(gh api repos/$R/actions/runs/$1 --jq .status 2>/dev/null)" = completed ] && break; sleep 10; done
for r in 51668068185 51668078803 51668082041 51668093327; do
  echo "$r $(gh api repos/$R/actions/runs/$r --jq '[.name,.status,.conclusion//""]|join(" ")') | $(gh api "repos/$R/actions/runs/$r/jobs?per_page=60" --jq '[.jobs[] | select(.conclusion!="skipped" and .conclusion!="success") | .name+" "+.status+" "+(.conclusion//"")] | join("; ")')"
done
date -u +%H:%M
