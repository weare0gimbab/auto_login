const axios = require("axios");

async function sendNotification(jobs) {
  const webhookUrl = SLACK_WEBHOOK_URL;

  const message = jobs.map((j) => `${j.title} - ${j.company}`).join("\n");

  await axios.post(webhookUrl, {
    content: message,
  });
}

module.exports = sendNotification;
