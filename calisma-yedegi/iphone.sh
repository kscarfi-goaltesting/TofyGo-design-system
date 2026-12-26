# iPhone koşusu bitince makine bulamayan parçayı bir kez daha başlatır.
R=kscarfi-goaltesting/tofygo-design-system; r=51653224642
bitir() { for i in $(seq 1 400); do [ "$(gh api repos/$R/actions/runs/$r --jq .status 2>/dev/null)" = completed ] && return; sleep 20; done; }
ozet() { gh run view $r --repo $R --json conclusion,jobs --jq '.conclusion+" | "+([.jobs[] | select(.conclusion!="skipped") | .name+": "+.conclusion] | join("; "))'; }
bitir; ozet
if gh run view $r --repo $R --json jobs --jq '[.jobs[] | select(.name=="iOS, tur 2") | .conclusion] | join("")' | grep -q cancelled; then
  gh run rerun $r --repo $R --failed && sleep 30 && bitir && echo "yeniden:" && ozet
fi
date -u +%H:%M
