import assert from "node:assert/strict";
import test from "node:test";
import { developmentServices, solutions } from "../src/content/site.ts";
import { projects } from "../src/content/projects.ts";
import { leadOptions, readLead, startOptions } from "../src/lib/lead-shared.ts";
import { leadSources } from "../src/lib/lead-sources.ts";

function read(extra = {}) {
  const data = new FormData();
  const values = { phone: "+7 (000) 000-00-00", consent: "on", ...extra };
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return readLead(data);
}

test("Для звонка достаточно телефона и согласия", () => {
  assert.deepEqual(read().errors, {});
  assert.ok(read({ consent: "" }).errors.consent);
  assert.ok(read({ phone: "123" }).errors.phone);
  assert.ok(read({ phone: "1234567890123456" }).errors.phone);
  assert.ok(read({ email: "example" }).errors.email);
  assert.ok(read({ company_site: "bot" }).isBot);
});

test("Срок и тема выбираются из справочника", () => {
  const topics = [...solutions.map((s) => s.slug), ...developmentServices.map((s) => `development-${s.id}`)];
  assert.deepEqual(leadOptions.map((s) => s.slug), topics);
  for (const { slug, title } of leadOptions) {
    assert.equal(read({ solution: slug }).solutionTitle, title);
  }
  for (const start of startOptions) assert.equal(read({ start }).values.start, start);
  assert.equal(read({ start: "unknown" }).values.start, "");
  assert.equal(read({ solution: "unknown", solution_title: "fake" }).solutionTitle, undefined);
});

test("Все проекты передают название, тема заявки соответствует каталогу", () => {
  for (const project of projects) {
    const source = leadSources.get(`/projects/${project.slug}/`);
    assert.ok(source.includes(project.title));
    if (project.inquiry) assert.ok(read({ solution: project.inquiry }).solutionTitle);
    if (project.showOnService) assert.ok(project.inquiry);
  }
  assert.equal(leadSources.get("/?q=private"), undefined);
});
