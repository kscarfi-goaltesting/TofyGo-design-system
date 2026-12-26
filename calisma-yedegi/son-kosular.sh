# Referans ve denetim bitince: yalnızca görsel karşılaştırma eski referansla düştüyse bir kez yeniden koşturur.
R=kscarfi-goaltesting/tofygo-design-system
ref=$1; den=$2
bitir() { for i in $(seq 1 200); do [ "$(gh api repos/$R/actions/runs/$1 --jq .status 2>/dev/null)" = completed ] && return; sleep 15; done; }
ozet() { gh run view $1 --repo $R --json name,headSha,conclusion,jobs --jq '.name+" "+.headSha[0:8]+" "+.conclusion+" | "+([.jobs[] | select(.conclusion!="skipped" and .conclusion!="success") | .name+": "+.conclusion] | join("; "))'; }
bitir $ref; ozet $ref
bitir $den; ozet $den
dusen=$(gh run view $den --repo $R --json jobs --jq '[.jobs[] | select(.conclusion=="failure") | .name] | join(";")')
if [ "$dusen" = "Görsel karşılaştırma" ]; then
  gh run rerun $den --repo $R --failed; sleep 30; bitir $den; echo "yeniden:"; ozet $den
fi
date -u +%H:%M
