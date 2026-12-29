# cron-timing-check

Records when a scheduled job actually starts.

The workflow in `.github/workflows/tick.yml` is due at 2, 17, 32 and 47 minutes past every hour (UTC). It does nothing except print the time. The run history is the record: for each run, GitHub keeps when it was created and when it started. Comparing those with the times the job was due shows how late scheduled runs are and whether any were skipped.

The same schedule runs on Vercel: `vercel.json` calls `api/tick.js`, which stores the time of each call. `api/report.js` lists what was stored.
