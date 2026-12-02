#!/bin/sh
# usage: shoot.sh URL OUT.png [W H] [budget_ms]
W=${3:-1440}; H=${4:-900}; B=${5:-8000}
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --hide-scrollbars --no-first-run --mute-audio \
  --window-size=$W,$H --virtual-time-budget=$B --screenshot="$(cygpath -w "$2")" "$1" >/dev/null 2>&1
ls -la "$2" | awk '{print $5, $9}'
