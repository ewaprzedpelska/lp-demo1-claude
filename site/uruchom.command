#!/bin/zsh
# Double-click in Finder to start the landing page and open it in the browser.
cd "$(dirname "$0")"
if ! command -v npm >/dev/null 2>&1; then
  echo "Brak Node.js. Zainstaluj go ze strony https://nodejs.org (wersja LTS) i uruchom ten plik ponownie."
  read -k 1
  exit 1
fi
[ -d node_modules ] || npm install
npx vite --open --port 5174
