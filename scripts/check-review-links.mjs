// Run after "npm run build" and "npm start". No password or owner key needed.
import assert from "node:assert/strict";

const origin = "http://127.0.0.1:" + Number(process.env.PORT || 3000);
const names = ["quataun-role.jpg", "secretverse-role.jpg", "evade-role.jpg",
  "tiny-lab-role.jpg", "roblox-templates.png", "stanford.webp"].sort();

async function get(path, status = 200) {
  const response = await fetch(origin + path);
  assert.equal(response.status, status, path);
  assert.ok(!response.headers.has("set-cookie"), path + " should never issue a session");
  if (status === 200) {
    assert.match(response.headers.get("cache-control"), /no-store/);
    assert.match(response.headers.get("x-robots-tag"), /noindex/);
    assert.equal(response.headers.get("referrer-policy"), "no-referrer");
  }
  return response;
}

const lock = await (await get("/")).text();
assert.ok(lock.includes('id="access-title"'));
assert.ok(!/bypass283|yc-w27|linkedin|mailto:|nishanth|\/evidence\//i.test(lock));

for (const path of ["/review", "/bypass283", "/yc-w27"]) {
  const html = await (await get(path + "/?source=invite")).text();
  assert.ok(html.includes('class="topbar"') && !html.includes('id="access-title"'), path);
  assert.ok(!/linkedin|mailto:|[\w.+-]+@[\w.-]+\.[a-z]+|talent\/creators|Folsom|Vista del Lago|\{\{AGE_LINE\}\}|(?:src|href)="\/evidence\//i.test(html), path);
  for (const id of ["now", "proof", "synapse", "easi", "path", "me", "projects"]) {
    assert.ok(html.includes('id="' + id + '"'), path + "#" + id);
  }
  const images = Array.from(html.matchAll(/<img\b[^>]*src="([^"]+)"/g), match => match[1]);
  assert.deepEqual(images.sort(), names.map(name => path + "/evidence/" + name));
  for (const src of images) {
    const image = await get(src);
    assert.equal(image.headers.get("content-type"), "image/png");
    assert.equal(Buffer.from(await image.arrayBuffer()).readUInt32BE(), 0x89504e47);
  }
  await get(path + "/evidence/yc-email.webp", 404);
  console.log(path, "opens directly with all six review images");
}

for (const path of ["/unknown-invite", "/unknown-invite/evidence/stanford.webp", "/evidence/stanford.webp", "/visits"]) {
  await get(path, 404);
}
console.log("Password gate, private originals and owner log are separate from review access.");
