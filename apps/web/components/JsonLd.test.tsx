import { test } from "node:test";
import assert from "node:assert/strict";
import { jsonLdHtml } from "./JsonLd";

test("JSON-LD cannot close its script tag early", () => {
  const data = { a: "</script><script>alert(1)</script>" };
  const html = jsonLdHtml(data);
  const escaped = String.fromCharCode(92) + "u003c/script"; // </script
  assert.equal(html.includes("</script"), false);
  assert.equal(html.includes(escaped), true);
  assert.deepEqual(JSON.parse(html), data); // still valid JSON with the same value
});
