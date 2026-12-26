# iPhone koşularından biri makine alana dek bekler; hepsi iptal olursa en çok üç kez yeniden sıraya girer.
R=kscarfi-goaltesting/tofygo-design-system
runs=""
for tur in 0 1 2 3; do
  while [ -n "$runs" ]; do
    acik=0
    for r in $runs; do
      d=$(gh api "repos/$R/actions/runs/$r/jobs?per_page=60" --jq '[.jobs[] | select(.name=="iOS, derle")][0] | .status+" "+(.conclusion//"")' 2>/dev/null)
      case "$d" in
        "in_progress "*|"completed success") echo "$r makine aldı: $d"; date -u +%H:%M; exit 0;;
        "queued "*|"") acik=1;;
      esac
    done
    [ $acik = 0 ] && break
    sleep 45
  done
  echo "tur $tur: hiçbiri makine almadı ($(date -u +%H:%M))"
  [ $tur = 3 ] && break
  runs=""
  for m in macos-26 macos-15; do
    u=$(gh workflow run native.yml -R $R --ref main -f platform=iphone -f makine=$m 2>&1 | grep -o 'runs/[0-9]*' | cut -d/ -f2)
    runs="$runs $u"; sleep 3
  done
  echo "yeni koşular:$runs"
done
