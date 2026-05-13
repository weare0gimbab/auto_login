const cron = require("node-cron");

cron.schedule("0 * * * *", async () => {
  console.log("매시간 실행");

  const jobs = await crawlJobs();
  const filtered = filterJobs(jobs);

  await sendNotification(filtered);
});
