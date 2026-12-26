# Çalışma ağacının anlık yedeği: HEAD'e ve index'e dokunmadan ayrı bir başvuruya yazar.
cd /home/user/tofygo-design-system || exit 1
export GIT_INDEX_FILE=$(mktemp -u /tmp/claude-0/s/845220281294/scratchpad/idx.XXXX)
cp .git/index "$GIT_INDEX_FILE" && git add -A && T=$(git write-tree) && C=$(git commit-tree "$T" -p HEAD -m "anlık yedek $(date -u +%H:%M)") && git update-ref refs/anlik/$(date -u +%H%M) "$C" && echo "yedek $C"
rm -f "$GIT_INDEX_FILE"
