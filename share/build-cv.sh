#!/usr/bin/env bash
# Renders the /cv page to public/Hima-Manne-CV.pdf with headless Chrome.
# Builds the site, serves the build on a local port, prints /cv, then stops the server.
# Usage: bash share/build-cv.sh
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
port="${PORT:-4499}"

cd "$root"
npx ng build --configuration production >/dev/null

# A tiny server with an SPA fallback, so /cv serves index.html like Cloudflare does.
python3 - "$root/dist/HimaPortfolio/browser" "$port" <<'PY' &
import http.server, os, sys, functools
root, port = sys.argv[1], int(sys.argv[2])
class SPA(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        if not os.path.exists(self.translate_path(self.path.split('?')[0])):
            self.path = '/index.html'
        return super().send_head()
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(SPA, directory=root)).serve_forever()
PY
server=$!
trap 'kill $server 2>/dev/null' EXIT
sleep 1

"$chrome" --headless=new --disable-gpu --no-pdf-header-footer --force-prefers-reduced-motion \
  --virtual-time-budget=10000 --print-to-pdf="$root/public/Hima-Manne-CV.pdf" "http://127.0.0.1:$port/cv" >/dev/null 2>&1

echo "Wrote public/Hima-Manne-CV.pdf"
