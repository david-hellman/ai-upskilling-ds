#!/usr/bin/env bash
# Run before pushing: this repo is public. Fails if tracked files (or commit authors)
# contain anything that should not be published.
set -u
cd "$(git rev-parse --show-toplevel)"
fail=0
EXCLUDE=(':!package-lock.json' ':!scripts/check-public.sh')

scan() { # label, pattern
  local out
  out=$(git grep -n -I -i -E "$2" -- . "${EXCLUDE[@]}" || true)
  if [ -n "$out" ]; then echo "FOUND: $1"; echo "$out" | cut -c1-160; echo; fail=1; fi
}

scan "Figma file links or keys" 'figma\.com/(design|file|board|make|proto|slides)/[A-Za-z0-9]{10,}|file[_-]?key["'"'"' :=]+[A-Za-z0-9]{20,}'
scan "Secrets and tokens" 'AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}|xox[abp]-|figd_[A-Za-z0-9_-]{10,}|BEGIN (RSA |OPENSSH |EC )?PRIVATE KEY|(api[_-]?key|password|secret)["'"'"' ]*[:=]'
scan "Local paths" '/Users/[a-z]|/home/[a-z]|C:\\Users'
scan "Internal hosts" '[a-z0-9.-]+\.netlight\.(ai|com)|edgez\.live|netlight\.slack\.com'
emails=$(git grep -n -I -i -E '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' -- . "${EXCLUDE[@]}" | grep -v -i -E 'noreply|@(types|storybook|tailwindcss|vitejs|google|fontsource|typescript)/' || true)
if [ -n "$emails" ]; then echo "FOUND: email addresses"; echo "$emails" | cut -c1-160; echo; fail=1; fi

bad_authors=$(git log --all --format='%ae%n%ce' | sort -u | grep -v -E 'noreply' || true)
if [ -n "$bad_authors" ]; then echo "NOTE: non-noreply commit emails in history (public once pushed):"; echo "$bad_authors"; echo; fi

big=$(git ls-files -z | xargs -0 ls -l 2>/dev/null | awk '$5>1500000{print $9" ("$5" bytes)"}')
[ -n "$big" ] && { echo "NOTE: large files:"; echo "$big"; echo; }
echo "Reminder: look at new images by eye (faces, names, client data) and check no brand PDFs, logos or unlicensed fonts were added."
[ $fail -eq 0 ] && echo "check-public: OK" || { echo "check-public: FAILED"; exit 1; }
