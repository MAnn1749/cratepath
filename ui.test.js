const {test} = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");

test("render, export, invalidate and recover with a minimal DOM",()=>{
  class Element {
    children = [];
    append(child) { this.children.push(child); }
    replaceChildren() { this.children = []; }
    removeAttribute(key) { delete this[key]; }
  }
  const html = fs.readFileSync("index.html","utf8");
  const nodes = Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],new Element()]));
  const document = {getElementById:id=>nodes[id],createElement:()=>new Element()};
  nodes.tracks.value = html.match(/<textarea[^>]*>([^<]+)/)[1];
  nodes.weight.value = 4;
  vm.runInNewContext(["planner.js","ui.js"].map(f=>fs.readFileSync(f,"utf8")).join("\n"),{document});
  assert.equal(nodes.list.children.length,7);
  assert.equal(decodeURIComponent(nodes.save.href.split(",")[1]).split("\n").length,7);
  nodes.tracks.value = "A 120 1A\nB 120 13A";
  nodes.tracks.oninput();
  assert.equal(nodes.save.href,undefined);
  nodes.go.onclick();
  assert.match(nodes.error.textContent,/line 2/);
  nodes.tracks.value = "A 120 1A\nB 130 3A\nC 125 2A";
  nodes.go.onclick();
  assert.equal(nodes.list.children[1].children[1].textContent,"C");
});
