import lume from "@lumeland/lume";
import prism from "@lumeland/plugin-prism";
import validateHtml from "@lumeland/plugin-validate-html";
import inline from "@lumeland/plugin-inline";
import lumeCms from "@lumeland/plugin-cms";
import cms from "./_cms.ts";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat.js";
import utc from "dayjs/plugin/utc.js";
import { parseDate } from "@lumeland/core/utils/date.ts";

// Additional languages
import "prismjs/components/prism-python.js";

const site = lume();
site.use(prism());
site.use(validateHtml());
site.use(inline());
site.use(lumeCms({ cms }));
site.add("styles", ".");
site.add("static", ".");
site.add("static/_redirects", "_redirects");
site.preprocess([".md"], (pages) => {
  pages.forEach((page) => {
    page.data.templateEngine = ["vto", "md"];
  });
});
dayjs.extend(advancedFormat);
dayjs.extend(utc);
site.filter("niceDate", (dateMillis) => {
  const date = dayjs(dateMillis).utc();
  return `<time datetime="${isoDate(date)}">${niceDate(date)}</time>`;
});
site.data("getPage", function (name: string, collection: Lume.Data[]) {
  return collection.find(
    (page: Lume.Data) => page.title.toLowerCase() === name.toLowerCase(),
  );
});
site.data("getPrevWWOPage", function (title: string, order: string[]) {
  return getWWOPageInDirection(title, order, -1);
});
site.data("getNextWWOPage", function (title: string, order: string[]) {
  return getWWOPageInDirection(title, order, 1);
});
site.data("urls", {
  rcscout:
    "https://www.recurse.com/scout/click?t=9f3a0a3064d8c13d07a00e5414eace20",
});
site.parseBasename((basename: string) => {
  const dateRegex = /^(?<year>\d{4})-(?<month>\d\d)-(?<day>\d\d)/;
  const parts = dateRegex.exec(basename)?.groups;
  if (parts) {
    const date = parseDate(`${parts.year}-${parts.month}-${parts.day}`);
    return { date, basename };
  } else {
    return { basename };
  }
});

function isoDate(date: dayjs.Dayjs) {
  return date.format("YYYY-MM-DD");
}

function niceDate(date: dayjs.Dayjs) {
  return date.year() === dayjs().utc().year()
    ? date.format("dddd, MMMM Do")
    : date.format("MMMM Do, YYYY");
}

function getWWOPageInDirection(
  title: string,
  order: string[],
  direction: number,
) {
  let index =
    order.findIndex(
      (item: string) => item.toLowerCase() === title.toLowerCase(),
    ) + direction;
  while (index >= 0 && index < order.length) {
    const targetTitle = order[index];
    const page = site.search
      .pages("wwo")
      .find((page) => page.title.toLowerCase() === targetTitle.toLowerCase());
    if (page) {
      return page;
    }
    index += direction;
  }
  return null;
}

export default site;
