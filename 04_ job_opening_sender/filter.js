function filterJobs(jobs) {
  const keywords = ["backend", "spring", "node", "java"];

  return jobs.filter((job) => {
    const text = (job.title + job.company).toLowerCase();
    return keywords.some((k) => text.includes(k));
  });
}

module.exports = filterJobs;
