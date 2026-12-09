# Preflight (do this the day before, about 10 minutes)

Reply "ready" or "stuck: <check number>" to the facilitator.

Claude and the Figma MCP: follow the pre-session instructions your facilitator sent with the invite first. The link is not in this repo on purpose, because the repo is public.

1. **Node.** Run `node -v`. It should print v22.12 or newer. If not, download the current LTS installer (.pkg) from https://nodejs.org and run it. npm comes with it. No Homebrew needed. Reopen the terminal afterwards.
2. **Git.** Run `git --version`. It should print a version. If not, a dialog offers to install Apple's command line tools (or run `xcode-select --install`) and accept it. No Homebrew needed. It is a large download and can take 5 to 15 minutes or more, which is why we do it the day before.
3. **Figma MCP.** Paste this into Claude Code:

   > Call the Figma MCP `whoami` tool and tell me which plan and seat type I have (Full, Dev, View, Collab or free). Then make exactly one `get_metadata` call on the Figma file link your facilitator sent you (no node id), and tell me the page names it returns. Make no other Figma calls.

   Done when you can read the file's page names. If you have a View, Collab or free seat you have **20 Figma reads per month**. The workshop needs about 5, so check you have not used them up. If you cannot reach the file, you will use the offline `fallback/` path, which is fine.
4. **Optional, only if you want to try the bonus:** the skill-creator plugin. Run `claude plugin install skill-creator@claude-plugins-official --scope local` in the repo folder (Claude Desktop: **+** > Add plugins). If the marketplace is missing, run `/plugin marketplace add anthropics/claude-plugins-official` in Claude Code first. Skipping this is fine: you can install it during the session.
5. **Optional, recommended on good wifi:**
   ```bash
   git clone https://github.com/david-hellman/ai-upskilling-ds.git
   cd ai-upskilling-ds
   npm install
   ```
   If `npm install` fails with `EPERM` on `~/.npm`, run `sudo chown -R $(id -u):$(id -g) ~/.npm` once.

Stuck on any check? Come to the optional 15-minute setup clinic before the session, or just start the session and use the fallback path.
