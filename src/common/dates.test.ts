import assert from "node:assert";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { formatArticleDate } from "./dates";

test("[QP-SMNOTEST-2-1] Returns the UTC date for a mid-morning Z timestamp", () => {
  assert.strictEqual(formatArticleDate("2026-10-03T09:00:00.000Z"), "October 3, 2026");
});

test("[QP-SMNOTEST-2-2] Keeps the same UTC date for a timestamp just before midnight", () => {
  assert.strictEqual(formatArticleDate("2026-01-15T23:59:59.999Z"), "January 15, 2026");
});

test("[QP-SMNOTEST-2-3] Returns a December date with no leading zero issue at year end", () => {
  assert.strictEqual(formatArticleDate("2026-12-31T00:00:00Z"), "December 31, 2026");
});

test("[QP-SMNOTEST-2-4] Converts a negative-offset timestamp to UTC before taking the date", () => {
  assert.strictEqual(formatArticleDate("2026-03-05T22:30:00-05:00"), "March 6, 2026");
});

test("[QP-SMNOTEST-2-5] Returns an empty string for an empty input without throwing", () => {
  assert.strictEqual(formatArticleDate(""), "");
});

test("[QP-SMNOTEST-2-6] Returns an empty string for non-date text without throwing", () => {
  assert.strictEqual(formatArticleDate("not a date"), "");
});

test("[QP-SMNOTEST-2-7] Article preview date span shows the formatted date instead of the raw timestamp", () => {
  const source = readFileSync(resolve(process.cwd(), "src/components/articles/article-preview.tsx"), "utf8");
  assert.ok(source.includes('<span class="date">{formatArticleDate(props.article.createdAt)}</span>'));
  assert.ok(!source.includes('<span class="date">{props.article.createdAt}</span>'));
  assert.strictEqual(formatArticleDate("2026-10-03T09:00:00.000Z"), "October 3, 2026");
});

test("[QP-SMNOTEST-2-8] Test file runs under Node's built-in test runner and passes the examples", () => {
  const cases: Array<[string, string]> = [
    ["2026-10-03T09:00:00.000Z", "October 3, 2026"],
    ["2026-01-15T23:59:59.999Z", "January 15, 2026"],
    ["2026-12-31T00:00:00Z", "December 31, 2026"],
    ["2026-03-05T22:30:00-05:00", "March 6, 2026"],
    ["", ""],
    ["not a date", ""],
  ];
  for (const [input, expected] of cases) {
    assert.strictEqual(formatArticleDate(input), expected);
  }
});
