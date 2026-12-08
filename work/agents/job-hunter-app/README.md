# Job Hunter CLI

Talks to the Console agent "Job Hunt Assistant for Mahesh" (`agent_01EqtLy5xW4bJLrQPDU4ptth`) in environment `job-hunt-env` (`env_015iC1dNRXBPscpBNmcnbxM6`). Uses the $100 Console credit.

## Run (on your Mac, needs Node 20+)
```
cd work/agents/job-hunter-app
npm install
ant auth login        # or: export ANTHROPIC_API_KEY=...
npm start -- "Check if this job fits me and write the cover letter: <paste job text>"
```
Each run starts a new session; it prints the agent's reply as it streams and exits when the agent finishes.
Sessions stay listed in the Console (Agents → Sessions).
