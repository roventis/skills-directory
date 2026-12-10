let DATA=null, activeCat='All', query='', shown=200;
const PAGE=200;
const $=id=>document.getElementById(id);

async function init(){
  const res=await fetch('data.json');
  DATA=await res.json();
  $('stats').innerHTML=[
    [DATA.total_pdf.toLocaleString(),'skills in PDF'],
    [DATA.total_extracted.toLocaleString(),'skills listed on this site'],
    [DATA.total_unique.toLocaleString(),'unique skill names'],
    [DATA.categories.length,'categories']
  ].map(s=>`<div class="stat"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
  const chips=[{name:'All',pdf_count:DATA.total_pdf,listed_count:DATA.total_extracted,unique_count:DATA.total_unique},...DATA.categories];
  $('chips').innerHTML=chips.map(c=>
    `<button class="chip${c.name==='All'?' active':''}" data-cat="${c.name.replace(/"/g,'&quot;')}">${c.name}<small>${c.listed_count.toLocaleString()} skills</small></button>`
  ).join('');
  document.querySelectorAll('.chip').forEach(ch=>ch.addEventListener('click',()=>{
    document.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));
    ch.classList.add('active'); activeCat=ch.dataset.cat; shown=PAGE; render();
  }));
  $('search').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase(); shown=PAGE; render();});
  $('clearSearch').addEventListener('click',()=>{$('search').value=''; query=''; shown=PAGE; render(); $('search').focus();});
  $('loadMore').addEventListener('click',()=>{shown+=PAGE; render();});
  $('showAll').addEventListener('click',()=>{shown=100000; render();});
  render();
}

function filtered(){
  let items=[];
  for(const c of DATA.categories){
    if(activeCat!=='All' && c.name!==activeCat) continue;
    for(const s of c.skills){
      if(query && !s.toLowerCase().includes(query)) continue;
      items.push({name:s,cat:c.name});
    }
  }
  return items;
}

function render(){
  const items=filtered();
  $('listTitle').textContent=activeCat==='All' ? 'All skills' : activeCat;
  $('resultCount').textContent=`${items.length.toLocaleString()} skill${items.length===1?'':'s'}${query?` matching “${query}”`:''}`;
  $('empty').hidden=items.length>0;
  const slice=items.slice(0,shown);
  $('skills').innerHTML=slice.map(it=>
    `<li data-name="${it.name.replace(/"/g,'&quot;')}" title="Click to copy"><span>${it.name}</span><span class="cat">${activeCat==='All'?it.cat:''}</span></li>`
  ).join('');
  $('loadMore').style.display=items.length>shown?'':'none';
  $('showAll').style.display=items.length>shown?'':'none';
  document.querySelectorAll('#skills li').forEach(li=>li.addEventListener('click',()=>{
    navigator.clipboard && navigator.clipboard.writeText(li.dataset.name);
    li.classList.add('copied'); setTimeout(()=>li.classList.remove('copied'),900);
  }));
}
init();
