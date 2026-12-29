const el = id => document.getElementById(id);
function update() {
  const weight = +el("weight").value;
  el("value").value = weight;
  el("list").replaceChildren();
  el("error").textContent = el("score").value = "";
  el("save").removeAttribute("href");
  try {
    const tracks = parseTracks(el("tracks").value);
    const order = plan(tracks,weight);
    const score = arr => +arr.slice(1).reduce((s,t,i)=>s+cost(arr[i],t,weight),0).toFixed(2);
    el("score").value = score(tracks)+" → "+score(order)+" pts";
    order.forEach((t,i)=>{
      const row = document.createElement("li");
      const fields = {b:String(i+1).padStart(2,"0"),strong:t.title,small:t.bpm+" BPM",span:t.key+t.mode};
      for (const [tag,label] of Object.entries(fields)) {
        const node = document.createElement(tag);
        node.textContent = label;
        row.append(node);
      }
      el("list").append(row);
    });
    const file = order.map(t=>t.title+" "+t.bpm+" "+t.key+t.mode).join("\n");
    el("save").href = "data:text/plain;charset=utf-8,"+encodeURIComponent(file);
  } catch (error) { el("error").textContent = error.message; }
}
el("go").onclick = update;
el("weight").oninput = update;
el("tracks").oninput = () => {
  el("save").removeAttribute("href");
  el("list").replaceChildren();
  el("score").value = "Optimize to refresh";
};
update();
