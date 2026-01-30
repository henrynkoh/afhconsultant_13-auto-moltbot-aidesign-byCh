# Push to GitHub (SSH)

**Repo (empty):** [https://github.com/henrynkoh/afhconsultant_13-auto-moltbot-aidesign-byCh](https://github.com/henrynkoh/afhconsultant_13-auto-moltbot-aidesign-byCh)  
**SSH URL:** `git@github.com:henrynkoh/afhconsultant_13-auto-moltbot-aidesign-byCh.git`

Run these commands in your project folder in **Terminal** (your MacBook Pro SSH keys will be used automatically):

```bash
cd "/Users/henryoh/Documents/AFHconsultant_13(auto moltbot aidesign)byCh"

# Initialize and add remote (only if not already a git repo)
git init
git remote add origin git@github.com:henrynkoh/afhconsultant_13-auto-moltbot-aidesign-byCh.git

# Stage, commit, push
git add -A
git commit -m "Initial commit: AFH Consultant Curriculum - landing, curriculum, Design Agent, Moltbot, Top 100, FAIL DB, LMS, Scriptbook"
git branch -M main
git push -u origin main
```

If the repo already has content (e.g. a README) and you want to merge:

```bash
git pull origin main --allow-unrelated-histories
# resolve any conflicts, then:
git push -u origin main
```

**.gitignore** is already in place so `node_modules`, `.next`, and env files are not pushed.
