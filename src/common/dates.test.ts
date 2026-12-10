import { test } from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";
import { formatArticleDate } from "./dates";

test("[QP-QPQWIK-3-1] exports formatArticleDate from a module with no imports", () => {
  assert.equal(typeof formatArticleDate, "function");
  assert.equal(formatArticleDate.length, 1);
});

test("[QP-QPQWIK-3-2] formats a morning UTC timestamp as Month D, YYYY", () => {
  assert.equal(formatArticleDate("2026-10-03T09:00:00.000Z"), "October 3, 2026");
});

test("[QP-QPQWIK-3-3] keeps the last millisecond of a UTC day on that day", () => {
  assert.equal(formatArticleDate("2026-01-15T23:59:59.999Z"), "January 15, 2026");
});

test("[QP-QPQWIK-3-4] formats a midnight UTC timestamp at year end", () => {
  assert.equal(formatArticleDate("2026-12-31T00:00:00Z"), "December 31, 2026");
});

test("[QP-QPQWIK-3-5] converts an offset timestamp to UTC before taking the date", () => {
  assert.equal(formatArticleDate("2026-03-05T22:30:00-05:00"), "March 6, 2026");
});

test("[QP-QPQWIK-3-6] returns an empty string for empty input without throwing", () => {
  assert.equal(formatArticleDate(""), "");
});

test("[QP-QPQWIK-3-7] returns an empty string for non-date text without throwing", () => {
  assert.equal(formatArticleDate("not a date"), "");
});

test("[QP-QPQWIK-3-8] shows the formatted date in the article preview date span", () => {
  const source = readFileSync(new URL("../components/articles/article-preview.tsx", import.meta.url), "utf8");
  assert.ok(source.includes('<span class="date">{formatArticleDate(props.article.createdAt)}</span>'));
  assert.ok(!source.includes('<span class="date">{props.article.createdAt}</span>'));
});

test("[QP-QPQWIK-3-9] the test file covers the request examples using node:test and node:assert", () => {
  const source = readFileSync(new URL("./dates.test.ts", import.meta.url), "utf8");
  assert.ok(source.includes('from "node:test"'));
  assert.ok(source.includes('from "node:assert"'));
  assert.ok(source.includes('formatArticleDate("2026-10-03T09:00:00.000Z")'));
  assert.ok(source.includes('formatArticleDate("2026-01-15T23:59:59.999Z")'));
  assert.ok(source.includes('formatArticleDate("2026-12-31T00:00:00Z")'));
  assert.ok(source.includes('formatArticleDate("2026-03-05T22:30:00-05:00")'));
  assert.ok(source.includes('formatArticleDate("")'));
  assert.ok(source.includes('formatArticleDate("not a date")'));
});
