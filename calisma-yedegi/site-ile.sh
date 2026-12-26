#!/usr/bin/env bash
# Derlenmiş siteyi yalnızca bir komut sürerken sunar.
#   bash site-ile.sh <klasör> <kapı> <komut…>     Komuttaki {site} adresle değişir.
cd /home/user/tofygo-design-system
folder=$1; port=$2; shift 2
if curl -s -o /dev/null -m 2 "http://127.0.0.1:$port/"; then echo "Kapı dolu: $port"; exit 2; fi
node scripts/lib/serve.ts "$folder" "$port" /TofyGo-design-system > /dev/null 2>&1 & server=$!
trap 'kill $server 2>/dev/null' EXIT
site="http://127.0.0.1:$port/TofyGo-design-system"
for i in $(seq 1 40); do curl -s -o /dev/null -m 2 "$site/" && break; sleep 0.25; done
# Kendi alt kabuğunda koşar: içindeki `wait` sunucuyu beklemez.
(eval "${*//\{site\}/$site}")
