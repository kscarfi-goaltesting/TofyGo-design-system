# Çalışma ağacının tamamını (commit'lenmemiş iş dahil) uzaktaki yedek dalına ileri sararak gönderir; hiçbir şeyi ezmez.
set -e
cd /home/user/tofygo-design-system
C0=$(bash /tmp/claude-0/s/845220281294/scratchpad/anlik.sh | awk '{print $2}')
git fetch -q origin +refs/heads/yedek:refs/remotes/origin/yedek
A="$(git log -1 --format=%an)"; M="$(git log -1 --format=%ae)"
C=$(printf 'Yedek: sürmekte olan iş\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01DUkCuwCh7JiNUiabz7hNQY\n' | git -c user.name="$A" -c user.email="$M" commit-tree "$C0^{tree}" -p origin/yedek -p HEAD)
git push -q origin "$C:refs/heads/yedek"
echo "anlık $C0 → yedek $(git ls-remote origin refs/heads/yedek | cut -c1-10)"
