/* Progressive enhancement: the complete bibliography is readable without JavaScript. */
(() => {
  const panel = document.querySelector('#publication-filters');
  if (!panel) return;
  const entries = Array.from(document.querySelectorAll('.publication-entry'));
  const search = document.querySelector('#pub-search');
  const year = document.querySelector('#pub-year');
  const topic = document.querySelector('#pub-topic');
  const count = document.querySelector('#pub-count');
  const empty = document.querySelector('#pub-empty');
  const topics = e => e.dataset.topics.split(' | ');
  const addOptions = (select, values) => values.forEach(v => select.add(new Option(v,v)));
  addOptions(year, [...new Set(entries.map(e=>e.dataset.year))].sort().reverse());
  addOptions(topic, [...new Set(entries.flatMap(topics))].sort());
  const params = new URLSearchParams(location.search);
  if ([...topic.options].some(o=>o.value===params.get('topic'))) topic.value=params.get('topic');
  const normalise = s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  function update() {
    const q=normalise(search.value.trim());
    let visible=0;
    for (const e of entries) {
      e.hidden=!(normalise(e.textContent).includes(q) && (!year.value||e.dataset.year===year.value) && (!topic.value||topics(e).includes(topic.value)));
      if(!e.hidden) visible++;
    }
    count.textContent=`${visible} of ${entries.length} publications`;
    empty.hidden=visible!==0;
  }
  search.addEventListener('input',update);
  year.addEventListener('change',update);
  topic.addEventListener('change',update);
  document.querySelector('#pub-reset').addEventListener('click',()=>{search.value='';year.value='';topic.value='';update();search.focus();});
  panel.hidden=false;
  update();
})();
