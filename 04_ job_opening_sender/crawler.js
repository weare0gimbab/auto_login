const axios = require("axios");
const cheerio = require("cheerio");

async function crawlJobs() {
  const url =
    "https://www.saramin.co.kr/zf_user/jobs/list/domestic?loc_mcd=105000&cat_mcls=2&exp_cd=1&panel_type=&search_optional_item=y&search_done=y&panel_count=y&preview=y&page=1&sort=RD";

  const { data } = await axios.get(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    },
  });
  const $ = cheerio.load(data);

  console.log("HTML 일부:", data.slice(0, 200)); // 👈 확인용

  console.log("개수:", $(".item_recruit").length); // 👈 여기 넣기
  const jobs = [];

  $(".item_recruit").each((i, el) => {
    const title = $(el).find(".job_tit a").text().trim();
    const company = $(el).find(".corp_name a").text().trim();
    const link =
      "https://www.saramin.co.kr" + $(el).find(".job_tit a").attr("href");

    jobs.push({ title, company, link });
  });

  return jobs;
}

module.exports = crawlJobs;
