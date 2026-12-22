import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { portfolioData as data } from "../src/data";

for (const [section, entries] of Object.entries(data)) {
  if (!Array.isArray(entries)) continue;
  const titles = new Set<string>();
  for (const entry of entries) {
    if ("image" in entry && entry.image)
      assert(
        existsSync(`public/${entry.image}`),
        `${section}: missing ${entry.image}`,
      );
    if ("title" in entry) {
      assert(
        !titles.has(entry.title),
        `${section}: duplicate title ${entry.title}`,
      );
      titles.add(entry.title);
    }
    const links = "links" in entry ? Object.values(entry.links) : [];
    for (const url of links)
      assert(["https:", "http:"].includes(new URL(url).protocol));
  }
}
assert.equal(data.personalInfo.role, "Robotics Researcher");
assert(data.service.some((item) => item.title.includes("IEEE")));
assert(!data.achievements.some((item) => item.title.includes("IEEE")));
const grouped = data.experience.filter((item) => "group" in item);
assert.equal(grouped.length, 3);
assert.equal(
  new Set(
    grouped.flatMap((item) => item.supervisors.map((person) => person.name)),
  ).size,
  3,
);
console.log(
  "Content checks passed: assets, links, unique titles, service placement, and grouped supervisors.",
);

// New categories and unfamiliar resource labels need no renderer changes.
const { createElement } = await import("react");
const { renderToStaticMarkup } = await import("react-dom/server");
const { FilteredList, ResourceLinks } =
  await import("../src/components/Portfolio");
const markup = renderToStaticMarkup(
  createElement(FilteredList<{ title: string; tags: string[] }>, {
    items: [{ title: "New work", tags: ["New category"] }],
    categories: (item) => item.tags,
    noun: "project",
    className: "project-grid",
    render: (item) => createElement("article", { key: item.title }, item.title),
  }),
);
assert(markup.includes("New category") && markup.includes("New work"));
const resource = renderToStaticMarkup(
  createElement(ResourceLinks, {
    links: { dataset: "https://example.com/data" },
  }),
);
assert(resource.includes("dataset") && resource.includes("<svg"));
console.log(
  "Extensibility checks passed: new filter categories and resource types.",
);
