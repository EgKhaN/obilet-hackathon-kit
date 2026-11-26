#!/usr/bin/env bash
# Yarı otomatik araç değiştirme.
# Kullanım: ./switch.sh codex A   |  ./switch.sh claude B   |  ./switch.sh ag C
TOOL=$1; LANE=$2
if [ -z "$TOOL" ] || [ -z "$LANE" ]; then
  echo "Kullanım: ./switch.sh <claude|codex|ag> <A|B|C>"
  exit 1
fi
PROMPT="AGENTS.md'deki oturum protokolünü uygula. Lane: $LANE. HANDOFF.md varsa oradan devam et."
git add -A && git commit -m "handoff wip ($LANE)" --no-verify 2>/dev/null
git push 2>/dev/null
case $TOOL in
  claude) claude "$PROMPT" ;;
  codex)  codex "$PROMPT" ;;
  ag)     echo "Antigravity'yi aç (veya 'agy' CLI), şu prompt'u yapıştır:"; echo "$PROMPT" ;;
  *) echo "Bilinmeyen araç: $TOOL (claude|codex|ag kullanın)"; exit 1 ;;
esac
