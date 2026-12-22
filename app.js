var tab=0,sub=0,region=-1,view={},E=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")};
var $=function(id){return document.getElementById(id)};
function sum(a){return a.reduce(function(x,y){return x+y},0)}
function many(a,f){return a.filter(f).length}
function tag(t,c){return '<span class="tag '+(c||"")+'">'+t+'</span>'}
function btn(act,i,t,pri){return '<button class="btn'+(pri?" pri":"")+'" data-act="'+act+'" data-i="'+i+'">'+t+'</button>'}
function link(n,t){return '<button class="go" data-tab="'+n+'">'+t+'</button>'}
function kpi(n,t,hot,act,val){var on=act&&(view[act]||"")===val;return act?'<button class="k" data-set="'+act+'" data-v="'+E(val)+'" aria-pressed="'+on+'"><b>'+n+'</b><span>'+t+'</span></button>':'<div class="k'+(hot?" hot":"")+'"><b>'+n+'</b><span>'+t+'</span></div>'}
function table(h,rows,black){return rows.length?'<div class="tw"><table class="'+(black?"black":"")+'"><thead><tr>'+h.map(function(x){return '<th scope="col">'+x+'</th>'}).join("")+'</tr></thead><tbody>'+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join("")+'</tr>'}).join("")+'</tbody></table></div>':'<p class="card">Nothing to show here.</p>'}
var tone={Updated:"ok",Replied:"hot",Requested:"warn",Missing:"bad",Open:"ok","To review":"warn",Complete:"ok",Reinforces:"ok",Secondary:"warn",Repeated:"bad",OK:"ok",Urgent:"hot",Today:"hot"};
function st(s){return tag(s,tone[s])}
function by(s){return many(rates,function(r){return r[3]===s})}
function openTasks(){return tasks.filter(function(t){return !t.done})}
function total(r){return sum(r.stars)+sum(r.exp)}

function home(){
 var o=openTasks(),s=[["Updated","#1f7a45"],["Replied","#ff4f00"],["Requested","#e0a030"],["Missing","#8b8e94"]];
 return '<div class="grid"><section class="card wide"><h3>Week '+link(1,"To do")+'</h3><div class="big">'+o.length+' <small>open tasks</small></div>'+o.slice(0,3).map(function(t){return '<div class="item">'+st(t[2])+' <b>'+t[0]+'</b><span class="mut">'+t[4]+'</span></div>'}).join("")+'</section>'
 +'<section class="card"><h3>New rates '+link(2,"Open")+'</h3><div class="big">'+Math.round(by("Updated")/rates.length*100)+'% <small>updated</small></div><div class="stack">'+s.map(function(x){return '<i style="flex:'+by(x[0])+';background:'+x[1]+'"></i>'}).join("")+'</div>'+s.map(function(x){return '<div class="leg"><span><i style="background:'+x[1]+'"></i>'+x[0]+'</span><b>'+by(x[0])+'</b></div>'}).join("")+'</section>'
 +'<section class="card"><h3>Portfolio '+link(6,"Map")+'</h3><div class="big">'+sum(regions.map(total))+' <small>products</small></div><p class="mut">Hotels and experiences in '+regions.length+' regions. Updated this morning.</p></section>'
 +'<section class="card wide"><h3>New products '+link(4,"Pipeline")+'</h3><div class="grid" style="margin:0">'+lanes.map(function(l,i){return kpi(many(ideas,function(x){return x[2]===i}),l[0],i===1)}).join("")+'</div></section>'
 +'<section class="card wide"><h3>To tidy up</h3><div class="three" style="margin:0">'+kpi(videos.length,"without video")+kpi(contacts.length,"contacts to clean")+kpi(many(food,function(f){return f[2]==="To review"}),"restaurants to review")+'</div></section></div>'
 +'<h3 class="sec">Automations</h3>'+table(["Scheduled task","When","Last run"],autos.map(function(a){return ['<b>'+a[0]+'</b><br><span class="mut">'+a[3]+'</span>',a[1],st(a[2])]}));
}
function map2(){return '<div class="card"><h3>How the processes connect</h3>'+[["Supplier email","New rates","A person approves","Database","Portfolio and Accommodation"],["New idea","Pipeline","The manager validates","Hidden product","Final review and publication"],["Emails and mentions","Week","A person decides","Weekly report"]].map(function(f){return '<div class="item flow">'+f.map(function(x){return '<span class="pill">'+x+'</span>'}).join("<span>→</span>")+'</div>'}).join("")+'</div>'}
function week(){
 var d=tasks.length-openTasks().length,cols=["To do","In progress","Waiting"];
 function card(t){var i=tasks.indexOf(t);return '<div class="c'+(t.done?" done":"")+'"><label><input type="checkbox" data-task="'+i+'"'+(t.done?" checked":"")+'><span><b>'+t[0]+'</b></span></label><p class="mut">'+t[4]+'</p>'+st(t[2])+' '+tag(t[1])+'</div>'}
 return '<div class="three">'+kpi(many(openTasks(),function(t){return t[2]==="Urgent"}),"urgent",true)+kpi(many(openTasks(),function(t){return t[2]==="Today"}),"for today")+kpi(many(openTasks(),function(t){return t[3]==="Waiting"}),"waiting for someone")+'</div><p>'+d+' of '+tasks.length+' done</p><div class="prog"><i style="width:'+d/tasks.length*100+'%"></i></div><div class="board" style="grid-template-columns:repeat(3,minmax(230px,1fr))">'+cols.map(function(c){var l=tasks.filter(function(t){return t[3]===c});return '<section class="lane"><h3>'+c+'<span>'+l.length+'</span></h3>'+l.map(card).join("")+'</section>'}).join("")+'</div>';
}
function report(){var d=tasks.filter(function(t){return t.done});return '<div class="card"><h3>Draft report</h3><p class="mut">Built from this week\'s tasks. A person reviews and sends it.</p><h3 class="sec">Done</h3>'+(d.map(function(t){return '<div class="item">'+t[0]+'</div>'}).join("")||'<p>Tick a task in “To do” and it appears here.</p>')+'<h3 class="sec">Moves to next week</h3>'+openTasks().map(function(t){return '<div class="item">'+t[0]+'</div>'}).join("")+'</div>'}
function newRates(){
 var f=view.rate||"",q=(view.q||"").toLowerCase(),l=rates.filter(function(r){return (!f||r[3]===f)&&r[0].toLowerCase().indexOf(q)>-1});
 return '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))">'+kpi(rates.length,"All suppliers",0,"rate","")+["Missing","Requested","Replied","Updated"].map(function(s){return kpi(by(s),s,0,"rate",s)}).join("")+'</div><div class="tools"><input id="q" type="search" aria-label="Search suppliers" placeholder="Search suppliers" value="'+E(view.q||"")+'"></div>'
 +table(["Supplier","Region","Status","Price now","New price","To confirm","Action"],l.map(function(r){var i=rates.indexOf(r),p=r[4]?Math.round((r[5]-r[4])/r[4]*100):0;return ['<b>'+r[0]+'</b><br><span class="mut">'+r[1]+'</span>',r[2],st(r[3]),r[4]?r[4]+" €":"–",r[5]?r[5]+" € <span class=\"mut\">("+(p>0?"+":"")+p+"%)</span>":"–",r[6]||"–",r[3]==="Replied"?(r[6]?btn("ask",i,"Draft question"):btn("approve",i,"Approve",1)):r[3]==="Requested"?"Waiting for reply":""]}),1);
}
function partner(n){return function(){var l=partners[n];return '<div class="three">'+kpi(l.length,"suppliers")+kpi(many(l,function(x){return x[2]==="Replied"}),"replied",true)+kpi(many(l,function(x){return x[2]==="Updated"}),"updated")+'</div>'+table(["Supplier","Type","Status"],l.map(function(x){return ['<b>'+x[0]+'</b>',x[1],st(x[2])]}),1)}}
function pipeline(){return '<div class="grid">'+lanes.map(function(l,i){return kpi(many(ideas,function(x){return x[2]===i}),l[0],i===1)}).join("")+'</div><div class="board">'+lanes.map(function(l,k){return '<section class="lane"><h3>'+l[0]+'</h3><p class="mut" style="margin:0 4px 8px">'+l[1]+'</p>'+ideas.filter(function(x){return x[2]===k}).map(function(x){var i=ideas.indexOf(x);return '<div class="c"><b>'+x[0]+'</b><span class="mut">'+x[1]+'</span><p>'+st(x[3])+' '+x[4]+'</p>'+(k<3?btn("move",i,["Information complete","Approve","Mark as created"][k]):x.ok?tag("Reviewed","ok"):btn("ok",i,"Approve and show",1))+'</div>'}).join("")+'</section>'}).join("")+'</div><p class="mut" style="margin-top:12px"><b>Reinforces</b>: missing in that region. <b>Secondary</b>: backup for something we already have. <b>Repeated</b>: too similar.</p>'}
function database(){return table(["Table","What it holds","Used by"],[["<b>Products</b>","Hotels and experiences, with region, status and sales","Portfolio, Accommodation, Media"],["<b>Suppliers</b>","Contacts, contract year and rate status","New rates, Contacts to clean"],["<b>Restaurants</b>","Location and whether they are open","Restaurants"],["<b>Regions</b>","Regions and areas, with totals","Portfolio"],["<b>History</b>","What was added, removed or changed","Checks and reports"]])+'<p class="card">People only edit the “Notes” columns. Everything else is corrected in the original system.</p>'}
function cleaning(){return table(["Contact","Supplier","Why","Action"],contacts.map(function(c,i){return ['<b>'+c[0]+'</b>',c[1],c[2],btn("contact",i,"Approve removal")]}))}
function portfolio(){
 var heat=["#fde3d6","#fcc3a6","#fb9a6c","#f66d32","#d94300"],max=Math.max.apply(0,regions.map(total)),r=regions[region],box="0 0 600 700";
 if(r){var n=r.d.match(/\d+/g).map(Number),x=n.filter(function(_,i){return i%2===0}),y=n.filter(function(_,i){return i%2}),a=Math.min.apply(0,x),b=Math.min.apply(0,y);box=[a-25,b-25,Math.max.apply(0,x)-a+50,Math.max.apply(0,y)-b+50].join(" ")}
 var svg='<svg id="map" viewBox="'+box+'" role="group" aria-label="Map of Portugal by region">'+regions.map(function(g,i){return '<path class="reg'+(r&&i!==region?" dim":"")+'" d="'+g.d+'" fill="'+heat[Math.min(4,Math.floor(total(g)/max*4.99))]+'" data-region="'+i+'" tabindex="0" role="button" aria-label="'+E(g.n)+', '+total(g)+' products"><title>'+E(g.n)+': '+total(g)+' products</title></path>'}).join("")
 +(r?r.places.map(function(p){return '<circle class="dot" cx="'+p[1]+'" cy="'+p[2]+'" r="4"/><text class="rl" style="font-size:10px;stroke-width:2.5px" x="'+p[1]+'" y="'+(p[2]-8)+'">'+p[0]+'</text>'}).join(""):regions.map(function(g){return '<text class="rl" x="'+g.at[0]+'" y="'+g.at[1]+'">'+E(g.n)+'<tspan x="'+g.at[0]+'" dy="19">'+total(g)+'</tspan></text>'}).join(""))+'</svg>';
 function add(k){return regions[0][k].map(function(_,i){return sum((r?[r]:regions).map(function(g){return g[k][i]}))})}
 var s=add("stars"),e=add("exp"),sold=r?r.sold:sum(regions.map(function(g){return g.sold})),m=Math.max.apply(0,e),low=e.indexOf(Math.min.apply(0,e));
 return '<div class="pf"><section><div class="tools">'+(r?'<button class="btn pri" data-region="-1">← Portugal</button>':'<span class="mut">Click a region to see its analysis</span>')+'<span class="mut">Darker means more products</span></div>'+svg+'</section><section><h3 class="sec" style="margin-top:0">'+(r?E(r.n):"Portugal")+'</h3><div class="three">'+kpi(sum(s)+sum(e),"products")+kpi(sum(s),"accommodation")+kpi(sum(e),"experiences")+'</div><h3 class="sec">Accommodation by stars</h3><div class="three">'+["5★","4★","Other"].map(function(x,i){return kpi(s[i],x)}).join("")+'</div><h3 class="sec">Experiences by type</h3>'+kinds.map(function(k,i){return '<div class="row"><span>'+k+'</span><i style="width:'+e[i]/m*100+'%"></i><b>'+e[i]+'</b></div>'}).join("")+'<div class="how" style="margin-top:16px"><b>Gap to look at</b>Fewest options: '+kinds[low].toLowerCase()+' ('+e[low]+'). Sold this year: '+sold+'.</div></section></div>';
}
function rooms(){
 var f=view.room||"",l=hotels.filter(function(h){return !f||(f==="low"?h[3]!==null&&h[3]<15:f==="none"?h[3]===null:h[4]!=="2027")});
 return '<div class="grid">'+kpi(hotels.length,"All accommodation",0,"room","")+kpi(many(hotels,function(h){return h[3]!==null&&h[3]<15}),"Below target",0,"room","low")+kpi(many(hotels,function(h){return h[3]===null}),"Commission unknown",0,"room","none")+kpi(many(hotels,function(h){return h[4]!=="2027"}),"Old rates",0,"room","old")+'</div>'+table(["Accommodation","Region","Commission","Rates year","Sold"],l.map(function(h){return ['<b>'+h[0]+'</b>',h[1],h[3]===null?tag("Unknown","warn"):h[3]+"%",h[4],h[2]]}));
}
function plan(){
 var t=+(view.target||15),l=hotels.filter(function(h){return h[3]!==null&&h[3]<t}).sort(function(a,b){return b[2]-a[2]});
 return '<div class="tools"><label for="target">Example target</label><input id="target" type="range" min="10" max="25" value="'+t+'"><b>'+t+'%</b></div><h3 class="sec">Below the target</h3>'+table(["Hotel","Region","Sold","Commission","Gap","Action"],l.map(function(h){return ['<b>'+h[0]+'</b>',h[1],h[2],h[3]+"%",(t-h[3])+" points","Renegotiate"]}))+'<h3 class="sec">Commission unknown</h3>'+table(["Hotel","Region","Sold","Action"],hotels.filter(function(h){return h[3]===null}).map(function(h){return ['<b>'+h[0]+'</b>',h[1],h[2],"Ask the hotel"]}));
}
function eat(){return '<div class="three">'+kpi(food.length,"restaurants")+kpi(many(food,function(f){return f[2]==="Open"}),"open")+kpi(many(food,function(f){return f[2]!=="Open"}),"to review",true)+'</div>'+table(["Restaurant","Region","Status","Online rating or note","Action"],food.map(function(f,i){return ['<b>'+f[0]+'</b>',f[1],st(f[2]),f[3],f[2]==="Open"?"":btn("keep",i,"Keep")+" "+btn("drop",i,"Remove")]}))}
function media(l,h){return function(){return table(["Product","Sold",h],l.map(function(x){return ['<b>'+x[0]+'</b>',x[1],tag(x[2],"warn")]}))}}
function points(){return table(["Experience","Region","Meeting point","Status"],meeting.map(function(m){return ['<b>'+m[0]+'</b>',m[1],m[2]||"–",st(m[3])]}))}
function auto(){return table(["Automation","When","What it does","Last run"],autos.map(function(a){return ['<b>'+a[0]+'</b>',a[1],a[3],st(a[2])]}))}
function rules(){return '<div class="card"><h3>What an automation can and cannot do</h3>'+[["On its own","Read emails and files, compare prices, prepare drafts, update the shared database"],["Only with approval","Change prices, publish products, remove contacts, send messages"],["When something is missing","Stop, say what is missing and prepare a question for the supplier"]].map(function(x){return '<div class="item"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join("")+'</div>'}

// name, note, [sub-tab, page], how it works: [what comes in, what the automation does, what a person decides]
var tabs=[
["Home","The numbers of the day and how the processes connect.",[["Day panel",home],["Process map",map2]],["Numbers from every other page","Counts what is open and puts urgent work first","Where to start"]],
["Week","This week's tasks and the Friday report.",[["To do",week],["Report",report]],["Emails, mentions and tasks added by hand","Groups messages into one task per process and carries unfinished work forward","What is urgent and when it is done"]],
["New rates","The yearly update: requests, replies and new prices.",[["Update rates",newRates]],["Supplier replies and rate sheets","Reads the new prices, compares them and flags missing details","Whether each price is right"]],
["Partner company rates","The same process for other companies in the group.",Object.keys(partners).map(function(n){return [n,partner(n)]}),["Rates for each partner company","Follows the same steps but keeps suppliers separate","When each company is ready"]],
["New product pipeline","From first contact to a published product.",[["Pipeline",pipeline]],["Offers from new suppliers","Checks how the idea fits, then prepares texts and photos","What to approve, create and publish"]],
["Database","One source of data behind every page.",[["Tables",database],["Contacts to clean",cleaning]],["The product catalog and supplier CRM","Copies both into one place every morning","Notes, corrections and every contact removal"]],
["Portfolio","Products by region, with accommodation and experience types.",[["Portugal",portfolio]],["Products from the database","Counts the offer in each region and shows gaps","Where new products are needed"]],
["Accommodation","Commissions, rate years and sales.",[["List",rooms],["Action plan",plan]],["Hotel agreements and yearly sales","Lists strong sellers with a low commission first","Which hotels to renegotiate with"]],
["Restaurants","Restaurants in the portfolio, checked once a month.",[["Restaurants",eat]],["The restaurant list and public listings","Checks whether each place is still open","Which ones to keep"]],
["Media","Missing videos and photos to replace, best sellers first.",[["Videos",media(videos,"Video")],["Photos",media(photos,"Problem")]],["Photos and videos of each product","Finds what is missing or needs replacing","Which photos to use and which videos to request"]],
["Meeting points","Where each experience starts.",[["Experiences",points]],["Addresses and product notes","Finds unclear or missing starting points","The final meeting point, confirmed with the supplier"]],
["Automations","What runs, when, and its limits.",[["Scheduled tasks",auto],["Rules",rules]],["A schedule and written instructions","Runs each routine and reports the result","What may run alone and what needs approval"]]];

function draw(){
 var t=tabs[tab],h=t[3],o=view.how===undefined||view.how;
 $("tabs").innerHTML=tabs.map(function(x,i){return '<button data-tab="'+i+'"'+(i===tab?' aria-current="page"':'')+'>'+x[0]+'</button>'}).join("");
 $("title").textContent=t[0];$("note").textContent=t[1];
 $("subs").innerHTML=t[2].length>1?t[2].map(function(x,i){return '<button class="pill" data-sub="'+i+'" aria-pressed="'+(i===sub)+'">'+x[0]+'</button>'}).join(""):"";
 $("stage").innerHTML='<details class="how"'+(o?" open":"")+'><summary>How it works</summary><div><p><b>1. What comes in</b>'+h[0]+'.</p><p><b>2. What the automation does</b>'+h[1]+'.</p><p><b>3. What a person decides</b>'+h[2]+'.</p></div></details>'+t[2][sub][1]();
}
function pick(e){
 var b=e.target.closest("[data-tab],[data-sub],[data-set],[data-region],[data-act]");if(!b)return;
 var d=b.dataset,i=+d.i;
 if(d.tab){tab=+d.tab;sub=0;region=-1;draw();window.scrollTo(0,0);$("stage").focus({preventScroll:true});return}
 if(d.sub)sub=+d.sub;
 if(d.set)view[d.set]=d.v;
 if(d.region)region=+d.region;
 if(d.act==="approve")rates[i][3]="Updated";
 if(d.act==="ask"){rates[i][6]="Question drafted: "+rates[i][6].toLowerCase();rates[i][3]="Requested"}
 if(d.act==="move")ideas[i][2]++;
 if(d.act==="ok")ideas[i].ok=true;
 if(d.act==="contact")contacts.splice(i,1);
 if(d.act==="keep"){food[i][2]="Open";food[i][3]="Confirmed by a person"}
 if(d.act==="drop")food.splice(i,1);
 draw();
 var again=d.sub?'[data-sub="'+d.sub+'"]':d.set?'[data-set="'+d.set+'"][data-v="'+d.v+'"]':d.region?'[data-region="'+(region<0?0:-1)+'"]':"#stage";
 var n=document.querySelector(again);if(n)n.focus({preventScroll:true});
}
document.addEventListener("click",pick);
document.addEventListener("keydown",function(e){if(e.target.classList.contains("reg")&&(e.key==="Enter"||e.key===" ")){e.preventDefault();pick(e)}});
document.addEventListener("toggle",function(e){if(e.target.classList.contains("how"))view.how=e.target.open},true);
document.addEventListener("change",function(e){var i=e.target.dataset.task;if(i){tasks[i].done=e.target.checked;draw();document.querySelector('[data-task="'+i+'"]').focus()}});
document.addEventListener("input",function(e){var id=e.target.id;if(id==="q"||id==="target"){var p=id==="q"?e.target.selectionStart:0;view[id]=e.target.value;draw();var n=$(id);n.focus();if(id==="q")n.setSelectionRange(p,p)}});
draw();
