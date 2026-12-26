# Kullanım: kopya-ac.sh <ad>   Ana ağacın çalışan bir kopyasını $S/ek-agac/<ad> altında açar (commit'siz işle birlikte).
set -e
S=/tmp/claude-0/s/845220281294/scratchpad; to=$S/ek-agac/$1
cd /home/user/tofygo-design-system
git worktree add -q --detach --no-checkout "$to" HEAD
tar --exclude=./.git --exclude=./.claude --exclude=./.gorsel --exclude=./dist-site --exclude=node_modules -cf - . | tar -C "$to" -xf -
cp -al node_modules "$to/node_modules"
rm -rf "$to"/node_modules/.cache "$to"/node_modules/.vite "$to"/node_modules/.vitest
find . -name node_modules -not -path './node_modules/*' -not -path './.claude/*' -prune -print | while read -r m; do [ "$m" = ./node_modules ] || { mkdir -p "$to/$(dirname "$m")"; cp -a "$m" "$to/$m"; rm -rf "$to/$m/.cache" "$to/$m/.vite"; }; done
git -C "$to" reset -q
