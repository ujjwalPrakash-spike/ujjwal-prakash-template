// Smoke check for public racing routes and an optional reversible local CMS save.
import { readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";

const site = process.env.SITE_URL || "http://localhost:3000";
const api = process.env.TINA_LOCAL_API || "http://localhost:4001/graphql";
const writeTest = process.argv.includes("--write-test");

const fetchText = async (url, options) => {
  const response = await fetch(url, options);
  assert.ok(response.ok, `${response.status} ${url}`);
  return response.text();
};

for (const [route, marker] of [
  ["/", "On the grid."],
  ["/racing", "Race calendar."],
  ["/racing", "Race results."],
  ["/team", "Driver line-up"],
  ["/partnerships", "Ways to partner."],
  ["/admin/index.html", "Tina"],
]) {
  assert.ok((await fetchText(site + route)).includes(marker), `Missing "${marker}" on ${route}`);
  console.log("PASS", route, marker);
}
if (!writeTest) process.exit(0);

// This is deliberately restricted to the local demo event and loopback endpoints.
for (const url of [site, api]) {
  assert.ok(["localhost", "127.0.0.1", "[::1]"].includes(new URL(url).hostname), "The write test is local-only.");
}
const file = "content/race-events/2027-spring-endurance.json";
const original = await readFile(file);
const document = JSON.parse(original);
assert.equal(document.series, "Example GT Endurance Series", "The write test must not modify a real event.");
const path = file.split("/").at(-1);
const gql = async (query, variables) => {
  const result = JSON.parse(await fetchText(api, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  }));
  assert.ok(!result.errors?.length, JSON.stringify(result.errors));
  return result.data;
};
const query = "query Event($path:String!) { raceEvents(relativePath:$path) { name status } }";
const mutation = "mutation Edit($path:String!, $data:RaceEventsMutation!) { updateRaceEvents(relativePath:$path,params:$data) { name } }";
assert.equal((await gql(query, { path })).raceEvents.name, document.name);
const name = "Temporary CMS verification race";
try {
  await gql(mutation, { path, data: { ...document, name } });
  assert.equal(JSON.parse(await readFile(file, "utf8")).name, name);
  assert.ok((await fetchText(site + "/racing")).includes(name));
  console.log("PASS local CMS save → JSON → public route");
} finally {
  try {
    await gql(mutation, { path, data: document });
  } finally {
    await writeFile(file, original);
  }
}
console.log("PASS original example restored");
