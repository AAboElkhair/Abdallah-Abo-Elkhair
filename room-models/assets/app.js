{
const $=s=>document.querySelector(s);
const root=document.documentElement;
let LG=root.lang==='ar'?'ar':'en';
const T={
 title:['نماذج غرف المنشآت <span>الصحية</span>','Healthcare <span>room models</span>'],
 lede:['مساقط تفاعلية واشتراطات كل غرفة من «المعايير التصميمية للمستشفيات والمنشآت الصحية – الجزء الأول: المستشفيات العامة»، التحديث الثالث، إصدار 2026.','Interactive plans and requirements for each room, from the Egyptian Design Criteria for Hospitals and Healthcare Facilities, Part 1: General Hospitals, 3rd update, 2026 edition.'],
 q:['ابحث: عزل، 12 م²، حوض، ولادة…','Search: isolation, 12 m², basin, delivery…'],
 rooms:['غرفة','rooms'],depts:['أقسام','departments'],clauses:['اشتراط','requirements'],
 all:['الكل','All'],none:['لا توجد غرفة تطابق البحث.','No room matches your search.'],
 lyr:{zones:['المسافات الخالية','Clearances'],people:['الأشخاص','People'],equip:['الأجهزة','Equipment'],dims:['الأبعاد','Dimensions']},
 min:['الحد الأدنى للمساحة','Minimum area'],drawn:['أبعاد المسقط (م)','Plan size (m)'],perbed:['لكل سرير','per bed'],mindim:['أقل بعد مسموح','Minimum dimension'],bedw:['عرض فراغ السرير','Bed space width'],ht:['الارتفاع الصافي','Clear height'],plan:['مساحة المسقط','Plan area'],
 reqs:['اشتراطات الكود','Code requirements'],clause:['بند','Clause'],page:['ص','p.'],
 chk:['اختبر أبعاد غرفتك','Check your room size'],w:['العرض (م)','Width (m)'],d:['العمق (م)','Depth (m)'],reset:['رجوع للنموذج','Back to model'],
 area:['المساحة','Area'],dimc:['أقل بعد','Smallest side'],
 ok:['يحقق','Pass'],no:['لا يحقق','Fail'],
 meets:['المسقط يحقق الحد الأدنى للمساحة','The plan meets the minimum area'],
 fin:['التشطيبات','Finishes'],cls:['تصنيف الجدول','Table category'],floor:['الأرضيات','Floors'],wall:['الحوائط','Walls'],ceil:['الأسقف','Ceilings'],nos:['لا اشتراط خاص','No special criterion'],
 finN:['بند 4/5 والجداول 4/5/2 (أ، ب، ج) ص93 إلى 95.','Clause 4/5 and tables 4/5/2 (a, b, c), pp. 93 to 95.'],
 gas:['الغازات الطبية','Medical gases'],guide:['استرشادي','Guidance'],
 gasG:['الجزء الأول لا يحدد مخارج الغازات لهذه الغرفة؛ الأعداد من الممارسة الدولية الشائعة وتحتاج مراجعة.','Part 1 does not set gas outlets for this room; counts follow common international practice and need review.'],
 gasC:['من نص الكود، بدون عدد مخارج محدد.','From the code text, without a set number of outlets.'],per:['العدد لكل سرير.','Counts are per bed.'],
 eq:['التجهيزات','Equipment'],eqN:['العناصر الرمادية غير مذكورة في الكود ومقترحة للمراجعة.','Grey items are not in the code and are suggested for review.'],code:['الكود','Code'],
 cmpH:['العمليات الهجين والرنين المغناطيسي أكبر الغرف، وغرفة الحقن أصغرها','The hybrid OR and MRI are the largest rooms; the injection room is the smallest'],
 cmpP:['الحد الأدنى للمساحة الصافية لكل غرفة (م²). اضغط على أي غرفة لفتحها.','Minimum net area per room (m²). Click any room to open it.'],
 m:['م','m'],m2:['م²','m²'],langBtn:['English','عربي'],
 foot:['المصدر: المعايير التصميمية للمستشفيات والمنشآت الصحية، الجزء الأول (١/٦٠٣)، المركز القومي لبحوث الإسكان والبناء، 2026. المساقط مرسومة بأبعاد تحقق الحد الأدنى وليست تصميمات نهائية. الرسومات التوضيحية للأشخاص والأجهزة للتوضيح فقط.','Source: Design Criteria for Hospitals and Healthcare Facilities, Part 1 (1/603), Housing and Building National Research Center, Egypt, 2026. Plans are drawn at minimum sizes and are not final designs. People and equipment are illustrative.'],
 by:['إعداد','Prepared by'],
 sink:['حوض غسيل أيدي','Handwash basin'],bed:['سرير مريض','Patient bed'],couch:['منضدة كشف','Examination couch'],table:['منضدة العمليات','Operating table'],dchairD:['كرسي الأسنان','Dental chair'],lamp:['كشاف','Overhead light'],curtain:['ستارة','Curtain'],window:['نافذة مراقبة','Observation window'],zone:['مسافة خالية','Clearance'],door:['باب','Door'],recl:['مقعد علاج','Treatment chair'],tub:['بانيو','Bath'],gauss:['خط 5 جاوس','5-gauss line'],conc:['خرسانة تدريع','Shielding concrete'],slide:['باب منزلق مدرع','Shielded sliding door']
};
const F={doctor:['طبيب','Doctor'],nurse:['ممرضة','Nurse'],surgeon:['جراح','Surgeon'],anesth:['طبيب تخدير','Anaesthetist'],scrub:['ممرضة العمليات','Scrub nurse'],tech:['فني أشعة','Radiographer'],ppe:['ممرضة بمستلزمات الحماية','Nurse in PPE'],
 iv:['حامل محاليل','IV pole'],locker:['منضدة سرير','Bedside locker'],chair:['مقعد مرافق','Visitor chair'],vent:['جهاز تنفس صناعي','Ventilator'],pendant:['وحدة تعليق سقفية','Ceiling pendant'],monitor:['جهاز مراقبة','Patient monitor'],pc:['كمبيوتر','Computer'],dchair:['كرسي الطبيب','Doctor’s stool'],cart:['عربة أدوات','Instrument trolley'],us:['جهاز موجات صوتية','Ultrasound'],dunit:['وحدة أدوات الأسنان','Dental instrument unit'],crash:['عربة طوارئ','Crash cart'],anes:['جهاز تخدير','Anaesthesia machine'],itable:['منضدة الآلات','Instrument table'],screen:['شاشة عرض','Display screen'],carm:['جهاز أشعة متحرك C-arm','Mobile C-arm'],carmF:['جهاز تصوير ثابت','Fixed imaging system'],warmer:['وحدة تدفئة المولود','Infant warmer'],cot:['سرير مولود','Baby cot'],ctg:['جهاز CTG','CTG monitor'],xtube:['أنبوبة الأشعة','X-ray tube'],sinkF:['حوض غسيل أيدي','Handwash basin'],pt:['مريض','Patient'],fluoro:['جهاز أشعة تليفزيونية','Fluoroscopy unit'],ct:['جهاز أشعة مقطعية','CT scanner'],pet:['جهاز PET-CT','PET-CT scanner'],mri:['مغناطيس الرنين','MRI magnet'],quench:['ماسورة طرد الهيليوم (Quench)','Quench vent'],mammo:['جهاز ماموجرام','Mammography unit'],pano:['جهاز بانوراما','Panoramic unit'],cbct:['جهاز أشعة مقطعية للأسنان','Dental CBCT unit'],dexa:['ذراع جهاز DEXA','DEXA scanner arm'],gcam:['جاما كاميرا','Gamma camera'],hotcell:['خلية ساخنة مدرعة','Shielded hot cell'],shower:['دش طوارئ','Emergency shower'],wc:['مرحاض','WC'],linac:['معجل خطي','Linear accelerator'],afl:['جهاز التحميل اللاحق HDR','HDR afterloader'],gk:['جهاز جاما نايف','Gamma Knife'],cyber:['ذراع سايبر نايف الآلي','CyberKnife robot']};
const tx=a=>Array.isArray(a)?a[LG==='ar'?0:1]:a;
const t=k=>tx(T[k]);
const nf=(n,d)=>Number(n).toLocaleString(LG==='ar'?'ar-EG':'en-GB',{minimumFractionDigits:d??(n%1?2:0),maximumFractionDigits:2});
const f2=n=>nf(n,2);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[ً-ْ]/g,'');
const hay=r=>norm([r.n[0],r.n[1],DEPTS[r.d][0],DEPTS[r.d][1],r.ref,...r.rq.flat(),...r.eq.c.flat(),...r.eq.g.flat()].join(' '));
let dept='all',cur=ROOMS[0],q='',CW=null,CH=null;
const L={zones:1,people:1,equip:1,dims:1};
try{const f=ROOMS.find(r=>r.id===location.hash.slice(1));if(f)cur=f}catch(e){}
function hl(s){const e=esc(s);if(!q)return e;const ns=norm(s),nq=norm(q);const i=ns.indexOf(nq);if(i<0||ns.length!==s.length)return e;return esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+q.length))+'</mark>'+esc(s.slice(i+q.length))}
function list(){const nq=norm(q);return ROOMS.filter(r=>(dept==='all'||r.d===dept)&&(!nq||hay(r).includes(nq)))}
function statics(){
 root.lang=LG;root.dir=LG==='ar'?'rtl':'ltr';
 $('#h1').innerHTML=t('title');$('#lede').textContent=t('lede');$('#q').placeholder=t('q');$('#lang').textContent=t('langBtn');
 const nreq=ROOMS.reduce((a,r)=>a+r.rq.length,0);
 $('#stats').innerHTML=`<span><b>${nf(ROOMS.length)}</b>${t('rooms')}</span><span><b>${nf(Object.keys(DEPTS).length)}</b>${t('depts')}</span><span><b>${nf(nreq)}</b>${t('clauses')}</span>`;
 $('#cmpH').textContent=t('cmpH');$('#cmpP').textContent=t('cmpP');
 $('#foot').innerHTML=`${esc(t('foot'))} ${t('by')} <a href="${esc(document.getElementById('brand').getAttribute('href'))}">Abdallah Abo-Elkhair</a>.`;
 $('#layers').innerHTML=Object.keys(L).map(k=>`<button class="lyr" data-l="${k}" aria-pressed="${!!L[k]}"><i></i>${tx(T.lyr[k])}</button>`).join('');
 document.title=LG==='ar'?'نماذج غرف المنشآت الصحية | الكود المصري 2026':'Healthcare room models | Egyptian code 2026';
}
function nav(){
 $('#depts').innerHTML=[['all',T.all],...Object.entries(DEPTS)].map(([k,v])=>`<button class="chip" data-d="${k}" aria-pressed="${dept===k}">${tx(v)}</button>`).join('');
 const R=list();
 $('#rooms').innerHTML=R.length?R.map(r=>`<button class="chip" data-r="${r.id}" aria-pressed="${r===cur}">${esc(tx(r.n))}</button>`).join(''):`<div class="none">${t('none')}</div>`;
}
function info(){
 const r=cur,a=r.W*r.H;
 $('#info').innerHTML=`<p class="kick">${tx(DEPTS[r.d])} · ${t('clause')} ${r.ref} · ${t('page')}${nf(r.p)}</p><h2>${esc(tx(r.n))}</h2><p class="alt">${esc(LG==='ar'?r.n[1]:r.n[0])}</p>
 <div class="figs"><div><b>${nf(r.min)} ${t('m2')}</b><small>${t('min')}${r.per?` · ${nf(r.per)} ${t('m2')} ${t('perbed')}`:''}</small></div>
 <div><b>${r.dim?f2(r.dim)+' '+t('m'):'—'}</b><small>${r.dimL?t('bedw'):t('mindim')}</small></div>
 ${r.ht?`<div><b>${f2(r.ht)} ${t('m')}</b><small>${t('ht')}</small></div>`:`<div><b>—</b><small>${t('ht')}</small></div>`}
 <div><b>${f2(a)} ${t('m2')}</b><small>${t('plan')} ${f2(r.W)}×${f2(r.H)}</small></div></div>
 <div class="check"><h3>${t('chk')}</h3><div class="inputs"><label>${t('w')}<input id="cw" type="number" step="0.1" min="1" max="20" inputmode="decimal" value="${CW??r.W}"></label><label>${t('d')}<input id="ch" type="number" step="0.1" min="1" max="20" inputmode="decimal" value="${CH??r.H}"></label><button class="reset" id="creset" type="button">${t('reset')}</button></div><ul class="res" id="res"></ul></div>
 <h3>${t('reqs')}</h3><ol class="reqs">${r.rq.map(x=>`<li><span>${hl(tx(x))}</span></li>`).join('')}</ol>`;
 result();
 const c=FC[r.fc],row=(n,k)=>`<div class="frow"><b>${t(n)}</b>${k?`<div class="pills">${k.split('').map(x=>`<span>${tx(FK[x])}</span>`).join('')}</div>`:`<span class="dash">${t('nos')}</span>`}</div>`;
 const gs=r.gas.map(([k,v])=>`<div><i class="dot" style="background:${GAS[k][1]}"></i><span>${tx(GAS[k][0])}</span><b>${typeof v==='number'?nf(v):v}</b></div>`).join('');
 const gn=r.gcode?t('gasC'):(r.gper?t('per')+' ':'')+t('gasG');
 $('#lower').innerHTML=`<section class="card"><h3>${t('fin')}</h3><p class="note" style="margin:0 0 8px">${t('cls')}: ${tx(c.n)}</p>${row('floor',c.f)}${row('wall',c.w)}${row('ceil',c.c)}<p class="note">${t('finN')}</p></section>
 <section class="card"><h3>${t('gas')} ${r.gcode?'':`<span class="tag">${t('guide')}</span>`}</h3><div class="gas">${gs}</div><p class="note">${gn}${r.gx?' '+tx(r.gx):''}${r.gnote?' '+tx(r.gnote):''}</p></section>
 <section class="card"><h3>${t('eq')}</h3><ul class="eq">${r.eq.c.map(x=>`<li><span>${hl(tx(x))}</span><span class="tag">${t('code')}</span></li>`).join('')}${r.eq.g.map(x=>`<li class="g"><span>${hl(tx(x))}</span><span class="dash">${t('guide')}</span></li>`).join('')}</ul><p class="note">${t('eqN')}</p></section>`;
 $('#capL').textContent=`${f2(r.W)} × ${f2(r.H)} ${t('m')} = ${f2(a)} ${t('m2')}`;
 $('#capR').textContent=a+1e-6>=r.min?t('meets'):'';
}
function result(){
 const r=cur,w=CW??r.W,h=CH??r.H,a=w*h;const ok1=a+1e-6>=r.min;
 const sd=r.dimL?w:Math.min(w,h);const ok2=!r.dim||sd+1e-6>=r.dim;
 const li=(n,v,ok)=>`<li><span>${n}: ${v}</span><span class="${ok?'pass':'fail'}">${ok?'✓ '+t('ok'):'✕ '+t('no')}</span></li>`;
 $('#res').innerHTML=li(t('area'),`${f2(a)} / ${nf(r.min)} ${t('m2')}`,ok1)+(r.dim?li(r.dimL?t('bedw'):t('dimc'),`${f2(sd)} / ${f2(r.dim)} ${t('m')}`,ok2):'');
}
/* ---------- drawing ---------- */
const svg=$('#svg'),fig=$('#fig'),tip=$('#tip');
/* People seen from above, facing up (−y) at a=0. b = clothing, s = clothing shade, h = hair, cap = theatre cap. */
const P={doctor:{b:'#F7F8FA',s:'#8E9AAA',h:'#2f2219',coat:1,st:1},nurse:{b:'#3E9C93',s:'#22665f',h:'#2a1d16',bun:1},surgeon:{b:'#4F86A8',s:'#2b5470',cap:'#7FB2CF',mask:1,gl:'#dfeaf3'},anesth:{b:'#4F86A8',s:'#2b5470',cap:'#8C7BC0',mask:1},scrub:{b:'#5f9bb8',s:'#2b5470',cap:'#7FB2CF',mask:1,gl:'#dfeaf3'},tech:{b:'#3B5C86',s:'#1a2c45',h:'#1d140f'},ppe:{b:'#F2D06B',s:'#8a6d1a',cap:'#eef2f6',mask:1,gl:'#7bb6e0'},pt:{b:'#BFD0E2',s:'#6e7f96',h:'#4a3426',idle:1}};
const SK='var(--skin)',SKS='#a8714b';
function person(k,a){const p=P[k],hand=p.gl||SK;
 const arm=x=>p.idle?`<path d="M${x*.25} -.03 Q${x*.3} .06 ${x*.27} .16" fill="none" stroke="${p.s}" stroke-width=".105" stroke-linecap="round"/><path d="M${x*.25} -.03 Q${x*.3} .06 ${x*.27} .16" fill="none" stroke="${p.b}" stroke-width=".08" stroke-linecap="round"/><circle cx="${x*.27}" cy=".2" r=".042" fill="${hand}" stroke="${SKS}" stroke-width=".01"/>`
  :`<path d="M${x*.24} -.03 Q${x*.3} -.15 ${x*.19} -.27" fill="none" stroke="${p.s}" stroke-width=".105" stroke-linecap="round"/><path d="M${x*.24} -.03 Q${x*.3} -.15 ${x*.19} -.27" fill="none" stroke="${p.b}" stroke-width=".08" stroke-linecap="round"/><circle cx="${x*.18}" cy="-.31" r=".044" fill="${hand}" stroke="${SKS}" stroke-width=".01"/>`;
 const torso='M-.27 .01Q-.28 -.1 -.15 -.12L.15 -.12Q.28 -.1 .27 .01Q.27 .13 .13 .14L-.13 .14Q-.27 .13 -.27 .01Z';
 let o=`<g transform="rotate(${a})"><ellipse cx=".05" cy=".06" rx=".31" ry=".21" fill="#0B1626" opacity=".15"/>${arm(-1)}${arm(1)}<path d="${torso}" fill="${p.b}" stroke="${p.s}" stroke-width=".016"/><path d="${torso}" fill="url(#gs)"/>`;
 if(p.coat)o+=`<path d="M-.065 -.12L0 -.03L.065 -.12Z" fill="#8fb6d8"/><path d="M-.075 -.12L0 .02L.075 -.12" fill="none" stroke="${p.s}" stroke-width=".013"/><path d="M.12 .02h.08" stroke="${p.s}" stroke-width=".012"/>`;
 if(p.st)o+=`<path d="M-.1 -.11Q-.15 .04 -.02 .07M.1 -.11Q.13 .01 .04 .05" fill="none" stroke="#24344a" stroke-width=".016"/><circle cx="-.005" cy=".08" r=".024" fill="#b9c3cf" stroke="#24344a" stroke-width=".009"/>`;
 if(p.bun)o+=`<circle cy=".1" r=".046" fill="${p.h}"/>`;
 o+=`<circle cy="-.01" r=".104" fill="${p.cap||p.h}" stroke="rgba(0,0,0,.35)" stroke-width=".01"/>`;
 if(p.cap)o+=`<path d="M-.07 -.01Q0 .03 .07 -.01" fill="none" stroke="rgba(0,0,0,.18)" stroke-width=".01"/>`;
 o+=p.mask?`<path d="M-.085 -.065Q0 -.155 .085 -.065" fill="none" stroke="#d6e9f5" stroke-width=".045" stroke-linecap="round"/>`
  :`<path d="M-.08 -.07Q0 -.15 .08 -.07Q0 -.1 -.08 -.07Z" fill="${SK}"/><ellipse cy="-.118" rx=".02" ry=".018" fill="${SK}" stroke="${SKS}" stroke-width=".006"/>`;
 return o+`<circle cy="-.01" r=".104" fill="url(#gs)"/></g>`}
/* A lying patient, head at the top of the item. */
function patient(i){const cx=i.x+i.w/2,y=i.y,w=i.w,h=i.h,hy=y+.33;let o='';
 const face=(c)=>`<ellipse cx="${cx}" cy="${hy}" rx=".088" ry=".108" fill="${SK}" stroke="${SKS}" stroke-width=".01"/>`+(c?`<path d="M${cx-.092} ${hy-.01}a.092 .1 0 0 1 .184 0z" fill="${c}"/>`:`<path d="M${cx-.092} ${hy-.005}Q${cx} ${hy-.17} ${cx+.092} ${hy-.005}Q${cx+.06} ${hy-.07} ${cx} ${hy-.075}Q${cx-.06} ${hy-.07} ${cx-.092} ${hy-.005}Z" fill="#4a3426"/>`)+`<path d="M${cx-.04} ${hy+.015}h.025M${cx+.015} ${hy+.015}h.025" stroke="#6b4a33" stroke-width=".008"/><ellipse cx="${cx}" cy="${hy+.045}" rx=".012" ry=".016" fill="#d9a77c"/>`;
 const armL=(x0,x1,y0,y1,c)=>{const mx=x0+(x1-x0)*.4,my=y0+(y1-y0)*.4;return `<path d="M${x0} ${y0}L${x1} ${y1}" stroke="${SKS}" stroke-width=".09" stroke-linecap="round"/><path d="M${x0} ${y0}L${x1} ${y1}" stroke="${SK}" stroke-width=".072" stroke-linecap="round"/>${c?`<path d="M${x0} ${y0}L${mx} ${my}" stroke="${c}" stroke-width=".1" stroke-linecap="round"/>`:''}<ellipse cx="${x1}" cy="${y1+.035}" rx=".04" ry=".05" fill="${SK}" stroke="${SKS}" stroke-width=".008"/>`};
 if(i.t==='table'){
  o+=armL(i.x+.05,i.x-.4,y+.66,y+.66)+armL(i.x+w-.05,i.x+w+.4,y+.66,y+.66);
  o+=`<rect x="${i.x-.04}" y="${y+.46}" width="${w+.08}" height="${h-.48}" rx=".05" fill="#4E9585" stroke="#2f6658" stroke-width=".014"/><path d="M${i.x+.08} ${y+.7}V${y+h-.1}M${i.x+w-.08} ${y+.7}V${y+h-.1}" stroke="#3b7a6b" stroke-width=".012"/><rect x="${cx-.13}" y="${y+.95}" width=".26" height=".32" fill="#e9c3a0" stroke="#2f6658" stroke-width=".012" stroke-dasharray=".03 .02"/>`;
  o+=face('#cfe3f0')+`<path d="M${cx} ${hy+.07}v.12" stroke="#7fb2cf" stroke-width=".022"/>`;return o}
 const sh=Math.min(.25,w/2-.1);
 o+=`<ellipse cx="${cx}" cy="${y+.6}" rx="${sh}" ry=".12" fill="#BFD0E2" stroke="#6e7f96" stroke-width=".012"/>`+face();
 if(i.t==='bed'){
  o+=`<rect x="${i.x+.07}" y="${y+.6}" width="${w-.14}" height="${h-.78}" rx=".07" fill="url(#gb)" stroke="#6f8fb4" stroke-width=".012"/><rect x="${i.x+.07}" y="${y+.6}" width="${w-.14}" height=".13" rx=".05" fill="#e8f0fa" stroke="#9db8d9" stroke-width=".01"/><path d="M${cx-.12} ${y+1.25}Q${cx-.14} ${y+h-.4} ${cx-.1} ${y+h-.25}M${cx+.12} ${y+1.25}Q${cx+.14} ${y+h-.4} ${cx+.1} ${y+h-.25}" fill="none" stroke="#7d9cc0" stroke-width=".012"/>`;
  o+=armL(cx-sh+.02,cx-sh+.05,y+.68,y+1.08,'#BFD0E2')+armL(cx+sh-.02,cx+sh-.05,y+.68,y+1.08,'#BFD0E2')}
 else{ // couch, dental chair, imaging table: clothed patient
  o+=`<rect x="${cx-sh+.02}" y="${y+.58}" width="${2*sh-.04}" height=".62" rx=".1" fill="#BFD0E2" stroke="#6e7f96" stroke-width=".012"/><path d="M${cx-.08} ${y+1.15}L${cx-.09} ${y+h-.3}M${cx+.08} ${y+1.15}L${cx+.09} ${y+h-.3}" stroke="#41536b" stroke-width=".13" stroke-linecap="round"/><ellipse cx="${cx-.09}" cy="${y+h-.22}" rx=".05" ry=".07" fill="#2b2b2b"/><ellipse cx="${cx+.09}" cy="${y+h-.22}" rx=".05" ry=".07" fill="#2b2b2b"/>`;
  o+=armL(cx-sh+.01,cx-sh+.03,y+.66,y+1.05,'#BFD0E2')+armL(cx+sh-.01,cx+sh-.03,y+.66,y+1.05,'#BFD0E2')}
 return o}
/* Furniture with a patient on it. */
function furniture(i){const {x,y,w,h}=i;let g=`<rect x="${x+.04}" y="${y+.07}" width="${w}" height="${h}" rx=".08" fill="#0B1626" opacity=".13"/>`;
 if(i.t==='bed'){g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".07" fill="#c7cfda" stroke="var(--ink)" stroke-width=".02"/><rect x="${x}" y="${y}" width="${w}" height=".1" rx=".04" fill="#7d8a9c"/><rect x="${x}" y="${y+h-.09}" width="${w}" height=".09" rx=".04" fill="#7d8a9c"/><rect x="${x+.06}" y="${y+.12}" width="${w-.12}" height="${h-.24}" rx=".06" fill="url(#gm)" stroke="#a9b4c2" stroke-width=".012"/><rect x="${x-.025}" y="${y+.25}" width=".045" height="${h*.4}" rx=".02" fill="#8d99a9"/><rect x="${x+w-.02}" y="${y+.25}" width=".045" height="${h*.4}" rx=".02" fill="#8d99a9"/><rect x="${x+.13}" y="${y+.15}" width="${w-.26}" height=".36" rx=".13" fill="#fff" stroke="#c9d1dc" stroke-width=".012"/><rect x="${x+.13}" y="${y+.15}" width="${w-.26}" height=".36" rx=".13" fill="url(#gs)"/>`;if(!i.p)g+=`<rect x="${x+.07}" y="${y+h-.65}" width="${w-.14}" height=".42" rx=".05" fill="url(#gb)" stroke="#6f8fb4" stroke-width=".012"/>`}
 else if(i.t==='couch'||i.t==='dchairD'){const c=i.t==='dchairD'?'#2f7f8a':'#55779a';g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".08" fill="${c}" stroke="var(--ink)" stroke-width=".02"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".08" fill="url(#gs)"/><path d="M${x+.04} ${y+.55}H${x+w-.04}" stroke="rgba(0,0,0,.28)" stroke-width=".012"/><rect x="${x+w*.2}" y="${y+.04}" width="${w*.6}" height="${h-.08}" fill="#fff" opacity=".82"/><rect x="${x+w*.16}" y="${y+h-.1}" width="${w*.68}" height=".09" rx=".04" fill="#f4f6f9" stroke="#9aa6b5" stroke-width=".01"/>`;if(i.t==='dchairD')g+=`<rect x="${x-.12}" y="${y+.7}" width=".12" height=".5" rx=".04" fill="${c}" stroke="var(--ink)" stroke-width=".015"/><rect x="${x+w}" y="${y+.7}" width=".12" height=".5" rx=".04" fill="${c}" stroke="var(--ink)" stroke-width=".015"/>`}
 else if(i.t==='table'){g+=`<rect x="${x+w/2-.18}" y="${y+h*.35}" width=".36" height="${h*.3}" rx=".04" fill="#5b6778"/>`;[[0,.34],[.36,.98],[1,1.38],[1.4,h]].forEach(([a,b])=>{g+=`<rect x="${x}" y="${y+a}" width="${w}" height="${b-a-.02}" rx=".04" fill="#3c4a5c" stroke="var(--ink)" stroke-width=".015"/>`});g+=`<rect x="${x-.48}" y="${y+.58}" width=".48" height=".16" rx=".04" fill="#3c4a5c" stroke="var(--ink)" stroke-width=".012"/><rect x="${x+w}" y="${y+.58}" width=".48" height=".16" rx=".04" fill="#3c4a5c" stroke="var(--ink)" stroke-width=".012"/>`}
 else if(i.t==='recl'){g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".14" fill="#8a6a4a" stroke="var(--ink)" stroke-width=".02"/><rect x="${x+.09}" y="${y+.05}" width="${w-.18}" height="${h-.1}" rx=".1" fill="#b48a5e"/><rect x="${x}" y="${y+.45}" width=".1" height=".7" rx=".04" fill="#6f5338"/><rect x="${x+w-.1}" y="${y+.45}" width=".1" height=".7" rx=".04" fill="#6f5338"/><path d="M${x+.1} ${y+.5}H${x+w-.1}M${x+.1} ${y+1.1}H${x+w-.1}" stroke="#8a6a4a" stroke-width=".015"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".14" fill="url(#gs)"/>`;
  if(i.p){const cx=x+w/2,hy=y+.22;g+=`<path d="M${cx-.2} ${y+.42}Q${cx} ${y+.32} ${cx+.2} ${y+.42}L${cx+.18} ${y+.9}H${cx-.18}Z" fill="#BFD0E2" stroke="#6e7f96" stroke-width=".012"/><rect x="${cx-.2}" y="${y+.85}" width=".4" height=".78" rx=".08" fill="url(#gb)" stroke="#6f8fb4" stroke-width=".012"/><path d="M${x+.05} ${y+.5}V${y+1.05}M${x+w-.05} ${y+.5}V${y+1.05}" stroke="#BFD0E2" stroke-width=".075" stroke-linecap="round"/><circle cx="${x+.05}" cy="${y+1.09}" r=".04" fill="${SK}"/><circle cx="${x+w-.05}" cy="${y+1.09}" r=".04" fill="${SK}"/>${i.ivl?`<path d="M${x+.05} ${y+1.05}Q${x-.2} ${y+.9} ${x-.35} ${y+.35}" fill="none" stroke="#7fb2cf" stroke-width=".012"/>`:`<path d="M${x+w-.05} ${y+1.05}Q${x+w+.2} ${y+.9} ${x+w+.35} ${y+.35}" fill="none" stroke="#7fb2cf" stroke-width=".012"/>`}<ellipse cx="${cx}" cy="${hy}" rx=".088" ry=".105" fill="${SK}" stroke="${SKS}" stroke-width=".01"/><path d="M${cx-.09} ${hy}Q${cx} ${hy-.17} ${cx+.09} ${hy}Q${cx} ${hy-.08} ${cx-.09} ${hy}Z" fill="#4a3426"/>`}}
 else if(i.t==='tub'){g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".12" fill="#fff" stroke="var(--ink)" stroke-width=".02"/><rect x="${x+.08}" y="${y+.1}" width="${w-.16}" height="${h-.2}" rx=".25" fill="#cfe6f2" stroke="#8fb4cf" stroke-width=".012"/><circle cx="${x+w/2}" cy="${y+.06}" r=".03" fill="#9aa6b5"/><circle cx="${x+w/2}" cy="${y+h-.3}" r=".035" fill="none" stroke="#8fb4cf" stroke-width=".01"/>`}
 return g}
const EQ={
 iv:()=>`<circle r=".11" fill="none" stroke="var(--muted)" stroke-width=".02"/><path d="M-.15 0H.15M0 -.15V.15" stroke="var(--muted)" stroke-width=".02"/><rect x=".02" y="-.09" width=".09" height=".13" rx=".02" fill="#9fd0f0" stroke="#3a7ca8" stroke-width=".012"/>`,
 locker:()=>`<rect width=".45" height=".45" rx=".04" fill="var(--item)" stroke="var(--ink)" stroke-width=".02"/><line x1=".08" y1=".12" x2=".37" y2=".12" stroke="var(--muted)" stroke-width=".02"/>`,
 chair:()=>`<rect width=".46" height=".46" rx=".1" fill="#c8b48a" stroke="#7D6220" stroke-width=".02"/><rect x=".04" y=".34" width=".38" height=".09" rx=".04" fill="#7D6220"/>`,
 vent:()=>`<rect width=".5" height=".46" rx=".05" fill="url(#gmet)" stroke="var(--ink)" stroke-width=".02"/><rect x=".08" y=".08" width=".34" height=".17" rx=".02" fill="#0B1626"/><path d="M.11 .18l.06-.05.05.06.07-.07.05.04" fill="none" stroke="#3fc48a" stroke-width=".018"/><circle cx=".25" cy=".35" r=".05" fill="#9fd0f0"/>`,
 pendant:()=>`<circle r=".28" fill="color-mix(in srgb,var(--gold) 15%,transparent)" stroke="var(--gold)" stroke-width=".03"/><circle r=".1" fill="var(--gold)"/><path d="M0 -.28V-.5" stroke="var(--gold)" stroke-width=".03" stroke-dasharray=".04 .03"/>`,
 monitor:()=>`<rect width=".56" height=".16" rx=".03" fill="#0B1626"/><path d="M.05 .09h.12l.03-.06.04.11.04-.08h.24" fill="none" stroke="#3fc48a" stroke-width=".018"/>`,
 pc:()=>`<rect width=".5" height=".1" rx=".02" fill="#0B1626"/><rect x=".05" y=".18" width=".4" height=".12" rx=".02" fill="var(--item)" stroke="var(--muted)" stroke-width=".012"/>`,
 dchair:()=>`<circle r=".2" fill="#2C4364"/><circle r=".08" fill="#4b678d"/>`,
 cart:()=>`<rect width=".5" height=".4" rx=".04" fill="#d6dde6" stroke="var(--ink)" stroke-width=".02"/><path d="M.08 .12h.34M.08 .2h.25M.08 .28h.3" stroke="var(--muted)" stroke-width=".015"/>`,
 us:()=>`<rect width=".5" height=".5" rx=".06" fill="url(#gmet)" stroke="var(--ink)" stroke-width=".02"/><rect x=".08" y=".07" width=".34" height=".2" rx=".02" fill="#0B1626"/><path d="M.15 .22q.1-.16 .2 0" fill="none" stroke="#9fd0f0" stroke-width=".015"/>`,
 dunit:()=>`<circle r=".22" fill="url(#gmet)" stroke="var(--ink)" stroke-width=".02"/><path d="M-.12 -.05h.24M-.12 .03h.2M-.12 .1h.16" stroke="var(--muted)" stroke-width=".015"/>`,
 crash:()=>`<rect width=".66" height=".46" rx=".05" fill="#d4544c" stroke="#7d2420" stroke-width=".02"/><path d="M.33 .1v.26M.2 .23h.26" stroke="#fff" stroke-width=".05"/>`,
 anes:()=>`<rect width=".72" height=".6" rx=".06" fill="url(#gmet)" stroke="var(--ink)" stroke-width=".02"/><rect x=".08" y=".08" width=".36" height=".2" rx=".02" fill="#0B1626"/><circle cx=".56" cy=".14" r=".05" fill="#fff" stroke="var(--ink)" stroke-width=".01"/><circle cx=".56" cy=".3" r=".05" fill="#2f6fd6"/><circle cx=".56" cy=".46" r=".05" fill="#0B1626"/><path d="M.12 .4h.3M.12 .48h.24" stroke="var(--muted)" stroke-width=".018"/>`,
 itable:()=>`<rect width="1" height=".56" rx=".04" fill="#cfd8e2" stroke="var(--ink)" stroke-width=".02"/><path d="M.12 .14h.3M.12 .26h.22M.12 .38h.34M.55 .12v.3M.65 .12v.3M.75 .12v.24" stroke="#56657A" stroke-width=".02"/>`,
 screen:()=>`<rect width=".9" height=".09" rx=".02" fill="#0B1626"/><circle cx=".45" cy=".3" r=".07" fill="none" stroke="var(--muted)" stroke-width=".02"/><path d="M.45 .09v.14" stroke="var(--muted)" stroke-width=".02"/>`,
 carm:()=>`<path d="M.2 -.6A.65 .65 0 1 0 .2 .6" fill="none" stroke="#cfd6df" stroke-width=".16"/><path d="M.2 -.6A.65 .65 0 1 0 .2 .6" fill="none" stroke="var(--ink)" stroke-width=".02"/><rect x="-1.1" y="-.25" width=".45" height=".5" rx=".06" fill="url(#gmet)" stroke="var(--ink)" stroke-width=".02"/>`,
 carmF:()=>`<path d="M1 -.95A1 1 0 1 0 1 .95" fill="none" stroke="#cfd6df" stroke-width=".22"/><path d="M1 -.95A1 1 0 1 0 1 .95" fill="none" stroke="var(--ink)" stroke-width=".02"/><circle r=".22" fill="var(--gold)" opacity=".5"/><circle r=".22" fill="none" stroke="var(--ink)" stroke-width=".02"/>`,
 warmer:()=>`<rect x="-.36" y="-.24" width=".72" height=".48" rx=".06" fill="#fff4dd" stroke="var(--goldt)" stroke-width=".02"/><circle cx="-.16" r=".07" fill="var(--skin)"/><ellipse cx=".06" rx=".16" ry=".09" fill="#f6c6d0"/>`,
 cot:()=>`<rect width=".46" height=".76" rx=".08" fill="#fff" stroke="var(--ink)" stroke-width=".02"/><circle cx=".23" cy=".2" r=".07" fill="var(--skin)"/><rect x=".11" y=".3" width=".24" height=".32" rx=".06" fill="#f6c6d0"/>`,
 ctg:()=>`<rect width=".4" height=".32" rx=".04" fill="url(#gmet)" stroke="var(--ink)" stroke-width=".02"/><path d="M.06 .2l.06-.06.05.05.06-.08.05.06.06-.03" fill="none" stroke="#d4544c" stroke-width=".016"/>`,
 xtube:()=>`<rect x="-.25" y="-.25" width=".5" height=".5" rx=".06" fill="none" stroke="var(--goldt)" stroke-width=".02" stroke-dasharray=".05 .04"/><circle r=".12" fill="var(--gold)" opacity=".6"/><path d="M0 -.25V-1.3" stroke="var(--goldt)" stroke-width=".02" stroke-dasharray=".05 .04"/>`,
 sinkF:()=>`<rect width=".5" height=".4" rx=".05" fill="var(--card)" stroke="var(--ink)" stroke-width=".02"/><circle cx=".25" cy=".2" r=".06" fill="none" stroke="var(--ink)" stroke-width=".015"/>`
};
const MET='url(#gmet)',KS='stroke="var(--ink)" stroke-width=".02"';
Object.assign(EQ,{
 ct:()=>`<rect x="-1.05" y="-.48" width="2.1" height=".96" rx=".32" fill="${MET}" ${KS}/><path d="M-.36 -.48V.48M.36 -.48V.48" stroke="var(--ink)" stroke-width=".012" stroke-dasharray=".05 .04"/><path d="M-.36 .48Q0 .62 .36 .48" fill="none" stroke="#56657A" stroke-width=".03"/><rect x="-.75" y="-.36" width=".24" height=".05" rx=".02" fill="#3fc48a"/><rect x=".5" y="-.36" width=".24" height=".05" rx=".02" fill="#5aa9e6"/>`,
 pet:()=>`<rect x="-1.05" y="-.75" width="2.1" height="1.42" rx=".32" fill="${MET}" ${KS}/><path d="M-1.05 -.05H1.05" stroke="#9aa6b5" stroke-width=".015"/><path d="M-.36 -.75V.67M.36 -.75V.67" stroke="var(--ink)" stroke-width=".012" stroke-dasharray=".05 .04"/><path d="M-.36 .67Q0 .81 .36 .67" fill="none" stroke="#56657A" stroke-width=".03"/><rect x="-.75" y="-.62" width=".3" height=".05" rx=".02" fill="#C9A24D"/>`,
 mri:()=>`<rect x="-1.02" y="-.88" width="2.04" height="1.76" rx=".38" fill="${MET}" ${KS}/><path d="M-1.02 -.62H1.02M-1.02 .62H1.02" stroke="#a9b4c2" stroke-width=".014"/><path d="M-.34 -.88V.88M.34 -.88V.88" stroke="var(--ink)" stroke-width=".012" stroke-dasharray=".06 .045"/><path d="M-.5 .88Q0 1.06 .5 .88" fill="none" stroke="#56657A" stroke-width=".035"/><rect x="-.8" y="-.78" width=".3" height=".06" rx=".02" fill="#5aa9e6"/>`,
 quench:()=>`<circle r=".16" fill="none" stroke="var(--goldt)" stroke-width=".02" stroke-dasharray=".04 .03"/><circle r=".06" fill="var(--goldt)"/>`,
 fluoro:()=>`<rect x=".42" y="-.13" width=".7" height=".26" rx=".06" fill="${MET}" ${KS}/><rect x="-.46" y="-.38" width=".92" height=".76" rx=".12" fill="${MET}" ${KS}/><circle r=".26" fill="#2b3a4f" opacity=".25"/><circle r=".26" fill="none" stroke="var(--ink)" stroke-width=".014"/>`,
 mammo:()=>`<rect width=".7" height=".42" rx=".08" fill="${MET}" ${KS}/><rect x=".14" y=".42" width=".42" height=".4" rx=".05" fill="#dfe5ec" stroke="var(--ink)" stroke-width=".015"/><rect x=".17" y=".46" width=".36" height=".26" rx=".03" fill="#5aa9e6" opacity=".35" stroke="#3a7ca8" stroke-width=".01"/><rect x=".08" y=".08" width=".22" height=".1" rx=".02" fill="#0B1626"/>`,
 pano:()=>`<rect x="-.26" y="0" width=".52" height=".32" rx=".06" fill="${MET}" ${KS}/><rect x="-.06" y=".32" width=".12" height=".18" fill="#c9d1db" stroke="var(--ink)" stroke-width=".012"/><rect x="-.4" y=".46" width=".8" height=".12" rx=".05" fill="${MET}" ${KS}/><rect x="-.42" y=".55" width=".14" height=".3" rx=".04" fill="#dfe5ec" stroke="var(--ink)" stroke-width=".012"/><rect x=".28" y=".55" width=".14" height=".3" rx=".04" fill="#2b3a4f" stroke="var(--ink)" stroke-width=".012"/>`,
 cbct:()=>`<g transform="scale(1.4)">${EQ.pano()}</g>`,
 dexa:()=>`<rect x="0" y="-.26" width=".36" height=".52" rx=".06" fill="${MET}" ${KS}/><rect x=".36" y="-.13" width="1.0" height=".26" rx=".06" fill="${MET}" ${KS}/><rect x="1.08" y="-.17" width=".34" height=".34" rx=".05" fill="#dfe5ec" stroke="var(--ink)" stroke-width=".015"/>`,
 gcam:()=>`<rect x="-1.05" y="-.36" width="2.1" height=".72" rx=".2" fill="${MET}" ${KS}/><path d="M-.36 -.36V.36M.36 -.36V.36" stroke="var(--ink)" stroke-width=".012" stroke-dasharray=".05 .04"/><rect x="-.42" y=".42" width=".84" height=".62" rx=".06" fill="#dfe5ec" opacity=".92" stroke="var(--ink)" stroke-width=".018"/><rect x="-.34" y=".5" width=".68" height=".46" rx=".03" fill="none" stroke="#9aa6b5" stroke-width=".012"/>`,
 hotcell:()=>`<rect width="1.25" height=".85" rx=".04" fill="#6b7584" stroke="var(--ink)" stroke-width=".025"/><rect x=".08" y=".08" width="1.09" height=".5" fill="#57606d"/><rect x=".32" y=".6" width=".6" height=".18" rx=".02" fill="#9fd0f0" stroke="#3a7ca8" stroke-width=".012"/><circle cx=".2" cy=".8" r=".06" fill="#2b3a4f"/><circle cx="1.05" cy=".8" r=".06" fill="#2b3a4f"/>`,
 shower:()=>`<circle r=".34" fill="rgba(63,196,138,.15)" stroke="#2b9e6a" stroke-width=".02" stroke-dasharray=".05 .035"/><circle r=".09" fill="#3fc48a" stroke="#2b9e6a" stroke-width=".015"/><path d="M-.05 0H.05M0 -.05V.05" stroke="#fff" stroke-width=".02"/>`,
 wc:()=>`<rect x=".02" y=".47" width=".38" height=".17" rx=".03" fill="#fff" stroke="var(--ink)" stroke-width=".018"/><ellipse cx=".21" cy=".26" rx=".17" ry=".23" fill="#fff" stroke="var(--ink)" stroke-width=".018"/><ellipse cx=".21" cy=".25" rx=".1" ry=".14" fill="#cfe6f2"/>`,
 linac:()=>`<path d="M-.7 0H.7M0 -.7V.7" stroke="#d4544c" stroke-width=".012" stroke-dasharray=".04 .03"/><rect x="-1.15" y="-1.95" width="2.3" height=".92" rx=".12" fill="${MET}" ${KS}/><rect x="-.95" y="-1.8" width=".5" height=".12" rx=".03" fill="#5aa9e6"/><rect x="-.42" y="-1.05" width=".84" height=".98" rx=".14" fill="${MET}" ${KS}/><circle cy="-.22" r=".3" fill="#dfe5ec" stroke="var(--ink)" stroke-width=".018"/><rect x="-.11" y="-.33" width=".22" height=".22" fill="#2b3a4f"/>`,
 afl:()=>`<path d="M0 .16Q-.3 .05 -.5 -.05M0 .22Q-.3 .2 -.5 .12M0 .28Q-.3 .36 -.5 .3" fill="none" stroke="#b0257a" stroke-width=".014"/><rect width=".55" height=".46" rx=".06" fill="${MET}" ${KS}/><rect x=".1" y=".07" width=".3" height=".14" rx=".02" fill="#0B1626"/><circle cx=".42" cy=".34" r=".05" fill="#d4544c"/>`,
 gk:()=>`<rect x="-1.15" y="-1.0" width="2.3" height="1.7" rx=".55" fill="${MET}" ${KS}/><path d="M-1.15 -.2H1.15" stroke="#a9b4c2" stroke-width=".014"/><ellipse cy=".6" rx=".45" ry=".2" fill="#2b3a4f" stroke="var(--ink)" stroke-width=".015"/><ellipse cy=".6" rx=".3" ry=".12" fill="#56657A"/>`,
 cyber:()=>`<circle r=".4" fill="${MET}" ${KS}/><path d="M0 0L.95 .45L1.55 .6" fill="none" stroke="var(--ink)" stroke-width=".28" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0L.95 .45L1.55 .6" fill="none" stroke="#e8ecf1" stroke-width=".24" stroke-linecap="round" stroke-linejoin="round"/><circle cx=".95" cy=".45" r=".15" fill="#C9A24D" stroke="var(--ink)" stroke-width=".015"/><rect x="1.4" y=".36" width=".6" height=".42" rx=".1" fill="${MET}" ${KS}/><circle cx="2.02" cy=".57" r=".08" fill="#2b3a4f"/><circle r=".14" fill="#C9A24D"/>`
});
function draw(){
 const r=cur,W=fig.clientWidth,H=fig.clientHeight;if(!W)return;
 const ex=r.ex||[],cw=CW??r.W,chh=CH??r.H,ghost=CW!=null||CH!=null;
 const wl=r.wall||0;let x0=-wl,y0=-wl,x1=Math.max(r.W,ghost?cw:0),y1=Math.max(r.H,ghost?chh:0);ex.forEach(e=>{x0=Math.min(x0,e.x);y0=Math.min(y0,e.y);x1=Math.max(x1,e.x+e.w);y1=Math.max(y1,e.y+e.h)});
 x1=Math.max(x1,r.W+wl);y1=Math.max(y1,r.H+wl);r.fig.forEach(f=>{x1=Math.max(x1,f.x+.3);y1=Math.max(y1,f.y+.3)});
 const m=W<520?36:56,s=Math.min((W-2*m)/(x1-x0),(H-2*m-10)/(y1-y0));
 const ox=(W-(x1-x0)*s)/2-x0*s,oy=(H-10-(y1-y0)*s)/2-y0*s+8;
 const X=v=>ox+v*s,Y=v=>oy+v*s,fs=W<520?11.5:13;
 const M=`translate(${ox} ${oy}) scale(${s})`;
 const hit=(tipT,inner)=>`<g class="hit" data-tip="${esc(tipT)}">${inner}</g>`;
 let o=`<defs><pattern id="h" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="var(--zone)"/><line x1="0" y1="0" x2="0" y2="8" stroke="var(--zoneS)" stroke-width="1.2"/></pattern><radialGradient id="gs" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient><linearGradient id="gm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfe"/><stop offset="1" stop-color="#e1e7ef"/></linearGradient><linearGradient id="gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b3cbe6"/><stop offset="1" stop-color="#84a4cd"/></linearGradient><linearGradient id="gmet" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3ccd7"/><stop offset=".45" stop-color="#f8fafc"/><stop offset="1" stop-color="#cdd5df"/></linearGradient><pattern id="conc" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#b4bbc5"/><circle cx="2.5" cy="3" r="1.1" fill="#8e96a1"/><circle cx="8" cy="8.5" r=".9" fill="#959daa"/><path d="M7 1.5l1.8 2.6h-3.4z" fill="#a1a9b4"/><circle cx="3.5" cy="9.5" r=".6" fill="#7f8894"/></pattern><filter id="fs" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx=".03" dy=".05" stdDeviation=".035" flood-color="#0B1626" flood-opacity=".22"/></filter><filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0B1626" flood-opacity=".18"/></filter></defs>`;
 if(wl)o+=hit(r.wl?tx(r.wl):`${t('conc')} ${f2(wl)} ${t('m')}`,`<rect x="${X(-wl)}" y="${Y(-wl)}" width="${(r.W+2*wl)*s}" height="${(r.H+2*wl)*s}" fill="url(#conc)" stroke="var(--ink)" stroke-width="1.5"/>`);
 o+=`<rect x="${X(0)}" y="${Y(0)}" width="${r.W*s}" height="${r.H*s}" fill="var(--card)" filter="url(#sh)"/>`;
 ex.forEach(e=>{o+=`<rect x="${X(e.x)}" y="${Y(e.y)}" width="${e.w*s}" height="${e.h*s}" fill="var(--bg2)" stroke="var(--muted)" stroke-dasharray="5 4"/>`;if(e.l){const lb=tx(e.l);o+=`<text x="${X(e.x+e.w/2)}" y="${e.h*s>90?Y(e.y+e.h)-16:Y(e.y+e.h/2)}" text-anchor="middle" dominant-baseline="middle" font-size="${fs}" fill="var(--muted)">${esc(e.w*s<92&&lb.length>11?lb.split(' ')[0]:lb)}</text>`}});
 for(let g=.5;g<r.W;g+=.5)o+=`<line x1="${X(g)}" y1="${Y(0)}" x2="${X(g)}" y2="${Y(r.H)}" stroke="var(--grid)"/>`;
 for(let g=.5;g<r.H;g+=.5)o+=`<line x1="${X(0)}" y1="${Y(g)}" x2="${X(r.W)}" y2="${Y(g)}" stroke="var(--grid)"/>`;
 if(L.zones){const zone=(x,y,w,h,v)=>{if(w<=0||h<=0)return'';let z=`<rect x="${X(x)}" y="${Y(y)}" width="${w*s}" height="${h*s}" fill="url(#h)" rx="2"/>`;if(v&&w*s>30&&h*s>18)z+=`<text x="${X(x+w/2)}" y="${Y(y+h/2)}" text-anchor="middle" dominant-baseline="middle" font-size="${fs}" font-weight="700" fill="var(--goldt)">${f2(v)}</text>`;return hit(`${t('zone')} ${f2(v)} ${t('m')}`,z)};
  r.it.forEach(i=>{const c=i.c;if(c){if(c.l)o+=zone(i.x-c.l,i.y,c.l,i.h,c.l);if(c.r)o+=zone(i.x+i.w,i.y,c.r,i.h,c.r);if(c.b)o+=zone(i.x-(c.l||0),i.y+i.h,i.w+(c.l||0)+(c.r||0),c.b,c.b);if(c.t)o+=zone(i.x-(c.l||0),i.y-c.t,i.w+(c.l||0)+(c.r||0),c.t,c.t)}if(i.t==='zone')o+=zone(i.x,i.y,i.w,i.h,i.v);if(i.t==='gauss')o+=hit(t('gauss'),`<ellipse cx="${X(i.x)}" cy="${Y(i.y)}" rx="${i.rx*s}" ry="${i.ry*s}" fill="rgba(176,37,122,.06)" stroke="#b0257a" stroke-width="1.6" stroke-dasharray="7 5"/><text x="${X(i.x)}" y="${Y(i.y-i.ry)+24}" text-anchor="middle" font-size="${fs-1}" font-weight="700" fill="#b0257a">${t('gauss')}</text>`)})}
 r.it.forEach(i=>{
  if(['bed','couch','table','dchairD','recl','tub'].includes(i.t)){let g=furniture(i);if(i.p&&L.people&&i.t!=='recl')g+=patient(i);else if(i.p&&!L.people&&i.t==='recl')g=furniture({...i,p:0});o+=hit(tx(T[i.t]),`<g transform="${M}">${g}</g>`)}
  else if(i.t==='sink')o+=hit(t('sink'),`<g transform="${M}"><rect x="${i.x}" y="${i.y}" width="${i.w}" height="${i.h}" rx=".05" fill="var(--card)" stroke="var(--ink)" stroke-width=".02"/><ellipse cx="${i.x+i.w/2}" cy="${i.y+i.h/2+.02}" rx="${i.w*.32}" ry="${i.h*.28}" fill="#cfe6f2" stroke="var(--ink)" stroke-width=".012"/></g>`);
  else if(i.t==='desk'){const lb=i.l?tx(i.l):'';o+=hit(lb||tx(['مكتب','Desk']),`<rect x="${X(i.x)}" y="${Y(i.y)}" width="${i.w*s}" height="${i.h*s}" rx="4" fill="${i.hl?'color-mix(in srgb,var(--gold) 14%,var(--card))':'#d9c9a6'}" stroke="${i.hl?'var(--goldt)':'#7D6220'}" stroke-width="1.2"${i.hl?' stroke-dasharray="5 3"':''}/>`);if(lb&&i.w*s>70&&!(i.hl&&L.equip&&r.fig.some(f=>f.t==='warmer')))o+=`<text x="${X(i.x+i.w/2)}" y="${Y(i.y+i.h/2)}" text-anchor="middle" dominant-baseline="middle" font-size="${fs-1}" fill="var(--ink)">${esc(i.w*s<120&&lb.length>12?lb.split(' ')[0]:lb)}</text>`}
  else if(i.t==='lamp'&&L.equip)o+=hit(t('lamp'),`<circle cx="${X(i.x)}" cy="${Y(i.y)}" r="${i.r*s}" fill="color-mix(in srgb,var(--gold) 8%,transparent)" stroke="var(--goldt)" stroke-dasharray="3 4"/>`);
  else if(i.t==='curtain')o+=`<line x1="${X(i.x)}" y1="${Y(i.y+.1)}" x2="${X(i.x)}" y2="${Y(i.y+i.h)}" stroke="var(--goldt)" stroke-dasharray="2 3" stroke-width="2"/>`;
 });
 if(L.equip||L.people)r.fig.forEach(f=>{const isP=!!P[f.t];if(isP&&!L.people||!isP&&!L.equip)return;const body=isP?person(f.t,f.a):(EQ[f.t]?`<g transform="rotate(${f.a||0})">${EQ[f.t]()}</g>`:'');o+=hit(tx(F[f.t]),`<g transform="translate(${X(f.x)} ${Y(f.y)}) scale(${s})"${isP?'':' filter="url(#fs)"'}>${body}</g>`)});
 o+=`<rect x="${X(0)}" y="${Y(0)}" width="${r.W*s}" height="${r.H*s}" fill="none" stroke="var(--ink)" stroke-width="${Math.max(4,.12*s)}"/>`;
 const ln=r.pb?[r.pb,'#6b7584']:r.lin;if(ln){const k=Math.max(4,.12*s)/2+2;o+=hit(tx(ln[0]),`<rect x="${X(0)+k}" y="${Y(0)+k}" width="${r.W*s-2*k}" height="${r.H*s-2*k}" fill="none" stroke="${ln[1]}" stroke-width="3"/>`)}
 r.it.filter(i=>i.t==='window').forEach(i=>{if(i.v){o+=hit(t('window'),`<line x1="${X(i.x)}" y1="${Y(i.y-i.w/2)}" x2="${X(i.x)}" y2="${Y(i.y+i.w/2)}" stroke="var(--card)" stroke-width="${Math.max(3,.1*s)}"/><line x1="${X(i.x)}" y1="${Y(i.y-i.w/2)}" x2="${X(i.x)}" y2="${Y(i.y+i.w/2)}" stroke="#7cc0e0" stroke-width="2"/>`);return}o+=hit(t('window'),`<line x1="${X(i.x-i.w/2)}" y1="${Y(i.y)}" x2="${X(i.x+i.w/2)}" y2="${Y(i.y)}" stroke="var(--card)" stroke-width="${Math.max(3,.1*s)}"/><line x1="${X(i.x-i.w/2)}" y1="${Y(i.y)}" x2="${X(i.x+i.w/2)}" y2="${Y(i.y)}" stroke="#7cc0e0" stroke-width="2"/>`)});
 const dr=r.door;if(dr){const a=dr.at,w=dr.s,yy=dr.w==='b'?Y(r.H):Y(0),x1d=X(a),x2d=X(a+w),ly=dr.w==='b'?yy-w*s:yy+w*s;
  if(dr.o){const gw=Math.max(5,.14*s);o+=`<line x1="${x1d}" y1="${yy}" x2="${x2d}" y2="${yy}" stroke="var(--card)" stroke-width="${gw}"/>`;if(dr.sl){const sy=dr.w==='b'?yy+(wl||.2)*s*.5:yy-(wl||.2)*s*.5;o+=hit(t('slide'),`<rect x="${x1d-w*s*.15}" y="${sy-5}" width="${w*s*1.15}" height="10" fill="#6b7584" stroke="var(--ink)"/><path d="M${x2d+8} ${sy}h${w*s*.4}" stroke="var(--muted)" stroke-dasharray="3 3"/>`)}}
  else o+=hit(t('door'),`<line x1="${x1d}" y1="${yy}" x2="${x2d}" y2="${yy}" stroke="var(--card)" stroke-width="${Math.max(5,.14*s)}"/><line x1="${x1d}" y1="${yy}" x2="${x1d}" y2="${ly}" stroke="var(--ink)" stroke-width="2"/><path d="M${x1d} ${ly} A${w*s} ${w*s} 0 0 ${dr.w==='b'?1:0} ${x2d} ${yy}" fill="none" stroke="var(--muted)" stroke-dasharray="3 3"/>`);
  if(dr.l)o+=`<text x="${(x1d+x2d)/2}" y="${dr.w==='t'?yy-12:yy+18}" text-anchor="middle" font-size="${fs-1}" fill="var(--muted)">${esc(tx(dr.l))}</text>`}
 if(ghost){const ok=cw*chh+1e-6>=r.min&&(!r.dim||(r.dimL?cw:Math.min(cw,chh))+1e-6>=r.dim);o+=`<rect x="${X(0)}" y="${Y(0)}" width="${cw*s}" height="${chh*s}" fill="none" stroke="${ok?'var(--ok)':'var(--bad)'}" stroke-width="2.5" stroke-dasharray="8 5"/><text x="${X(cw)-6}" y="${Y(chh)-8}" text-anchor="end" font-size="${fs}" font-weight="700" fill="${ok?'var(--ok)':'var(--bad)'}">${f2(cw)}×${f2(chh)}</text>`}
 if(L.dims){const dim=(xa,ya,xb,yb,txt,v)=>{const tk=(x,y)=>`<line x1="${x-4}" y1="${y+4}" x2="${x+4}" y2="${y-4}" stroke="var(--ink)" stroke-width="1.4"/>`;const cx=(xa+xb)/2,cy=(ya+yb)/2;return `<line x1="${xa}" y1="${ya}" x2="${xb}" y2="${yb}" stroke="var(--ink)"/>${tk(xa,ya)}${tk(xb,yb)}<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" font-size="${fs}" font-weight="700" fill="var(--ink)"${v?` transform="rotate(-90 ${cx} ${cy})"`:''}>${txt}</text>`};
  const ty=Y(Math.min(0,y0))-22;o+=dim(X(0),ty,X(r.W),ty,`${f2(r.W)} ${t('m')}`);const lx=X(Math.min(0,x0))-22;o+=dim(lx,Y(0),lx,Y(r.H),`${f2(r.H)} ${t('m')}`,1);
  const bx=W-m-s+20,by=H-12;o+=`<rect x="${bx}" y="${by}" width="${s/2}" height="5" fill="var(--ink)"/><rect x="${bx+s/2}" y="${by}" width="${s/2}" height="5" fill="none" stroke="var(--ink)"/><text x="${bx-6}" y="${by+4}" font-size="11" fill="var(--muted)" dominant-baseline="middle" text-anchor="end">1 ${t('m')}</text>`}
 svg.innerHTML=o;
}
function bars(){const R=[...ROOMS].sort((a,b)=>b.min-a.min),mx=R[0].min;$('#bars').innerHTML=R.map(r=>`<button class="bb" data-r="${r.id}" aria-current="${r===cur}"><span>${esc(tx(r.n))}</span><i style="width:${(r.min/mx*100).toFixed(1)}%"></i><span>${nf(r.min)} ${t('m2')}</span></button>`).join('')}
function show(r){if(r!==cur){CW=CH=null}cur=r;try{history.replaceState(null,'','#'+r.id)}catch(e){}nav();info();draw();bars()}
function all(){statics();nav();info();draw();bars()}
document.addEventListener('click',e=>{
 const d=e.target.closest('[data-d]');if(d){dept=d.dataset.d;const R=list();if(R.length&&!R.includes(cur))show(R[0]);else nav();return}
 const b=e.target.closest('[data-r]');if(b){show(ROOMS.find(r=>r.id===b.dataset.r));if(b.classList.contains('bb'))window.scrollTo({top:document.querySelector('main').offsetTop-10,behavior:'smooth'});return}
 const l=e.target.closest('[data-l]');if(l){L[l.dataset.l]=!L[l.dataset.l];l.setAttribute('aria-pressed',!!L[l.dataset.l]);draw();return}
 if(e.target.closest('#creset')){CW=CH=null;info();draw();return}
 if(e.target.closest('#lang')){if(window.ALT_URL&&!window.STANDALONE){location.href=window.ALT_URL+location.hash;return}LG=LG==='ar'?'en':'ar';all();return}
 if(e.target.closest('#theme')){const dk=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);const n=dk?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(_){}draw();return}
});
document.addEventListener('input',e=>{
 if(e.target.id==='q'){q=e.target.value.trim();const R=list();if(R.length&&!R.includes(cur)){cur=R[0];CW=CH=null}nav();info();draw();bars();return}
 if(e.target.id==='cw'||e.target.id==='ch'){const v=parseFloat(e.target.value);if(!(v>0&&v<=20))return;if(e.target.id==='cw')CW=v;else CH=v;result();draw()}
});
function showTip(e){const g=e.target.closest('.hit');if(!g){tip.classList.remove('on');return}const b=fig.getBoundingClientRect();tip.textContent=g.dataset.tip;tip.style.left=Math.min(Math.max(e.clientX-b.left,70),b.width-70)+'px';tip.style.top=(e.clientY-b.top)+'px';tip.classList.add('on')}
svg.addEventListener('pointermove',showTip);svg.addEventListener('pointerdown',showTip);svg.addEventListener('pointerleave',()=>tip.classList.remove('on'));
window.addEventListener('hashchange',()=>{const f=ROOMS.find(r=>r.id===location.hash.slice(1));if(f&&f!==cur)show(f)});
const ro=new ResizeObserver(draw);ro.observe(fig);
all();
}
