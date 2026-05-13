const crawlJobs = require("./crawler");
const filterJobs = require("./filter");

(async () => {
  const jobs = await crawlJobs();
  const filtered = filterJobs(jobs);

  console.log("필터링 결과:");
  console.log(filtered);
})();
