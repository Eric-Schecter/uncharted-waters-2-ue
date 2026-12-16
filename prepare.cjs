const fs = require("node:fs");
const crypto = require("node:crypto");
const {brotliDecompressSync} = require("node:zlib");
const assert = require("node:assert/strict");
process.chdir(process.argv[2]);
const binary = "UnchartedWaters2/Binaries/Wasm/UnchartedWaters2.wasm";
const compressed = binary + ".br";
const data = brotliDecompressSync(fs.readFileSync(compressed));
assert.equal(crypto.createHash('sha256').update(data).digest('hex'),'233b2c54203b3b51bb845bf139f834ce55492fa554f00b9f109660db05edbffe');
fs.writeFileSync(binary, data, {flag:"wx"});
fs.unlinkSync(compressed);
for (const item of JSON.parse(fs.readFileSync("wasm-manifest.json","utf8"))) {
  const raw = fs.readFileSync(item.url);
  assert.equal(raw.length,item.size,item.url);
  assert.equal(crypto.createHash("sha1").update(raw).digest("hex"),item.sha1,item.url);
}
assert.match(fs.readFileSync("index.html","utf8"), /name="ue-sw-isolation" content="1"/);
console.log("WebAssembly SHA256",crypto.createHash("sha256").update(data).digest("hex"));
