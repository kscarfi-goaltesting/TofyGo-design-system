#!/bin/bash
# dusen.sh <koşu kimliği> "<iş adı>" [satır]: işin kalite kapısı çıktısını verir
R=repos/kscarfi-goaltesting/tofygo-design-system/actions
J=$(gh api $R/runs/$1/jobs --paginate --jq ".jobs[]|select(.name==\"$2\")|.id")
gh api $R/jobs/$J/logs 2>/dev/null | cut -c30- | awk '/Post job cleanup/{p=0} p; /^##\[endgroup\]/{p=1}' | grep -vE '^(\(Reading|Get:|Hit:|lib|\|)' | grep -nE -A200 'node scripts/verify|✗|✓ [A-ZÜİ].*\([0-9]+ sn\)' | cut -c1-${4:-360} | tail -${3:-70}
