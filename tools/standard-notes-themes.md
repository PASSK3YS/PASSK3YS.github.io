---
layout: default
title: Standard Notes Themes
permalink: /tools/standard-notes-themes/
---

<style>
.sn-shell { font-family: 'JetBrains Mono', monospace; }
.sn-shell p { font-family: 'SUSE', sans-serif; }
.sn-shell p code { font-family: 'JetBrains Mono', monospace !important; font-size: 0.8rem; }

.sn-back {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.78rem;
    color: var(--text-muted);
    text-decoration: none;
    letter-spacing: 0.5px;
    transition: color 0.2s ease, text-shadow 0.2s ease;
    display: inline-block;
}
.sn-back:hover { color: var(--accent); text-shadow: 0 0 12px var(--accent-glow); }

.sn-cmd {
    display: flex;
    gap: 10px;
    align-items: baseline;
    margin: 18px 0 6px 0;
    flex-wrap: wrap;
}
.sn-cmd .prompt { color: var(--accent); white-space: nowrap; }
.sn-cmd .cmd { color: var(--text); font-size: 1.1rem; font-weight: 700; }
.sn-cmd .command-name { color: var(--accent); }

.sn-intro { color: var(--text); font-size: 0.95rem; margin: 0 0 6px 0; }
.sn-license { color: var(--text-muted); font-size: 0.85rem; margin: 0; }

.sn-support {
    margin-top: 30px;
    border-top: 1px dashed var(--border);
    padding-top: 18px;
    font-size: 0.8rem;
    font-family: 'JetBrains Mono', monospace;
    opacity: 0.7;
}
.sn-support a {
    color: var(--accent);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
}
.sn-support a:hover { text-shadow: 0 0 12px var(--accent-glow); }

#snKC{--edge:var(--border);--link:var(--accent);--paper:var(--bg-solid);--mono:'JetBrains Mono',monospace;color:var(--text);container-type:inline-size}
#snKC button,#snKC summary{cursor:pointer}
#snKC summary{color:var(--link)}
#snKC .app input{width:100%}
#snKC .app :focus-visible{outline:2px solid var(--tone);outline-offset:1px}
#snKC .results p{color:inherit}
#snKC details input{font:13px var(--mono)}
@container(max-width:620px){#snKC .choices button{font-size:11px}}
#snKC .choices{display:flex;gap:6px;flex-wrap:wrap;margin:19px 0 12px}
#snKC button{font:500 12px system-ui;background:transparent;color:inherit;border:1px solid var(--edge);border-radius:7px;min-height:44px;padding:7px 10px;display:flex;align-items:center;gap:6px}
#snKC button[aria-pressed=true]{border-color:var(--link);box-shadow:inset 0 0 0 1px var(--link);font-weight:700}
#snKC .choices i{width:18px;height:18px;border-radius:50%;border:1px solid #8887}
#snKC .app{background:var(--bg);color:var(--fg);border:1px solid var(--line);border-radius:10px;overflow:hidden;font:13px/1.55 Lato,Arial,sans-serif}
#snKC .actions{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin:14px 0}
#snKC details{border-top:1px dashed var(--edge);padding-top:12px;font-size:13px}
#snKC input{width:100%;box-sizing:border-box;color:inherit;background:transparent;padding:9px;border:1px solid var(--edge)}
#snKC .choices button,#snKC .actions button,#snKC summary,#snKC .actions a{font:12px var(--mono)}
#snKC .actions b{font:600 16px var(--mono);color:var(--link);margin-right:auto}
#snKC .actions button{background:var(--link);color:var(--paper);font-weight:700}
#snKC .app{font:13px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;border-radius:5px;box-shadow:0 0 0 3px #8882;--sel:color-mix(in srgb,var(--tone) 15%,var(--side))}
#snKC .app *{box-sizing:border-box}
#snKC .app button,#snKC .app input,#snKC .app textarea{font:inherit;color:inherit;border:0;background:none;min-height:0;min-width:0;padding:0;border-radius:0}
#snKC .app button{display:flex;align-items:center;text-align:left;gap:8px;padding:8px;border-radius:5px}
#snKC .app button:hover,#snKC .app button[aria-pressed=true]{background:var(--sel);box-shadow:none}
#snKC .app svg{width:16px;height:16px;flex:none}
#snKC .panes{display:grid;grid-template-columns:20% 29% minmax(0,1fr);min-height:400px}
#snKC .panes>div{min-width:0}
#snKC .folders{background:var(--side);padding:12px 8px;border-right:1px solid var(--line)}
#snKC .folders button{width:100%}
#snKC .folders small{margin-left:auto}
#snKC .folders h4{margin:19px 8px 6px;font-weight:600;font-size:12px;color:inherit;opacity:.8}
#snKC .folders .brand{display:flex;align-items:center;gap:7px;padding:3px 6px 17px;font-weight:600}
#snKC .lock{background:var(--tone);color:var(--bg);display:grid;place-items:center;width:25px;height:25px;border-radius:50%;flex:none}
#snKC .index{border-right:1px solid var(--line)}
#snKC .lineup,#snKC .tools,#snKC .search,#snKC .foot{display:flex;align-items:center;gap:6px}
#snKC .lineup{padding:10px 9px 4px 14px;font-size:16px}
#snKC .lineup b{margin-right:auto}
#snKC .app .add{background:var(--tone);color:var(--bg);padding:5px}
#snKC .search{margin:5px 10px 12px;background:var(--side);padding:7px 9px;border:1px solid var(--line);border-radius:6px}
#snKC .app input::placeholder,#snKC .app textarea::placeholder{color:inherit;opacity:.65}
#snKC .app .results button{display:block;width:100%;padding:12px 14px;border-radius:0;border-top:1px solid var(--line)}
#snKC .results button[aria-pressed=true]{box-shadow:inset 3px 0 var(--tone)}
#snKC .results span,#snKC .results b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#snKC .results span{opacity:.8;margin:3px 0;font-size:12px}
#snKC .results small{font-size:11px;opacity:.8}
#snKC .editor{display:flex;flex-direction:column;padding:0 18px 10px}
#snKC .tools{min-height:44px;border-bottom:1px solid var(--line);margin:0 -18px 15px;padding:0 10px;font-size:12px;flex-wrap:wrap}
#snKC .tools .pin{margin-left:auto}
#snKC .app .title{font-size:21px;font-weight:650;letter-spacing:-.5px;width:100%;margin:2px 0 7px}
#snKC .app .category{color:var(--tone);font-size:12px;margin-bottom:16px;display:flex;align-items:center;gap:5px}
#snKC .app textarea{width:100%;flex:1;resize:vertical;min-height:244px;font-size:14px;line-height:1.65;color:var(--body);caret-color:var(--tone)}
#snKC .app ::selection{background:var(--tone);color:var(--bg)}
#snKC .foot{background:var(--side);border-top:1px solid var(--line);padding:7px 12px;font-size:12px;flex-wrap:wrap}
#snKC .foot output{margin-left:auto;color:inherit}
#snKC .app .mobile{display:none}
#snKC .app [hidden]{display:none!important}
#snKC .results p{padding:12px}
@container(max-width:710px){#snKC .panes{grid-template-columns:36% minmax(0,1fr)}#snKC .folders{display:none}#snKC .app .mobile{display:flex}#snKC .app .backlist{display:none}#snKC .app.showfolders .folders{display:block}#snKC .app.showfolders .index{display:none}}
@container(max-width:510px){#snKC .panes{display:block}#snKC .app .backlist{display:flex}#snKC .app:not(.showlist) .index,#snKC .app.showlist .editor{display:none}#snKC .app .editor textarea{min-height:290px}#snKC .app .editor{padding-inline:14px}#snKC .tools{margin-inline:-14px}#snKC .app .title{font-size:19px}}
#snKC .app.focus .panes{grid-template-columns:100%}
#snKC .app.focus .folders,#snKC .app.focus .index{display:none}
#snKC .app .folders button{overflow-wrap:anywhere;gap:5px}
.sn-more {
    margin-top: 30px;
    font-family: 'JetBrains Mono', monospace;
    color: var(--text-muted);
    font-size: 0.85rem;
}
</style>

<div class="page-content sn-shell">
<a href="/tools/" class="sn-back">&larr; cd /tools/</a>

  <div class="sn-cmd">
    <span class="prompt">$</span><span class="cmd"><span class="command-name">cat</span> /sn/themes.txt</span>
  </div>
  <p class="sn-intro">This page contains a collection of my <a href="https://standardnotes.com">Standard Notes</a> themes.</p>
  <p class="sn-license"><strong>All of my themes are published under the <a href="https://www.gnu.org/licenses/gpl-3.0.en.html">GPL-3.0 License</a>.</strong></p>

  <div class="sn-support" style="display: flex; align-items: center;">
      <a href="https://buymeacoffee.com/passkeys" target="_blank">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style="margin-right: 6px;"><path d="M19,10.01C19.82,10.01 20.61,10.23 21.31,10.63C22.31,11.22 23,12.28 23,13.5C23,14.73 22.31,15.78 21.31,16.37C20.61,16.77 19.82,17 19,17H18V18.5C18,20.43 16.43,22 14.5,22H6.5C4.57,22 3,20.43 3,18.5V4C3,2.9 3.9,2 5,2H16C17.1,2 18,2.9 18,4V10.01H19M16,18.5V4H5V18.5C5,19.33 5.67,20 6.5,20H14.5C15.33,20 16,19.33 16,18.5M19,15C19.55,15 20,14.55 20,14C20,13.45 19.55,13 19,13H18V15H19Z"/></svg>
          If you like my themes, buy me a beer
      </a>
  </div>

  <hr>

<div id="snKC">
<div class="choices" role="group" aria-label="Preview theme"></div>
<div class="app">
<div class="panes">
<div class="folders">
<div class="brand"><span class="lock"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3M12 15v2"/></svg></span>Standard Notes</div>
<button class="mobile closefolders">← Back to notes</button>
<button data-filter="Notes"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M5 3h15v18H5zM3 7h4M3 12h4M3 17h4"/></svg>Notes<small></small></button>
<button data-filter="Files"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M5 2h9l5 5v15H5zM14 2v6h5"/></svg>Files<small></small></button>
<h4>Views</h4>
<button data-filter="Pinned"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M9 3h6v8l4 5H5l4-5zM12 16v6M7 3h10"/></svg>Pinned<small></small></button>
<button data-filter="Untagged"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 3h9l10 10-9 9L3 12zM8 8h.5"/></svg>Untagged<small></small></button>
<button data-filter="Archived"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M2 4h20v4H2zM4 8v13h16V8M10 12h4"/></svg>Archived<small></small></button>
<button data-filter="Trash"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/></svg>Trash<small></small></button>
<h4>Tags</h4>
<button data-filter="Personal"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9h17M3 15h17M10 3L7 21M17 3l-3 18"/></svg>Personal<small></small></button>
<button data-filter="Projects"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9h17M3 15h17M10 3L7 21M17 3l-3 18"/></svg>Projects<small></small></button>
<button data-filter="Travel"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9h17M3 15h17M10 3L7 21M17 3l-3 18"/></svg>Travel<small></small></button>
</div>
<div class="index">
<div class="lineup"><button class="mobile openfolders" aria-label="Show views"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 5h18M3 12h18M3 19h18"/></svg></button><b>Notes</b><button class="add" aria-label="New sample note"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M4 12h16M12 4v16"/></svg></button></div>
<label class="search"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6"/></svg><input type="search" placeholder="Search notes" aria-label="Search sample notes"></label>
<div class="results"></div></div>
<div class="editor">
<div class="tools"><button class="mobile backlist" aria-label="Show note list"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M20 12H4l7-7M4 12l7 7"/></svg></button><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h6"/></svg>Plain Text<button class="pin" aria-label="Pin note"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M9 3h6v8l4 5H5l4-5zM12 16v6M7 3h10"/></svg></button><button class="archive" aria-label="Archive note"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M2 4h20v4H2zM4 8v13h16V8M10 12h4"/></svg></button><button class="expand" aria-label="Toggle focus mode"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M14 3h7v7M21 3l-7 7M3 14v7h7M3 21l7-7"/></svg></button></div>
<input class="title" aria-label="Note title" placeholder="Untitled">
<div class="category"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 3h9l10 10-9 9L3 12zM8 8h.5"/></svg><span></span></div>
<textarea aria-label="Note text" placeholder="Start writing…" spellcheck="false"></textarea>
</div></div>
<div class="foot"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0M6 19q6-8 12 0"/></svg> Local demo · Resets on reload<output></output></div>
</div>
<div class="actions"><b aria-live="polite"></b><a href="https://github.com/PASSK3YS">GitHub ↗</a><button type="button">Copy install link</button></div>
<details><summary>How to install</summary><p>In Standard Notes, open Preferences → Plugins → Install Custom Plugin and paste the link below.</p><input readonly aria-label="Install link"><p class="community">Also available in the Standard Notes Community Plugins repository.</p></details>
</div>

  <hr>

  <p class="sn-more">More themes to be added soon. Check back later :-)</p>
</div>


<script>
(()=>{
const root=document.getElementById('snKC'),q=s=>root.querySelector(s);
const themes=[
['Standard Blue','#f0f5fa','#e2e8f0','#0f172a','#2563eb','#cbd5e1','https://listed.to/p/gWG2LYgCPH'],
['Standard Blue Dark','#030508','#0b101a','#7f9cf5','#587bf0','#1c2538','https://passk3ys.github.io/standard-blue-dark/ext.json'],
['Dark Mint','#0f1b24','#152532','#a4f4a1','#7fc194','#1f3649','https://passk3ys.github.io/dark-mint-theme/ext.json'],
['Lights Out','#000','#090909','#fff','#9c9c9c','#151515','https://listed.to/p/rna5qVOnkD'],
['Coffee','#231713','#120A08','#EAE0D5','#D4A373','#120B09','https://listed.to/p/ufaeQELob3']];
const copy=q('.actions button'),input=q('details input');
const app=q('.app'),title=q('.title'),body=q('textarea'),search=q('.search input'),results=q('.results');
const filters=[...root.querySelectorAll('[data-filter]')];
const notes=[
{name:'Weekend in Cork',tag:'Travel',date:'Today',pin:true,body:`Take the early train and leave the afternoon free for a walk along the river.

Saturday
☑   Book train tickets
☐   Coffee on MacCurtain Street
☐   Visit the English Market

Sunday
Bring the camera for a morning walk around the marina.`},
{name:'Website ideas',tag:'Projects',date:'Yesterday',body:'Standard Notes themes\n\nUse one editable note to compare all five palettes. Keep the title, tags and text in place when the colours change.'},
{name:'Reading list',tag:'Personal',date:'14 Dec',body:'Books for the holidays\n\n• The Hobbit\n• The Left Hand of Darkness\n• The Dispossessed'},
{name:'Daily journal',tag:'Personal',date:'13 Dec',body:'A quiet morning, a long walk and a fresh roll of film.\n\nRemember to collect the prints on Friday.'},
{name:'Quick thoughts',tag:'',date:'10 Dec',body:'Try a new walking route this weekend.'},
{name:'Summer plans',tag:'Travel',date:'June',arch:true,body:'Bring the small camera.'}];
let active=notes[0],view='Notes';
function matches(n,v){if(v==='Archived')return !!n.arch;if(n.arch)return false;return v==='Notes'||v===n.tag||(v==='Pinned'&&n.pin)||(v==='Untagged'&&!n.tag)}
function draw(){
q('.lineup b').textContent=view;
filters.forEach(f=>{f.setAttribute('aria-pressed',String(view===f.dataset.filter));f.querySelector('small').textContent=notes.filter(n=>matches(n,f.dataset.filter)).length});
const items=notes.filter(n=>matches(n,view)&&(n.name+' '+n.body).toLowerCase().includes(search.value.toLowerCase())).sort((a,b)=>Number(!!b.pin)-Number(!!a.pin));
results.replaceChildren();
for(const n of items){
const b=document.createElement('button');b.setAttribute('aria-pressed',String(n===active));
for(const [k,v] of [['b',n.name||'Untitled'],['span',n.body||'Empty note'],['small',[n.pin?'Pinned':'',n.date,n.tag].filter(Boolean).join(' · ')]]){const el=document.createElement(k);el.textContent=v;b.append(el)}
b.onclick=()=>openNote(n);results.append(b)}
if(!items.length){const p=document.createElement('p');p.textContent=view==='Files'?'No sample files':'No matching notes';results.append(p)}
q('.pin').setAttribute('aria-pressed',String(!!active.pin));q('.archive').setAttribute('aria-pressed',String(!!active.arch));
q('.archive').setAttribute('aria-label',active.arch?'Restore note':'Archive note');
q('output').textContent=(active.body.match(/\S+/g)||[]).length+' words · '+active.body.length+' characters';
}
function openNote(n){active=n;title.value=n.name;body.value=n.body;q('.category span').textContent=n.tag||'Untagged';app.classList.remove('showlist','showfolders');draw()}
function filter(v){view=v;search.value='';app.classList.remove('showfolders');draw()}
filters.forEach(f=>f.onclick=()=>filter(f.dataset.filter));
search.oninput=draw;
title.oninput=body.oninput=()=>{active.name=title.value;active.body=body.value;draw()};
q('.pin').onclick=()=>{active.pin=!active.pin;draw()};
q('.archive').onclick=()=>{active.arch=!active.arch;filter(active.arch?'Archived':'Notes')};
q('.add').onclick=()=>{const n={name:'',tag:['Travel','Projects','Personal'].includes(view)?view:'',body:'',date:'Now'};notes.unshift(n);filter('Notes');openNote(n);title.focus()};
q('.openfolders').onclick=()=>app.classList.add('showfolders');
q('.closefolders').onclick=()=>app.classList.remove('showfolders');
q('.backlist').onclick=()=>{app.classList.remove('focus');q('.expand').setAttribute('aria-pressed','false');app.classList.add('showlist')};
q('.expand').onclick=()=>q('.expand').setAttribute('aria-pressed',app.classList.toggle('focus'));
openNote(active);
const buttons=themes.map(t=>{
const b=document.createElement('button'),dot=document.createElement('i');
b.type='button';
dot.style.background='linear-gradient(120deg,'+t[1]+' 50%,'+t[4]+' 50%)';
b.append(dot,t[0]);q('.choices').append(b);
b.onclick=()=>select(t[0]);return b});
function select(name){
const t=themes.find(x=>x[0]===name)||themes[2];
app.style.setProperty('--body',['#1e293b','#edf2fb','#7fc194','#d6d6d6','#eae0d5'][themes.indexOf(t)]);
['bg','side','fg','tone','line'].forEach((key,i)=>q('.app').style.setProperty('--'+key,t[i+1]));
buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(themes[i]===t)));
q('.actions a').href='https://github.com/PASSK3YS/'+['standard-blue','standard-blue-dark','dark-mint-theme','lights-out','coffee'][themes.indexOf(t)];
q('.community').hidden=t[0]==='Coffee';
q('.actions b').textContent='$ '+t[0];input.value=t[6];copy.textContent='Copy install link'}
copy.onclick=async()=>{const url=input.value;try{await navigator.clipboard.writeText(url);if(input.value===url)copy.textContent='Link copied ✓'}catch{q('details').open=true;input.select();copy.textContent='Select link to copy'}};
select('Coffee');
})();
</script>
