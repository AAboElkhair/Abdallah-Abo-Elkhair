/* Room data extracted from: المعايير التصميمية للمستشفيات والمنشآت الصحية – الجزء الأول: المستشفيات العامة
   (Design Criteria for Hospitals and Healthcare Facilities, Part 1: General Hospitals), 3rd update, 2026 edition.
   Geometry in metres. x to the right, y down. Each bilingual string is [ar, en].
   it: plan items. c = required clearances (l, r, t, b) around an item.
   fig: illustration (people and equipment) drawn on top.
   min / dim: only values written in the book. po: 'a' and/or 'd' = the book gives no minimum area / side, so the drawn size is for the plan only.
   mx, dx: text shown with the minimum area / side. add: extra area needed when that space is inside the room. alt: larger limits for another machine in the same room. */
const BABS={1:['الإقامة','Inpatient units'],2:['الأقسام التشخيصية والعلاجية','Diagnostic and treatment'],3:['الخدمات المساندة','Support services'],4:['الفراغات العامة','Public spaces']};
/* Department: [ar, en, chapter]. Order and names follow the code's table of contents. */
const DEPTS={ward:['وحدات التمريض العامة','General nursing units',1],spec:['وحدات التمريض التخصصية','Specialized nursing units',1],icu:['وحدات العناية الخاصة','Special care units',1],
 opd:['العيادات الخارجية','Outpatient',2],er:['الطوارئ','Emergency',2],or:['العمليات','Operating',2],ob:['الولادة والقيصرية','Obstetrics',2],rad:['الأشعة التشخيصية','Diagnostic imaging',2],nm:['الطب النووي','Nuclear medicine',2],rt:['الأشعة العلاجية','Radiotherapy',2],lab:['المعامل','Laboratories',2],phys:['العلاج الطبيعي والتأهيل','Physiotherapy and rehabilitation',2],dial:['الغسيل الكلوي','Renal dialysis',2],endo:['المناظير','Endoscopy',2],cath:['قسطرة القلب','Cardiac cath lab',2],chemo:['العلاج الكيماوي','Chemotherapy',2],ivf:['الإخصاب المساعد','Assisted fertilization',2],
 cssd:['التعقيم المركزي','Central sterile supply',3],rec:['السجلات الطبية','Medical records',3],pharm:['الصيدلية','Pharmacy',3],morgue:['ثلاجات حفظ الموتى','Morgue',3],kitchen:['المطبخ','Kitchen',3],laundry:['المغسلة','Laundry',3],stores:['المخازن المركزية','Central stores',3],maint:['الصيانة','Maintenance',3],admin:['الإدارات العامة','General management',3],
 pub:['الفراغات العامة','Public spaces',4],circ:['مسارات الحركة','Circulation',4],doors:['الأبواب','Doors',4],sign:['العلامات الإرشادية','Signage',4],gen:['معايير عامة','General criteria',4]};
const FK={s:['قابلية التطهير','Withstands disinfection'],b:['منع تراكم البكتيريا والفطريات','Resists bacteria and fungi'],i:['تحمل الصدمات','Impact resistant'],j:['بدون فواصل','Seamless'],c:['مسربة للكهرباء الساكنة','Antistatic conductive'],a:['مضادة لتكوين الكهرباء الساكنة','Antistatic dissipative'],n:['عزل/امتصاص الصوت','Sound insulation'],r:['مضادة لتسرب الإشعاع','Radiation shielding']};
const FC={
 pat:{n:['غرف المرضى','Patient rooms'],f:'sb',w:'sbi',c:''},
 iso:{n:['غرف العزل','Isolation rooms'],f:'sbj',w:'sbij',c:'sbj'},
 icu:{n:['عناية مركزة وغرف العزل بها','ICU and its isolation rooms'],f:'sbja',w:'sbj',c:'sbj'},
 or:{n:['غرف العمليات بأنواعها','Operating rooms (all types)'],f:'sbjc',w:'sbj',c:'sbj'},
 ob:{n:['غرف الولادة','Delivery rooms'],f:'sb',w:'sbn',c:'sb'},
 ex:{n:['غرف الكشف والعلاج','Examination and treatment rooms'],f:'sb',w:'sb',c:'s'},
 rad:{n:['غرف الأشعة','Imaging rooms'],f:'sba',w:'sr',c:''},
 mri:{n:['الرنين المغناطيسي','MRI'],f:'sba',w:'snr',c:'n'},
 lab:{n:['المعامل','Laboratories'],f:'sb',w:'sb',c:'sb'},
 corr:{n:['المداخل والممرات','Entrances and corridors'],f:'si',w:'i',c:'n'},
 wait:{n:['مناطق الانتظار','Waiting areas'],f:'si',w:'i',c:'n'},
 endo:{n:['غرف المناظير والغسيل الكلوي','Endoscopy and dialysis rooms'],f:'sb',w:'sb',c:'sb'},
 clean:{n:['غرف الخدمات النظيفة','Clean utility rooms'],f:'s',w:'sb',c:''},
 waste:{n:['غرف تجميع النفايات','Waste rooms'],f:'sb',w:'sb',c:'sbj'},
 wc:{n:['دورات المياه','Toilets'],f:'sb',w:'sb',c:'b'},
 kit:{n:['المطبخ','Kitchen'],f:'sbi',w:'sb',c:'sb'},
 laun:{n:['المغسلة','Laundry'],f:'sbi',w:'sb',c:'sb'},
 cssd:{n:['التعقيم المركزي','Central sterile supply'],f:'sbj',w:'sbj',c:'sbj'},
 store:{n:['المخازن','Stores'],f:'i',w:'i',c:''},
 pharm:{n:['الصيدلية','Pharmacy'],f:'sb',w:'sb',c:''},
 cph:{n:['الصيدلية الإكلينيكية','Clinical pharmacy'],f:'sbja',w:'sbj',c:'sbj'},
 audio:{n:['غرف الصوتيات والسمعيات','Audio and speech rooms'],f:'',w:'n',c:''},
 nicu:{n:['عناية مركزة (السقف: قسم المبتسرين)','Intensive care (ceiling: premature unit)'],f:'sbja',w:'sbj',c:'sbjn'},
 none:{n:['غير مذكور في الجدول','Not listed in the table'],f:'',w:'',c:''}};
const GAS={o2:[['أكسجين','Oxygen'],'#ffffff'],vac:[['شفط','Vacuum'],'#f2c230'],air:[['هواء طبي','Medical air'],'#0b1626'],n2o:[['أكسيد النيتروز','Nitrous oxide'],'#2f6fd6'],agss:[['سحب غازات التخدير','Anaesthetic gas scavenging'],'#b0257a'],sa:[['هواء جراحي','Surgical air'],'#8a94a3'],ent:[['أكسجين/نيتروز (إنتونوكس)','Oxygen/N₂O (Entonox)'],'#8fb4ef']};
const g=(o,v,a,x)=>{const r=[['o2',o],['vac',v]];if(a)r.push(['air',a]);if(x)r.push(...x);return r};
const ORG=g(2,2,2,[['n2o',1],['sa',1],['agss',1]]);
const OBG=g(2,2,1,[['ent',1]]);
const NB=['إضافة لاستقبال المولود: أكسجين 1، هواء طبي 1، شفط 1.','Plus at the newborn station: oxygen 1, medical air 1, vacuum 1.'];
const bed=(x,y,c,w=1,h=2.2,p=1)=>({t:'bed',x,y,w,h,c,p});
const couch=(x,y,c,w=.7,h=1.9,p=1)=>({t:'couch',x,y,w,h,c,p});
const tbl=(x,y,c,w=.6,h=2)=>({t:'table',x,y,w,h,c,p:1});
const sink=(x,y,w=.5,h=.4)=>({t:'sink',x,y,w,h});
const f=(t,x,y,a=0,w)=>({t,x,y,a,w});
const FU=(k,x,y,w,h,o)=>Object.assign({t:'furn',k,x,y,w,h},o);
const WCX=(x,y,w=1.4,h=1.6)=>({x,y,w,h,l:['دورة مياه','WC']});
const DK=(x,y,w=1.2,h=.6,o)=>Object.assign({t:'desk',x,y,w,h},o);
const ROOMS=[
{id:'single',d:'ward',n:['غرفة مريض فردية','Single patient room'],ref:'1/2/1/1',p:4,W:3,H:3.6,min:10,dim:3,ht:2.7,fc:'pat',
 it:[bed(1,0,{l:1,r:1,b:1}),sink(2.45,3.2),{t:'window',v:1,x:0,y:2.5,w:1.4},sink(3.1,.1,.45,.4),FU('showerT',3.65,1.2,.9,.9),{t:'curtain',x:3.55,y:1.1,h:1.0}],door:{w:'b',at:.1,s:1.2},ex:[{x:3,y:0,w:1.6,h:2.2,l:['حمام خاص','En-suite']}],
 fig:[f('iv',.55,.35),f('locker',2.1,.05),f('chair',2.45,2.3),f('nurse',2.45,1.25,-90),f('wc',4.1,.12)],
 rq:[['الأبعاد الدنيا للسرير 1.00 × 2.20 م','Minimum bed size 1.00 × 2.20 m'],['المساحة لا تقل عن 10 م² غير شاملة الحمام وبهو المدخل','At least 10 m², excluding the bathroom and entry lobby'],['مسافة خالية 1.00 م عند جانبي السرير ونهايته بدون عوائق ثابتة','1.00 m clear on both sides and at the foot of the bed, free of fixed obstructions'],['لا يقل أي بعد بالغرفة عن 3.00 م','No room dimension below 3.00 m'],['حوض غسيل أيدي قريب من المدخل بخلاف حوض الحمام، ويجوز خارج الغرفة بمعدل حوض لكل غرفتين','A handwash basin near the entrance besides the bathroom basin; may be outside the room at one per two rooms'],['حمام خاص يدخله المريض من غرفته مباشرة، بمقابض عند المرحاض والدش','Private bathroom entered directly from the room, with grab bars at the WC and shower'],['نافذة للإضاءة والتهوية الطبيعية، جلستها لا تزيد عن 0.90 م وفتحتها لا تزيد عن 0.25 م','A window for daylight and ventilation; sill no higher than 0.90 m, opening no wider than 0.25 m']],
 eq:{c:[['سرير مريض','Patient bed'],['دولاب خاص','Wardrobe'],['مقعد','Chair'],['منضدة سرير','Bedside table'],['حوض غسيل أيدي','Handwash basin']],g:[['نظام نداء التمريض','Nurse call'],['وحدة رأس السرير','Bed-head unit']]},gas:g(1,1)},
{id:'shared',d:'ward',n:['غرفة مرضى مشتركة','Multi-bed room'],ref:'1/2/1/1',p:4,W:5.2,H:3.8,min:16,per:8,dim:3.2,ht:2.7,fc:'pat',
 it:[bed(1,0,{l:1,b:1.2}),bed(3.2,0,{r:1,b:1.2}),{t:'zone',x:2,y:0,w:1.2,h:2.2,v:1.2},{t:'curtain',x:2.6,y:0,h:2.2},sink(4.65,3.4)],door:{w:'b',at:.1,s:1.2},ex:[{x:5.2,y:0,w:1.6,h:2.2,l:['حمام','Bathroom']}],
 fig:[f('iv',.55,.35),f('iv',4.65,.35),f('nurse',2.6,2.8,0),f('chair',3.2,2.55)],
 rq:[['لا يزيد عدد الأسرة عن 4 أسرة','No more than 4 beds'],['نصيب الفرد لا يقل عن 8 م² (المسقط لسريرين = 16 م²)','At least 8 m² per bed (this two-bed plan = 16 m²)'],['مسار الحركة داخل الغرفة لا يقل عن 1.20 م','Circulation inside the room at least 1.20 m'],['المسافة بين جوانب الأسرة والحوائط لا تقل عن 1.00 م','At least 1.00 m between bed sides and walls'],['لا يقل أي بعد بالغرفة عن 3.20 م','No room dimension below 3.20 m'],['حوض غسيل أيدي قريب من المدخل بخلاف حوض الحمام','A handwash basin near the entrance besides the bathroom basin'],['ستائر متحركة بين الأسرة للخصوصية دون إعاقة الحركة','Movable curtains between beds for privacy, without blocking movement'],['حمام خاص يدخله المريض مباشرة من الغرفة','Private bathroom entered directly from the room']],
 eq:{c:[['دولاب لكل مريض','Wardrobe per patient'],['مقعد لكل مريض','Chair per patient'],['منضدة سرير لكل مريض','Bedside table per patient'],['ستائر بين الأسرة','Cubicle curtains'],['حوض غسيل أيدي','Handwash basin']],g:[['نظام نداء لكل سرير','Nurse call per bed']]},gas:g(1,1),gper:1},
{id:'iso',d:'ward',n:['غرفة عزل سالب','Negative-pressure isolation room'],ref:'2/2/1/1',p:5,W:3,H:3.4,min:10,dim:3,ht:2.7,fc:'iso',
 it:[bed(1,0,{l:1,r:1,b:1}),{t:'window',x:1.5,y:3.4,w:1.2},FU('shelf',.05,3.5,.4,.85,{l:['تخزين مهمات الوقاية','PPE storage']})],door:{w:'b',at:.15,s:1.1},ex:[{x:3,y:0,w:1.6,h:2.2,l:['حمام خاص','En-suite']},{x:0,y:3.4,w:3,h:1.6,l:['ردهة بها حوض','Ante-room with basin']}],
 fig:[f('iv',.55,.35),f('ppe',2.45,4.1,0),f('sinkF',.25,4.45),f('pmon',2.75,3.62)],
 rq:[['غرفة عزل واحدة على الأقل لكل 30 سرير إقامة','At least one isolation room per 30 inpatient beds'],['ضغط هواء سالب ومتطلبات تقييم مخاطر العدوى (ICRA)','Negative air pressure and infection control risk assessment (ICRA) requirements'],['تحقق معايير الغرفة الفردية: 10 م² ولا يقل أي بعد عن 3.00 م','Meets the single-room criteria: 10 m² and no dimension below 3.00 m'],['الدخول من ردهة بها حوض غسيل أيدي ومكان لمستلزمات الحماية، مع أبواب تفصلها عن الممر والغرفة','Entry through an ante-room with a handwash basin and PPE storage, with doors to the corridor and to the room'],['طول الردهة يسمح بغلق الباب الأول قبل فتح الثاني ومناورة الترولي','Ante-room long enough to close one door before opening the other, and to turn a trolley'],['نافذة أو مسطح زجاجي بستارة لمراقبة المريض من الخارج','Window or glazed panel with a blind to observe the patient from outside'],['حمام خاص يستخدمه المريض دون الخروج للردهة','Private bathroom used without passing through the ante-room'],['تشطيبات وأبواب محكمة لا تسرب الهواء، وكل الأبواب ذاتية الغلق','Sealed finishes and doors with no air leakage; all doors self-closing'],['غرفة العزل الموجب: نفس المتطلبات بضغط موجب وفلاتر HEPA','Positive isolation: same requirements with positive pressure and HEPA filters']],
 eq:{c:[['حوض غسيل أيدي بالردهة','Handwash basin in ante-room'],['مكان لمستلزمات الحماية','PPE storage'],['أبواب ذاتية الغلق','Self-closing doors']],g:[['جهاز مراقبة فرق الضغط','Pressure monitor']]},gas:g(1,1)},
{id:'icu',d:'icu',n:['سرير عناية مركزة','ICU bed space'],ref:'2/1/3/1',p:13,W:3.6,H:3.8,min:12,dim:3.5,dimL:1,ht:2.7,fc:'icu',
 it:[bed(1.5,0,{l:1.5,r:1.1,b:1.2}),sink(3.05,3.4)],door:{w:'b',at:.1,s:1.4},ex:[{x:1.7,y:3.8,w:1.9,h:1.3,l:['محطة التمريض','Nurse station']}],
 fig:[f('vent',.15,.15),f('pendant',1.05,.4),f('monitor',2.55,.05),f('iv',3.2,.45),f('nurse',.8,1.5,90),f('doctor',3.0,1.5,-90)],
 rq:[['12 م² لكل سرير غير شاملة الردهات والحمامات','12 m² per bed, excluding ante-rooms and bathrooms'],['لا يزيد عدد الأسرة بالغرفة المشتركة عن 14 سرير','No more than 14 beds in an open ward'],['عرض الفراغ المخصص للسرير لا يقل عن 3.50 م','Bed space at least 3.50 m wide'],['من السرير للحائط: 1.50 م في جانب نقل المريض، 1.00 م في الجانب الآخر، 1.20 م عند نهاية السرير','Bed to wall: 1.50 m on the transfer side, 1.00 m on the other, 1.20 m at the foot'],['غرفة عزل سالبة لكل 13 سرير لا تقل عن 12 م²','One negative isolation room per 13 beds, at least 12 m²'],['حوض بكل غرفة فردية، وحوض لكل 3 أسرة في الغرف المشتركة','A basin in every single room, and one per 3 beds in open wards'],['خصوصية بقواطيع أو ستائر في الفراغ المشترك','Partitions or curtains for privacy in open areas'],['نظام نداء لكل سرير وحمام متصل بمحطة التمريض','Call system at every bed and bathroom, linked to the nurse station'],['مدخل الوحدة من خلال ردهة للتحكم في الدخول ومنع العدوى','Unit entered through an ante-room to control access and infection']],
 eq:{c:[['شاشات ملاحظة المرضى بمحطة التمريض','Patient monitoring screens at the nurse station'],['نظام نداء لكل سرير','Call system per bed']],g:[['وحدة تعليق سقفية','Ceiling pendant'],['جهاز تنفس صناعي','Ventilator'],['مضخات محاليل','Infusion pumps']]},gas:g(4,4,2)},
{id:'exam',d:'opd',n:['غرفة كشف وعلاج','Examination room'],ref:'1/2/1/2',p:23,W:2.6,H:3.2,min:8,dim:2.4,ht:2.7,fc:'ex',
 it:[couch(0,0,{r:.8,b:.8}),{t:'desk',x:1.6,y:0,w:1,h:.6},sink(2.05,2.75),FU('cab',2.17,1.45,.43,1.15,{l:['دولاب تخزين','Storage cupboard']}),{t:'curtain',x:0,y:2.75,w:1.5}],door:{w:'b',at:.1,s:1},
 fig:[f('pc',2.35,0.23),f('dchair',2.1,.95),f('doctor',1.15,1.0,-90),f('chair',1.6,1.9)],
 rq:[['المساحة الصافية لا تقل عن 8 م²','Net area at least 8 m²'],['لا يقل أي بعد عن 2.40 م','No dimension below 2.40 m'],['حيز لا يقل عن 0.80 م على يمين منضدة الكشف وعند نهايتها','At least 0.80 m on the right of the couch and at its foot'],['حوض غسيل أيدي في كل غرفة','A handwash basin in every room'],['أماكن لتخزين الأدوات والمستهلكات ومساحة لكتابة الطبيب','Storage for instruments and consumables, and a writing area for the doctor'],['خصوصية المريض على منضدة الكشف في جميع الأوقات','Patient privacy on the couch at all times'],['غرفة المؤشرات الحيوية إن وجدت لا تقل عن 6 م²','A vital-signs room, if provided, at least 6 m²'],['لا يقل عدد غرف الكشف بالعيادات عن 4 غرف','At least 4 examination rooms in the outpatient department']],
 eq:{c:[['منضدة كشف','Examination couch'],['حوض غسيل أيدي','Handwash basin'],['أماكن تخزين','Storage'],['مسطح كتابة للطبيب','Doctor’s writing desk']],g:[['ستارة خصوصية','Privacy curtain'],['كشاف فحص','Examination lamp']]},gas:g(1,1),gnote:['غالباً لا تحتاج غازات ثابتة في العيادات العامة.','General clinics often need no piped gases.']},
{id:'exam-surg',d:'opd',n:['كشف الجراحة والعظام','Surgical / orthopaedic exam room'],ref:'1/2/1/2',p:23,W:2.8,H:3.6,min:10,dim:2.7,ht:2.7,fc:'ex',
 it:[couch(0,0,{r:.9,b:.9}),{t:'desk',x:1.8,y:0,w:1,h:.6},sink(2.25,3.15),FU('cab',2.35,1.95,.45,1.05,{l:['دولاب تخزين','Storage cupboard']})],door:{w:'b',at:1,s:1.1},
 fig:[f('pc',2.55,0.23),f('doctor',1.2,1.0,-90),f('nurse',.35,2.3,0),f('cart',2.1,1.4)],
 rq:[['المساحة الصافية لا تقل عن 10 م²','Net area at least 10 m²'],['لا يقل أي بعد عن 2.70 م','No dimension below 2.70 m'],['حيز لا يقل عن 0.90 م على يمين منضدة العلاج وعند نهايتها','At least 0.90 m on the right of the couch and at its foot'],['حوض غسيل أيدي في كل غرفة','A handwash basin in every room']],
 eq:{c:[['منضدة علاج','Treatment couch'],['حوض غسيل أيدي','Handwash basin'],['أماكن تخزين','Storage']],g:[['كشاف فحص','Examination lamp'],['عربة أدوات','Instrument trolley']]},gas:g(1,1)},
{id:'exam-gyn',d:'opd',n:['كشف أمراض النساء','Gynaecology exam room'],ref:'1/2/1/2',p:24,W:2.8,H:3.6,min:10,dim:2.7,ht:2.7,fc:'ex',
 it:[couch(.6,0,{l:.6,r:.9,b:.9}),sink(2.4,1.6,.4,.5),{t:'curtain',x:0,y:2.95,w:1.4}],door:{w:'b',at:1.45,s:.95},
 fig:[f('us',1.65,.05),f('doctor',.95,2.3,0),f('nurse',1.95,1.1,-90)],
 rq:[['المساحة الصافية لا تقل عن 10 م²','Net area at least 10 m²'],['لا يقل أي بعد عن 2.70 م','No dimension below 2.70 m'],['حيز 0.90 م على يمين المنضدة، 0.60 م على يسارها، 0.90 م عند نهايتها','0.90 m on the right of the couch, 0.60 m on the left, 0.90 m at the foot'],['حوض غسيل أيدي','A handwash basin'],['خصوصية المريضة في جميع الأوقات','Patient privacy at all times']],
 eq:{c:[['منضدة كشف نساء','Gynaecology couch'],['حوض غسيل أيدي','Handwash basin']],g:[['جهاز موجات صوتية','Ultrasound unit'],['ستارة خصوصية','Privacy curtain']]},gas:g(1,1)},
{id:'minor',d:'opd',n:['غرفة إجراءات جراحية بسيطة','Minor procedures room'],ref:'1/2/1/2',p:24,W:3.2,H:3.8,min:12,dim:3,ht:2.7,fc:'ex',
 it:[couch(.9,0,{l:.9,r:.9,b:.9},.7,2),{t:'lamp',x:1.25,y:1.1,r:.55},sink(2.6,3.35,.55)],door:{w:'b',at:.1,s:1.2},
 fig:[f('doctor',.45,1.1,90),f('nurse',2.05,1.1,-90),f('cart',2.55,.15)],
 rq:[['المساحة الصافية لا تقل عن 12 م²','Net area at least 12 m²'],['لا يقل أي بعد عن 3.00 م','No dimension below 3.00 m'],['حيز 0.90 م على جانبي منضدة العلاج وعند نهايتها','0.90 m on both sides of the couch and at its foot'],['يلحق بها حوض لغسيل وتطهير الأيدي','A surgical scrub basin is attached'],['في الطوارئ: غرفة واحدة بالمستشفيات الأكثر من 40 سرير','In emergency: one such room in hospitals over 40 beds']],
 eq:{c:[['منضدة إجراءات','Procedure couch'],['حوض غسيل وتطهير أيدي','Scrub basin']],g:[['كشاف جراحي','Procedure light'],['عربة أدوات معقمة','Sterile instrument trolley']]},gas:g(1,1)},
{id:'dental',d:'opd',n:['عيادة أسنان','Dental clinic'],ref:'1/2/1/2',p:24,W:3.4,H:3.6,min:12,dim:3,ht:2.7,fc:'ex',
 it:[{t:'dchairD',x:1.3,y:.3,w:.8,h:1.9,p:1},sink(2.85,3.15),FU('autoclave',2.4,3.15,.42,.4,{l:['جهاز تعقيم صغير','Bench steriliser']}),FU('cab',2.9,1.6,.45,1.3,{l:['دولاب تخزين','Storage cupboard']})],door:{w:'b',at:.1,s:1},
 fig:[f('doctor',.95,.85,90),f('nurse',2.45,.95,-90),f('dunit',2.35,1.6),f('cart',.25,2.1)],
 rq:[['المساحة الصافية لا تقل عن 12 م²','Net area at least 12 m²'],['لا يقل أي بعد عن 3.00 م','No dimension below 3.00 m'],['نظام صرف وتغذية بالمياه في مكان مناسب لمقعد العلاج','Drainage and water supply at the dental chair'],['الغازات الطبية اللازمة مثل الشفط والهواء الطبي المضغوط','Required medical gases such as vacuum and compressed medical air'],['حوض لغسيل وتطهير الأيدي','A handwash and scrub basin'],['عزل الغرفة لأشعة أكثر من 40 كيلو فولت بما يكافئ 1.50 مم رصاص','Shielding equal to 1.50 mm lead if the X-ray unit exceeds 40 kV']],
 eq:{c:[['مقعد أسنان بصرف وتغذية مياه','Dental chair with water and drainage'],['حوض غسيل أيدي','Handwash basin']],g:[['جهاز أشعة أسنان','Dental X-ray'],['وحدة تعقيم صغيرة','Bench steriliser']]},gas:[['vac','✓'],['air','✓']],gcode:1},
{id:'triage',d:'er',n:['غرفة الفحص والفرز','Triage'],ref:'1/2/2/2',p:28,W:2.5,H:3.6,min:9,per:7.5,dim:2.5,dimL:1,ht:2.7,fc:'ex',
 it:[bed(.8,0,{l:.8,r:.8,b:.9},.9,2),sink(1.95,3.15),{t:'curtain',x:.05,y:0,h:2.9},{t:'curtain',x:2.45,y:0,h:2.9}],door:{w:'b',at:.1,s:1.2},
 fig:[f('nurse',.4,1.1,90),f('monitor',1.85,.05)],
 rq:[['في مدخل القسم بعد الاستقبال مباشرة','At the department entrance, right after reception'],['7.50 م² لكل سرير فحص، ولا تقل الغرفة عن 9 م²','7.50 m² per examination bed; room at least 9 m²'],['العرض المخصص لكل سرير لا يقل عن 2.50 م','Each bed space at least 2.50 m wide'],['مسافة خالية لا تقل عن 0.90 م عند نهاية السرير','At least 0.90 m clear at the foot of the bed'],['خصوصية بالستائر دون منع استخدام الأجهزة','Curtains for privacy that do not block equipment'],['حوض غسيل أيدي لكل 4 أسرة، بحد أدنى حوض واحد','One handwash basin per 4 beds, minimum one']],
 eq:{c:[['سرير فحص','Examination trolley'],['ستائر خصوصية','Privacy curtains'],['حوض غسيل أيدي','Handwash basin']],g:[['جهاز علامات حيوية','Vital-signs monitor']]},gas:g(1,1)},
{id:'resus',d:'er',n:['غرفة الإنعاش','Resuscitation room'],ref:'3/2/2/2',p:28,W:3.5,H:4.4,min:14,dim:3.5,dimL:1,ht:2.7,fc:'ex',
 it:[bed(1.4,.4,{l:1.4,r:1.1,b:1.4,t:.4}),sink(2.9,3.98,.5,.4)],door:{w:'l',at:2.6,s:1.3},
 fig:[f('vent',.2,.1),f('monitor',2.6,.0),f('doctor',.85,1.5,90),f('nurse',2.95,1.5,-90),f('nurse',1.9,3.25,0),f('crash',2.75,3.45)],
 rq:[['غرفة إنعاش واحدة على الأقل، فردية أو فراغ مشترك','At least one resuscitation room, single or open bay'],['14 م² لكل سرير غير شاملة الردهات والحمامات','14 m² per bed, excluding ante-rooms and bathrooms'],['عرض الفراغ المخصص للسرير لا يقل عن 3.50 م','Bed space at least 3.50 m wide'],['من السرير للحائط: 1.40 م في جانب النقل، 1.00 م في الجانب الآخر','Bed to wall: 1.40 m on the transfer side, 1.00 m on the other'],['قواطيع أو ستائر في الفراغ المشترك','Partitions or curtains in open bays'],['حوض غسيل أيدي لكل 4 أسرة، بحد أدنى حوض واحد','One handwash basin per 4 beds, minimum one'],['ممرات الفحص والفرز والإنعاش لا تقل عن 1.80 م','Triage and resuscitation corridors at least 1.80 m wide']],
 eq:{c:[['ستائر أو قواطيع','Curtains or partitions'],['حوض غسيل أيدي','Handwash basin']],g:[['جهاز صدمات','Defibrillator'],['جهاز تنفس صناعي','Ventilator'],['عربة طوارئ','Crash cart']]},gas:g(2,2,1)},
{id:'obs',d:'er',n:['غرفة الملاحظة','Observation room'],ref:'4/2/2/2',p:28,W:3,H:3.4,min:9,dim:3,ht:2.7,fc:'pat',
 it:[bed(1.05,0,{l:1.05,r:1.05,b:1},.9,2),sink(2.45,3.0),{t:'window',v:1,x:3,y:2.55,w:1.0},DK(3.08,1.95,.5,1.25,{l:['محطة التمريض','Nurse station']})],door:{w:'b',at:.1,s:1.2},ex:[{x:3,y:0,w:1.5,h:1.7,l:['دورة مياه','WC']},{x:3,y:1.7,w:1.5,h:1.7,l:['محطة التمريض','Nurse station']}],
 fig:[f('iv',.6,.35),f('monitor',2.1,.05),f('nurse',2.45,1.2,-90),f('wc',3.95,.12),f('ochair',3.95,2.55),f('nurse2',3.95,2.55,-90,1)],
 rq:[['لا يزيد عدد الأسرة بالغرفة عن 8 أسرة','No more than 8 beds per room'],['الغرفة الفردية لا تقل عن 9 م²','Single room at least 9 m²'],['7.50 م² لكل مريض في الغرفة المشتركة','7.50 m² per patient in shared rooms'],['لا يقل أي بعد عن 3.00 م','No dimension below 3.00 m'],['سهولة الوصول لدورات المياه','Easy access to toilets'],['حوض غسيل أيدي لكل 4 أسرة، بحد أدنى حوض واحد','One handwash basin per 4 beds, minimum one'],['محطة تمريض لمراقبة المرضى','A nurse station to observe patients']],
 eq:{c:[['سرير ملاحظة','Observation bed'],['ستائر','Curtains'],['حوض غسيل أيدي','Handwash basin']],g:[['جهاز مراقبة','Patient monitor']]},gas:g(1,1)},
{id:'plaster',d:'er',n:['غرفة التجبيس','Plaster room'],ref:'6/2/2/2',p:29,W:3,H:3.4,min:10,dim:3,ht:2.7,fc:'ex',
 it:[couch(0,0,{r:.9,b:.9}),sink(2.3,2.9,.65,.45),{t:'desk',x:2.2,y:0,w:.8,h:.6},FU('cab',2.55,.75,.45,1.3,{l:['دولاب تخزين','Storage cupboard']}),FU('bins',1.65,2.95,.55,.45,{l:['فضلات التجبيس','Plaster waste']})],door:{w:'b',at:.1,s:1.1},
 fig:[f('doctor',1.2,1.0,-90),f('cart',1.95,2.2)],
 rq:[['المساحة لا تقل عن 10 م² ولا يقل أي بعد عن 3.00 م','At least 10 m², no dimension below 3.00 m'],['حوض عميق لتجهيز الجبس','A deep sink for plaster preparation'],['مكان أو دولاب لتخزين المعدات والمهمات','Storage for equipment and supplies'],['مكان للتخلص من فضلات التجبيس','A place to dispose of plaster waste']],
 eq:{c:[['حوض عميق','Deep sink'],['دولاب تخزين','Storage cupboard'],['مكان لفضلات التجبيس','Plaster waste bin']],g:[['منضدة تجبيس','Plaster couch'],['منشار جبس','Plaster saw']]},gas:g(1,1)},
{id:'or',d:'or',n:['غرفة عمليات عامة','General operating room'],ref:'1/2/3/2',p:31,W:5.5,H:5.5,min:30,dim:5,ht:2.7,fc:'or',
 it:[tbl(2.45,1.75,{l:2,r:2,t:1.5,b:1.5}),{t:'lamp',x:2.75,y:2.75,r:.75}],door:{w:'b',at:.2,s:1.6},ex:[{x:-1.4,y:3.6,w:1.4,h:1.6,l:['غسيل الأيدي','Scrub']}],
 fig:[f('anes',2.1,.45),f('anesth',2.75,1.4,180),f('surgeon',2.05,2.85,90),f('surgeon',3.45,2.85,-90),f('scrub',3.45,3.5,-90),f('itable',3.8,3.8),f('pendant',1.1,.9),f('screen',4.4,.4)],
 rq:[['المساحة الصافية لا تقل عن 30 م² بخلاف الدواليب والتجهيزات الثابتة','Net area at least 30 m², excluding cabinets and fixed equipment'],['لا يقل أي بعد عن 5.00 م','No dimension below 5.00 m'],['حول المنضدة: 2.00 م من الجانبين، 1.50 م عند الرأس، 1.50 م عند الأرجل','Around the table: 2.00 m each side, 1.50 m at the head, 1.50 m at the foot'],['الارتفاع الصافي لا يقل عن 2.70 م','Clear height at least 2.70 m'],['حوض غسيل وتطهير أيدي لكل غرفة قرب المدخل، أو حوضان لكل غرفتين','A scrub basin per OR near its entrance, or two basins shared by two ORs'],['في المنطقة المحظورة ويدخل إليها من المنطقة نصف المحظورة فقط','In the restricted zone, entered only from the semi-restricted zone'],['يحظر مدادات الصرف المعلقة في السقف وأبواب كشف الصرف','No suspended drainage pipes or drainage access panels in the ceiling'],['الحد الأدنى غرفتا عمليات بأي مستشفى','Minimum of two operating rooms in any hospital']],
 eq:{c:[['منضدة عمليات','Operating table'],['حوض غسيل وتطهير أيدي','Scrub basin']],g:[['كشاف عمليات','Surgical light'],['وحدات تعليق سقفية','Ceiling pendants'],['جهاز تخدير','Anaesthesia machine'],['شاشات عرض','Display screens']]},gas:ORG},
{id:'or-major',d:'or',n:['غرفة عمليات كبرى','Major operating room'],ref:'2/2/3/2',p:31,W:6.8,H:6.8,min:45,dim:6,ht:2.7,fc:'or',
 it:[tbl(3.1,2.4,{l:2.5,r:2.5,t:1.8,b:2.1}),{t:'lamp',x:3.4,y:3.4,r:.8}],door:{w:'b',at:.2,s:1.8},ex:[{x:-1.4,y:4.8,w:1.4,h:1.8,l:['غسيل الأيدي','Scrub']}],
 fig:[f('anes',2.7,.7),f('anesth',3.4,1.95,180),f('surgeon',2.7,3.5,90),f('surgeon',4.1,3.5,-90),f('scrub',4.1,4.2,-90),f('itable',4.5,4.5),f('carm',1.2,3.0),f('pendant',1.4,1.2),f('screen',5.6,.5)],
 rq:[['للعظام والمخ والأعصاب والقلب والأوعية والعمليات بأجهزة أشعة متحركة','For orthopaedic, neuro, cardiac and vascular surgery, and surgery with mobile imaging'],['المساحة الصافية لا تقل عن 45 م² بخلاف الدواليب والتجهيزات الثابتة','Net area at least 45 m², excluding cabinets and fixed equipment'],['لا يقل أي بعد عن 6.00 م','No dimension below 6.00 m'],['حول المنضدة: 2.50 م من الجانبين، 1.80 م عند الرأس، 2.10 م عند الأرجل','Around the table: 2.50 m each side, 1.80 m at the head, 2.10 m at the foot'],['المساحة اللازمة لحركة جهاز الأشعة حول المنضدة مع العزل والحماية','Space for the imaging unit to move around the table, with shielding'],['مع أجهزة أشعة ثابتة تطبق متطلبات غرف الأشعة (بند 2/5/1)','With fixed imaging, imaging-room requirements apply (clause 2/5/1)']],
 eq:{c:[['منضدة عمليات','Operating table'],['جهاز أشعة متحرك (C-arm)','Mobile C-arm']],g:[['كشافات مزدوجة','Twin surgical lights'],['وحدات تعليق سقفية','Ceiling pendants'],['شاشات عرض','Display screens']]},gas:ORG},
{id:'or-hybrid',d:'or',n:['غرفة عمليات هجين','Hybrid operating room'],ref:'3/2/3/2',p:31,W:7.8,H:7.8,min:60,dim:7,ht:3,fc:'or',
 it:[tbl(3.6,2.9,{l:2.5,r:2.5,t:1.8,b:2.1}),{t:'rail',x:1.35,y:.5,w:.5,h:6.1},{t:'lamp',x:3.9,y:4.4,r:.8},{t:'window',v:1,x:7.8,y:1.6,w:2.2},DK(7.95,.4,.55,1.95,{l:['منضدة التحكم','Control console']}),FU('rack',7.95,3.35,1.9,.45,{l:['دواليب الأجهزة','Equipment cabinets']})],door:{w:'b',at:.2,s:1.8},ex:[{x:7.8,y:0,w:2.2,h:3.2,l:['غرفة التحكم','Control room']},{x:7.8,y:3.2,w:2.2,h:2.2,l:['غرفة الأجهزة','Technical room']}],
 fig:[f('carmC',3.9,3.55,0,2.3),f('boom',3.9,6.3),f('pendant',2.8,2.45),f('pendant',5.3,2.3),f('anes',2.85,1.35),f('anesth',3.9,2.45,180),f('surgeon',4.55,3.95,-90),f('surgeon',4.55,4.65,-90),f('scrub',4.75,5.3,-90),f('itable',5.1,5.55),f('pc',8.22,.9,-90),f('pc',8.22,1.9,-90),f('ochair',8.95,.9),f('tech',8.95,.9,-90,1),f('ochair',8.95,1.9),f('tech',8.95,1.9,-90,1)],
 rq:[['عمليات مدمجة مع أشعة وتصوير متقدم مثل المقطعية أو الرنين','Surgery combined with advanced imaging such as CT or MRI'],['المساحة الصافية لا تقل عن 60 م² بخلاف الدواليب والتجهيزات الثابتة','Net area at least 60 m², excluding cabinets and fixed equipment'],['لا يقل أي بعد عن 7.00 م','No dimension below 7.00 m'],['الارتفاع الصافي لا يقل عن 3.00 م','Clear height at least 3.00 m'],['حول المنضدة: 2.50 م من الجانبين، 1.80 م عند الرأس، 2.10 م عند الأرجل','Around the table: 2.50 m each side, 1.80 m at the head, 2.10 m at the foot'],['غرف تحكم وأجهزة وتبريد حسب نوع الجهاز مع العزل والحماية','Control, technical and cooling rooms to suit the unit, with shielding'],['مسار لوصول الجهاز من خارج المبنى يناسب أبعاده ووزنه','A delivery route from outside sized for the unit’s dimensions and weight'],['متطلبات تشغيل الروبوت ووحدة تحكم الجراح إن وجد','Space for a surgical robot and surgeon console, if used']],
 eq:{c:[['جهاز تصوير ثابت','Fixed imaging system'],['غرفة تحكم','Control room'],['غرفة أجهزة وتبريد','Technical and cooling room']],g:[['منضدة متوافقة مع التصوير','Imaging-compatible table'],['شاشات عرض كبيرة','Large display wall']]},gas:ORG},
{id:'anes',d:'or',n:['غرفة تخدير المريض','Anaesthesia room'],ref:'8/2/3/2',p:33,W:3.3,H:3.8,min:10,po:'d',ht:2.7,fc:'or',
 it:[bed(1.15,.9,{l:.9,r:.9,t:.9,b:.9},.7,2),sink(2.85,3.2,.4,.5),FU('cab',2.82,.25,.48,1.75,{l:['تخزين الأدوية والمستهلكات','Drug and consumable storage']}),FU('drawers',2.82,2.1,.48,.75,{l:['أدراج المعدات','Equipment drawers']})],door:{w:'t',at:.7,s:1.6,out:1,l:['إلى غرفة العمليات','To the OR']},
 fig:[f('anes',.2,.85),f('anesth',1.5,.55,180),f('monitor',2.3,.95),f('nurse',2.45,2.1,-90)],
 rq:[['إن وجدت طبقاً لسياسات التشغيل للتخدير خارج غرفة العمليات','Where operational policy has induction outside the OR'],['المساحة الصافية لا تقل عن 10 م²','Net area at least 10 m²'],['البعد الصافي حول السرير أو الترولي لا يقل عن 0.90 م من أي حائط','At least 0.90 m clear from any wall around the bed or trolley'],['متصلة مباشرة بغرفة العمليات','Directly connected to the operating room'],['حوض غسيل أيدي بالغرفة','A handwash basin in the room'],['مكان لتخزين الأدوية والمعدات والمستهلكات','Storage for drugs, equipment and consumables']],
 eq:{c:[['حوض غسيل أيدي','Handwash basin'],['تخزين أدوية ومستهلكات','Drug and consumable storage']],g:[['جهاز تخدير','Anaesthesia machine'],['جهاز مراقبة','Patient monitor']]},gas:g(1,1,1,[['n2o',1],['agss',1]])},
{id:'pacu',d:'or',n:['الإفاقة (سريران)','Recovery (PACU), two beds'],ref:'7/2/3/2',p:33,W:5.3,H:2.9,min:15,per:7.5,dim:null,ht:2.7,fc:'pat',
 it:[bed(.9,0,{l:.9,b:.7}),bed(3.4,0,{r:.9,b:.7}),{t:'zone',x:1.9,y:0,w:1.5,h:2.2,v:1.5},{t:'curtain',x:2.65,y:0,h:2.2},sink(1.5,2.97,.45,.38),DK(1.45,3.65,1.7,.55,{l:['محطة التمريض','Nurse station']}),FU('cab',3.35,2.98,.5,1.2,{l:['تخزين أدوية ومفروشات','Drug and linen storage']})],door:null,ex:[{x:1.4,y:2.9,w:2.5,h:1.4}],
 fig:[f('monitor',.15,.05),f('monitor',4.55,.05),f('nurse',2.65,2.55,0)],
 rq:[['الوصول مباشرة من قسم العمليات بدون المرور في ممرات المستشفى','Reached directly from theatres, not through hospital corridors'],['الأسرة لا تقل عن مرة ونصف عدد غرف العمليات وبحد أدنى سريرين','At least 1.5 beds per OR, minimum two'],['المساحة الصافية لكل مريض لا تقل عن 7.50 م² بخلاف الممرات','At least 7.50 m² per patient, excluding circulation'],['بين الأسرة 1.50 م، وعن الحائط 0.90 م، وعند الأرجل 0.60 م','1.50 m between beds, 0.90 m to a side wall, 0.60 m at the foot'],['عند تقابل الأسرة لا يقل الممر بينها عن 1.20 م','Where beds face each other, at least 1.20 m between them'],['خصوصية بالستائر','Curtains for privacy'],['محطة تمريض ملحق بها تخزين أدوية وبياضات','A nurse station with drug and linen storage'],['حوض غسيل أيدي لكل أربعة أسرة على الأقل','At least one handwash basin per four beds']],
 eq:{c:[['ستائر بين الأسرة','Cubicle curtains'],['محطة تمريض','Nurse station'],['حوض غسيل أيدي','Handwash basin']],g:[['جهاز مراقبة لكل سرير','Monitor per bed']]},gas:g(2,2,1),gper:1},
{id:'cs',d:'ob',n:['غرفة عمليات قيصرية','Caesarean section room'],ref:'4/2/3/2',p:32,W:5.5,H:6.3,min:30,add:{a:4,l:['مكان إنعاش المولود','newborn resuscitation space']},dim:5,ht:2.7,fc:'or',
 it:[tbl(2.45,1.75,{l:2,r:2,t:1.5,b:1.5}),{t:'lamp',x:2.75,y:2.75,r:.75},FU('fridge',5.62,.1,.6,.6,{l:['ثلاجة مشيمة','Placenta fridge']}),FU('shelf',6.35,0,1.15,.42),{t:'desk',x:3.5,y:4.3,w:2,h:2,hl:1,l:['إنعاش المولود 4 م²','Newborn resus 4 m²']}],door:{w:'b',at:.2,s:1.6},ex:[{x:5.5,y:0,w:2,h:2,l:['مخزن بثلاجة مشيمة','Store with placenta fridge']}],
 fig:[f('anes',2.1,.45),f('anesth',2.75,1.4,180),f('surgeon',2.05,2.85,90),f('surgeon',3.45,2.85,-90),f('warmer',4.1,4.85),f('nurse',3.85,5.75,0)],
 rq:[['المساحة لا تقل عن 30 م² بخلاف الدواليب والأرفف الثابتة','At least 30 m², excluding cabinets and fixed shelving'],['لا يقل أي بعد عن 5.00 م','No dimension below 5.00 m'],['مكان لإنعاش المولود لا يقل عن 4 م²: يضاف إلى مساحة الغرفة إذا كان داخلها (30 + 4 = 34 م²)، أو في فراغ منفصل مجاور','A newborn resuscitation space of at least 4 m²: added to the room area if inside it (30 + 4 = 34 m²), or in a separate adjacent space'],['تحقق باقي متطلبات قسم العمليات (بند 2/3)','Other operating department requirements apply (clause 2/3)'],['مخزن بثلاجة للمشيمة لا يقل عن 4 م²','A store with a placenta fridge, at least 4 m²']],
 eq:{c:[['منضدة عمليات','Operating table'],['وحدة إنعاش المولود','Newborn resuscitation unit']],g:[['حضانة نقل','Transport incubator'],['كشاف عمليات','Surgical light']]},gas:ORG,gx:NB},
{id:'labor',d:'ob',n:['غرفة المرحلة الأولى للولادة','Labour room'],ref:'1/3/4/2',p:36,W:2.8,H:3.6,min:9,per:8,dim:2.7,ht:2.7,fc:'ob',
 it:[bed(.9,0,{l:.9,r:.9,b:.9}),sink(2.25,3.15)],door:{w:'b',at:.1,s:1.1},ex:[{x:2.8,y:0,w:1.5,h:2,l:['دورة مياه','Toilet']}],
 fig:[f('ctg',.15,.1),f('nurse',2.35,1.2,-90),f('chair',2.25,2.4)],
 rq:[['فردية أو مشتركة ويلحق بها دورة مياه','Single or shared, with an attached toilet'],['لا تزيد الأسرة في المشتركة عن 4','No more than 4 beds in shared rooms'],['الفردية لا تقل عن 9 م²، ونصيب الفرد في المشتركة 8 م²','Single room at least 9 m²; 8 m² per bed in shared rooms'],['لا يقل أي بعد عن 2.70 م','No dimension below 2.70 m'],['حوض غسيل أيدي بكل غرفة','A handwash basin in every room']],
 eq:{c:[['سرير','Bed'],['حوض غسيل أيدي','Handwash basin'],['دورة مياه ملحقة','Attached toilet']],g:[['جهاز رصد نبض الجنين (CTG)','CTG monitor']]},gas:g(1,1)},
{id:'delivery',d:'ob',n:['غرفة الولادة الطبيعية','Delivery room'],ref:'2/3/4/2',p:36,W:3.6,H:4,min:14,dim:3.5,ht:2.7,fc:'ob',
 it:[bed(1.3,.3,{},1,2),{t:'desk',x:2.7,y:3.3,w:.85,h:.65,hl:1,l:['استقبال المولود','Newborn station']},sink(.05,1.45)],door:{w:'l',at:2.5,s:1.4},
 fig:[f('warmer',3.12,3.62),f('doctor',1.8,2.75,0),f('nurse',2.95,2.85,-45),f('ctg',.2,.25)],
 rq:[['جميع الغرف فردية','All rooms single'],['المساحة لا تقل عن 14 م² ولا يقل أي بعد عن 3.50 م، شاملة مكان استقبال المولود','At least 14 m², no dimension below 3.50 m, including the newborn station'],['حوض غسيل أيدي بكل غرفة','A handwash basin in every room'],['اتصال مباشر بمنطقة الولادة القيصرية','Direct connection to the caesarean area']],
 eq:{c:[['سرير ولادة','Delivery bed'],['مكان استقبال المولود','Newborn station'],['حوض غسيل أيدي','Handwash basin']],g:[['وحدة تدفئة المولود','Infant warmer'],['كشاف فحص','Examination lamp']]},gas:OBG,gx:NB},
{id:'ldr',d:'ob',n:['غرفة ولادة وإفاقة (LDR)','Labour, delivery, recovery (LDR)'],ref:'3/3/4/2',p:36,W:3.6,H:4,min:14,dim:3.5,ht:2.7,fc:'ob',
 it:[bed(1.3,.3,{},1,2.1),{t:'desk',x:2.7,y:3.3,w:.85,h:.65,hl:1,l:['استقبال المولود','Newborn station']},sink(.1,3.55)],door:{w:'b',at:.8,s:1.4},ex:[{x:3.6,y:0,w:1.6,h:2.2,l:['دورة مياه','Toilet']},{x:3.6,y:2.2,w:1.6,h:1.25,l:['مخزن 2 م²','Store 2 m²']}],
 fig:[f('warmer',3.12,3.62),f('nurse',2.9,1.4,-90),f('chair',.45,1.0),f('ctg',.2,.2)],
 rq:[['جميع الغرف فردية ويلحق بها دورة مياه','All rooms single, with an attached toilet'],['لا تقل عن 14 م² ولا يقل أي بعد عن 3.50 م، شاملة استقبال المولود','At least 14 m², no dimension below 3.50 m, including the newborn station'],['مخزن لمهمات الولادة لا يقل عن 2 م²','A delivery supplies store of at least 2 m²'],['حوض غسيل أيدي بكل غرفة','A handwash basin in every room'],['المراحل الثلاث في نفس الغرفة عدا القيصرية','All three stages in one room, except caesarean']],
 eq:{c:[['سرير ولادة','Delivery bed'],['مخزن مهمات الولادة','Supplies store'],['حوض غسيل أيدي','Handwash basin']],g:[['وحدة تدفئة المولود','Infant warmer'],['جهاز CTG','CTG monitor']]},gas:OBG,gx:NB},
{id:'ldrp',d:'ob',n:['غرفة ولادة وإقامة (LDRP)','LDR plus postpartum (LDRP)'],ref:'4/3/4/2',p:36,W:4,H:4,min:16,dim:3.5,ht:2.7,fc:'ob',
 it:[bed(1.5,.3,{},1,2.1),{t:'desk',x:3.1,y:3.3,w:.85,h:.65,hl:1,l:['استقبال المولود','Newborn station']},sink(.1,3.55)],door:{w:'b',at:.8,s:1.4},ex:[{x:4,y:0,w:1.7,h:2.4,l:['حمام داخلي','En-suite']},{x:4,y:2.4,w:1.7,h:1.2,l:['مخزن 2 م²','Store 2 m²']}],
 fig:[f('warmer',3.52,3.62),f('cot',3.3,1.0),f('chair',.5,1.0),f('nurse',2.9,2.3,-90),f('ctg',.2,.2)],
 rq:[['جميع الغرف فردية ويلحق بها حمام داخلي','All rooms single, with an en-suite bathroom'],['لا تقل عن 16 م² ولا يقل أي بعد عن 3.50 م، شاملة استقبال المولود','At least 16 m², no dimension below 3.50 m, including the newborn station'],['مخزن لمهمات الولادة لا يقل عن 2 م²','A delivery supplies store of at least 2 m²'],['حوض غسيل أيدي بكل غرفة','A handwash basin in every room'],['الإقامة في نفس الغرفة التي تتم فيها مراحل الولادة','The mother stays in the room where she gave birth']],
 eq:{c:[['سرير ولادة','Delivery bed'],['حمام داخلي','En-suite'],['مخزن مهمات','Supplies store'],['حوض غسيل أيدي','Handwash basin']],g:[['سرير مولود','Baby cot'],['مقعد مرافق','Companion chair']]},gas:OBG,gx:NB},
{id:'xray',d:'rad',n:['غرفة الأشعة السينية','X-ray room'],ref:'2/1/5/2',p:37,W:4,H:4.6,min:18,dim:3,ht:2.7,fc:'rad',pb:['تبطين رصاص 2 مم','2 mm lead lining'],
 it:[couch(1.6,1.1,{},.8,2.2),{t:'desk',x:.2,y:.2,w:.6,h:.6,l:['حامل صدر','Chest stand']},{t:'window',v:1,x:4,y:3.6,w:1.0},DK(4.08,2.75,.5,1.4,{l:['منضدة التحكم','Control console']})],door:{w:'b',at:2.5,s:1.4},ex:[{x:4,y:2.6,w:1.8,h:2,l:['غرفة التحكم','Control room']},{x:-1.2,y:3.4,w:1.2,h:1.2,l:['كابينة تغيير','Changing']},{x:0,y:4.6,w:2.4,h:1.4,l:['انتظار: 3 مقاعد','Waiting: 3 seats']}],
 fig:[f('xtube',2.0,1.5),f('pc',4.33,3.45,-90),f('ochair',5.0,3.45),f('tech',5.0,3.45,-90,1),f('chair',.25,4.65),f('chair',.97,4.65),f('chair',1.69,4.65)],
 rq:[['المساحة لا تقل عن 18 م² وأقل بعد 3.00 م لجهاز بمنضدة ثابتة وقدرة حتى 50 كيلووات','At least 18 m² and 3.00 m for a fixed-table unit up to 50 kW'],['24 م² وأقل بعد 4.00 م لجهاز بقدرة من 50 إلى 80 كيلووات','24 m² and 4.00 m for a 50 to 80 kW unit'],['الحوائط والأرضيات والأسقف مبطنة بما يعادل 2 مم رصاص، وكذلك حلوق وضلف الأبواب، والحماية بارتفاع 2.00 م على الأقل','Walls, floor and ceiling shielded to 2 mm lead equivalent, door frames and leaves too; protection at least 2.00 m high'],['كابينة لتغيير الملابس','A changing cubicle'],['علامات تحذير على الأبواب ولمبة حمراء تضيء مع التشغيل','Radiation warning signs on doors and a red light while exposing'],['سهولة دخول ومناورة ترولي المريض','Easy trolley access and turning'],['رؤية المريض بسهولة من غرفة التحكم','Clear view of the patient from the control room'],['جلسة النافذة الخارجية لا تقل عن 2.00 م إلا مع زجاج مرصص','External window sill at least 2.00 m unless lead-glazed'],['مسار دخول الأجهزة لا يقل عن 1.40 م مع مراعاة وزنها','Equipment route at least 1.40 m wide, allowing for weight'],['3 مقاعد انتظار على الأقل لكل غرفة أشعة','At least 3 waiting seats per imaging room']],
 eq:{c:[['جهاز أشعة بمنضدة ثابتة','Fixed-table X-ray unit'],['لمبة تحذير حمراء','Red warning light'],['غرفة تحكم بزجاج مرصص','Control room with lead glass']],g:[['حامل أشعة صدر','Chest stand']]},gas:g(1,1)}
];
/* ---- Imaging, nuclear medicine and oncology (clauses 2/5/1, 2/5/2, 2/5/3, 1/2/4, 2/11) ---- */
const CTL=(x,y,w,h)=>({x,y,w,h,l:['غرفة التحكم','Control room']});
const CAB=(x,y,w=1.2,h=1.2)=>({x,y,w,h,l:['كابينة تغيير','Changing']});
const DESK=(x,y,w,h)=>({t:'desk',x,y,w,h});
const PB2=['تبطين رصاص 2 مم','2 mm lead lining'];
const RQ={
 pb:['الحوائط والأرضيات والأسقف مبطنة بما يعادل 2 مم رصاص، وكذلك حلوق وضلف الأبواب، والحماية بارتفاع 2.00 م على الأقل','Walls, floor and ceiling shielded to 2 mm lead equivalent, door frames and leaves too; protection at least 2.00 m high'],
 ctl:['غرفة تحكم لا تقل عن 6 م² وأقل بعد 2.20 م، بنافذة رصاص عرضها 1.20 م على الأقل ورؤية كاملة للمريض','Control room at least 6 m², smallest side 2.20 m, with a lead-glass window at least 1.20 m wide and a full view of the patient'],
 cab:['كابينة لتغيير الملابس','A changing cubicle'],
 prep:['فراغ تحضير وإفاقة 6 م² لكل سرير وبحد أدنى 7.50 م²، ويجوز مشاركته بين الغرف المتجاورة','Prep and recovery space of 6 m² per bed, minimum 7.50 m²; may be shared by adjacent rooms'],
 gas:['مخارج أكسجين وشفط وسحب غازات التخدير','Oxygen, vacuum and anaesthetic gas scavenging outlets'],
 warn:['علامات تحذير على الأبواب ولمبة حمراء تضيء مع التشغيل','Radiation warning signs on doors and a red light while exposing'],
 scrub:['حوض غسيل وتطهير أيدي للفريق وغرفة تغيير للعاملين','A scrub basin for the team and a staff change room']
};
const GC=[['o2','✓'],['vac','✓'],['agss','✓']];
const recl=(x,y,c,p=1)=>({t:'recl',x,y,w:.75,h:1.7,c,p});
const ROOMS2=[
{id:'fluoro',d:'rad',n:['غرفة الأشعة التليفزيونية (فلوروسكوبي)','Fluoroscopy room'],ref:'3/1/5/2',p:38,W:4.4,H:5.5,min:24,dim:3.5,fc:'rad',pb:PB2,
 it:[couch(1.8,1.3,{},.8,2.4),{t:'window',x:4.4,y:3.9,w:1.2,v:1},DK(4.52,3.15,.5,1.5,{l:['منضدة التحكم','Control console']})],door:{w:'b',at:3,s:1.3},ex:[CTL(4.4,2.8,2.4,2.5),{x:0,y:5.5,w:1.5,h:1.6,l:['حمام','WC']},CAB(1.5,5.5)],
 fig:[f('fluoro',2.2,2.5),f('screen',3.1,.3),f('pc',4.77,3.9,-90),f('ochair',5.55,3.9),f('tech',5.55,3.9,-90,1),f('nurse',1.2,2.3,90),f('iv',1.3,1.5)],
 rq:[['المساحة لا تقل عن 24 م² وأقل بعد 3.50 م لجهاز بمنضدة متحركة 90/15 وقدرة حتى 50 كيلووات','At least 24 m² and 3.50 m for a 90/15 tilting table up to 50 kW'],['30 م² وأقل بعد 5.00 م لمنضدة 90/90 وقدرة من 50 إلى 80 كيلووات','30 m² and 5.00 m for a 90/90 table at 50 to 80 kW'],RQ.cab,['حمام داخل الغرفة أو متصل بها، ويجوز حمام واحد لغرفتين متجاورتين','A WC inside or attached; one may serve two adjacent rooms'],['تبطين 2 مم رصاص لجهد حتى 100 كيلو فولت','2 mm lead shielding for up to 100 kV'],RQ.gas,RQ.warn],
 eq:{c:[['جهاز أشعة تليفزيونية بمنضدة متحركة','Fluoroscopy unit with tilting table'],['حمام وكابينة تغيير','WC and changing cubicle']],g:[['شاشة عرض','Display screen'],['عربة أدوات','Supplies trolley']]},gas:GC,gcode:1},
{id:'ct',d:'rad',n:['غرفة الأشعة المقطعية','CT scanner room'],ref:'4/1/5/2',p:38,W:5.5,H:5.5,min:30,dim:5,fc:'rad',pb:PB2,
 it:[couch(2.45,1.15,{},.6,2.8),{t:'window',x:5.5,y:1.5,w:1.3,v:1},DESK(5.6,0,2.2,.55)],door:{w:'b',at:4,s:1.3},ex:[CTL(5.5,0,2.4,2.6),CAB(0,5.5),{x:1.2,y:5.5,w:2.6,h:2.9,l:['تحضير وإفاقة','Prep and recovery']}],
 fig:[f('ct',2.75,1.5),f('pc',6.35,0.2),f('tech',6.7,1.05),f('nurse',1.9,3.1,90),f('iv',1.95,2.2)],
 rq:[['المساحة لا تقل عن 30 م² وأقل بعد 5.00 م لجهاز حتى 64 مقطع','At least 30 m² and 5.00 m for a scanner of up to 64 slices'],RQ.ctl,RQ.cab,['تبطين الحوائط بنفس اشتراطات الأشعة السينية','Shielding as for X-ray rooms'],['عند إضافة PET تطبق اشتراطات غرفة PET-CT','If PET is added, PET-CT requirements apply'],RQ.gas,RQ.prep],
 eq:{c:[['جهاز أشعة مقطعية','CT scanner'],['غرفة تحكم بزجاج رصاص','Control room with lead glass'],['كابينة تغيير','Changing cubicle']],g:[['حاقن صبغة','Contrast injector']]},gas:GC,gcode:1},
{id:'mri',d:'rad',n:['غرفة الرنين المغناطيسي','MRI room'],ref:'11/1/5/2',p:40,W:6.2,H:8.1,min:50,dim:6,fc:'mri',lin:[['تدريع ترددات راديو (نحاس) متصل يشمل الأرضية','Continuous RF shield (copper), floor included'],'#b9733d'],
 it:[{t:'gauss',x:3.1,y:3.55,rx:2.7,ry:3.4},couch(2.8,3.15,{},.6,2.5),{t:'window',x:6.2,y:5.7,w:1.3,v:1},DESK(6.3,4.5,2.3,.5)],door:{w:'b',at:.5,s:1.2},ex:[CTL(6.2,4.5,2.6,2.4),{x:6.2,y:0,w:2.6,h:3.2,l:['غرفة الأجهزة','Equipment room']},{x:0,y:8.1,w:3,h:1.6,l:['منطقة 3','Zone 3']}],
 fig:[f('mri',3.1,3.5),f('quench',3.1,1.9),f('pc',7.15,4.7),f('tech',7.6,5.5),f('nurse',2.2,5.4,90)],
 rq:[['شهادة تصميم من استشاري معتمد أو من المورد','A design certificate from an accredited consultant or the supplier'],['خط 5 جاوس داخل حدود الغرفة','The 5-gauss line stays within the room'],['بعد 10 م على الأقل عن المعادن المتحركة (مصاعد وسيارات) وغرف الكهرباء والمحولات ما لم تُدرّع','At least 10 m from moving metal (lifts, cars), electrical rooms and transformers, unless shielded'],['تدريع ترددات راديو متصل من النحاس أو الصاج المجلفن أو الألومنيوم ويشمل الأرضية','Continuous RF shielding in copper, galvanised steel or aluminium, floor included'],['تقسيم الجناح إلى 4 مناطق للفحص والتحكم في الدخول','Suite split into 4 zones for screening and access control'],['المساحة لا تقل عن 50 م² وأقل بعد 6.00 م، والضلع الأطول في اتجاه محور المغناطيس','At least 50 m² and 6.00 m, with the longest side along the magnet axis'],RQ.ctl,['ماسورة طرد غاز الهيليوم (Quench)، والممرات على بعد 6.00 م على الأقل من مخرجها','A quench vent, with walkways at least 6.00 m from its outlet'],['الرنين التداخلي: 60 م² وأقل بعد 6.00 م','Interventional MRI: 60 m² and 6.00 m'],['الجناح شاملاً التحكم: 45 م² و5.00 م لجهاز 0.5 إلى 1 تسلا، و55 م² و6.00 م لجهاز 1 إلى 3 تسلا','Whole suite with control: 45 m² and 5.00 m for 0.5 to 1 T; 55 m² and 6.00 m for 1 to 3 T']],
 eq:{c:[['جهاز رنين مغناطيسي','MRI scanner'],['تدريع ترددات راديو','RF shielding'],['ماسورة Quench','Quench vent']],g:[['غرفة أجهزة ومبرد','Equipment room and chiller'],['أجهزة متوافقة مع الرنين','MR-conditional equipment']]},gas:g(1,1),gnote:['المخارج والأجهزة داخل الغرفة يجب أن تكون متوافقة مع الرنين.','Outlets and equipment in the room must be MR-conditional.']},
{id:'mammo',d:'rad',n:['غرفة أشعة الثدي (ماموجرام)','Mammography room'],ref:'5/1/5/2',p:39,W:3,H:3.1,min:9,dim:2.7,fc:'rad',pb:PB2,
 it:[{t:'desk',x:2.05,y:1.85,w:.9,h:.12,l:['ساتر رصاص','Lead screen']}],door:{w:'b',at:.1,s:1},ex:[CAB(-1.2,1.9)],
 fig:[f('mammo',1.2,.05),f('pt',1.55,1.05),f('tech',.6,1.05,90),f('pc',2.5,2.2)],
 rq:[['المساحة لا تقل عن 9 م² وأقل بعد 2.70 م','At least 9 m² and 2.70 m'],['الماموجرام الاستريوتاكتيك: 12 م² وأقل بعد 3.00 م','Stereotactic mammography: 12 m² and 3.00 m'],RQ.cab,['تبطين الحوائط ضد الإشعاع','Radiation shielding'],['يفضل أن تجاور غرفة الموجات فوق الصوتية','Preferably next to an ultrasound room']],
 eq:{c:[['جهاز ماموجرام','Mammography unit'],['كابينة تغيير','Changing cubicle']],g:[['ساتر رصاص للفني','Lead screen for the radiographer']]},gas:[],gnote:['لا يحتاج غازات طبية.','No medical gases needed.']},
{id:'us',d:'rad',n:['غرفة الموجات فوق الصوتية','Ultrasound room'],ref:'12/1/5/2',p:41,W:3,H:3.1,min:9,dim:2.7,fc:'ex',
 it:[couch(.25,.1,{}),sink(2.4,2.65),{t:'curtain',x:0,y:2.15,w:1.05}],door:{w:'b',at:1.1,s:1},ex:[{x:3,y:0,w:1.5,h:1.7,l:['حمام','WC']}],
 fig:[f('us',1.2,.15),f('dchair',1.55,1.05),f('doctor',1.5,1.05,-90),f('chair',2.35,.2)],
 rq:[['المساحة لا تقل عن 9 م² وأقل بعد 2.70 م','At least 9 m² and 2.70 m'],['حمام لكل 4 غرف موجات صوتية','One WC per 4 ultrasound rooms'],['غرفة واحدة على الأقل مجاورة لغرفة الماموجرام','At least one room next to mammography']],
 eq:{c:[['منضدة كشف','Examination couch'],['جهاز موجات فوق صوتية','Ultrasound unit']],g:[['حوض غسيل أيدي','Handwash basin'],['ستارة خصوصية','Privacy curtain']]},gas:[],gnote:['لا يحتاج غازات طبية.','No medical gases needed.']},
{id:'dexa',d:'rad',n:['غرفة قياس كثافة العظام (DEXA)','Bone densitometry (DEXA)'],ref:'8/1/5/2',p:39,W:3.2,H:3.2,min:10,dim:3,fc:'rad',
 it:[couch(1.1,.3,{},.9,2.6),DESK(2.55,.15,.6,1)],door:{w:'b',at:2.15,s:1},
 fig:[f('dexa',.75,1.35),f('pc',2.85,0.55),f('tech',2.75,1.75,-90)],
 rq:[['المساحة لا تقل عن 10 م² وأقل بعد 3.00 م','At least 10 m² and 3.00 m']],
 eq:{c:[['جهاز قياس كثافة العظام','DEXA scanner']],g:[['كمبيوتر التشغيل','Operator computer']]},gas:[],gnote:['لا يحتاج غازات طبية.','No medical gases needed.']},
{id:'pano',d:'rad',n:['غرفة أشعة الأسنان البانورامية','Panoramic dental X-ray'],ref:'6/1/5/2',p:39,W:3.2,H:3.15,min:10,dim:2.7,fc:'rad',lin:[['تبطين رصاص 1.5 مم حتى 2.00 م','1.5 mm lead up to 2.00 m'],'#7d8796'],
 it:[],door:{w:'b',at:2,s:1},
 fig:[f('pano',1.6,0),f('pt',1.6,.75),f('tech',2.5,1.8,-90)],
 rq:[['المساحة لا تقل عن 10 م² وأقل بعد 2.70 م','At least 10 m² and 2.70 m'],['الحوائط مبطنة 1.50 مم رصاص حتى ارتفاع 2.00 م','Walls lined with 1.50 mm lead up to 2.00 m'],RQ.warn],
 eq:{c:[['جهاز أشعة بانوراما','Panoramic X-ray unit']],g:[['مفتاح تشغيل خارج الغرفة','Exposure switch outside the room']]},gas:[],gnote:['لا يحتاج غازات طبية.','No medical gases needed.']},
{id:'cbct',d:'rad',n:['غرفة أشعة الأسنان المقطعية (CBCT)','Dental CBCT room'],ref:'7/1/5/2',p:39,W:4,H:4,min:16,dim:3.5,fc:'rad',lin:[['تبطين رصاص 1.5 مم حتى 2.00 م','1.5 mm lead up to 2.00 m'],'#7d8796'],
 it:[],door:{w:'b',at:2.8,s:1},
 fig:[f('cbct',2,.1),f('pt',2,1.05),f('tech',3.2,2.5,-90)],
 rq:[['المساحة لا تقل عن 16 م² وأقل بعد 3.50 م','At least 16 m² and 3.50 m'],['الحوائط مبطنة 1.50 مم رصاص على الأقل حتى ارتفاع 2.00 م، مثل غرفة البانوراما (بند 6/1/5/2)','Walls lined with at least 1.50 mm lead up to 2.00 m, as for the panoramic room (clause 6/1/5/2)'],RQ.warn],
 eq:{c:[['جهاز أشعة مقطعية للأسنان','Cone-beam CT unit']],g:[['مفتاح تشغيل خارج الغرفة','Exposure switch outside the room']]},gas:[],gnote:['لا يحتاج غازات طبية.','No medical gases needed.']},
{id:'ir',d:'rad',n:['غرفة الأشعة التداخلية','Interventional radiology room'],ref:'9/1/5/2',p:39,W:5.9,H:6,min:35,dim:5,fc:'rad',pb:PB2,
 it:[couch(2.65,1.3,{},.6,2.7),{t:'window',x:5.9,y:1.4,w:1.3,v:1},DK(6.05,.3,.5,1.75,{l:['منضدة التحكم','Control console']}),{t:'lamp',x:2.95,y:2.9,r:.7},{t:'rail',x:.45,y:.4,w:.5,h:4.8}],door:{w:'b',at:4.2,s:1.4},ex:[CTL(5.9,0,2.4,2.6),{x:0,y:6,w:1.6,h:1.6,l:['غسيل الأيدي','Scrub']},{x:1.6,y:6,w:2.6,h:2.9,l:['تحضير وإفاقة','Prep and recovery']}],
 fig:[f('carmC',2.95,2.05,0,2.25),f('boom',2.95,4.75),f('anes',1.3,.5),f('surgeon',2.2,3.4,90),f('scrub',3.75,3.6,-90),f('itable',3.95,3.9),f('pc',6.3,1.35,-90),f('ochair',7.05,1.35),f('tech',7.05,1.35,-90,1)],
 rq:[['المساحة لا تقل عن 35 م² وأقل بعد 5.00 م','At least 35 m² and 5.00 m'],RQ.ctl,RQ.prep,RQ.gas,RQ.scrub,RQ.pb],
 eq:{c:[['جهاز أشعة تداخلية','Interventional imaging system'],['حوض غسيل وتطهير أيدي','Scrub basin'],['غرفة تحكم','Control room']],g:[['شاشات عرض','Display screens'],['جهاز تخدير','Anaesthesia machine']]},gas:GC,gcode:1},
{id:'angio',d:'rad',n:['غرفة القسطرة والأوعية الدموية (أنجيو)','Angiography room'],ref:'10/1/5/2',p:40,W:6.4,H:6.3,min:40,dim:5,fc:'rad',pb:PB2,
 it:[couch(2.9,1.3,{},.6,2.8),{t:'window',x:6.4,y:1.4,w:1.3,v:1},DK(6.55,.3,.5,1.75,{l:['منضدة التحكم','Control console']}),{t:'lamp',x:3.2,y:3.0,r:.7},{t:'rail',x:.65,y:.4,w:.5,h:5.0}],door:{w:'b',at:4.6,s:1.4},ex:[CTL(6.4,0,2.4,2.6),{x:0,y:6.3,w:1.6,h:1.6,l:['غسيل الأيدي','Scrub']},{x:1.6,y:6.3,w:2.6,h:2.9,l:['تحضير وإفاقة','Prep and recovery']}],
 fig:[f('carmC',3.2,2.1,0,2.3),f('boom',3.2,4.85),f('anes',1.4,.5),f('monitor',1.3,1.3),f('surgeon',2.45,3.5,90),f('surgeon',3.95,3.2,-90),f('scrub',3.95,4.1,-90),f('itable',4.35,4.3),f('pc',6.8,1.35,-90),f('ochair',7.55,1.35),f('tech',7.55,1.35,-90,1)],
 rq:[['المساحة لا تقل عن 40 م² وأقل بعد 5.00 م','At least 40 m² and 5.00 m'],RQ.ctl,RQ.scrub,RQ.prep,RQ.gas,['عند استخدامها لقسطرة القلب يطبق بند 2/10','If used as a cardiac cath lab, clause 2/10 applies'],RQ.pb],
 eq:{c:[['جهاز أنجيو','Angiography system'],['حوض غسيل وتطهير أيدي','Scrub basin'],['غرفة تحكم','Control room']],g:[['شاشات عرض','Display screens'],['جهاز تخدير','Anaesthesia machine'],['حاقن صبغة','Contrast injector']]},gas:GC,gcode:1},
{id:'gcam',d:'nm',n:['غرفة جاما كاميرا / SPECT','Gamma camera / SPECT room'],ref:'2/2/5/2',p:43,W:5.5,H:5.5,min:30,dim:5,mx:['36 م² لجهاز SPECT','36 m² for SPECT'],dx:['5.50 م لجهاز SPECT','5.50 m for SPECT'],alt:{n:'SPECT',min:36,dim:5.5},fc:'rad',lin:[['طوب مصمت عالي الكثافة مع تبطين ضد الإشعاع بكامل الارتفاع','High-density solid brick plus full-height radiation shielding'],'#7d8796'],
 it:[couch(2.45,1.2,{},.6,2.7),{t:'window',x:5.5,y:1.4,w:1.3,v:1},DESK(5.6,0,2.2,.55),FU('cab',.1,.1,.7,.5,{l:['مخزن مصادر المعايرة المدرع','Shielded calibration source store']}),sink(4.45,5.6,.45,.4)],door:{w:'b',at:4,s:1.3},ex:[CTL(5.5,0,2.4,2.6),CAB(0,5.5),{x:4,y:5.5,w:1.5,h:1,l:['حوض خارج الغرفة','Basin outside']}],
 fig:[f('gcam',2.75,2.3),f('pc',6.35,0.2),f('tech',6.7,1.05),f('nurse',1.75,3.75,90)],
 rq:[['جاما كاميرا برأس أو رأسين: 30 م² وأقل بعد 5.00 م (المسقط مرسوم لها)','Gamma camera with one or two heads: 30 m² and 5.00 m (the plan is drawn for this)'],['SPECT: 36 م² وأقل بعد 5.50 م','SPECT: 36 m² and 5.50 m'],RQ.ctl,['حوض غسيل أيدي خارج الغرفة','Handwash basin outside the room'],['مراعاة وزن الأجهزة على الأرضية ومسار التوريد','Allow for equipment weight on the floor and the delivery route'],RQ.cab,['حوائط من الطوب المصمت عالي الكثافة مع تبطين مثل الأشعة السينية بكامل الارتفاع','High-density solid brick walls with X-ray-type shielding at full height']],
 eq:{c:[['جاما كاميرا','Gamma camera'],['غرفة تحكم','Control room'],['كابينة تغيير','Changing cubicle']],g:[['مصدر معايرة مخزن مدرع','Shielded calibration source store']]},gas:g(1,1)},
{id:'pet',d:'nm',n:['غرفة PET-CT','PET-CT room'],ref:'3/2/5/2',p:43,W:5.9,H:6,min:35,dim:5.5,fc:'rad',pb:['تبطين ضد الإشعاع','Radiation shielding'],
 it:[couch(2.65,1.15,{},.6,2.8),{t:'window',x:5.9,y:1.5,w:1.3,v:1},DESK(6,0,2.2,.55),recl(.45,6.12,{}),recl(1.4,6.12,{})],door:{w:'b',at:4.3,s:1.3},ex:[CTL(5.9,0,2.4,2.6),{x:0,y:6,w:2.6,h:2.4,l:['استراحة بعد الحقن','Post-injection rest']},{x:2.6,y:6,w:1.5,h:1.6,l:['حمام','WC']}],
 fig:[f('pet',2.95,1.5),f('pc',6.65,0.2),f('tech',7,1.05),f('nurse',2,3.3,90)],
 rq:[['المساحة لا تقل عن 35 م² وأقل بعد 5.50 م','At least 35 m² and 5.50 m'],RQ.ctl,['غرفتا حقن على الأقل، كل منهما 6 م² وأقل بعد 2.20 م ومدرعة','At least 2 injection rooms, each 6 m² and 2.20 m, shielded'],['استراحة بعد الحقن لا تقل عن 6 م²، بمعدل مقعد على الأقل لكل غرفة تصوير','A post-injection rest area of at least 6 m², with at least one seat per imaging room'],['حمامات بخزانات تجميع مبطنة بالرصاص للمخلفات المشعة','Toilets with lead-lined holding tanks for radioactive waste']],
 eq:{c:[['جهاز PET-CT','PET-CT scanner'],['غرفة تحكم','Control room'],['حمام بخزان تجميع مبطن','WC with lead-lined holding tank']],g:[['حاقن جرعات آلي','Automatic dose injector']]},gas:GC,gcode:1},
{id:'hot',d:'nm',n:['المعمل الساخن','Hot lab'],ref:'4/2/5/2',p:44,W:3.2,H:3.2,min:10,dim:2.7,fc:'lab',pb:['تبطين ضد الإشعاع','Radiation shielding'],
 it:[{t:'desk',x:2.6,y:.1,w:.6,h:1.9,l:['بنش','Bench']},sink(2.65,2.7)],door:{w:'b',at:1.5,s:1},ex:[{x:3.2,y:0,w:2,h:2,l:['مخزن مخلفات','Waste store']}],
 fig:[f('hotcell',.15,.1),f('tech',.9,1.35),f('shower',.4,2.6)],
 rq:[['المساحة لا تقل عن 10 م² وأقل بعد 2.70 م','At least 10 m² and 2.70 m'],['مدخل مستقل لاستلام المواد المشعة','A separate entrance for receiving radioactive materials'],['مكان مؤمن لتخزين المواد المشعة المستخدمة لا يقل عن 4 م²، إذا زادت غرف الأشعة عن غرفتين','A secure store of at least 4 m² for used radioactive materials, when there are more than two imaging rooms'],['دش طوارئ','An emergency shower'],['تبطين ضد الإشعاع','Radiation shielding']],
 eq:{c:[['خلية ساخنة مدرعة','Shielded hot cell'],['دش طوارئ','Emergency shower'],['مخزن مخلفات مشعة','Radioactive waste store']],g:[['حوض غسيل أيدي','Handwash basin'],['جهاز قياس جرعات','Dose calibrator']]},gas:[],gnote:['لا يحتاج غازات طبية.','No medical gases needed.']},
{id:'inj',d:'nm',n:['غرفة الحقن','Injection room'],ref:'4/2/5/2',p:44,W:2.5,H:2.5,min:6,dim:2.2,fc:'rad',pb:['تبطين ضد الإشعاع','Radiation shielding'],
 it:[recl(.25,.4),sink(1.9,.05)],door:{w:'b',at:1.3,s:1},
 fig:[f('iv',1.25,.55),f('nurse',1.45,1.15,-90)],
 rq:[['غرفتا حقن على الأقل، كل منهما 6 م² وأقل بعد 2.20 م','At least 2 injection rooms, each 6 m² and 2.20 m'],['تبطين ضد الإشعاع','Radiation shielding'],['استراحة بعد الحقن لا تقل عن 6 م²، بمعدل مقعد على الأقل لكل غرفة تصوير','A post-injection rest area of at least 6 m², with at least one seat per imaging room']],
 eq:{c:[['مقعد حقن','Injection chair']],g:[['حوض غسيل أيدي','Handwash basin'],['حامل محاليل','IV pole']]},gas:[],gnote:['لا يحدد الكود غازات لهذه الغرفة.','The code sets no gases for this room.']},
{id:'oncw',d:'spec',n:['غرفة مريض الأورام','Oncology patient room'],ref:'4/2/1',p:8,W:3,H:3.6,min:10,dim:3,fc:'pat',
 it:[bed(1,0,{l:1,r:1,b:1}),sink(2.45,3.2)],door:{w:'b',at:.1,s:1.2},ex:[{x:3,y:0,w:2.6,h:2.8,l:['حمام بمساعدة','Assisted bathroom']}],
 fig:[f('iv',.55,.35),f('locker',2.1,.05),f('chair',2.45,2.3),f('nurse',2.45,1.25,-90)],
 rq:[['لا يزيد عدد المرضى بالوحدة عن 16 مريض','No more than 16 patients per unit'],['غرفة لقاء الأسرة 8 م² وأقل بعد 2.70 م','A family meeting room of 8 m² and 2.70 m'],['أسرة علاج الألم في جزء هادئ من الوحدة','Pain-management beds in a quiet part of the unit'],['حمام لمساعدة المريض لا يقل عن 7 م² وأقل بعد 2.40 م','A patient-assisted bathroom of at least 7 m² and 2.40 m'],['تطبق اشتراطات غرفة المريض الفردية (10 م²، 3.00 م)','Single-room rules apply (10 m², 3.00 m)'],['أورام الأطفال: تضاف اشتراطات وحدة الأطفال','Paediatric oncology adds the paediatric unit rules']],
 eq:{c:[['سرير مريض','Patient bed'],['حمام بمساعدة','Assisted bathroom']],g:[['نظام نداء التمريض','Nurse call'],['وحدة رأس السرير','Bed-head unit']]},gas:g(1,1)},
{id:'obath',d:'spec',n:['حمام المريض بمساعدة','Patient-assisted bathroom'],ref:'4/2/1',p:8,W:2.9,H:3.35,min:7,dim:2.4,fc:'pat',
 it:[{t:'tub',x:1.2,y:0,w:.8,h:1.7,c:{l:1.2,r:.9,b:.9}},sink(.15,2.85)],door:{w:'t',at:.1,s:.95},
 fig:[f('wc',2.3,2.7),f('nurse',.6,1.45,90),f('hoist',1.6,.85,90)],
 rq:[['المساحة لا تقل عن 7 م² وأقل بعد 2.40 م','At least 7 m² and 2.40 m'],['حوض ومرحاض داخل الحمام','A basin and WC inside'],['1.20 م خالية على جانب البانيو و0.90 م على الجانب الآخر وعند نهايته','1.20 m clear on one side of the bath, 0.90 m on the other side and at its end']],
 eq:{c:[['بانيو','Bath'],['حوض','Basin'],['مرحاض','WC']],g:[['رافعة مريض','Patient hoist'],['مقابض','Grab bars']]},gas:[],gnote:['لا يحتاج غازات طبية.','No medical gases needed.']},
{id:'chemo',d:'chemo',n:['فراغ العلاج الكيماوي المشترك','Chemotherapy bay'],ref:'11/2',p:67,W:4.8,H:3.15,min:15,per:7.5,fc:'ex',
 it:[recl(.9,0,{l:.9,b:.6}),{...recl(3.15,0,{r:.9,b:.6}),ivl:1},{t:'zone',x:1.65,y:0,w:1.5,h:1.7,v:1.5},{t:'curtain',x:2.4,y:0,h:1.7},sink(4.25,2.7)],door:{w:'b',at:1.9,s:1.1},ex:[{x:4.8,y:0,w:1.5,h:1.7,l:['دورة مياه','WC']},{x:4.8,y:1.7,w:1.5,h:1.45,l:['محطة التمريض','Nurse station']}],
 fig:[f('iv',1.9,.3),f('iv',2.9,.3),f('chair',.2,.7),f('chair',4.15,.7),f('nurse',3.9,2.4,-90),f('locker',.2,1.22),f('locker',4.15,1.22),f('wc',5.4,.12)],
 rq:[['لا يزيد عدد المرضى بالغرفة المشتركة عن 16، مع ستائر أو قواطيع','No more than 16 patients per shared room, with curtains or partitions'],['7.50 م² لكل مريض غير شاملة الحركة','7.50 m² per patient, excluding circulation'],['0.90 م على كل جانب من السرير أو المقعد، و0.60 م عند نهايته، و1.50 م بين الأسرة أو المقاعد','0.90 m each side of a bed or chair, 0.60 m at the foot, 1.50 m between beds or chairs'],['غرفة فردية واحدة على الأقل 9 م² وأقل بعد 2.70 م','At least one single room of 9 m² and 2.70 m'],['حمام لكل غرفة، أحدها لذوي الإعاقة','A WC per room, one of them accessible'],['لكل مكان سرير أو مقعد ومقعد مرافق ومكان لحفظ المتعلقات','Each place has a bed or chair, a companion chair and storage for belongings'],['محطة تمريض لكل 32 مكان، وحوض غسيل أيدي بكل غرفة مع نقاط تطهير كحولي، ومكان لعربة الطوارئ','A nurse station per 32 places, a handwash basin in each room plus alcohol rub points, and a crash-trolley bay'],['غرفة كشف لكل 20 مكان، وغرفة مؤشرات حيوية وتحضير 6 م² و2.40 م','An exam room per 20 places, and a vitals and prep room of 6 m² and 2.40 m'],['غرفة أدوية 8 م² وأقل بعد 2.40 م بجوار منطقة العلاج','A medication room of 8 m² and 2.40 m next to the treatment area']],
 eq:{c:[['مقعد علاج أو سرير','Treatment chair or bed'],['مقعد مرافق','Companion chair'],['حوض غسيل أيدي','Handwash basin'],['ستائر أو قواطيع','Curtains or partitions']],g:[['مضخات محاليل','Infusion pumps'],['حامل محاليل','IV pole']]},gas:g(1,1),gper:1},
{id:'chemos',d:'chemo',n:['غرفة العلاج الكيماوي الفردية','Chemotherapy single room'],ref:'11/2',p:67,W:3,H:3.4,min:9,dim:2.7,fc:'ex',
 it:[bed(1,0,{l:.9,r:.9,b:.6}),sink(2.45,2.95)],door:{w:'b',at:.1,s:1.1},
 fig:[f('iv',.6,.35),f('locker',2.1,.05),f('chair',2.4,1.5),f('nurse',.55,1.4,90)],
 rq:[['غرفة فردية واحدة على الأقل 9 م² وأقل بعد 2.70 م','At least one single room of 9 m² and 2.70 m'],['0.90 م على كل جانب من السرير و0.60 م عند نهايته','0.90 m each side of the bed and 0.60 m at the foot'],['مقعد مرافق ومكان لحفظ المتعلقات','A companion chair and storage for belongings']],
 eq:{c:[['سرير أو مقعد علاج','Treatment bed or chair'],['مقعد مرافق','Companion chair']],g:[['مضخات محاليل','Infusion pumps'],['حوض غسيل أيدي','Handwash basin']]},gas:g(1,1)},
{id:'linac',d:'rt',n:['مخبأ المعجل الخطي (LINAC)','Linear accelerator bunker'],ref:'3/3/5/2',p:46,W:6.8,H:6.8,min:45,dim:6,fc:'rad',wall:1.2,
 it:[couch(3.1,2.35,{},.6,2.5)],door:{w:'b',at:.15,s:2.1,o:1},ex:[{x:0,y:6.8,w:2.4,h:2.6,l:['المتاهة','Maze']},CTL(2.8,8,4,3)],
 fig:[f('linac',3.4,2.75),f('tech',4.4,4,-90),f('tech',2.4,4.2,90),f('pc',3.85,8.25),f('tech',4.1,9.1)],
 rq:[['الحوائط والسقف خرسانة عالية الكثافة بسمك 1.20 م على الأقل، وقد تزيد عن 3.00 م','Walls and roof of high-density concrete at least 1.20 m thick, sometimes over 3.00 m'],['مدخل بمتاهة لا يقل عرضها عن 2.10 م','A maze entrance at least 2.10 m wide'],['المساحة الصافية 45 م² وأقل بعد 6.00 م، أو 120 م² إجمالي شاملة الحوائط والمتاهة','Net area 45 m² and 6.00 m, or 120 m² gross with walls and maze'],['أكثر من 10 ميجا إلكترون فولت: 60 م² و7.00 م، أو 140 م² إجمالي','Above 10 MeV: 60 m² and 7.00 m, or 140 m² gross'],['غرفة تحكم 12 م² وأقل بعد 3.00 م بجوار المدخل','A control room of 12 m² and 3.00 m next to the entrance'],['غرفة تغيير 3 م² على الأقل لكل معجل','A changing room of at least 3 m² per LINAC'],['غرفة تخطيط علاج لكل 4 معجلات 12 م² و3.00 م، ومحاكي مقطعي لكل 4 معجلات','A planning room per 4 LINACs (12 m², 3.00 m) and a CT simulator per 4 LINACs'],['غرفة القوالب 9 م² و2.70 م، وتجهيز القوالب 10 م² و3.00 م، ومعمل قياس الجرعات 12 م² و3.00 م','Mould room 9 m² and 2.70 m, mould preparation 10 m² and 3.00 m, dosimetry lab 12 m² and 3.00 m']],
 eq:{c:[['معجل خطي','Linear accelerator'],['متاهة','Maze'],['غرفة تحكم','Control room']],g:[['كاميرات ومراقبة صوتية للمريض','Patient CCTV and intercom'],['ليزر ضبط الوضع','Positioning lasers']]},gas:g(1,1)},
{id:'hdr',d:'rt',n:['غرفة الإشعاع الداخلي عالي الجرعة (HDR)','HDR brachytherapy room'],ref:'3/3/5/2',p:47,W:5.5,H:5.5,min:30,dim:5,fc:'rad',wall:1,
 it:[couch(2.4,1.2,{},.7,2.2)],door:{w:'b',at:.1,s:1.4,o:1},ex:[{x:0,y:5.5,w:1.8,h:2.3,l:['المتاهة','Maze']},{x:6.5,y:0,w:2.4,h:2.5,l:['مخزن المصدر','Source store']},CTL(2.2,6.5,3.3,2.4)],
 fig:[f('afl',3.35,2.3),f('monitor',1.4,.3),f('nurse',1.8,2.6,90),f('doctor',3.75,3.3,-90),f('pc',3.25,6.75),f('tech',3.6,7.6)],
 rq:[['المساحة لا تقل عن 30 م² وأقل بعد 5.00 م، أو 18 م² و4.00 م مع غرفة تحضير منفصلة','At least 30 m² and 5.00 m, or 18 m² and 4.00 m with a separate prep room'],['حوائط خرسانية بسمك 1.00 م على الأقل','Concrete walls at least 1.00 m thick'],['مدخل بمتاهة أو باب منزلق مدرع','A maze entrance or a shielded sliding door'],['مخزن للمصدر المشع 6 م²','A radioactive source store of 6 m²'],['إفاقة 6 م² لكل سرير','Recovery of 6 m² per bed'],['الإشعاع منخفض الجرعة (LDR): 25 م² و5.00 م، وغرفة تحكم 6 م² و2.20 م، وحمام، وحوائط مبطنة بالرصاص','LDR: 25 m² and 5.00 m, a 6 m² control room (2.20 m), a bathroom and lead-lined walls']],
 eq:{c:[['جهاز التحميل اللاحق HDR','HDR afterloader'],['مخزن المصدر','Source store']],g:[['جهاز مراقبة','Patient monitor'],['كاميرات ومراقبة صوتية','CCTV and intercom']]},gas:g(1,1)},
{id:'gk',d:'rt',n:['غرفة جاما نايف','Gamma Knife room'],ref:'3/3/5/2',p:48,W:6,H:6,min:36,dim:5,fc:'rad',wall:.7,wl:['خرسانة 1.00 م في اتجاه الإشعاع، و0.70 م في الاتجاه المقابل','Concrete 1.00 m in the beam direction, 0.70 m in the opposite direction'],
 it:[couch(2.65,2.95,{},.7,2.3)],door:{w:'b',at:2.3,s:1.4,o:1,sl:1},ex:[{x:0,y:6.7,w:4,h:4,l:['غرفة التحضير','Prep room']},{x:6.7,y:0,w:2.6,h:3.1,l:['غرفة التخطيط','Planning']}],
 fig:[f('gk',3,2.2),f('nurse',2,4,90),f('doctor',4,4.2,-90)],
 rq:[['المساحة لا تقل عن 36 م² وأقل بعد 5.00 م','At least 36 m² and 5.00 m'],['باب منزلق مدرع بدون متاهة','A shielded sliding door, no maze'],['حوائط خرسانية 1.00 م في اتجاه الإشعاع و0.70 م في الاتجاه المقابل على الأقل، والسمك طبقاً للحسابات الفيزيائية','Concrete walls at least 1.00 m in the beam direction and 0.70 m in the opposite direction, with the thickness set by the physics calculations'],['غرفة تحضير 8 م² لكل سرير تكفي ترولي اثنين','A prep room of 8 m² per bed, room for two trolleys'],['غرفة انتظار تركيب الإطار 14 م²، وغرفة تخطيط 8 م²','A frame-fitting waiting room of 14 m² and a planning room of 8 m²']],
 eq:{c:[['جهاز جاما نايف','Gamma Knife unit'],['باب منزلق مدرع','Shielded sliding door']],g:[['كاميرات ومراقبة صوتية','CCTV and intercom']]},gas:g(1,1)},
{id:'cyber',d:'rt',n:['غرفة سايبر نايف','CyberKnife room'],ref:'3/3/5/2',p:49,W:6.4,H:6.3,min:40,dim:6,fc:'rad',wall:1,wl:['حوائط تدريع (السمك حسب الحسابات الإشعاعية)','Shielding walls (thickness by radiation calculation)'],
 it:[couch(3.4,1.6,{},.6,2.5)],door:{w:'b',at:.15,s:1.6,o:1},ex:[{x:0,y:6.3,w:2.1,h:2.4,l:['المتاهة','Maze']},CTL(2.5,7.3,3.9,2.6)],
 fig:[f('cyber',1.5,1.5),f('tech',4.6,3,-90),f('pc',3.35,7.55),f('tech',3.7,8.4)],
 rq:[['المساحة لا تقل عن 40 م² وأقل بعد 6.00 م','At least 40 m² and 6.00 m'],['الدخول من خلال متاهة','Entered through a maze']],
 eq:{c:[['جهاز سايبر نايف','CyberKnife system'],['متاهة','Maze']],g:[['كاميرات ومراقبة صوتية','CCTV and intercom'],['غرفة تحكم','Control room']]},gas:g(1,1)}
];
ROOMS.push(...ROOMS2);
/* ---- Rooms added to cover every chapter of the code (clauses written bab-first in rf, shown in book order) ---- */
const NOG=['لا يحتاج غازات طبية.','No medical gases needed.'];
const RM=o=>{const r=Object.assign({it:[],fig:[],ex:[],eq:{c:[],g:[]},gas:[]},o);r.ref=o.rf==='0.2'?['متطلبات عامة','General requirements']:o.rf.split('.').reverse().join('/');if(!r.gas.length&&!r.gnote)r.gnote=NOG;return r};
const ROOMS3=[
/* 1.1 general nursing units: station and support rooms */
RM({id:'ns',d:'ward',n:['محطة التمريض','Nurse station'],rf:'1.1.2.3',p:5,W:3.2,H:2,min:6,fc:'corr',
 it:[FU('cab',.1,0,1.9,.42,{l:['سجلات','Records']}),FU('shelf',2.2,0,.9,.42),{t:'zone',x:0,y:.42,w:3.2,h:1.03,v:1},FU('counter',0,1.45,3.2,.55)],door:{w:'b',at:0,s:3.2,o:1,l:['مفتوحة على الممر','Open to the corridor']},
 fig:[f('ochair',.9,1.02),f('nurse',.9,1.02,180,1),f('pc',.9,1.66,180),f('ochair',2.3,1.02),f('nurse',2.3,1.02,180,1),f('pc',2.3,1.66,180)],
 rq:[['6 م² لخدمة 12 سرير، وتزيد 1.00 م² لكل 6 أسرة إضافية','6 m² for 12 beds, plus 1.00 m² for every 6 more beds'],['المسافة بين كونتر التمريض والحائط خلفه لا تقل عن 1.00 م','At least 1.00 m between the counter and the wall behind it'],['خصوصية ملفات المرضى، ولا يرى المرضى شاشات الحاسبات','Patient files kept private; screens not visible to patients'],['مكان لسكرتارية القسم ومكان لحفظ السجلات','Space for the ward clerk and for records']],
 eq:{c:[['كونتر تمريض','Nurse counter'],['مكان حفظ السجلات','Records storage']],g:[['كمبيوتر','Computer'],['نظام نداء التمريض','Nurse-call panel']]}}),
RM({id:'cleanu',d:'ward',n:['غرفة الخدمات النظيفة','Clean utility room'],rf:'1.1.3',p:6,W:2.2,H:2.4,min:5,dim:1.5,fc:'clean',svc:1,
 it:[FU('shelf',0,0,.5,2.4),FU('counter',.6,0,1.6,.6,{sink:[1.6,.12]})],door:{w:'b',at:1.25,s:.9},fig:[f('cart',.7,1)],
 rq:[['5 م² في وحدات التمريض، بها مكان للبياضات والمهمات النظيفة','5 m² in nursing units, with space for linen and clean supplies'],['العيادات: 0.50 م² لكل غرفة كشف وبحد أدنى 6 م²؛ الطوارئ والولادة والمعامل والعلاج الطبيعي والمناظير والقسطرة والكيماوي: 6 م²؛ العناية والأشعة: 4 م²','Outpatients: 0.50 m² per exam room, minimum 6 m²; emergency, obstetrics, labs, physiotherapy, endoscopy, cath lab and chemotherapy: 6 m²; ICU and imaging: 4 m²'],['لا يقل أي بعد في غرف الخدمات المساندة عن 1.50 م','No support-room dimension below 1.50 m']],
 eq:{c:[['أرفف للمهمات النظيفة','Clean-supply shelving'],['حوض','Sink']],g:[['عربة بياضات','Linen trolley']]}}),
RM({id:'dirtyu',d:'ward',n:['غرفة الخدمات غير النظيفة','Dirty utility room'],rf:'1.1.3',p:6,W:2,H:2.1,min:4,dim:1.5,fc:'waste',svc:1,
 it:[FU('counter',0,0,2,.6,{sink:[.2,.12]}),FU('steel',.1,.95,.5,.5,{l:['مخلفات','Waste']}),FU('bins',.05,1.6,.85,.45,{l:['حاويات نفايات ملونة','Colour-coded bins']})],door:{w:'b',at:1,s:.9},
 rq:[['4 م² في وحدات التمريض لحفظ النفايات','4 m² in nursing units, holding waste'],['الطوارئ والعلاج الطبيعي والعمليات: 6 م² (للعمليات فقط)','Emergency, physiotherapy and operating: 6 m² (operating department use only)'],['كونتر وحوض في العناية المركزة والعيادات والطوارئ','A counter and sink in ICU, outpatients and emergency']],
 eq:{c:[['كونتر','Counter'],['حوض','Sink']],g:[['حاويات مخلفات ملونة','Colour-coded waste bins']]}}),
RM({id:'jan',d:'ward',n:['غرفة أدوات النظافة','Janitor room'],rf:'1.1.3',p:6,W:1.6,H:1.9,min:3,dim:1.5,fc:'clean',svc:1,
 it:[FU('steel',.08,.08,.62,.5,{l:['حوض منخفض','Low sink']}),FU('shelf',1.15,0,.45,1)],door:{w:'b',at:.3,s:.9},
 rq:[['3 م² بها حوض منخفض الارتفاع وأماكن لتخزين أدوات ومواد النظافة','3 m² with a low service sink and storage for cleaning materials'],['يمكن أن تخدم وحدتي تمريض في نفس الطابق','May serve two nursing units on the same floor']],
 eq:{c:[['حوض خدمة منخفض','Low service sink'],['أرفف','Shelving']],g:[]}}),
RM({id:'med',d:'ward',n:['غرفة الأدوية','Medication room'],rf:'1.1.3',p:6,W:2,H:2.1,min:4,dim:1.5,fc:'pharm',svc:1,
 it:[FU('counter',0,0,2,.6,{sink:[.25,.12]}),FU('fridge',1.45,.65,.55,.55)],door:{w:'b',at:.05,s:.9},fig:[f('nurse',.85,.95,0,1)],
 rq:[['غرفة مكيفة 4 م² بها كونتر وحوض وثلاجة صغيرة','An air-conditioned room of 4 m² with a counter, sink and small fridge'],['فراغ لتوزيع الوجبات والمشروبات 4 م² في كل دور','A 4 m² pantry for meals and drinks on every floor'],['غرفة لهيئة التمريض 6 م² ودورة مياه خاصة','A 6 m² nurses’ room with its own WC']],
 eq:{c:[['كونتر','Counter'],['حوض','Sink'],['ثلاجة صغيرة','Small fridge']],g:[]}}),
RM({id:'staff',d:'ward',n:['غرفة هيئة التمريض','Nurses’ room'],rf:'1.1.3',p:6,W:2.6,H:2.4,min:6,dim:1.5,fc:'none',svc:1,
 it:[FU('table',.9,.55,.8,.8),FU('counter',1.75,1.85,.85,.55,{sink:[2,1.95]})],door:{w:'b',at:.1,s:.95},doors:[{w:'r',at:.3,s:.8,out:1}],ex:[WCX(2.6,0)],
 fig:[f('ochair',.6,.95),f('ochair',1.3,.3),f('ochair',2,.95),f('nurse',2,.95,-90,1)],
 rq:[['6 م² على الأقل ودورة مياه خاصة بها','At least 6 m² with its own WC'],['العناية المركزة: غرفة للطبيب المقيم بسرير وحمام 6 م²، واستراحة تمريض بدورة مياه 6 م²','ICU: an on-call doctor’s room with bed and bathroom (6 m²) and a nurses’ rest room with WC (6 m²)']],
 eq:{c:[['دورة مياه','WC']],g:[['ترابيزة ومقاعد','Table and chairs'],['كاونتر مشروبات','Drinks counter']]}}),
RM({id:'oncall',d:'icu',n:['غرفة الطبيب المقيم','On-call doctor’s room'],rf:'1.3.1.4',p:14,W:2.6,H:2.4,min:6,dim:1.5,fc:'none',svc:1,
 it:[FU('bunk',0,0,.9,2),FU('table',1.7,0,.9,.55,{l:['مكتب','Desk']})],door:{w:'b',at:1.5,s:.95},doors:[{w:'r',at:.75,s:.8,out:1}],ex:[{x:2.6,y:.6,w:1.4,h:1.8,l:['حمام','Bathroom']}],
 fig:[f('ochair',2.15,.8)],
 rq:[['غرفة للطبيب المقيم بها سرير وملحق بها حمام بمساحة لا تقل عن 6 م²','An on-call doctor’s room with a bed and attached bathroom, at least 6 m²'],['زرع النخاع: غرفة أطباء 9 م²، ومدير الوحدة 8 م² خارج منطقة العزل، ومشرفة التمريض 6 م²','BMT: doctors’ room 9 m², unit manager 8 m² outside the isolation zone, nursing supervisor 6 m²']],
 eq:{c:[['سرير','Bed'],['حمام','Bathroom']],g:[['مكتب وكرسي','Desk and chair']]}}),
/* 4: general criteria for toilets (general standards, p.2) */
RM({id:'wcr',d:'gen',n:['دورة مياه','WC'],rf:'0.2',p:2,W:1.2,H:1.7,min:2,dim:1.2,fc:'wc',svc:1,
 it:[sink(.1,.85,.35,.3)],door:{w:'b',at:.12,s:.95,out:1},fig:[f('wc',.81,.65,180)],
 rq:[['المساحة لا تقل عن 2.00 م² وأقل بعد 1.20 م','At least 2.00 m² and 1.20 m'],['باب 0.95 م يفتح للخارج أو منزلق في دورات مياه المرضى','A 0.95 m door opening outwards or sliding in patient toilets']],
 eq:{c:[['مرحاض','WC']],g:[['حوض صغير','Hand basin']]}}),
RM({id:'bathr',d:'gen',n:['حمام','Bathroom'],rf:'0.2',p:2,W:1.6,H:2.2,min:3.5,dim:1.6,fc:'wc',svc:1,
 it:[sink(1.02,.05),FU('showerT',.7,1.3,.9,.9)],door:{w:'l',at:1.15,s:.95,out:1},fig:[f('wc',.6,.65,180)],
 rq:[['المساحة لا تقل عن 3.50 م² وأقل بعد 1.60 م','At least 3.50 m² and 1.60 m'],['مقابض عند المرحاض والدش في حمامات المرضى','Grab bars at the WC and shower in patient bathrooms'],['باب 0.95 م يفتح للخارج أو منزلق','A 0.95 m door opening outwards or sliding']],
 eq:{c:[['مرحاض','WC'],['حوض','Basin'],['دش','Shower']],g:[['مقابض','Grab bars']]}}),
RM({id:'accbath',d:'gen',n:['حمام ذوي الاحتياجات الخاصة','Accessible bathroom'],rf:'0.2',p:2,W:2.2,H:2.4,min:5.2,dim:1.9,fc:'wc',svc:1,
 it:[sink(1.6,.05),FU('showerT',1.2,1.4,1,1),{t:'turn',x:.95,y:1.2,r:.75}],door:{w:'l',at:1.35,s:1,out:1},fig:[f('wc',.62,.65,180)],
 rq:[['المساحة لا تقل عن 5.20 م² وأقل بعد 1.90 م','At least 5.20 m² and 1.90 m'],['حمام واحد على الأقل لذوي الاحتياجات الخاصة في وحدات المسنين','At least one accessible bathroom in geriatric units']],
 eq:{c:[['مرحاض بمقابض','WC with grab bars'],['دش بمستوى الأرضية','Level shower'],['حوض','Basin']],g:[['دائرة دوران 1.50 م','1.50 m turning circle']]}}),
RM({id:'accwc',d:'gen',n:['دورة مياه ذوي الاحتياجات الخاصة','Accessible WC'],rf:'0.2',p:2,W:1.8,H:1.9,min:3.4,dim:1.5,fc:'wc',svc:1,
 it:[sink(1.25,.05),{t:'turn',x:1.02,y:1.15,r:.75}],door:{w:'b',at:.75,s:.95,out:1},fig:[f('wc',.62,.65,180)],
 rq:[['المساحة لا تقل عن 3.40 م² وأقل بعد 1.50 م','At least 3.40 m² and 1.50 m'],['دورة مياه واحدة على الأقل لذوي الاحتياجات الخاصة بمناطق الانتظار','At least one accessible WC at waiting areas']],
 eq:{c:[['مرحاض بمقابض','WC with grab bars'],['حوض','Basin']],g:[['دائرة دوران 1.50 م','1.50 m turning circle']]}}),
/* 1.2 specialized nursing units */
RM({id:'peds',d:'spec',n:['غرفة أطفال فردية','Paediatric single room'],rf:'1.2.1',p:7,W:3.4,H:3.8,min:12,dim:3,fc:'pat',
 it:[bed(1.2,0,{l:1.2,r:1.3,b:1},.9,1.9),sink(.15,3.35)],door:{w:'b',at:1,s:1.2},ex:[{x:3.4,y:0,w:1.6,h:2.2,l:['حمام خاص','En-suite']}],
 fig:[f('iv',.75,.35),f('locker',2.3,.05),f('nurse',.65,1.15,90),f('chair',2.8,2.55)],
 rq:[['الغرفة الفردية 12 م² والمزدوجة 18 م²','Single room 12 m², double room 18 m²'],['غرفتا عزل سالب على الأقل بكل وحدة، كل منهما 12 م²','At least two negative isolation rooms per unit, each 12 m²'],['غرفة متعددة الاستخدام لذوي الاحتياجات الخاصة 0.50 م² لكل سرير وبحد أدنى 7 م²','A multi-use room for children with special needs: 0.50 m² per bed, minimum 7 m²'],['تطبق اشتراطات وحدات التمريض العامة (1.00 م حول السرير)','General nursing unit rules apply (1.00 m around the bed)']],
 eq:{c:[['سرير أطفال','Paediatric bed']],g:[['مقعد للأم','Chair for the mother'],['نظام نداء','Nurse call']]},gas:g(1,1)}),
RM({id:'pedd',d:'spec',n:['غرفة أطفال مزدوجة','Paediatric double room'],rf:'1.2.1',p:7,W:5.4,H:3.8,min:18,dim:3.2,fc:'pat',
 it:[bed(1,0,{l:1,b:1},.9,1.9),bed(3.5,0,{r:1,b:1},.9,1.9),{t:'zone',x:1.9,y:0,w:1.6,h:1.9,v:1.6},{t:'curtain',x:2.7,y:0,h:1.9},sink(4.75,3.35)],door:{w:'b',at:.1,s:1.2},
 fig:[f('iv',.55,.35),f('iv',4.85,.35),f('chair',1.45,2.35),f('nurse',2.7,2.45,0),f('chair',3.05,2.25)],
 rq:[['الغرفة المزدوجة لا تقل عن 18 م²','A double room of at least 18 m²'],['مسار حركة 1.20 م، و1.00 م بين جوانب الأسرة والحوائط','A 1.20 m path and 1.00 m between bed sides and walls'],['ستارة أو قاطوع بين الأسرة للخصوصية','A curtain or partition between beds for privacy']],
 eq:{c:[['سريرا أطفال','Two paediatric beds']],g:[['مقاعد للأمهات','Chairs for mothers']]},gas:g(1,1),gper:1}),
RM({id:'milk',d:'spec',n:['غرفة إعداد الرضعات','Infant feed preparation'],rf:'1.2.1',p:7,W:2.4,H:2.6,min:6,po:'d',fc:'clean',svc:1,
 it:[FU('counter',0,0,2.4,.6,{sink:[.2,.12]}),FU('autoclave',.9,.08,.5,.45,{on:1,l:['معقم','Steriliser']}),FU('fridge',1.8,.65,.6,.6,{l:['ثلاجة اللبن','Milk fridge']})],door:{w:'b',at:.15,s:.9},
 fig:[f('nurse',1,1,0,1)],
 rq:[['مكان لإعداد الرضعات به حوض ومكان للتطهير وثلاجة لحفظ اللبن، 6 م² على الأقل','A feed-preparation space with a basin, disinfection area and milk fridge, at least 6 m²'],['وحدة الولادة: غرفة 6 م² لإعداد اللبن الصناعي متصلة بعنبر المواليد، للإعداد والغسيل والتعقيم والتبريد والتدفئة والتخزين وتدريب الأمهات','Obstetric unit: a 6 m² formula room linked to the nursery, for preparing, washing, sterilising, cooling, warming, storage and teaching mothers'],['العناية المركزة للأطفال وحديثي الولادة: غرفة رضاعة وإعداد رضعات 4 م²','PICU and NICU: a 4 m² feeding and feed-preparation room']],
 eq:{c:[['حوض','Basin'],['ثلاجة لبن','Milk fridge'],['مكان للتطهير','Disinfection area']],g:[['جهاز تعقيم زجاجات','Bottle steriliser']]}}),
RM({id:'spneeds',d:'spec',n:['غرفة متعددة الاستخدام لذوي الاحتياجات الخاصة','Special-needs multi-use room'],rf:'1.2.1',p:7,W:2.8,H:2.6,min:7,po:'d',fc:'pat',
 it:[FU('mat',.2,.2,1.4,1),FU('table',1.9,1.1,.8,.8)],door:{w:'b',at:.1,s:1},ex:[{x:2.8,y:0,w:1.5,h:1.7,l:['دورة مياه','WC']}],fig:[f('ochair',2.3,.82),f('ochair',1.6,1.5),f('wc',3.35,.12)],
 rq:[['0.50 م² لكل سرير وبحد أدنى 7 م²','0.50 m² per bed, minimum 7 m²'],['قريبة من دورة مياه','Close to a WC']],
 eq:{c:[],g:[['مرتبة أنشطة','Activity mat'],['ترابيزة ومقاعد','Table and chairs']]}}),
RM({id:'nursery',d:'spec',n:['عنبر المواليد الأصحاء','Well-baby nursery'],rf:'1.2.2.1',p:7,W:2.4,H:2.6,min:6,per:2.5,fc:'pat',
 it:[FU('crib',.3,.3,.5,.8),FU('crib',1.15,.3,.5,.8),sink(1.85,.1),{t:'window',x:1.85,y:2.6,w:.8}],door:{w:'b',at:.1,s:1},
 fig:[f('nurse',1.8,1.45,-90)],
 rq:[['2.50 م² صافي لكل مولود بالعنبر','2.50 m² net per newborn'],['إذا كانت كل غرف الوحدة فردية تكفي غرفة لمولودين 6 م²','If all rooms in the unit are single, one room for two newborns of 6 m² is enough'],['نوافذ زجاجية لرؤية الأطفال من الخارج وبين العنابر','Glazed windows to see the babies from outside and between nurseries']],
 eq:{c:[['أسرة مواليد','Baby cots'],['نوافذ زجاجية','Viewing windows']],g:[['حوض غسيل أيدي','Handwash basin']]},gas:g(1,1),gper:1}),
RM({id:'obroom',d:'spec',n:['غرفة النفاس الفردية','Postnatal single room'],rf:'1.2.2',p:7,W:3.4,H:3.8,min:12,dim:3,fc:'pat',
 it:[bed(1.2,0,{l:1.2,r:1.2,b:1}),sink(.15,3.35)],door:{w:'b',at:1,s:1.2},ex:[{x:3.4,y:0,w:1.6,h:2.2,l:['حمام خاص','En-suite']}],
 fig:[f('cot',2.7,.35),f('nurse',.65,1.15,90),f('chair',2.8,2.55)],
 rq:[['الغرفة الفردية 12 م² والمزدوجة 18 م²','Single room 12 m², double room 18 m²'],['سهولة الاتصال بقسم الولادة والقيصرية وبالعناية المركزة لحديثي الولادة','Easy access to the delivery suite and the NICU']],
 eq:{c:[['سرير مريضة','Patient bed']],g:[['سرير مولود','Baby cot'],['مقعد مرافق','Companion chair']]},gas:g(1,1)}),
RM({id:'burnbath',d:'spec',n:['حمام معالجة الحروق','Burns treatment bathroom'],rf:'1.2.3',p:8,W:3,H:3.6,min:9,dim:2.7,fc:'iso',
 it:[{t:'tub',x:1.05,y:.25,w:.9,h:2},sink(2.4,3.15)],door:{w:'b',at:.1,s:1.2},
 fig:[f('hoist',1.5,1.25,90),f('nurse',.55,1.2,90,1),f('nurse',2.45,1.2,-90,1)],
 rq:[['حمام بكل وحدة حروق بخلاف حمامات الغرف، مجهز برافعة لإنزال المريض بمحفة إلى البانيو','A bathroom in every burns unit besides the room bathrooms, with a hoist to lower the patient on a stretcher into the bath'],['المساحة لا تقل عن 9 م² وأقل بعد 2.70 م','At least 9 m² and 2.70 m']],
 eq:{c:[['بانيو معالجة الحروق','Burns treatment bath'],['رافعة مريض','Patient hoist']],g:[['حوض غسيل أيدي','Handwash basin']]},gas:g(1,1)}),
RM({id:'burndress',d:'spec',n:['غرفة غيار ومعالجة الجلد (الحروق)','Burns dressing room'],rf:'1.2.3.1',p:8,W:3.2,H:3.8,min:12,dim:3,fc:'iso',
 it:[bed(1.1,.3,{},1,2.2),sink(2.6,3.35)],door:{w:'b',at:.1,s:1.2},ex:[{x:3.2,y:0,w:1.6,h:2.5,l:['مخزن معقم 4 م²','Sterile store 4 m²']},{x:3.2,y:2.5,w:1.6,h:1.9,l:['مخلفات 3 م²','Waste 3 m²']}],
 fig:[f('cart',2.5,.4),f('doctor',.6,1.4,90,1),f('nurse',2.6,1.5,-90,1),f('pendant',1.6,.15)],
 rq:[['غرفة غيار ومعالجة الجلد 12 م² وأقل بعد 3.00 م','A dressing and skin-treatment room of 12 m² and 3.00 m'],['مخزن معقم للأدوات والمستهلكات 4 م²','A sterile store for instruments and supplies of 4 m²'],['مخزن لأكياس المخلفات ملحق بالغرفة 3 م²','An attached store for waste bags of 3 m²']],
 eq:{c:[['سرير علاج','Treatment bed'],['مخزن معقم','Sterile store']],g:[['عربة غيار','Dressing trolley'],['كشاف','Examination light']]},gas:g(1,1)}),
RM({id:'family',d:'spec',n:['غرفة لقاء الأسرة (الأورام)','Family meeting room (oncology)'],rf:'1.2.4',p:8,W:3,H:2.8,min:8,dim:2.7,fc:'none',
 it:[FU('table',1,.62,1,1)],door:{w:'b',at:2,s:.95},
 fig:[f('ochair',1.5,.35),f('ochair',2.27,1.12),f('ochair',.73,1.12),f('ochair',1.5,1.88),f('doctor',2.27,1.12,-90,1),f('vis',.73,1.12,90),f('vis',1.5,1.88,0),f('screen',2.98,.7,90)],
 rq:[['غرفة للاجتماع وتوعية المرضى وذويهم 8 م² وأقل بعد 2.70 م','A room for meeting and counselling patients and families, 8 m² and 2.70 m']],
 eq:{c:[],g:[['ترابيزة اجتماعات','Meeting table'],['شاشة عرض','Display screen']]}}),
RM({id:'seclusion',d:'spec',n:['غرفة التهدئة (الطب النفسي)','Seclusion room (psychiatry)'],rf:'1.2.6',p:9,W:3.8,H:4,min:15,ht:2.7,fc:'pat',
 it:[FU('bunk',1.4,.9,1,2.1,{l:['سرير مثبت','Fixed bed']}),{t:'window',x:3.05,y:4,w:.6}],door:{w:'b',at:.8,s:1.2,out:1},
 rq:[['المساحة لا تقل عن 15 م²','At least 15 m²'],['الارتفاع الصافي لا يقل عن 2.70 م','Clear height at least 2.70 m'],['أعلى درجات الحماية: تشطيبات ومفروشات وأبواب ونوافذ لا تسمح بإيذاء النفس أو الغير','Highest protection: finishes, furniture, doors and windows that prevent harm to self or others'],['غرفة معيشة وطعام 1.50 م² لكل مريض وبحد أدنى 10 م²','A day and dining room of 1.50 m² per patient, minimum 10 m²'],['قسم للعلاج بالصدمات الكهربائية طبقا للجزء الثاني','An ECT suite per Part 2']],
 eq:{c:[['سرير مثبت بالأرضية','Floor-fixed bed']],g:[['نافذة مراقبة','Observation window']]}}),
RM({id:'dayroom',d:'spec',n:['غرفة المعيشة (النفسية والمسنين)','Day room (psychiatry, geriatrics)'],rf:'1.2.9',p:10,W:3.4,H:3,min:10,fc:'wait',
 it:[FU('sofa',.1,.1,2,.8),FU('table',.7,1.3,1,.6)],door:{w:'b',at:2.3,s:1},
 fig:[f('pt',.6,.55,180),f('pt',1.6,.55,180),f('ochair',2,1.6),f('ochair',1.2,2.2),f('pt',2,1.6,-90)],
 rq:[['1.50 م² لكل مريض وبحد أدنى 10 م²','1.50 m² per patient, minimum 10 m²'],['في الطب النفسي تكون غرفة معيشة وطعام','In psychiatry it is a day and dining room']],
 eq:{c:[],g:[['كنب','Sofa'],['ترابيزة ومقاعد','Table and chairs']]}}),
RM({id:'pulmproc',d:'spec',n:['غرفة التدخلات الصغرى (الصدرية)','Minor procedure room (pulmonology)'],rf:'1.2.7',p:10,W:3.4,H:3.8,min:12,dim:3,fc:'ex',
 it:[bed(1.2,.3,{},1,2.2),sink(.15,3.35),FU('shelf',4.9,0,.5,2),FU('shelf',3.5,0,1.4,.45),FU('bins',4.55,2.1,.8,.45,{l:['حاويات نفايات','Waste bins']})],door:{w:'b',at:2.1,s:1.2},ex:[{x:3.4,y:0,w:2,h:2,l:['مخزن معقم 4 م²','Sterile store 4 m²']},{x:3.4,y:2,w:2,h:1.5,l:['مخزن نفايات 3 م²','Waste store 3 m²']}],
 fig:[f('doctor',.65,1.3,90,1),f('nurse',2.75,1.5,-90,1),f('cart',2.6,.4),f('monitor',.25,.05)],
 rq:[['حجرة للتدخلات الطبية الصغرى (مثل البزل البلوري) 12 م² وأقل بعد 3.00 م بالغازات الطبية','A minor-procedure room (e.g. pleural tap) of 12 m² and 3.00 m with medical gases'],['ضغط هواء موجب ومطابقة لاشتراطات مكافحة العدوى','Positive pressure, meeting infection-control rules'],['حوض غسيل أيدي ملحق','An attached handwash basin'],['مخرج أكسجين ومخرج شفط بجوار كل سرير بالوحدة، وغرفتا عزل سالب على الأقل','Oxygen and vacuum at every bed in the unit, and at least two negative isolation rooms'],['مخزن معقم 4 م² ومخزن مخلفات 3 م²','A sterile store of 4 m² and a waste store of 3 m²']],
 eq:{c:[['حوض غسيل أيدي','Handwash basin'],['غازات طبية','Medical gases']],g:[['عربة أدوات','Instrument trolley'],['جهاز مراقبة','Patient monitor']]},gas:[['o2','✓'],['vac','✓']],gcode:1}),
RM({id:'neuro',d:'spec',n:['غرفة جراحات المخ والأعصاب','Neurosurgery patient room'],rf:'1.2.8',p:10,W:3,H:3.6,min:10,dim:3,fc:'pat',
 it:[bed(1,0,{l:1,r:1,b:1}),sink(2.45,3.2)],door:{w:'b',at:.1,s:1.2},
 fig:[f('monitor',1.95,.05),f('iv',.55,.35),f('nurse',2.45,1.25,-90)],
 rq:[['لا يزيد عدد الأسرة عن 12 سرير لكل محطة تمريض','No more than 12 beds per nurse station'],['كل الأسرة مجهزة كرعاية متوسطة بمخارج غازات وأجهزة مراقبة','Every bed equipped for intermediate care, with gas outlets and monitors'],['تطبق اشتراطات وحدات التمريض العامة','General nursing unit rules apply']],
 eq:{c:[['مخارج غازات','Gas outlets'],['جهاز مراقبة','Patient monitor']],g:[['حامل محاليل','IV pole']]},gas:[['o2','✓'],['vac','✓']],gcode:1}),
RM({id:'geri',d:'spec',n:['غرفة مسنين فردية','Geriatric single room'],rf:'1.2.9',p:10,W:3.4,H:3.8,min:12,dim:3,fc:'pat',
 it:[bed(1.2,0,{l:1.2,r:1.2,b:1}),sink(.15,3.35),FU('sofa',2.45,3.2,.9,.6)],door:{w:'b',at:1,s:1.2},ex:[{x:3.4,y:0,w:2.3,h:2.3,l:['حمام 5.2 م²','Bathroom 5.2 m²']}],
 fig:[f('nurse',.65,1.15,90),f('locker',2.35,.05)],
 rq:[['الغرفة الفردية 12 م² غير شاملة الحمام وبهو المدخل','Single room 12 m², excluding bathroom and entry'],['الغرفة المشتركة سريران بحد أقصى و9 م² لكل فرد','Shared rooms of at most two beds, 9 m² per person'],['تسمح الغرفة الفردية بإقامة قريب للمريض','The single room allows a relative to stay'],['حمام واحد على الأقل لذوي الاحتياجات الخاصة بالوحدة','At least one accessible bathroom in the unit']],
 eq:{c:[['سرير','Bed']],g:[['كنبة سرير للمرافق','Sofa bed for a relative']]},gas:g(1,1)}),
RM({id:'dcs',d:'spec',n:['غرفة إقامة اليوم الواحد','Day-care single room'],rf:'1.2.10.3',p:12,W:3,H:3.6,min:10,dim:3,fc:'pat',
 it:[bed(1,0,{l:1,r:1,b:1}),sink(2.45,3.2)],door:{w:'b',at:.1,s:1.2},
 fig:[f('iv',.55,.35),f('locker',2.1,.05),f('nurse',2.45,1.25,-90),f('chair',2.45,2.25)],
 rq:[['الغرفة الفردية 10 م² وأقل بعد 3.00 م','Single room 10 m² and 3.00 m'],['الغرفة المشتركة 8 م² لكل مريض وعرضها 3.20 م، ومسار 1.20 م و1.00 م بين الأسرة والحوائط','Shared rooms: 8 m² per patient, 3.20 m wide, with a 1.20 m path and 1.00 m from beds to walls'],['كبائن تغيير ملابس للجنسين لا يقل أي بعد بها عن 1.40 م','Changing cubicles for both sexes, no side below 1.40 m'],['محطة تحكم 6 م²، ومكتب تسجيل وخزينة 7 م² (2.20 م)، ومدير القسم 6 م² (2.40 م)','A control station of 6 m², a registration and cashier office of 7 m² (2.20 m) and a manager’s room of 6 m² (2.40 m)']],
 eq:{c:[['سرير أو ترولي','Bed or trolley'],['دولاب متعلقات','Belongings locker']],g:[['حامل محاليل','IV pole']]},gas:g(1,1)}),
/* 1.3 special care units */
RM({id:'picu',d:'icu',n:['سرير العناية المركزة للأطفال','PICU bed space'],rf:'1.3.2',p:14,W:4.2,H:3.8,min:12,dim:3.5,dx:['+ 0.60 م بين الأسرة للمرافق','+ 0.60 m between beds for the companion'],dimL:1,fc:'icu',
 it:[bed(1.5,0,{l:1.5,r:1.7,b:1.2}),{t:'recl',x:3.25,y:.25,w:.75,h:1.7,p:0},sink(3.65,3.4)],door:{w:'b',at:.1,s:1.4},
 fig:[f('vent',.15,.15),f('pendant',1.05,.4),f('monitor',2.55,.05),f('nurse',.8,1.5,90)],
 rq:[['تطبق اشتراطات العناية المركزة (12 م² لكل سرير، عرض 3.50 م)','ICU rules apply (12 m² per bed, 3.50 m wide)'],['مساحة إضافية بجوار كل سرير للمرافق بإضافة 0.60 م بين الأسرة','Extra space for a companion at each bed: an added 0.60 m between beds'],['غرفة للرضاعة وإعداد الرضعات بدولاب ألبان وحوض 4 م²','A feeding and feed-preparation room with a milk cupboard and basin, 4 m²']],
 eq:{c:[['مقعد مرافق','Companion chair']],g:[['وحدة تعليق سقفية','Ceiling pendant'],['جهاز تنفس صناعي','Ventilator']]},gas:g(4,4,2)}),
RM({id:'nicus',d:'icu',n:['غرفة حضانة فردية (NICU)','NICU single room'],rf:'1.3.3.2',p:14,W:3.2,H:3.2,min:10,fc:'nicu',
 it:[FU('incub',.8,.8,.6,1,{c:{l:.8,t:.8,r:.8,b:.8}}),{t:'recl',x:2.3,y:.25,w:.75,h:1.7,p:0},sink(2.6,2.75)],door:{w:'b',at:.1,s:1.2},
 fig:[f('monitor',1.6,.05),f('nurse',.42,1.3,90)],
 rq:[['الأبعاد الدنيا الاسمية للحضانة 0.40 × 0.80 م','Nominal minimum incubator size 0.40 × 0.80 m'],['الغرفة الفردية لا تقل عن 10 م²','A single room of at least 10 m²'],['0.80 م بين الحضانة والحوائط','0.80 m between the incubator and the walls'],['غرفة عزل سالب واحدة على الأقل بكل وحدة 10 م²','At least one negative isolation room per unit, 10 m²'],['سهولة الاتصال بقسم الولادة','Easy access to the delivery suite']],
 eq:{c:[['حضانة','Incubator']],g:[['مقعد للأم','Chair for the mother'],['جهاز مراقبة','Monitor']]},gas:g(3,3,3)}),
RM({id:'nicuo',d:'icu',n:['عنبر حضانات مشترك (NICU)','NICU open bay'],rf:'1.3.3.2',p:15,W:4.1,H:4.4,min:18,per:9,fc:'nicu',
 it:[FU('incub',.8,.8,.5,.9,{c:{l:.8,t:.8,b:.8}}),FU('incub',2.8,.8,.5,.9,{c:{r:.8,t:.8,b:.8}}),{t:'zone',x:1.3,y:.8,w:1.5,h:.9,v:1.5},{t:'zone',x:0,y:2.5,w:4.1,h:1.5,v:1.5},sink(3.5,3.98)],door:{w:'b',at:.1,s:1.2},
 fig:[f('monitor',.75,.05),f('monitor',2.75,.05),f('nurse',2.05,1.25,0)],
 rq:[['9 م² لكل حضانة في الفراغ المشترك غير شاملة الردهات والخدمات','9 m² per incubator in an open bay, excluding ante-rooms and services'],['0.80 م بين الحضانة والحوائط و1.50 م بين الحضانات','0.80 m from incubators to walls and 1.50 m between incubators'],['الممر الرئيسي بين الحضانات لا يقل عن 1.50 م','A main aisle of at least 1.50 m'],['غرفة لغسيل وتطهير الحضانات 4 م²','A 4 m² incubator washing and disinfection room']],
 eq:{c:[['حضانات','Incubators']],g:[['أجهزة مراقبة','Monitors']]},gas:g(3,3,3),gper:1}),
RM({id:'imcu',d:'icu',n:['غرفة العناية المتوسطة','Intermediate care room'],rf:'1.3.4.1',p:15,W:3,H:3.6,min:10,dim:3,fc:'icu',
 it:[bed(1,0,{l:1,r:1,b:1}),sink(2.45,3.2)],door:{w:'b',at:.1,s:1.2},
 fig:[f('monitor',1.95,.05),f('iv',.55,.35),f('nurse',2.45,1.25,-90)],
 rq:[['الغرفة الفردية 10 م² وعرضها 3.00 م','Single room 10 m², 3.00 m wide'],['الغرفة المشتركة 9 م² لكل فرد وعرضها 3.20 م','Shared rooms 9 m² per person, 3.20 m wide']],
 eq:{c:[],g:[['جهاز مراقبة','Patient monitor'],['حامل محاليل','IV pole']]},gas:g(2,2,1)}),
RM({id:'bmt',d:'icu',n:['غرفة عزل موجب (زرع النخاع)','BMT positive-pressure room'],rf:'1.3.5.2',p:16,W:3.6,H:4,min:14,fc:'iso',
 it:[bed(.45,.6,{},1,2.2),{t:'window',x:0,y:1.7,w:.8,v:1}],door:{w:'l',at:2.95,s:1},ex:[{x:-2,y:1.1,w:2,h:2.9,l:['ردهة عازلة','Airlock']},{x:3.6,y:0,w:1.7,h:2.2,l:['حمام','Bathroom']}],
 fig:[f('nurse',-.6,1.7,90),f('chair',2.6,.4),f('monitor',1.6,.05),f('hatch',0,2.45)],
 rq:[['غرفة فردية 14 م² بخلاف البهو والردهة والحمام','A single room of 14 m² excluding the airlock, ante-room and bathroom'],['عند التعامل من البهو العازل: السرير بجوار الحائط الفاصل ونافذة ثابتة 0.80 × 0.80 م بفتحة مناولة','When care is given from the airlock: the bed beside the partition and a fixed 0.80 × 0.80 m window with a pass-through hatch'],['ردهة لا تسمح بفتح بابيها في نفس الوقت، مع فتح طوارئ','An airlock whose two doors cannot open together, with emergency release'],['لا أحواض في الغرف أو الردهات أو الممرات، ولا ستائر داخل الغرفة','No sinks in rooms, airlocks or corridors, and no curtains inside the room'],['زرع نخاع الأطفال: 16 م² وسرير للمرافق','Paediatric BMT: 16 m² with a companion bed'],['غرفة معيشة مشتركة بهواء HEPA: 2 م² لكل مريض وبحد أدنى 12 م² (3.00 م)','A shared HEPA day room: 2 m² per patient, minimum 12 m² (3.00 m)']],
 eq:{c:[['نافذة مراقبة بفتحة مناولة','Observation window with pass-through'],['حمام','Bathroom']],g:[['جهاز مراقبة','Monitor']]},gas:g(2,2,1)}),
RM({id:'bmharv',d:'icu',n:['غرفة التبرع وفصل النخاع','Bone-marrow harvest room'],rf:'1.3.5.5',p:17,W:3,H:3.6,min:9,per:7.5,fc:'ex',
 it:[bed(1,.2,{},1,2.2),sink(2.45,3.15)],door:{w:'b',at:.1,s:1.2},
 fig:[f('doctor',.55,1.3,90,1),f('nurse',2.5,1.3,-90,1),f('monitor',2.1,.05)],
 rq:[['9 م² على الأقل، و7.50 م² لكل سرير متبرع','At least 9 m², and 7.50 m² per donor bed'],['حوض غسيل أيدي','A handwash basin'],['غرفة تحضير المريض والمرافق 4 م² بحمام وحركة في اتجاه واحد','A patient and companion prep room of 4 m² with a bathroom and one-way flow']],
 eq:{c:[['سرير متبرع','Donor bed'],['حوض غسيل أيدي','Handwash basin']],g:[['جهاز فصل خلايا','Cell separator']]},gas:g(1,1)}),
RM({id:'bmproc',d:'icu',n:['غرفة معالجة النخاع','Marrow processing room'],rf:'1.3.5.6',p:17,W:3,H:3.1,min:9,dim:2.7,fc:'lab',
 it:[FU('bsc',0,0,1.2,.75),FU('bench',1.3,0,1.7,.6),FU('fridge',2.45,2.5,.55,.55)],door:{w:'b',at:.1,s:1.1},
 fig:[f('tech',.6,1.1,0,1),f('centri',2.1,.3)],
 rq:[['9 م² على الأقل وأقل بعد 2.70 م','At least 9 m² and 2.70 m'],['يجوز دمجها مع غرفة الأوعية المجمدة في غرفة 16 م² (3.00 م)','May be combined with the cryo-storage room in one 16 m² room (3.00 m)']],
 eq:{c:[],g:[['كابينة سلامة حيوية','Biosafety cabinet'],['جهاز طرد مركزي','Centrifuge'],['ثلاجة','Refrigerator']]}}),
RM({id:'cryo',d:'icu',n:['غرفة الأوعية المجمدة لحفظ النخاع','Marrow cryo-storage room'],rf:'1.3.5.7',p:18,W:3.2,H:3.8,min:12,fc:'lab',
 it:[FU('tank',.2,.2,.7,.7),FU('tank',1.2,.2,.7,.7),FU('tank',2.3,.2,.7,.7),FU('tank',2.3,1.2,.7,.7),FU('shelf',0,1.2,.5,1.4)],door:{w:'b',at:1.6,s:1.4},
 fig:[f('o2mon',.3,.15),f('tech',1.3,1.6,0,1)],
 rq:[['12 م² على الأقل','At least 12 m²'],['باب يسمح بدخول وحدات النيتروجين السائل، ومراعاة وزنها الإنشائي','A door wide enough for liquid-nitrogen units, allowing for their structural load'],['أو غرفة واحدة مع معالجة النخاع 16 م² وأقل بعد 3.00 م','Or one room with marrow processing, 16 m² and 3.00 m']],
 eq:{c:[['خزانات نيتروجين سائل','Liquid-nitrogen tanks']],g:[['تهوية وحساس أكسجين','Ventilation and oxygen sensor']]}}),
RM({id:'isowait',d:'icu',n:['انتظار طوارئ العزل','Isolation emergency waiting'],rf:'1.3.6.6',p:20,W:3,H:3,min:9,fc:'wait',
 it:[],door:{w:'b',at:.1,s:1},ex:[{x:3,y:0,w:1.5,h:1.5,l:['دورة مياه رجال','WC (men)']},{x:3,y:1.5,w:1.5,h:1.5,l:['دورة مياه سيدات (مهيأة)','WC (women, accessible)']}],
 fig:[f('chair',.3,.25),f('chair',1.27,.25),f('chair',2.24,.25),f('pt',.53,.55,180),f('pt',2.47,.55,180),f('wc',3.55,.1),f('wc',3.55,1.6)],
 rq:[['مكان منفصل عند مدخل وحدة العزل للمرضى المشتبه فيهم، بحد أدنى 3 مقاعد و3 م² لكل مقعد','A separate space at the isolation-unit entrance for suspected patients: at least 3 seats, 3 m² per seat'],['دورات مياه للجنسين، واحدة منها لذوي الاحتياجات الخاصة','WCs for both sexes, one of them accessible'],['غرفة كشف 8 م² طبقا لغرف العيادات','An exam room of 8 m² as in outpatients']],
 eq:{c:[['3 مقاعد على الأقل','At least 3 seats']],g:[]}})
];
ROOMS.push(...ROOMS3);

/* ---- Templates for offices, labs, stores and waiting spaces (Bab 2 to 4) ---- */
/* Office: desk with its user facing the screen, a cabinet, door at the bottom left. */
const OFF=o=>{const {add=[],addf=[],who='doctor',...r}=o,{W,H}=r,dw=Math.min(1.4,W-1.1),cx=W-.1-dw/2;
 return RM(Object.assign({fc:'none',svc:1,it:[DK(W-dw-.1,.1,dw,.7),FU('cab',0,.1,.45,Math.min(1.4,H-1.3)),...add],door:{w:'b',at:.55,s:.95},
  fig:[f('pc',cx,.42,0),f('ochair',cx,1.15),f(who,cx,1.15,0,1),...addf]},r))};
/* Lab: bench along the top wall (with sink), optional biosafety cabinet, side bench in deeper rooms. */
const LABG=o=>{const {bsc=0,cen=1,mic=1,side,add=[],addf=[],...r}=o,{W,H}=r,tw=bsc?W-1.3:W,sd=side??H>=3.2;
 return RM(Object.assign({fc:'lab',it:[FU('bench',0,0,tw,.7,{sink:[.12,.15]}),...(bsc?[FU('bsc',W-1.25,0,1.2,.75)]:[]),...(sd?[FU('bench',0,.7,.7,H-2.1)]:[]),...add],
  door:{w:'b',at:W-1.2,s:1.1},
  fig:[cen&&tw>1.4&&f('centri',tw-.4,.35),mic&&(tw-(cen?.65:.15))-.65>.5&&f('micro',(.65+tw-(cen?.65:.15))/2,.33),f('tech',1.35,1.05,0,1),bsc&&f('tech',W-.65,1.12,0,1),...addf].filter(Boolean)},r))};
/* Store: shelving on both side walls and the back wall. */
const STO=o=>{const {dw=.95,out=0,add=[],addf=[],...r}=o,{W,H}=r;
 return RM(Object.assign({fc:'store',svc:1,it:[FU('shelf',0,0,.5,H),FU('shelf',W-.5,0,.5,H),FU('shelf',.5,0,W-1,.5),...add],door:{w:'b',at:(W-dw)/2,s:dw,out},fig:addf},r))};
/* Waiting: a row of seats along the back wall with visitors. */
const WAITR=o=>{const {seats=3,add=[],addf=[],...r}=o,{W}=r,gap=W/seats,fg=[];
 for(let q=0;q<seats;q++){const x=gap*q+gap/2;fg.push(f('chair',x-.23,.2));if(q%2===0)fg.push(f('vis',x,.55,180))}
 return RM(Object.assign({fc:'wait',it:add,door:{w:'b',at:.1,s:1},fig:[...fg,...addf]},r))};

const ROOMS4=[
/* ===== 2.1 Outpatients ===== */
RM({id:'vitals',d:'opd',n:['غرفة المؤشرات الحيوية','Vital signs room'],rf:'2.1.2.1',p:23,W:2.5,H:2.4,min:6,dim:2.4,fc:'ex',
 it:[DK(1.3,.1,1.1,.6)],door:{w:'b',at:.1,s:1.1},
 fig:[f('pc',1.68,.38,0),f('monitor',1.98,.2),f('ochair',1.68,1.05),f('nurse',1.68,1.05,0,1),f('chair',.2,.25),f('pt',.45,.6,90)],
 rq:[['المساحة لا تقل عن 6 م² في حالة وجودها','At least 6 m² where provided'],['أقل بعد 2.40 م','Smallest side 2.40 m']],
 eq:{c:[['مكتب','Desk']],g:[['جهاز ضغط ونبض','BP and pulse monitor'],['ميزان','Scale']]}}),
RM({id:'physmed',d:'opd',n:['عيادة الطب الطبيعي والروماتيزم','Physical medicine and rheumatology clinic'],rf:'2.1.2.1',p:24,W:3.4,H:3.6,min:12,dim:3,fc:'ex',
 it:[couch(.2,.3,{r:.8,b:.8}),DK(2.2,.1,1.1,.6),sink(2.9,2)],door:{w:'b',at:1.8,s:1.1},
 fig:[f('pc',2.75,.38,0),f('ochair',2.75,1.05),f('doctor',2.75,1.05,0,1)],
 rq:[['المساحة لا تقل عن 12 م² وأقل بعد 3.00 م','At least 12 m² and 3.00 m'],['حيز 0.80 م على يمين منضدة الكشف وعند نهايتها','0.80 m beside and at the foot of the couch']],
 eq:{c:[['منضدة كشف','Examination couch'],['حوض غسيل أيدي','Handwash basin']],g:[['مكتب وحاسب','Desk and computer']]}}),
RM({id:'bloodsamp',d:'opd',n:['مكان سحب عينات الدم','Blood sampling bay'],rf:'2.1.2.3',p:25,W:2,H:2,min:4,dim:1.6,fc:'ex',
 it:[FU('table',.1,.1,.8,.5,{l:['منضدة أدوات','Instrument table']}),FU('chairD',1.25,.15,.6,.9)],door:{w:'b',at:1,s:.9},
 fig:[f('pt',1.55,.62,180),f('ochair',.6,1.05),f('nurse',.6,1.05,90,1)],
 rq:[['منضدة للأدوات الطبية ومقعد للمريض وآخر للطبيب','An instrument table, a patient chair and a chair for the clinician'],['المساحة لا تقل عن 4 م² وأقل بعد 1.60 م','At least 4 m² and 1.60 m']],
 eq:{c:[['مقعد سحب دم','Phlebotomy chair']],g:[['منضدة أدوات','Instrument table']]}}),
LABG({id:'sampprep',d:'opd',n:['معمل إعداد العينات','Sample preparation lab'],rf:'2.1.2.3',p:25,W:2.4,H:2.6,ex:[{x:2.4,y:0,w:2,h:2,l:['مخزن مستهلكات 4 م²','Consumables store 4 m²']}],add:[FU('shelf',3.9,0,.5,2),FU('shelf',2.5,0,1.4,.45)],min:6,po:'d',mic:0,
 rq:[['معمل صغير 6 م² على الأقل به كونتر عمل وحوض غسيل أيدي','A small lab of at least 6 m² with a work counter and handwash basin'],['مخزن مستهلكات 4 م² على الأقل','A consumables store of at least 4 m²']],
 eq:{c:[['كونتر عمل','Work counter'],['حوض','Sink']],g:[['جهاز طرد مركزي','Centrifuge']]}}),
/* ===== 2.2 Emergency ===== */
LABG({id:'erlab',d:'er',n:['معمل الطوارئ','Emergency stat lab'],rf:'2.2.2.9',p:29,W:2.8,H:3.6,min:10,dim:2.7,
 add:[FU('fridge',2.2,1.2,.6,.6)],
 rq:[['في حالة توفيره لا تقل مساحته عن 10 م² وأقل بعد 2.70 م','Where provided, at least 10 m² and 2.70 m']],
 eq:{c:[['بنش معمل وحوض','Lab bench and sink']],g:[['جهاز طرد مركزي','Centrifuge'],['ميكروسكوب','Microscope'],['ثلاجة','Refrigerator']]}}),
/* ===== 2.3 Operating ===== */
RM({id:'preop',d:'or',n:['منطقة انتظار المرضى قبل العمليات','Pre-operative holding'],rf:'2.3.2.6',p:32,W:5.3,H:3.8,min:15,per:7.5,fc:'icu',
 it:[bed(.9,.3,{l:.9,b:.6}),bed(3.4,.3,{r:.9,b:.6}),{t:'zone',x:1.9,y:.3,w:1.5,h:2.2,v:1.5},{t:'curtain',x:2.65,y:.3,h:2.2}],door:{w:'b',at:2.05,s:1.2},
 fig:[f('iv',.45,.35),f('iv',4.85,.35),f('monitor',2.1,.05),f('monitor',3.2,.05),f('nurse',1.25,3.15,0)],
 rq:[['7.50 م² لكل مريض بخلاف ممرات الحركة','7.50 m² per patient, excluding circulation'],['1.50 م بين الأسرة، و0.90 م من أي حائط، و0.60 م عند أرجل المريض','1.50 m between beds, 0.90 m from any wall, 0.60 m at the foot'],['يجوز دمجها مع الإفاقة أو تحضير عمليات اليوم الواحد','May be combined with recovery or day-surgery prep']],
 eq:{c:[['أسرة أو تروليات','Beds or trolleys'],['ستائر فاصلة','Cubicle curtains']],g:[['جهاز مراقبة','Patient monitor']]},gas:g(1,1)}),
RM({id:'anesw',d:'or',n:['غرفة عمل طاقم التخدير','Anaesthesia workroom'],rf:'2.3.2.9',p:33,W:2.8,H:3,min:8,dim:2.4,fc:'clean',svc:1,
 it:[FU('counter',0,0,2.3,.6,{sink:[.2,.1]}),FU('shelf',2.3,0,.5,2.2)],door:{w:'b',at:.2,s:.95},
 fig:[f('tech',1.2,.95,0,1),f('anes',1.35,1.5)],
 rq:[['مكان لحفظ مستلزمات التخدير','Storage for anaesthetic supplies'],['المساحة لا تقل عن 8 م² وأقل بعد 2.40 م','At least 8 m² and 2.40 m']],
 eq:{c:[['أرفف ودواليب','Shelving and cabinets'],['كونتر وحوض','Counter and sink']],g:[['جهاز تخدير احتياطي','Spare anaesthesia machine']]}}),
LABG({id:'frozen',d:'or',n:['معمل العمليات والمقطع المجمد','OR and frozen-section lab'],rf:'2.3.2.10',p:33,W:2.4,H:2.6,min:6,dim:2,cen:0,
 add:[{t:'furn',k:'cryo',x:0,y:.9,w:.6,h:.7,l:['جهاز تقطيع مجمد','Cryostat']}],
 rq:[['مطلوب إذا زادت غرف العمليات عن 3','Required where the suite has more than 3 ORs'],['المساحة لا تقل عن 6 م² وأقل ضلع 2.00 م','At least 6 m², no side under 2.00 m'],['يقع في المنطقة نصف المحظورة','Located in the semi-restricted zone']],
 eq:{c:[['بنش وحوض','Bench and sink']],g:[['جهاز تقطيع مجمد (كرايوستات)','Cryostat'],['ميكروسكوب','Microscope']]}}),
RM({id:'orctrl',d:'or',n:['محطة التحكم في الدخول','Control station'],rf:'2.3.1',p:31,W:2.4,H:1.8,min:4,fc:'corr',
 it:[FU('cab',0,0,1.4,.42),FU('counter',0,1.25,2.4,.55)],door:{w:'b',at:0,s:2.4,o:1,l:['مفتوحة على المدخل','Open to the entrance']},
 fig:[f('ochair',1.2,.85),f('nurse',1.2,.85,180,1),f('pc',1.2,1.5,180)],
 rq:[['محطات تحكم تراقب كل نقاط الدخول إلى المنطقة نصف المحظورة، لا تقل كل منها عن 4 م²','Control stations watching every entry to the semi-restricted zone, each at least 4 m²'],['يمكن دمج مكان كتابة التقارير معها','The report-writing space may be combined with it']],
 eq:{c:[['كونتر','Counter']],g:[['حاسب ونظام اتصال','Computer and intercom']]}}),
/* ===== 2.5.1 Diagnostic imaging ===== */
RM({id:'prf',d:'rad',n:['غرفة العلاج بالتردد الحراري والميكروويف','Pulsed radiofrequency / microwave room'],rf:'2.5.1.13',p:41,W:4,H:4,min:12,dim:4,fc:'ex',
 it:[couch(1.6,.6,{l:.8,r:.8,b:.8}),sink(3.4,3.5)],door:{w:'b',at:.15,s:1.2},
 fig:[f('us',.35,.2),f('doctor',1.2,1.6,90,1),f('nurse',2.75,1.6,-90,1),f('monitor',2.6,.05),f('cart',3.2,.5)],
 rq:[['المساحة لا تقل عن 12 م² وأقل بعد 4.00 م','At least 12 m² and 4.00 m'],['فراغ تحضير وإفاقة مجاور مزود بالغازات، 6 م² لكل سرير وبحد أدنى 7.50 م²','An adjacent prep and recovery space with medical gases, 6 m² per bed, minimum 7.50 m²']],
 eq:{c:[['منضدة إجراءات','Procedure couch'],['حوض','Sink']],g:[['جهاز تردد حراري/ميكروويف','RF / microwave generator'],['جهاز موجات صوتية','Ultrasound unit']]},gas:g(1,1)}),
RM({id:'pacs',d:'rad',n:['غرفة أرشفة الصور (PACS)','PACS room'],rf:'2.5.1.14',p:42,W:2.4,H:2.6,min:6,dim:2,fc:'none',svc:1,
 it:[FU('rack',.1,.1,.6,.9),FU('rack',.8,.1,.6,.9),DK(1.75,.9,.6,1)],door:{w:'b',at:.1,s:.9},
 fig:[f('pc',2.05,1.4,90),f('ochair',1.4,1.4),f('tech',1.4,1.4,90,1)],
 rq:[['المساحة لا تقل عن 6 م² وأقل بعد 2.00 م، وتتناسب مع عدد الأجهزة المحملة على النظام','At least 6 m² and 2.00 m, sized to the number of linked modalities']],
 eq:{c:[['دواليب خوادم','Server racks']],g:[['تكييف دقيق','Precision cooling'],['UPS','UPS']]}}),
RM({id:'report',d:'rad',n:['غرفة قراءة الأفلام وكتابة التقارير','Viewing and reporting room'],rf:'2.5.1.15',p:42,W:3,H:3.2,min:9,dim:2.7,fc:'none',
 it:[DK(0,0,3,.7,{l:['محطات القراءة','Reading stations']})],door:{w:'b',at:1.9,s:1},
 fig:[f('pc',.8,.32,0),f('ochair',.8,1.05),f('doctor',.8,1.05,0,1),f('pc',2.2,.32,0),f('ochair',2.2,1.05),f('doctor',2.2,1.05,0,1)],
 rq:[['المساحة لا تقل عن 9 م² وأقل بعد 2.70 م','At least 9 m² and 2.70 m'],['وحدة قراءة لكل وحدة تصوير رئيسية','One reading station per main imaging unit'],['إضاءة خافتة قابلة للتحكم','Dimmable lighting']],
 eq:{c:[['مكاتب قراءة','Reading desks']],g:[['شاشات تشخيصية','Diagnostic monitors']]}}),
/* ===== 2.5.2 Nuclear medicine ===== */
WAITR({id:'uptake',d:'nm',n:['استراحة المرضى بعد الحقن','Post-injection patient lounge'],rf:'2.5.2.4',p:44,W:2.6,H:2.4,ex:[{x:2.6,y:0,w:1.5,h:1.7,l:['دورة مياه للمحقونين','WC for injected patients']}],addf:[f('wc',3.15,.12)],min:6,seats:3,
 rq:[['المساحة لا تقل عن 6 م² بمقعد واحد على الأقل لكل غرفة حقن','At least 6 m², one seat or more per injection room'],['منفصلة عن صالة انتظار القسم','Separate from the department’s main waiting area'],['حوائط معزولة إشعاعيا','Radiation-shielded walls']],
 eq:{c:[['مقاعد','Seats']],g:[['دورة مياه مخصصة للمحقونين','A dedicated WC for injected patients']]}}),
STO({id:'nmwaste',d:'nm',n:['مخزن المواد المشعة المستخدمة','Radioactive waste store'],rf:'2.5.2.4',p:44,W:2,H:2.1,min:4,fc:'rad',
 add:[{t:'furn',k:'steel',x:.6,y:.55,w:.8,h:.5,l:['حاوية رصاص','Lead bin']}],
 rq:[['يلحق بالمعمل الساخن إذا زادت غرف الأشعة عن غرفتين','Attached to the hot lab where there are more than two imaging rooms'],['المساحة لا تقل عن 4 م² مع تدعيم إنشائي لأحمال بلوكات الرصاص','At least 4 m², structure designed for lead-block loads']],
 eq:{c:[['أرفف رصاص','Lead-lined shelving']],g:[['حاويات مدرعة','Shielded containers']]}}),
/* ===== 2.5.3 Radiotherapy ===== */
RM({id:'rtplan',d:'rt',n:['غرفة تخطيط العلاج','Treatment planning room'],rf:'2.5.3.2',p:46,W:3.4,H:3.6,min:12,dim:3,fc:'none',
 it:[DK(0,0,3.4,.7,{l:['محطات التخطيط','Planning workstations']}),FU('table',.9,2,1.2,.8)],door:{w:'b',at:2.25,s:1},
 fig:[f('pc',.9,.32,0),f('ochair',.9,1.05),f('doctor',.9,1.05,0,1),f('pc',2.5,.32,0),f('ochair',2.5,1.05),f('tech',2.5,1.05,0,1),f('ochair',.6,2.4),f('ochair',2.4,2.4)],
 rq:[['غرفة لكل 4 غرف معجل خطي على الأقل','At least one room for every 4 linac rooms'],['المساحة لا تقل عن 12 م² وأقل بعد 3.00 م','At least 12 m² and 3.00 m']],
 eq:{c:[['مكاتب عمل','Workstations']],g:[['نظام تخطيط علاجي','Treatment planning system']]}}),
RM({id:'mould',d:'rt',n:['غرفة قياس وضبط القوالب','Mould fitting room'],rf:'2.5.3.2',p:46,W:3,H:3.2,min:9,dim:2.7,fc:'ex',
 it:[couch(1.15,.3,{}),{t:'curtain',x:2.6,y:1.6,h:1.6}],door:{w:'b',at:.1,s:1},
 fig:[f('tech',.65,1.2,90,1),f('tech',2.35,1.2,-90,1)],
 rq:[['المساحة لا تقل عن 9 م² وأقل بعد 2.70 م','At least 9 m² and 2.70 m'],['مراعاة خصوصية المريض','Patient privacy maintained']],
 eq:{c:[['منضدة','Couch']],g:[['ليزر محاذاة','Alignment lasers']]}}),
LABG({id:'mouldprep',d:'rt',n:['غرفة إعداد وتخزين القوالب','Mould preparation and store'],rf:'2.5.3.2',p:46,W:3.2,H:3.2,min:10,dim:3,cen:0,mic:0,fc:'none',
 add:[FU('shelf',2.7,.9,.5,1.2),{t:'furn',k:'oven',x:1.3,y:2.1,w:.6,h:.6,l:['حمام مائي','Water bath']}],
 rq:[['المساحة لا تقل عن 10 م² وأقل بعد 3.00 م','At least 10 m² and 3.00 m']],
 eq:{c:[['بنش عمل','Work bench'],['أرفف','Shelving']],g:[['حمام مائي للأقنعة','Water bath for masks'],['قاطع قوالب','Block cutter']]}}),
LABG({id:'dosim',d:'rt',n:['معمل الفيزيائيين لقياس الجرعات','Dosimetry lab'],rf:'2.5.3.2',p:46,W:3.4,H:3.6,min:12,dim:3,cen:0,mic:0,fc:'none',
 add:[{t:'furn',k:'pool',x:1.5,y:1.7,w:1,h:.8,l:['خزان مياه','Water phantom']}],
 rq:[['المساحة لا تقل عن 12 م² وأقل بعد 3.00 م','At least 12 m² and 3.00 m']],
 eq:{c:[['بنش عمل','Work bench']],g:[['فانتوم مائي','Water phantom'],['غرف تأين','Ion chambers']]}}),
RM({id:'ldrb',d:'rt',n:['غرفة العلاج الموضعي منخفض الجرعة (LDR)','Low-dose-rate brachytherapy room'],rf:'2.5.3.3',p:47,W:5,H:5,min:25,dim:5,fc:'rad',pb:PB2,
 it:[bed(2,.3,{l:1,r:1}),sink(.2,4.5),{t:'window',x:5,y:1.6,w:1.2,v:1}],door:{w:'b',at:3.6,s:1.2},ex:[{x:5,y:0,w:1.8,h:2.4,l:['حمام','Bathroom']},CTL(5,2.4,1.8,2.6)],
 fig:[f('iv',1.6,.4),f('monitor',3.2,.05),f('chair',3.6,2.8),f('nurse',1.55,1.6,90,1)],
 rq:[['المساحة لا تقل عن 25 م² وأقل بعد 5.00 م','At least 25 m² and 5.00 m'],['عند إقامة المريض: حمام وغرفة تحكم 4 م² على الأقل','If the patient stays: a bathroom and a control room of at least 4 m²'],['عزل الحوائط والحمام والباب بمكافئ رصاص طبقا للحسابات الفيزيائية','Walls, bathroom and door shielded to the lead equivalent the physics calculation gives']],
 eq:{c:[['سرير','Bed'],['حمام','Bathroom']],g:[['شاشة مراقبة','Patient-watch camera']]},gas:g(1,1)}),
OFF({id:'physoff',d:'rt',n:['مكتب الفيزيائيين','Physicists’ office'],rf:'2.5.3.4',p:49,W:2.4,H:2.6,min:6,dim:2,who:'tech',
 rq:[['المساحة لا تقل عن 6 م² وأقل بعد 2.00 م','At least 6 m² and 2.00 m']],eq:{c:[['مكتب','Desk']],g:[['حاسب','Computer']]}}),
LABG({id:'rteng',d:'rt',n:['غرفة صيانة الهندسة الطبية','Biomedical engineering room'],rf:'2.5.3.4',p:49,W:2.8,H:3,min:8,dim:2.4,cen:0,mic:0,fc:'none',
 add:[FU('shelf',2.3,.9,.5,1)],
 rq:[['المساحة لا تقل عن 8 م² وأقل بعد 2.40 م','At least 8 m² and 2.40 m']],eq:{c:[['بنش عمل','Work bench']],g:[['عدد قياس','Test equipment']]}}),
STO({id:'calstore',d:'rt',n:['مخزن أجهزة المعايرة','Calibration equipment store'],rf:'2.5.3.4',p:49,W:3.2,H:3.2,min:10,dim:3,
 rq:[['المساحة لا تقل عن 10 م² وأقل بعد 3.00 م','At least 10 m² and 3.00 m']],eq:{c:[['أرفف','Shelving']],g:[['فانتومات المعايرة','Calibration phantoms']]}}),
/* ===== 2.6 Laboratories ===== */
LABG({id:'duty',d:'lab',n:['معمل الاختبارات الأساسية','Duty / stat laboratory'],rf:'2.6.3',p:51,W:3.2,H:3.4,min:10,dim:2.7,
 add:[FU('fridge',2.6,1.2,.6,.6)],
 rq:[['المساحة لا تقل عن 10 م² وأقل بعد 2.70 م','At least 10 m² and 2.70 m'],['مع اختبارات نقاط الرعاية: معمل أساسي 16 م² وأقل بعد 3.00 م','With point-of-care testing: a duty lab of 16 m² and 3.00 m'],['غرفة أطباء 8 م²، خدمات نظيفة 6 م²، غير نظيفة 4 م²، مخزن كواشف 4 م²','Doctors’ room 8 m², clean utility 6 m², dirty utility 4 m², kits store 4 m²']],
 eq:{c:[['بنش وحوض','Bench and sink']],g:[['جهاز طرد مركزي','Centrifuge'],['ميكروسكوب','Microscope'],['ثلاجة كواشف','Reagent fridge']]}}),
RM({id:'samprec',d:'lab',n:['استقبال واستلام العينات','Specimen reception'],rf:'2.6.4.1',p:52,W:3,H:2.4,min:6,fc:'corr',
 it:[FU('shelf',0,0,1.6,.42),FU('counter',0,1.6,3,.6)],door:{w:'b',at:0,s:3,o:1,l:['كاونتر على الانتظار','Counter onto the waiting area']},doors:[{w:'r',at:.1,s:.95}],
 fig:[f('ochair',1,1.2),f('tech',1,1.2,180,1),f('pc',1,1.88,180)],
 rq:[['كاونتر استقبال بمساحة لا تقل عن 6 م²','A reception counter area of at least 6 m²'],['مكان للسجلات 6 م² ومكان للفرز والمعالجة الأولية 6 م²','A records space of 6 m² and a sorting and pre-processing space of 6 m²'],['مع أخذ العينات: انتظار 9 م² بحد أدنى 3 مقاعد','With sample collection: waiting of 9 m², at least 3 seats']],
 eq:{c:[['كاونتر','Counter']],g:[['حاسب وطابعة باركود','Computer and barcode printer'],['محطة أنابيب هوائية','Pneumatic-tube station']]}}),
LABG({id:'biochem',d:'lab',n:['معمل الكيمياء الحيوية وأمراض الدم','Biochemistry and haematology lab'],rf:'2.6.4.2',p:52,W:4.2,H:4,min:15,dim:3,
 add:[{t:'furn',k:'analyser',x:1.5,y:2.3,w:1.2,h:.8,l:['جهاز تحليل آلي','Analyser']},FU('fridge',3.6,1.2,.6,.6)],addf:[f('tech',2.1,1.8,180,1)],
 rq:[['كل منهما 15 م² على الأقل وأقل بعد 3.00 م إذا كانا منفصلين','Each at least 15 m² and 3.00 m when separate'],['معا في فراغ واحد: 24 م² وأقل بعد 3.00 م','Combined in one space: 24 m² and 3.00 m'],['1.40 م بين مناضد العمل، و1.20 م لمسار الخروج','1.40 m between benches, 1.20 m exit route']],
 eq:{c:[['بنش وحوض','Bench and sink']],g:[['أجهزة تحليل آلي','Automated analysers'],['ثلاجة كواشف','Reagent fridge']]}}),
LABG({id:'micro',d:'lab',n:['معمل الميكروبيولوجي','Microbiology lab'],rf:'2.6.4.3',p:53,W:4.2,H:3.8,min:15,dim:3,bsc:1,
 add:[{t:'furn',k:'incub',x:1.5,y:2.1,w:.8,h:.6,l:['حضانة','Incubator']}],ex:[{x:2.8,y:3.8,w:1.4,h:2.2,l:['ردهة 3 م²','Ante-room 3 m²']}],
 rq:[['المساحة لا تقل عن 15 م² وأقل بعد 3.00 م','At least 15 m² and 3.00 m'],['ردهة بضغط موجب قبل الدخول 3 م² وأقل بعد 1.20 م','A positive-pressure ante-room of 3 m², smallest side 1.20 m'],['غرفة نفايات خاصة 3 م² لحين تعقيمها','A dedicated waste room of 3 m² until autoclaving'],['أقسام فرعية: بكتريولوجي 9 م²، طفيليات 7 م²، فطريات 7 م²','Sub-labs: bacteriology 9 m², parasitology 7 m², mycology 7 m²']],
 eq:{c:[['كابينة سلامة حيوية','Biosafety cabinet'],['بنش وحوض','Bench and sink']],g:[['حضانة','Incubator'],['ميكروسكوب','Microscope']]}}),
LABG({id:'tb',d:'lab',n:['معمل السل','TB laboratory'],rf:'2.6.4.3',p:53,W:2.8,H:3,min:8,dim:2.5,bsc:1,cen:0,side:0,
 rq:[['المساحة لا تقل عن 8 م² وأقل بعد 2.50 م','At least 8 m² and 2.50 m'],['ضغط هواء سالب مع ردهة قبل الدخول','Negative air pressure with an ante-room']],
 eq:{c:[['كابينة سلامة حيوية','Biosafety cabinet']],g:[['ميكروسكوب','Microscope']]}}),
LABG({id:'viro',d:'lab',n:['معمل الفيروسات','Virology lab'],rf:'2.6.4.5',p:54,W:3,H:3.2,min:9,dim:2.7,bsc:1,side:0,
 rq:[['المساحة لا تقل عن 9 م² وأقل بعد 2.70 م','At least 9 m² and 2.70 m']],eq:{c:[['كابينة سلامة حيوية','Biosafety cabinet']],g:[['جهاز طرد مركزي','Centrifuge']]}}),
LABG({id:'pcr',d:'lab',n:['معمل تفاعل البلمرة المتسلسل (PCR)','PCR laboratory'],rf:'2.6.4.6',p:54,W:2.8,H:3,add:[FU('shelf',.08,3.05,1.1,.4)],addf:[f('hatch',0,1.25),f('hatch',2.8,1.25)],min:8,dim:2.4,bsc:1,mic:0,side:0,
 ex:[{x:0,y:3,w:2.8,h:1.6,l:['ردهة بضغط موجب ومخزن 4 م²','Positive-pressure lobby and 4 m² store']},{x:-2.4,y:0,w:2.4,h:2.5,l:['الإعداد Pre-PCR 6 م²','Pre-PCR 6 m²']},{x:2.8,y:0,w:2.4,h:2.5,l:['التحليل Post-PCR 6 م²','Post-PCR 6 m²']}],
 rq:[['ثلاثة فراغات منفصلة تتصل بشبابيك مناولة فقط','Three separate spaces linked only by pass-through hatches'],['الإعداد 6 م² (2.00 م)، المعمل الرئيسي 8 م² (2.40 م)، التحليل 6 م² (2.00 م)','Pre-PCR 6 m² (2.00 m), main lab 8 m² (2.40 m), post-PCR 6 m² (2.00 m)'],['تفتح على ردهة بضغط موجب، ومخزن 4 م²','They open onto a positive-pressure lobby, with a 4 m² store']],
 eq:{c:[['كابينة سلامة حيوية','Biosafety cabinet']],g:[['جهاز PCR','Thermal cycler']]}}),
LABG({id:'immuno',d:'lab',n:['معمل المناعة والتدفق الخلوي','Immunology and flow cytometry lab'],rf:'2.6.4.7',p:54,W:3,H:3.2,min:9,dim:2.7,side:0,
 add:[{t:'furn',k:'analyser',x:.1,y:2,w:.9,h:.7,l:['جهاز تدفق خلوي','Flow cytometer']}],
 rq:[['معمل المناعة 9 م² وأقل بعد 2.70 م','Immunology lab 9 m² and 2.70 m'],['معمل التدفق الخلوي 9 م² وأقل بعد 2.70 م','Flow cytometry lab 9 m² and 2.70 m']],
 eq:{c:[['بنش وحوض','Bench and sink']],g:[['جهاز تدفق خلوي','Flow cytometer']]}}),
LABG({id:'genet',d:'lab',n:['معمل الجينات','Genetics lab'],rf:'2.6.4.9',p:54,W:3.4,H:3.6,min:12,dim:3,bsc:1,
 ex:[{x:3.4,y:0,w:2,h:2,l:['غرفة مظلمة 4 م²','Dark room 4 m²']}],
 rq:[['معمل الجينات 12 م² وأقل بعد 3.00 م','Genetics lab 12 m² and 3.00 m'],['جينات الخلية: غرفة 8 م² (2.40 م) تؤدي إلى غرفة مظلمة للمجهر الفلوري','Cytogenetics: an 8 m² room (2.40 m) leading to a dark room for the fluorescence microscope']],
 eq:{c:[['كابينة سلامة حيوية','Biosafety cabinet']],g:[['مجهر فلوري','Fluorescence microscope']]}}),
RM({id:'donor',d:'lab',n:['قاعة التبرع بالدم','Blood donation hall'],rf:'2.6.5',p:55,W:4.4,H:3.2,min:12,per:6,dim:2,fc:'ex',
 it:[FU('chairD',.8,.3,.65,1.5),FU('chairD',3,.3,.65,1.5),{t:'curtain',x:2.2,y:0,h:1.9},sink(3.8,2.75)],door:{w:'b',at:.1,s:1.1},
 fig:[f('pt',1.12,.75,180),f('pt',3.32,.75,180),f('nurse',1.85,1.3,-90,1),f('cart',2.55,2.3)],
 rq:[['كل مكان تبرع 6 م² على الأقل وأقل بعد 2.00 م، بحد أدنى مكانين','Each donation place at least 6 m² and 2.00 m, minimum two places'],['ملاحظة بعد التبرع 3 م² لكل نقطة تبرع','Post-donation observation: 3 m² per donation point'],['فصل البلازما: 8 م² لكل سرير (2.40 م)','Apheresis: 8 m² per bed (2.40 m)']],
 eq:{c:[['مقاعد تبرع','Donation chairs']],g:[['موازين خلط الدم','Blood mixers']]}}),
LABG({id:'xmatch',d:'lab',n:['معمل توافق الدم وتجهيز الدم','Cross-match and blood issue lab'],rf:'2.6.5',p:56,W:4.2,H:3.8,min:15,dim:3,
 add:[FU('fridge',3.4,1.1,.8,.7,{l:['ثلاجة دم','Blood fridge']})],
 rq:[['معمل التوافق 15 م² وأقل بعد 3.00 م','Cross-match lab 15 m² and 3.00 m'],['معمل التحضير والصرف 15 م² وأقل بعد 3.00 م','Preparation and issue lab 15 m² and 3.00 m'],['فصل مكونات الدم: 15 م² إذا وجد','Component separation: 15 m² where provided']],
 eq:{c:[['بنش وحوض','Bench and sink']],g:[['جهاز طرد مركزي مبرد','Refrigerated centrifuge'],['ثلاجة دم','Blood bank fridge']]}}),
RM({id:'bbstore',d:'lab',n:['ثلاجات تخزين الدم ومكوناته','Blood storage'],rf:'2.6.5',p:56,W:3.4,H:3.6,min:12,fc:'lab',
 it:[FU('fridge',0,0,.9,.8,{l:['دم كامل','Whole blood']}),FU('fridge',1,0,.9,.8,{l:['بلازما -30°','Plasma −30°']}),FU('fridge',2,0,.9,.8,{l:['صفائح','Platelets']}),FU('fridge',2.6,1.2,.8,.9),{t:'furn',k:'irrad',x:0,y:1.2,w:.9,h:.9,l:['جهاز تشعيع الدم','Blood irradiator']}],door:{w:'b',at:2.1,s:1.2},
 fig:[f('tech',1.5,1.3,0,1)],
 rq:[['منطقة ثلاجات 12 م² على الأقل','A fridge area of at least 12 m²'],['فراغ التعقيم الإشعاعي 9 م² وأقل بعد 2.70 م','Blood irradiation space 9 m² and 2.70 m']],
 eq:{c:[['ثلاجات دم','Blood fridges']],g:[['ثلاجة بلازما','Plasma freezer'],['حضانة صفائح','Platelet agitator']]}}),
LABG({id:'histo',d:'lab',n:['معمل باثولوجيا الأنسجة','Histology laboratory'],rf:'2.6.6.1',p:56,W:4,H:4.2,ex:[{x:4,y:0,w:2,h:3,l:['مخزن البلوكات 6 م²','Block store 6 m²']},{x:4,y:3,w:2,h:3,l:['مخزن الشرائح 6 م²','Slide store 6 m²']},{x:0,y:4.2,w:2.7,h:3,l:['ثلاجات −20° و−80° (8 م²)','−20° and −80° freezers (8 m²)']}],min:16,dim:3,bsc:1,
 add:[{t:'furn',k:'cryo',x:1.6,y:2.6,w:.7,h:.7,l:['ميكروتوم','Microtome']},FU('shelf',5.5,.1,.5,2.1),FU('shelf',5.5,3.1,.5,2.1),FU('fridge',.1,4.3,.7,.7,{l:['فريزر −20°','−20° freezer']}),FU('fridge',.9,4.3,.7,.7,{l:['فريزر −80°','−80° freezer']}),FU('fridge',1.7,4.3,.7,.7,{l:['فريزر −80°','−80° freezer']})],
 rq:[['المساحة لا تقل عن 16 م² وأقل بعد 3.00 م','At least 16 m² and 3.00 m'],['استلام وإعداد العينات 8 م²، ومقطع مجمد وميكروتومي 6 م²','Specimen reception and grossing 8 m²; frozen section and microtomy 6 m²'],['مخزن بلوكات 6 م²، مخزن شرائح 6 م²، ثلاجات −20° و−80° 8 م²','Block store 6 m², slide store 6 m², −20° and −80° freezers 8 m²']],
 eq:{c:[['كابينة سحب أبخرة','Fume / grossing hood'],['بنش وحوض','Bench and sink']],g:[['ميكروتوم','Microtome'],['جهاز معالجة أنسجة','Tissue processor']]}}),
LABG({id:'cyto',d:'lab',n:['معمل باثولوجيا الخلايا','Cytology laboratory'],rf:'2.6.6.2',p:57,W:3.4,H:3.6,ex:[{x:0,y:3.6,w:2.2,h:1.6,l:['استقبال: 3 مقاعد','Reception: 3 seats']},{x:-1.5,y:1.9,w:1.5,h:1.7,l:['دورة مياه','WC']}],addf:[f('chair',.2,3.7),f('chair',.85,3.7),f('chair',1.5,3.7),f('wc',-1.0,2.0)],min:12,dim:3,
 rq:[['المساحة لا تقل عن 12 م² وأقل بعد 3.00 م','At least 12 m² and 3.00 m'],['استقبال بانتظار 3 مقاعد ودورة مياه','Reception with 3 waiting seats and a WC']],
 eq:{c:[['بنش وحوض','Bench and sink']],g:[['ميكروسكوب','Microscope'],['جهاز سيتوسبين','Cytocentrifuge']]}}),
RM({id:'fna',d:'lab',n:['غرفة سحب العينات بالإبر الدقيقة','Fine-needle aspiration room'],rf:'2.6.6.2',p:57,W:2.8,H:3,min:8,dim:2.4,fc:'ex',
 it:[couch(.2,.3,{r:.8}),sink(.2,2.55)],door:{w:'b',at:1.5,s:1.1},
 fig:[f('doctor',1.3,1.1,-90,1),f('us',2.2,.15),f('cart',2.2,1.2)],
 rq:[['المساحة لا تقل عن 8 م² وأقل بعد 2.40 م','At least 8 m² and 2.40 m']],eq:{c:[['منضدة كشف','Couch'],['حوض','Sink']],g:[['جهاز موجات صوتية','Ultrasound unit']]}}),
RM({id:'mhead',d:'lab',n:['فراغ المجهر متعدد الرؤوس','Multi-head microscope room'],rf:'2.6.6.2',p:57,W:2.8,H:3,min:8,dim:2.4,fc:'none',
 it:[FU('table',.7,.6,1.4,1)],door:{w:'b',at:1.7,s:1},
 fig:[f('micro',1.4,1.1),f('ochair',1.4,.3),f('doctor',1.4,.3,180,1),f('ochair',.4,1.1),f('doctor',.4,1.1,90,1),f('ochair',2.4,1.1),f('doctor',2.4,1.1,-90,1),f('ochair',1.4,1.9),f('doctor',1.4,1.9,0,1)],
 rq:[['المساحة لا تقل عن 8 م² وأقل بعد 2.40 م','At least 8 m² and 2.40 m']],eq:{c:[['منضدة','Table']],g:[['مجهر متعدد الرؤوس','Multi-head microscope']]}}),
/* ===== 2.7 Physiotherapy and rehabilitation ===== */
RM({id:'pteval',d:'phys',n:['غرفة الكشف والتقييم','Examination and evaluation room'],rf:'2.7.2.1',p:58,W:3.4,H:3.6,min:12,dim:3,fc:'ex',
 it:[FU('plinth',.2,.3,.7,1.9,{c:{r:.8,b:.8}}),DK(2.2,.1,1.1,.6),sink(2.9,2)],door:{w:'b',at:1.8,s:1.1},
 fig:[f('pc',2.75,.38,0),f('ochair',2.75,1.05),f('doctor',2.75,1.05,0,1)],
 rq:[['المساحة لا تقل عن 12 م² وأقل بعد 3.00 م','At least 12 m² and 3.00 m']],eq:{c:[['سرير كشف','Examination plinth'],['حوض','Sink']],g:[['مكتب وحاسب','Desk and computer']]}}),
RM({id:'ptcub',d:'phys',n:['كابينة العلاج الطبيعي','Physiotherapy treatment cubicle'],rf:'2.7.2.2',p:58,W:2.4,H:2.8,min:6,dim:2,fc:'ex',
 it:[FU('plinth',.85,.2,.7,1.9)],door:{w:'b',at:.1,s:2.2,o:1,l:['ستارة','Curtain']},
 fig:[f('tech',.45,1.1,90,1),f('cart',1.75,.3)],
 rq:[['الكابينة لا تقل عن 6 م² وأقل بعد 2.00 م','A cubicle of at least 6 m² and 2.00 m'],['الغرفة الفردية لا تقل عن 7 م² وأقل بعد 2.40 م','A single room of at least 7 m² and 2.40 m']],
 eq:{c:[['سرير علاج','Treatment plinth']],g:[['جهاز علاج كهربائي','Electrotherapy unit']]}}),
RM({id:'gym',d:'phys',n:['صالة الجمنازيوم','Gymnasium'],rf:'2.7.2.3',p:58,W:5.2,H:4.4,min:20,dim:4,fc:'none',
 it:[FU('mat',.2,.2,2,1.2),FU('bars',2.8,.3,2.2,.7),FU('tread',.3,2,.8,1.8),FU('steps',3.6,2.2,1.4,1.2)],door:{w:'b',at:1.6,s:1.2},
 fig:[f('pt',3.9,.65,90),f('tech',3.9,1.25,180,1),f('tech',1.2,1.75,180,1)],
 rq:[['المساحة لا تقل عن 20 م² وأقل بعد 4.00 م','At least 20 m² and 4.00 m']],
 eq:{c:[['متوازي مشي','Parallel bars'],['مرتبة تمارين','Exercise mat']],g:[['جهاز مشي','Treadmill'],['سلم تدريب','Training stairs']]}}),
RM({id:'hydro',d:'phys',n:['وحدة العلاج المائي','Hydrotherapy pool'],rf:'2.7.2.4',p:59,W:6.2,H:5.4,min:15,dim:3,fc:'none',
 it:[FU('pool',2.4,1.2,2.6,3,{l:['عمق 0.90-1.20 م','Depth 0.90-1.20 m']}),{t:'zone',x:0,y:1.2,w:2.4,h:3,v:2.4},{t:'zone',x:2.4,y:0,w:2.6,h:1.2,v:1.2},{t:'zone',x:5,y:1.2,w:1.2,h:3,v:1.2}],door:{w:'b',at:.2,s:1.2},
 fig:[f('tech',1.6,2.4,90,1),f('hoist',2.4,3.4,90)],
 rq:[['المساحة لا تقل عن 15 م² وأقل بعد 3.00 م (2.70 م² لكل مستخدم)','At least 15 m² and 3.00 m (2.70 m² per user)'],['محيط حول الحوض 1.20 م، و2.40 م في أحد الجوانب','A 1.20 m surround, 2.40 m on one side'],['عمق الحوض بين 0.90 و1.20 م','Pool depth between 0.90 and 1.20 m']],
 eq:{c:[['حوض علاجي','Therapy pool']],g:[['رافعة مرضى','Patient hoist']]}}),
RM({id:'adl',d:'phys',n:['وحدة تأهيل أنشطة الحياة اليومية','Activities of daily living suite'],rf:'2.7.2.5',p:60,W:4,H:3,min:12,fc:'none',
 it:[FU('counter',0,0,2.6,.6,{sink:[.3,.1]}),FU('hob',2.6,0,1.3,.6),FU('table',1.4,1.4,1,.8)],door:{w:'b',at:.1,s:1},ex:[{x:4,y:0,w:2.6,h:3,l:['غرفة نوم 10 م²','Bedroom 10 m²']},{x:4,y:3,w:2.6,h:2.3,l:['حمام 6 م²','Bathroom 6 m²']}],
 fig:[f('pt',1.2,.95,0),f('tech',2.1,.95,0,1),f('ochair',1.9,2.45)],
 rq:[['مطبخ تدريبي 12 م²','A training kitchen of 12 m²'],['غرفة نوم 10 م² وحمام 6 م²','A bedroom of 10 m² and a bathroom of 6 m²']],
 eq:{c:[['مطبخ تدريبي','Training kitchen']],g:[['أدوات معاونة','Assistive aids']]}}),
RM({id:'speech',d:'phys',n:['غرفة علاج الكلام والتخاطب','Speech therapy room'],rf:'2.7.2.6',p:60,W:2.4,H:2.8,min:6,po:'d',fc:'audio',
 it:[FU('table',.6,.5,1.2,.7)],door:{w:'b',at:1.35,s:.95},
 fig:[f('ochair',1.2,.25),f('tech',1.2,.25,180,1),f('ochair',1.2,1.5),f('pt',1.2,1.5,0)],
 rq:[['الغرفة الفردية 6 م²','A single room of 6 m²'],['العلاج الجماعي 10 م² بمعدل 2.50 م² للفرد','Group therapy 10 m², 2.50 m² per person'],['عزل صوتي','Acoustic insulation']],
 eq:{c:[['ترابيزة ومقاعد','Table and chairs']],g:[['مرآة تدريب','Training mirror']]}}),
RM({id:'ot',d:'phys',n:['وحدة العلاج المهني','Occupational therapy room'],rf:'2.7.2.7',p:60,W:3.4,H:3.6,min:12,dim:3,fc:'none',
 it:[FU('table',.6,.6,2.2,.9),FU('cab',2.9,1.8,.5,1.2)],door:{w:'b',at:.1,s:1},
 fig:[f('ochair',1.1,.3),f('pt',1.1,.3,180),f('ochair',2.3,.3),f('pt',2.3,.3,180),f('ochair',1.7,1.8),f('tech',1.7,1.8,0,1)],
 rq:[['المساحة لا تقل عن 12 م² وأقل بعد 3.00 م','At least 12 m² and 3.00 m'],['6 م² لكل مريض','6 m² per patient']],
 eq:{c:[['ترابيزة عمل','Work table'],['دواليب','Cabinets']],g:[['أدوات تدريب حرفي','Activity kits']]}}),
/* ===== 2.8 Renal dialysis ===== */
RM({id:'dialst',d:'dial',n:['مكان الغسيل الكلوي (محطتان)','Haemodialysis stations (two)'],rf:'2.8.2',p:61,W:5.2,H:3.4,min:15,per:7.5,dim:2.5,fc:'endo',
 it:[recl(.9,.3,{}),recl(3.55,.3,{}),{t:'curtain',x:2.6,y:0,h:2.1},sink(4.6,2.95),{t:'window',x:3.0,y:3.4,w:1.8},DK(2.2,3.5,1.6,.5,{l:['محطة التمريض','Nurse station']})],door:{w:'b',at:.1,s:1.2},ex:[{x:1.6,y:3.4,w:3.6,h:1.4}],
 fig:[{t:'dmach',x:.2,y:.4,a:0},{t:'dmach',x:2.85,y:.4,a:0},f('nurse',2.15,1.25,-90,1),f('chair',1.9,.2),f('ochair',3.0,4.3),f('nurse2',3.0,4.3,0,1)],
 rq:[['7.50 م² لكل محطة وأقل عرض 2.50 م','7.50 m² per station, at least 2.50 m wide'],['محطة التمريض ترى كل المحطات','The nurse station sees every station']],
 eq:{c:[['مقعد أو سرير غسيل','Dialysis chair or bed']],g:[['جهاز غسيل كلوي','Dialysis machine']]},gas:g(1,1)}),
RM({id:'pd',d:'dial',n:['غرفة الغسيل البريتوني والتدريب','Peritoneal dialysis and training room'],rf:'2.8.5',p:61,W:3,H:3,min:8,dim:2.7,fc:'endo',
 it:[recl(.3,.3,{}),FU('table',1.5,.3,1.2,.6),sink(2.4,2.55)],door:{w:'b',at:.2,s:1},
 fig:[f('ochair',2.1,1.25),f('nurse',2.1,1.25,0,1)],
 rq:[['المساحة لا تقل عن 8 م² وأقل بعد 2.70 م','At least 8 m² and 2.70 m'],['حوض غسيل أيدي','A handwash basin']],
 eq:{c:[['مقعد علاج','Treatment chair'],['حوض','Sink']],g:[['مواد تدريب','Training materials']]}}),
RM({id:'dialiso',d:'dial',n:['غرفة عزل الغسيل الكلوي','Dialysis isolation room'],rf:'2.8.2',p:61,W:2.8,H:3.4,min:8,dim:2.5,fc:'iso',
 it:[recl(1.3,.3,{}),sink(.2,2.95)],door:{w:'b',at:1.6,s:1.2},
 fig:[{t:'dmach',x:.4,y:.4,a:0},f('nurse',2.45,1.3,-90,1)],
 rq:[['المساحة لا تقل عن 8 م² وأقل بعد 2.50 م','At least 8 m² and 2.50 m'],['لمرضى الفيروسات الكبدية، بجهاز مخصص','For hepatitis-positive patients, with a dedicated machine']],
 eq:{c:[['مقعد غسيل','Dialysis chair'],['حوض','Sink']],g:[['جهاز غسيل مخصص','Dedicated dialysis machine']]},gas:g(1,1)}),
/* ===== 2.9 Endoscopy ===== */
RM({id:'endor',d:'endo',n:['غرفة المناظير','Endoscopy room'],rf:'2.9.2.2',p:63,W:3.6,H:4,min:12,dim:3,fc:'endo',
 it:[bed(1.3,.4,{l:1,r:1.3}),sink(.2,3.5)],door:{w:'b',at:2.2,s:1.2},
 fig:[{t:'stower',x:3,y:.35,a:0},f('monitor',1.8,.05),f('doctor',2.9,1.6,-90,1),f('nurse',.75,1.4,90,1),f('anes',.2,2.2)],
 rq:[['المساحة لا تقل عن 12 م² وأقل بعد 3.00 م','At least 12 m² and 3.00 m'],['مخارج أكسجين وشفط','Oxygen and vacuum outlets']],
 eq:{c:[['سرير مناظير','Endoscopy trolley'],['حوض','Sink']],g:[['برج المناظير','Endoscopy tower'],['جهاز مراقبة','Patient monitor']]},gas:g(1,2)}),
RM({id:'endoprep',d:'endo',n:['تحضير المريض والإفاقة (المناظير)','Endoscopy prep and recovery'],rf:'2.9.2.3',p:63,W:5.3,H:3.8,min:15,per:7.5,fc:'endo',
 it:[bed(.9,.3,{l:.9,b:.6}),bed(3.4,.3,{r:.9,b:.6}),{t:'zone',x:1.9,y:.3,w:1.5,h:2.2,v:1.5},{t:'curtain',x:2.65,y:.3,h:2.2}],door:{w:'b',at:2.05,s:1.2},
 fig:[f('iv',.45,.35),f('iv',4.85,.35),f('monitor',2.1,.05),f('monitor',3.2,.05),f('nurse',1.25,3.15,0)],
 rq:[['7.50 م² لكل سرير، والغرفة المنفصلة 9 م² وأقل بعد 2.70 م','7.50 m² per bed; a separate room 9 m² and 2.70 m'],['1.50 م بين الأسرة، و0.90 م من الحائط، و0.60 م عند الأرجل','1.50 m between beds, 0.90 m from walls, 0.60 m at the foot']],
 eq:{c:[['أسرة','Beds'],['ستائر','Curtains']],g:[['جهاز مراقبة','Patient monitor']]},gas:g(1,1)}),
RM({id:'endowash',d:'endo',n:['غرفة غسيل وتطهير المناظير','Endoscope reprocessing room'],rf:'2.9.3',p:64,W:2.6,H:2.4,min:6,po:'d',fc:'endo',svc:1,
 it:[FU('counter',0,0,1.35,.65,{sink:[.25,.12]}),{t:'furn',k:'washer',x:1.4,y:.05,w:1.1,h:.6,l:['غسالة مناظير','Endoscope washer']},FU('cab',2.05,.9,.55,1),sink(2.1,1.97,.45,.38),FU('shelf',3.8,0,.5,2.4,{l:['مناظير معقمة','Sterile scopes']})],door:{w:'b',at:.1,s:.95},ex:[{x:2.6,y:0,w:1.7,h:2.4,l:['حفظ 4 م²','Store 4 m²']}],
 fig:[f('ppe',1,1.05,0,1)],
 rq:[['منطقة الغسيل والتطهير والتعقيم لا تقل عن 6 م²، بها حوض غسيل أيدي وأحواض غسيل وشطف ومكان لجهاز التعقيم','The washing, disinfection and sterilising area is at least 6 m², with a handwash basin, wash and rinse sinks and space for the steriliser'],['دولاب أو غرفة لحفظ المناظير لا تقل عن 4 م²، غير متصلة بالأماكن العامة','An endoscope storage cabinet or room of at least 4 m², not open to public areas'],['علاقة مباشرة بغرفة المناظير من خلال باب أو نافذة مناولة','Directly connected to the endoscopy room by a door or a pass-through hatch'],['الفصل بين المناظير المستعملة والمعقمة، والحركة في اتجاه واحد','Used and sterilised endoscopes kept apart, with a one-way flow']],
 eq:{c:[['أحواض غسيل وشطف','Wash and rinse sinks'],['حوض غسيل أيدي','Handwash basin'],['دولاب حفظ المناظير','Endoscope storage cabinet']],g:[['غسالة مناظير آلية','Automated endoscope reprocessor'],['خزانة تجفيف','Drying cabinet']]}}),
RM({id:'cubicle',d:'endo',n:['كابينة تغيير الملابس','Patient changing cubicle'],rf:'2.9.2.3',p:63,W:1.6,H:1.6,dim:1.6,po:'a',fc:'none',svc:1,
 it:[FU('bench',0,0,1.6,.4,{l:['مقعد','Bench']}),FU('cab',1.7,.05,.75,.45,{l:['خزائن للملابس','Lockers']})],door:{w:'b',at:.35,s:.9},ex:[{x:1.6,y:0,w:.9,h:1.6}],fig:[],
 rq:[['لا يقل أي بعد بالكابينة عن 1.60 م','No side of the cubicle below 1.60 m'],['كابينة واحدة على الأقل لذوي الاحتياجات الخاصة لا تقل عن 5 م² ولا يقل أي بعد بها عن 2.20 م','At least one accessible cubicle of at least 5 m², no side below 2.20 m'],['خزائن لحفظ متعلقات المرضى','Lockers for patients’ belongings']],
 eq:{c:[['مقعد','Bench']],g:[['خطاف ملابس ومرآة','Hook and mirror']]}}),
/* ===== 2.10 Cardiac cath lab ===== */
RM({id:'cathlab',d:'cath',n:['غرفة القسطرة القلبية','Cardiac cath lab'],rf:'2.10.2.1',p:65,W:6,H:6,min:30,mx:['+ 6 م² مكان الأجهزة الملحق','+ 6 m² attached equipment space'],dim:4.5,fc:'rad',pb:['عزل ضد الإشعاع حسب الجهاز','Radiation shielding to suit the machine'],
 it:[couch(2.7,1.2,{},.6,2.8),{t:'window',x:6,y:1.4,w:1.3,v:1},{t:'lamp',x:3,y:2.9,r:.7},{t:'rail',x:.45,y:.4,w:.5,h:3.9},DK(6.15,.3,.5,1.75,{l:['منضدة التحكم','Control console']})],door:{w:'b',at:.4,s:1.4},ex:[CTL(6,0,2.4,2.8),{x:6,y:2.8,w:2.4,h:2.5,l:['الأجهزة 6 م²','Equipment 6 m²']}],
 fig:[f('carmC',3,2,0,2.3),f('boom',3,4.75),f('pc',6.4,1.35,-90),f('ochair',7.15,1.35),f('tech',7.15,1.35,-90,1),f('anes',1.2,.5),f('monitor',1.1,1.3),f('doctor',2.25,3.4,90),f('doctor',3.75,3.1,-90),f('nurse',3.75,4,-90),f('itable',4.1,4.4)],
 rq:[['مساحة غرفة القسطرة لا تقل عن 30 م² ولا يقل أي بعد بها عن 4.50 م','The cath room is at least 30 m², no side below 4.50 m'],['يلحق بها مكان للأجهزة لا يقل عن 6 م²، بخلاف مساحة الغرفة','An attached equipment space of at least 6 m², not counted in the room area'],['غرفة تحكم لا تقل عن 6 م² (بند 3/2/10/2)','A control room of at least 6 m² (clause 3/2/10/2)'],['عزل الحوائط والأبواب ضد الأشعة الصادرة عن الجهاز (C-Arm)','Walls and doors shielded against the radiation of the C-arm'],['مكان لأحواض غسيل وتطهير أيدي الطاقم الطبي بجوار الغرفة','Scrub basins for the medical team next to the room']],
 eq:{c:[['منضدة قسطرة','Cath table']],g:[['جهاز قسطرة مثبت بالسقف','Ceiling-mounted C-arm'],['جهاز مراقبة ورسم قلب','Haemodynamic monitor']]},gas:g(2,2,1,[['agss',1]])}),
RM({id:'cathctrl',d:'cath',n:['غرفة التحكم (القسطرة)','Cath lab control room'],rf:'2.10.2.3',p:65,W:2.4,H:2.8,min:6,po:'d',fc:'rad',
 it:[DK(0,0,.6,2,{l:['مكتب التحكم','Control desk']}),{t:'window',x:0,y:.4,w:1.2,v:1}],door:{w:'b',at:1.35,s:.95},
 fig:[f('pc',.32,.55,-90),f('ochair',.95,.55),f('tech',.95,.55,-90,1),f('pc',.32,1.45,-90),f('ochair',.95,1.45),f('doctor',.95,1.45,-90,1)],
 rq:[['المساحة لا تقل عن 6 م²، بها مكتب وشاشة وجهاز حاسب آلي','At least 6 m², with a desk, a screen and a computer'],['يمكن أن تخدم غرفة التحكم غرفتين للقسطرة','One control room may serve two cath rooms'],['إمكانية رؤية المريض بسهولة من غرفة التحكم (بند 1/1/5/2، ص37)','The patient is easily seen from the control room (clause 1/1/5/2, p. 37)']],
 eq:{c:[['مكتب تحكم','Control desk']],g:[['شاشات التصوير والقياسات','Imaging and haemodynamic screens']]}}),
/* ===== 2.11 Chemotherapy ===== */
RM({id:'chemomed',d:'chemo',n:['غرفة الدواء (العلاج الكيماوي)','Medication room (chemotherapy)'],rf:'2.11.2.3',p:68,W:2.8,H:3,min:8,dim:2.4,fc:'clean',svc:1,
 it:[FU('counter',0,0,2.8,.6,{sink:[2.2,.1]}),FU('fridge',0,.8,.65,.65),FU('shelf',2.3,.8,.5,1.2)],door:{w:'b',at:.2,s:.95},
 fig:[f('nurse',1.2,.95,0,1)],
 rq:[['المساحة لا تقل عن 8 م² وأقل بعد 2.40 م','At least 8 m² and 2.40 m'],['ثلاجة أدوية وكونتر وحوض','A drug fridge, counter and sink']],
 eq:{c:[['كونتر وحوض','Counter and sink']],g:[['ثلاجة أدوية','Drug refrigerator']]}}),
/* ===== 2.12 IVF ===== */
RM({id:'ivflab',d:'ivf',n:['المعمل الرئيسي للإخصاب','IVF laboratory'],rf:'2.12.3.2',p:69,W:5,H:4,min:20,dim:4,fc:'cph',
 it:[FU('laf',0,0,1.5,.8),FU('laf',1.6,0,1.5,.8),{t:'furn',k:'incub',x:3.3,y:0,w:.8,h:.6,l:['حضانة','Incubator']},{t:'furn',k:'incub',x:4.15,y:0,w:.8,h:.6,l:['حضانة','Incubator']},FU('bench',0,2.2,.7,1.8,{l:['ميكروسكوب حقن','ICSI scope']}),FU('tank',4.2,1.2,.7,.7)],door:{w:'b',at:3.7,s:1.2},
 fig:[f('tech',.75,1.15,0,1),f('tech',2.35,1.15,0,1),f('ochair',1.05,3.1),f('tech',1.05,3.1,-90,1)],
 rq:[['المساحة لا تقل عن 20 م² وأقل بعد 4.00 م','At least 20 m² and 4.00 m'],['ضغط موجب وهواء مفلتر','Positive pressure and filtered air'],['إضاءة خافتة قابلة للتحكم','Controlled, dimmable lighting']],
 eq:{c:[['كابينات تدفق صفحي','Laminar-flow hoods']],g:[['حضانات','Incubators'],['ميكروسكوب حقن مجهري','ICSI micromanipulator']]}}),
LABG({id:'andro',d:'ivf',n:['معمل الذكورة','Andrology lab'],rf:'2.12.3.3',p:69,W:2.9,H:3.2,min:9,dim:2.4,side:0,
 rq:[['المساحة لا تقل عن 9 م² وأقل بعد 2.40 م','At least 9 m² and 2.40 m']],eq:{c:[['بنش وحوض','Bench and sink']],g:[['ميكروسكوب','Microscope'],['جهاز طرد مركزي','Centrifuge']]}}),
RM({id:'eggst',d:'ivf',n:['مكان حفظ البويضات المجمدة','Frozen egg and embryo store'],rf:'2.12.3.5',p:70,W:2,H:2.1,min:4,fc:'lab',
 it:[FU('tank',.15,.15,.6,.6),FU('tank',.85,.15,.6,.6),FU('tank',.15,.85,.6,.6)],door:{w:'b',at:1,s:.95},fig:[f('o2mon',1.7,.3)],
 rq:[['المساحة لا تقل عن 4 م²','At least 4 m²'],['تهوية ميكانيكية وحساس أكسجين','Mechanical ventilation and an oxygen sensor']],
 eq:{c:[['خزانات نيتروجين','Nitrogen dewars']],g:[['حساس أكسجين','Oxygen monitor']]}}),
RM({id:'sperm',d:'ivf',n:['غرفة سحب الحيوانات المنوية','Semen collection room'],rf:'2.12.3.6',p:70,W:2.2,H:2.8,min:6,dim:2.2,fc:'none',
 it:[FU('sofa',.1,.15,.8,1.6),sink(1.6,.1)],door:{w:'b',at:1.1,s:.95},doors:[{w:'r',at:1.7,s:.8,out:1}],ex:[WCX(2.2,1.4,1.4,1.4)],
 fig:[{t:'hatch',x:2.12,y:1,a:0}],
 rq:[['المساحة لا تقل عن 6 م² وأقل بعد 2.20 م','At least 6 m² and 2.20 m'],['ملحق بها دورة مياه','With its own WC'],['شباك مناولة إلى معمل الذكورة','A pass-through hatch to the andrology lab']],
 eq:{c:[['دورة مياه','WC'],['حوض','Sink']],g:[['شباك مناولة','Pass-through hatch']]}}),
RM({id:'ivfprep',d:'ivf',n:['تحضير وإفاقة المرضى (الإخصاب)','IVF prep and recovery'],rf:'2.12.3.7',p:70,W:3,H:3.8,min:9,dim:2.7,fc:'ex',
 it:[bed(1.1,.3,{l:.9,r:.9}),sink(2.4,3.3)],door:{w:'b',at:.1,s:1.2},
 fig:[f('iv',.6,.4),f('monitor',2.3,.05),f('chair',2.25,1.6)],
 rq:[['الغرفة الفردية 9 م² وأقل بعد 2.70 م','A single room 9 m² and 2.70 m'],['المشتركة 7.50 م² لكل سرير مع 0.90 م و0.60 م خلوص و1.20 م بين الأسرة','Shared: 7.50 m² per bed, 0.90 m and 0.60 m clearances, 1.20 m between beds']],
 eq:{c:[['سرير','Bed'],['حوض','Sink']],g:[['جهاز مراقبة','Patient monitor']]},gas:g(1,1)})
];
ROOMS.push(...ROOMS4);

const ROOMS5=[
/* ===== 3.1 Central sterile supply ===== */
RM({id:'cssdrec',d:'cssd',n:['منطقة الاستلام والغسيل','Receiving and decontamination'],rf:'3.1.2.1',p:73,W:2.6,H:2.4,min:6,dim:2,fc:'cssd',svc:1,
 it:[FU('counter',0,0,1.35,.65,{sink:[.25,.12]}),{t:'furn',k:'washer',x:1.4,y:.05,w:1.15,h:.6,l:['غسالة مطهرة','Washer-disinfector']}],door:{w:'b',at:.1,s:.95},
 fig:[f('ppe',.9,1.05,0,1),f('cart',1.9,1.3)],
 rq:[['عند مدخل القسم','At the department entrance'],['المساحة لا تقل عن 6 م² وأقل بعد 2.00 م','At least 6 m² and 2.00 m'],['فصل مسار الأدوات غير النظيفة عن النظيفة','Dirty and clean flows kept apart']],
 eq:{c:[['أحواض غسيل','Wash sinks']],g:[['غسالة مطهرة','Washer-disinfector'],['جهاز موجات فوق صوتية للتنظيف','Ultrasonic cleaner']]}}),
RM({id:'trolw',d:'cssd',n:['منطقة غسيل وتطهير الترولي','Trolley wash bay'],rf:'3.1.2.2',p:73,W:2,H:2.3,min:4,fc:'cssd',svc:1,
 it:[FU('showerT',.2,.15,1.6,1.05,{l:['غسيل الترولي','Trolley wash']}),sink(1.4,1.8)],door:{w:'b',at:.1,s:.95},
 fig:[{t:'cart',x:.75,y:.45,a:0,on:1}],
 rq:[['تسع ترولي واحد على الأقل، بها حوض، 4 م² على الأقل','Takes at least one trolley, with a sink, at least 4 m²']],
 eq:{c:[['أرضية بصفاية','Floor drain'],['حوض','Sink']],g:[['رشاش مياه','Spray hose']]}}),
RM({id:'pack',d:'cssd',n:['منطقة التغليف والتعقيم','Packing and sterilising'],rf:'3.1.2.3',p:73,W:3.2,H:3,min:9,dim:2.5,fc:'cssd',
 it:[FU('autoclave',0,0,1.2,.9),FU('autoclave',1.3,0,1.2,.9),FU('steel',.7,1.5,1.5,.75,{l:['منضدة تغليف','Packing table']}),FU('shelf',3.25,.05,1.4,.4),FU('shelf',3.25,2.05,1.4,.4)],door:{w:'b',at:2.2,s:.95},ex:[{x:3.2,y:0,w:1.5,h:2,l:['مخزن التغليف 3 م²','Wrapping store 3 m²']},{x:3.2,y:2,w:1.5,h:2,l:['مخزن مواد التعقيم 3 م²','Sterilant store 3 m²']}],
 fig:[f('tech',1.05,2.6,0,1),f('tech',1.85,2.6,0,1)],
 rq:[['المساحة لا تقل عن 9 م² وأقل بعد 2.50 م','At least 9 m² and 2.50 m'],['مخزن مواد تغليف 3 م² ومخزن مواد تعقيم 3 م² ملحقان','A 3 m² wrapping store and a 3 m² sterilant store attached'],['مكان للمشرف 6 م² كاشف للمنطقة','A supervisor’s place of 6 m² overlooking the area']],
 eq:{c:[['أجهزة تعقيم (أوتوكلاف)','Autoclaves'],['منضدة تغليف','Packing table']],g:[['جهاز لحام أكياس','Pouch sealer']]}}),
STO({id:'sterst',d:'cssd',n:['مخزن الآلات والمهمات المعقمة','Sterile store and issue'],rf:'3.1.2.4',p:74,W:2.4,H:2.6,addf:[f('hatch',2.12,2.6,90)],min:6,dim:2,fc:'cssd',
 rq:[['المساحة لا تقل عن 6 م² وأقل بعد 2.00 م','At least 6 m² and 2.00 m'],['منفصل عن مسار الأدوات غير النظيفة','Kept apart from the dirty flow']],
 eq:{c:[['أرفف معقمات','Sterile shelving']],g:[['شباك صرف','Issue hatch']]}}),
/* ===== 3.2 Medical records ===== */
OFF({id:'recmgr',d:'rec',n:['مكتب مدير السجلات الطبية','Medical records manager'],rf:'3.2.2',p:75,W:2.4,H:2.6,min:6,who:'tech',
 rq:[['المساحة لا تقل عن 6 م²','At least 6 m²']],eq:{c:[['مكتب','Desk']],g:[['حاسب','Computer']]}}),
RM({id:'recsort',d:'rec',n:['استلام وفرز وتبويب الملفات','Records sorting and filing'],rf:'3.2.2',p:75,W:2.4,H:2.6,min:6,fc:'none',svc:1,
 it:[FU('table',.3,.2,1.8,.7),FU('shelf',1.9,1.3,.5,1.3)],door:{w:'b',at:.1,s:.95},
 fig:[f('ochair',.75,1.2),f('tech',.75,1.2,0,1),f('ochair',1.6,1.2)],
 rq:[['المساحة لا تقل عن 6 م²','At least 6 m²'],['يمكن ضمها إلى مخزن السجلات مع ضم المساحات','May be combined with the records store, adding the areas']],
 eq:{c:[['منضدة فرز','Sorting table']],g:[['أرفف','Shelving']]}}),
STO({id:'recstore',d:'rec',n:['مخزن السجلات الورقية','Paper records store'],rf:'3.2.2',p:75,W:3.4,H:3.6,min:12,
 add:[FU('shelf',1.45,1.1,.5,1.4)],
 rq:[['المساحة لا تقل عن 12 م²','At least 12 m²'],['تخزين آمن وسرية الاسترجاع','Secure storage and confidential retrieval']],
 eq:{c:[['أرفف متحركة','Mobile shelving']],g:[['نظام إطفاء مناسب للورق','Suppression suitable for paper']]}}),
RM({id:'reccomp',d:'rec',n:['غرفة الحاسب الآلي (السجلات)','Records computer room'],rf:'3.2.2',p:75,W:2.8,H:3,min:8,dim:2.4,fc:'none',svc:1,
 it:[FU('rack',.1,.1,.6,.9),FU('rack',.8,.1,.6,.9),DK(2.1,.9,.6,1.2)],door:{w:'b',at:.1,s:.95},
 fig:[f('pc',2.42,1.5,90),f('ochair',1.75,1.5),f('tech',1.75,1.5,90,1)],
 rq:[['المساحة لا تقل عن 8 م² وأقل بعد 2.40 م','At least 8 m² and 2.40 m']],eq:{c:[['دواليب خوادم','Server racks']],g:[['تكييف ونظام UPS','Cooling and UPS']]}}),
/* ===== 3.3 Pharmacy ===== */
RM({id:'phrec',d:'pharm',n:['منطقة استلام الأدوية','Pharmacy receiving'],rf:'3.3.2.1',p:76,W:2.4,H:2.6,min:6,dim:2,fc:'pharm',svc:1,
 it:[FU('counter',0,0,2.4,.6),FU('shelf',1.9,.8,.5,1.2)],door:{w:'b',at:.1,s:1.1},
 fig:[f('tech',.9,.95,0,1),f('cart',1.3,1)],
 rq:[['المساحة لا تقل عن 6 م² وأقل بعد 2.00 م','At least 6 m² and 2.00 m']],eq:{c:[['كاونتر استلام','Receiving counter']],g:[['ترولي نقل','Transport trolley']]}}),
STO({id:'phdry',d:'pharm',n:['المخزن الجاف للأدوية','Pharmacy dry store'],rf:'3.3.2.1',p:76,W:3,H:3.4,min:10,dim:2.7,fc:'pharm',
 rq:[['المساحة لا تقل عن 10 م² وأقل بعد 2.70 م','At least 10 m² and 2.70 m'],['مخزن مواد تغليف 4 م² في حالة وجوده','A packaging store of 4 m² where provided']],
 eq:{c:[['أرفف','Shelving']],g:[['مراقبة حرارة ورطوبة','Temperature and humidity logging']]}}),
RM({id:'phcent',d:'pharm',n:['الصيدلية المركزية','Central pharmacy'],rf:'3.3.2.2',p:76,W:3.4,H:3.6,min:12,dim:3,fc:'pharm',
 it:[FU('shelf',0,0,.5,3.6),FU('shelf',.5,0,2.9,.5),FU('counter',1.2,1.5,1.6,.7),FU('fridge',2.8,.7,.6,.6),FU('counter',3.45,0,1.9,.6,{sink:[.1,.12]})],door:{w:'b',at:2.25,s:1.1},ex:[{x:3.4,y:0,w:2,h:3,l:['معمل تحضير الأدوية 6 م²','Drug preparation lab 6 m²']}],
 fig:[f('tech',2,1.1,180,1),f('tech',1.6,2.55,0,1),f('pc',2.4,1.75,180)],
 rq:[['المساحة لا تقل عن 12 م² وأقل بعد 3.00 م، وتزيد طبقا لعدد الأسرة','At least 12 m² and 3.00 m, larger with bed count'],['معمل تحضير أدوية بحوض 6 م² وأقل بعد 2.00 م','A drug preparation lab with a sink, 6 m² and 2.00 m']],
 eq:{c:[['أرفف','Shelving'],['كاونتر صرف','Dispensing counter']],g:[['ثلاجة أدوية','Drug refrigerator'],['حاسب','Computer']]}}),
RM({id:'retail',d:'pharm',n:['صيدلية الصرف والبيع','Outpatient (retail) pharmacy'],rf:'3.3.3',p:76,W:3.4,H:3.2,min:10,dim:2.7,fc:'pharm',
 it:[FU('shelf',0,0,3.4,.5),FU('shelf',0,.5,.5,1.5),FU('counter',0,2.6,3.4,.6)],door:{w:'b',at:0,s:3.4,o:1,l:['كاونتر على صالة الانتظار','Counter onto the waiting hall']},doors:[{w:'r',at:.6,s:.95}],ex:[{x:3.4,y:0,w:2,h:2,l:['مخزن 4 م²','Store 4 m²']}],
 fig:[f('tech',1.2,2.2,180,1),f('pc',1.2,2.85,180),f('tech',2.3,2.2,180,1)],
 rq:[['المساحة لا تقل عن 10 م² وأقل بعد 2.70 م','At least 10 m² and 2.70 m'],['يلحق بها مخزن 4 م² على الأقل','An attached store of at least 4 m²']],
 eq:{c:[['أرفف','Shelving'],['كاونتر','Counter']],g:[['حاسب ونظام صرف','Computer and dispensing system']]}}),
RM({id:'compound',d:'pharm',n:['غرفة تحضير العلاج النظيفة','Clean compounding room'],rf:'3.3.4.3',p:77,W:3.2,H:2.6,min:8,dim:2.4,mx:['2 م² على الأقل لكل كابينة تدفق صفحي','at least 2 m² per laminar-flow hood'],fc:'cph',
 it:[FU('laf',0,0,1.5,.8),FU('laf',1.65,0,1.5,.8),{t:'window',x:3.2,y:1.2,w:.8,v:1},sink(-1.9,.7,.45,.4),FU('bench',-1.95,1.2,.4,1.3,{l:['منطقة ارتداء الملابس','Gowning bench']}),FU('fridge',4.55,.1,.6,.6)],door:{w:'l',at:1.4,s:.95,sl:1,o:1},ex:[{x:-2,y:.6,w:2,h:2,l:['ردهة 4 م²','Ante-room 4 m²']},{x:3.2,y:0,w:3.2,h:2.6,l:['المراجعة 8 م²','Post-check 8 m²']}],
 fig:[f('ppe',.75,1.2,0,1),f('ppe',2.4,1.2,0,1),f('hatch',3.2,2.1)],
 rq:[['2 م² على الأقل لكل كابينة تدفق صفحي، على ألا تقل مساحة الغرفة عن 8 م² ولا يقل أي بعد بها عن 2.40 م','At least 2 m² per laminar-flow hood, with the room never below 8 m² and no side below 2.40 m'],['نفس الحدود لغرفة الإعداد (2/4/3/3) وغرفة المراجعة (4/4/3/3، ص78): 2 م² لكل كابينة، وبحد أدنى 8 م² و2.40 م لكل غرفة','The same limits for the pre-compounding room (2/4/3/3) and the post-compounding check room (4/4/3/3, p. 78): 2 m² per hood, each room at least 8 m² and 2.40 m'],['ردهة 4 م² (أقل بعد 1.20 م) بحوض ومكان لملابس الحماية','An ante-room of 4 m² (1.20 m) with a basin and gowning space'],['مكان لثلاجة أدوية 4 م²','A 4 m² drug-fridge space']],
 eq:{c:[['كابينات تدفق صفحي','Laminar-flow hoods']],g:[['شباك مناولة','Pass-through hatch'],['ثلاجة','Refrigerator']]}}),
RM({id:'dispense',d:'pharm',n:['مكان صرف الدواء','Dispensing area'],rf:'3.3.4.5',p:78,W:2.8,H:3,min:8,dim:2.4,fc:'pharm',
 it:[FU('shelf',0,0,2.8,.5),FU('counter',0,2.4,2.8,.6)],door:{w:'b',at:0,s:2.8,o:1,l:['شباك صرف','Issue counter']},doors:[{w:'l',at:.7,s:.95}],
 fig:[f('tech',1.4,2,180,1),f('pc',1.4,2.65,180)],
 rq:[['المساحة لا تقل عن 8 م² وأقل بعد 2.40 م','At least 8 m² and 2.40 m']],eq:{c:[['كاونتر','Counter']],g:[['حاسب','Computer']]}}),
OFF({id:'phsup',d:'pharm',n:['غرفة مشرف الصيدلية','Pharmacy supervisor'],rf:'3.3.4.6',p:78,W:2,H:2.4,min:4,who:'tech',
 rq:[['المساحة لا تقل عن 4 م²','At least 4 m²'],['الدخول إليها من غرفة المراجعة','Entered through the post-check room']],eq:{c:[['مكتب','Desk']],g:[['حاسب','Computer']]}}),
/* ===== 3.4 Morgue ===== */
RM({id:'mdrawers',d:'morgue',n:['ثلاجات حفظ الموتى','Mortuary refrigerators'],rf:'3.4.2.1',p:79,W:4,H:4.2,po:'ad',fc:'waste',
 it:[FU('drawers',.4,0,3.2,2.5),FU('steel',1.2,3,1,.6,{l:['ترولي نقل','Body trolley']}),sink(.05,3.75)],door:{w:'b',at:2.6,s:1.2},
 fig:[f('tech',.75,3.3,90,1)],
 rq:[['غرفة مستقلة ومؤمنة بمساحة مناسبة، حسب عدد الأدراج','A separate, secure room of a suitable area, set by the number of drawers'],['أبعاد الدرج لا تقل عن 0.80 × 2.50 م','Each drawer at least 0.80 × 2.50 m on plan'],['مساحة أمام الأدراج لسحب الترولي','Space in front of the drawers to pull out the trolley'],['حوض غسيل أيدي داخل الغرفة في مكان لا يعيق فتح الثلاجات','A handwash basin inside the room, placed so it does not block the refrigerators']],
 eq:{c:[['أدراج تبريد','Refrigerated drawers'],['حوض غسيل أيدي','Handwash basin']],g:[['ترولي رفع','Lifting trolley']]}}),
RM({id:'mprep',d:'morgue',n:['غرفة التحضير والتغسيل والتكفين','Preparation and washing room'],rf:'3.4.2.2',p:79,W:3,H:3.2,min:9,dim:2.7,fc:'waste',
 it:[FU('steel',1,.6,.8,2,{l:['منضدة تغسيل','Washing table']}),FU('counter',2.4,0,.6,1.2,{sink:[2.45,.4]})],door:{w:'b',at:1.95,s:1.05},
 fig:[f('ppe',.55,1.6,90,1),f('ppe',2.25,1.5,-90,1)],
 rq:[['المساحة لا تقل عن 9 م² وأقل بعد 2.70 م','At least 9 m² and 2.70 m'],['غرفة مخلفات ملحقة 3 م²','An attached waste room of 3 m²']],
 eq:{c:[['منضدة تغسيل','Washing table'],['حوض','Sink']],g:[['رشاش مياه','Spray hose']]}}),
WAITR({id:'mfam',d:'morgue',n:['انتظار أهل المتوفى','Family waiting (morgue)'],rf:'3.4.2.3',p:79,W:2.6,H:2.4,ex:[{x:2.6,y:0,w:1.5,h:1.7,l:['دورة مياه','WC']}],addf:[f('wc',3.15,.12)],min:6,seats:3,
 rq:[['المساحة لا تقل عن 6 م²','At least 6 m²'],['دورات مياه كافية لعدد المنتظرين','Enough WCs for the people waiting']],
 eq:{c:[['مقاعد','Seats']],g:[]}}),
/* ===== 3.5–3.7 Kitchen, laundry, stores ===== */
RM({id:'kitrec',d:'kitchen',n:['منطقة الاستلام والتحكم (المطبخ)','Kitchen receiving and control'],rf:'3.5.2.2',p:80,W:2.4,H:2.6,min:6,fc:'kit',svc:1,
 it:[FU('steel',0,0,1.4,.7,{l:['ميزان','Scale']}),DK(1.5,0,.9,.6)],door:{w:'b',at:1.35,s:.95},
 fig:[f('pc',1.95,.3,0),f('tech',1.95,.95,0,1),{t:'cart',x:.2,y:1.2,a:0}],
 rq:[['المساحة لا تقل عن 6 م²','At least 6 m²'],['الأقرب إلى مدخل الخدمة','Closest to the service entrance']],
 eq:{c:[['منضدة استانلس','Stainless table']],g:[['ميزان','Scale']]}}),
RM({id:'kitwaste',d:'kitchen',n:['غرفة مخلفات المطبخ','Kitchen waste room'],rf:'3.5.2.8',p:81,W:2,H:2.1,min:4,fc:'waste',svc:1,
 it:[{t:'furn',k:'bins',x:.1,y:.1,w:1.8,h:.6,l:['حاويات','Bins']},sink(1.4,1.6)],door:{w:'b',at:.1,s:.95},fig:[],
 rq:[['خاصة بالمطبخ وخارجه، 4 م² على الأقل','For the kitchen only, outside it, at least 4 m²']],eq:{c:[['حاويات مغلقة','Lidded bins']],g:[['حوض غسيل','Wash-down sink']]}}),
STO({id:'linen',d:'laundry',n:['مخزن البياضات النظيفة','Clean linen store'],rf:'3.6.2.3',p:82,W:2.4,H:2.6,min:6,fc:'laun',
 addf:[f('cart',.95,1)],
 rq:[['المساحة لا تقل عن 6 م² وتناسب حجم المستشفى','At least 6 m², sized to the hospital'],['يسهل الاتصال بمنطقة التغليف بقسم التعقيم','Easy link to the CSSD packing area']],
 eq:{c:[['أرفف','Shelving']],g:[['عربات بياضات','Linen trolleys']]}}),
STO({id:'cstore',d:'stores',n:['المخزن المركزي','Central store'],rf:'3.7.2',p:84,W:5,H:5.2,min:25,dw:1.2,out:1,
 add:[FU('shelf',1.5,1.4,.5,2.4),FU('shelf',3,1.4,.5,2.4)],addf:[f('cart',2.25,2.2)],
 rq:[['1.00 م² لكل سرير وبحد أدنى 25 م² للمستشفيات أقل من 100 سرير','1.00 m² per bed, minimum 25 m², below 100 beds'],['فوق 100 سرير: 0.50 م² لكل سرير إضافي','Above 100 beds: 0.50 m² for each extra bed'],['باب 1.20 م يفتح للخارج','A 1.20 m door opening outward']],
 eq:{c:[['أرفف','Shelving']],g:[['عربات نقل','Transport trolleys']]}}),
/* ===== 3.8 Maintenance ===== */
LABG({id:'biomed',d:'maint',n:['ورشة الأجهزة الطبية','Biomedical workshop'],rf:'3.8.2',p:85,W:3.4,H:3.6,po:'ad',cen:0,mic:0,fc:'none',
 add:[FU('shelf',2.9,.9,.5,1.4)],
 rq:[['ورش فرعية لصيانة الأجهزة الطبية والإلكترونية في الأقسام التي تحتاجها','Sub-workshops for medical and electronic equipment where departments need them'],['المساحة تتحدد طبقاً لحجم المستشفى وسياسات التشغيل','The area follows the hospital size and operational policy'],['بحد أدنى غرفة هندسة طبية لا تقل عن 6 م² في قسم العمليات، وأخرى في قسم الأشعة إذا زادت أجهزته عن 4','As a minimum, a biomedical engineering room of at least 6 m² in the operating department, and another in imaging if it has more than 4 machines'],['الورشة المركزية ليست مصدراً للضوضاء فيمكن وضعها في أي مكان بالمستشفى','The central workshop is not a noise source, so it may be anywhere in the hospital']],
 eq:{c:[['بنش عمل','Work bench']],g:[['أجهزة قياس ومعايرة','Test and calibration equipment']]}}),
STO({id:'spare',d:'maint',n:['مخزن قطع الغيار','Spare parts store'],rf:'3.8.2',p:85,W:2.8,H:3,min:8,
 rq:[['المساحة لا تقل عن 8 م²','At least 8 m²']],eq:{c:[['أرفف','Shelving']],g:[]}}),
OFF({id:'engmgr',d:'maint',n:['مكتب مدير الإدارة الهندسية','Engineering manager’s office'],rf:'3.8.2',p:85,W:3.4,H:3.6,min:12,dim:2.7,who:'tech',
 add:[FU('table',1.5,2,1.2,.6)],addf:[f('ochair',1.27,2.3),f('ochair',2.95,2.3)],
 rq:[['المستشفيات أكثر من 40 سرير: 12 م² وأقل بعد 2.70 م','Hospitals over 40 beds: 12 m² and 2.70 m'],['مكتب مدير الصيانة 6 م² بمكان لحفظ المستندات والكتالوجات','Maintenance manager’s office of 6 m² with space for records and catalogues']],
 eq:{c:[['مكتب','Desk'],['ترابيزة اجتماعات','Meeting table']],g:[['حاسب','Computer']]}}),
RM({id:'itroom',d:'maint',n:['غرفة الحاسب الآلي المركزية','Central IT room'],rf:'3.8.2',p:85,W:2.4,H:2.6,min:6,fc:'none',svc:1,
 it:[FU('rack',.1,.1,.6,.9),FU('rack',.8,.1,.6,.9),FU('rack',1.5,.1,.6,.9)],door:{w:'b',at:1.35,s:.95},
 fig:[f('tech',.75,1.3,0,1)],
 rq:[['غرفة مركزية 6 م² على الأقل','A central room of at least 6 m²'],['غرف فرعية 2.50 م² في كل دور على نفس المحور','Floor rooms of 2.50 m² on every floor, stacked on the same axis']],
 eq:{c:[['دواليب خوادم','Server racks']],g:[['تكييف دقيق وUPS','Precision cooling and UPS']]}}),
/* ===== 3.9 General management ===== */
OFF({id:'exec',d:'admin',n:['مكتب الإدارة العليا','Senior management office'],rf:'3.9.2',p:86,W:2.8,H:3,min:8,dim:2.7,
 rq:[['المكتب الفردي للإدارة العليا 8 م² وأقل بعد 2.70 م','A single senior office of 8 m² and 2.70 m'],['المكتب الفردي العادي 6 م² وأقل بعد 2.40 م','A standard single office 6 m² and 2.40 m']],
 eq:{c:[['مكتب','Desk']],g:[['حاسب','Computer']]}}),
RM({id:'off2',d:'admin',n:['مكتب لفردين','Two-person office'],rf:'3.9.2',p:86,W:2.8,H:3,min:8,dim:2.7,fc:'none',
 it:[DK(.1,.1,1.2,.7),DK(1.5,.1,1.2,.7),FU('cab',0,1.6,.45,1.3)],door:{w:'b',at:1.75,s:.95},
 fig:[f('pc',.7,.42,0),f('ochair',.7,1.15),f('tech',.7,1.15,0,1),f('pc',2.1,.42,0),f('ochair',2.1,1.15),f('doctor',2.1,1.15,0,1)],
 rq:[['المساحة لا تقل عن 8 م² وأقل بعد 2.70 م','At least 8 m² and 2.70 m']],eq:{c:[['مكتبان','Two desks']],g:[['حاسب','Computers']]}}),
RM({id:'openoff',d:'admin',n:['مكتب مفتوح (محطات عمل)','Open office (workstations)'],rf:'3.9.2',p:86,W:4.4,H:3,min:12,fc:'none',
 it:[DK(.1,.1,2,.7),DK(2.3,.1,2,.7)],door:{w:'b',at:3.3,s:.95},
 fig:[f('pc',.6,.42,0),f('ochair',.6,1.15),f('tech',.6,1.15,0,1),f('pc',1.6,.42,0),f('ochair',1.6,1.15),f('doctor',1.6,1.15,0,1),f('pc',2.8,.42,0),f('ochair',2.8,1.15),f('tech',2.8,1.15,0,1),f('pc',3.8,.42,0),f('ochair',3.8,1.15),f('nurse',3.8,1.15,0,1)],
 rq:[['3 م² لكل فرد في الغرف ذات ثلاث مكاتب أو أكثر، وفي محطات العمل','3 m² per person in rooms of three or more desks, and with workstations']],
 eq:{c:[['محطات عمل','Workstations']],g:[['حاسبات','Computers']]}}),
RM({id:'meet',d:'admin',n:['غرفة الاجتماعات','Meeting room'],rf:'3.9.2',p:86,W:3,H:3.6,min:9,fc:'none',
 it:[FU('table',.7,.8,1.6,1.1)],door:{w:'b',at:2,s:.95},
 fig:[f('ochair',1.1,.5),f('ochair',1.9,.5),f('ochair',.4,1.35),f('ochair',2.6,1.35),f('ochair',1.1,2.2),f('ochair',1.9,2.2),f('doctor',1.1,.5,180,1),f('tech',2.6,1.35,-90,1),f('nurse',1.1,2.2,0,1),f('screen',1.2,3.55,180)],
 rq:[['الغرف متعددة الاستعمالات أو الاجتماعات لا تقل عن 9 م²','Multi-use or meeting rooms at least 9 m²']],eq:{c:[['ترابيزة ومقاعد','Table and chairs']],g:[['شاشة عرض','Display screen']]}}),
STO({id:'adstore',d:'admin',n:['مخزن مستلزمات المكاتب','Office supplies store'],rf:'3.9.3',p:86,W:2.8,H:3,min:8,
 rq:[['المساحة لا تقل عن 8 م²، ويجوز في صورة دواليب','At least 8 m², may be in the form of cabinets']],eq:{c:[['أرفف','Shelving']],g:[]}}),
/* ===== 4.1 Public spaces ===== */
RM({id:'recep',d:'pub',n:['كونتر الاستعلامات وتسجيل المرضى','Reception and registration counter'],rf:'4.1.2',p:88,W:4,H:3.2,min:6,fc:'wait',
 it:[FU('cab',0,0,2,.42),{t:'zone',x:0,y:.42,w:4,h:1,v:1},FU('counter',0,1.42,4,.6)],door:{w:'b',at:0,s:4,o:1,l:['صالة الاستقبال','Entrance hall']},doors:[{w:'r',at:0,s:.42,o:1}],
 fig:[f('ochair',1.1,.95),f('tech',1.1,.95,180,1),f('pc',1.1,1.7,180),f('ochair',2.9,.95),f('nurse',2.9,.95,180,1),f('pc',2.9,1.7,180),f('vis',1.1,2.6,0),f('vis',2.9,2.6,0)],
 rq:[['كونتر ظاهر بالمدخل لا تقل مساحته عن 6 م²','A counter clearly visible at the entrance, at least 6 m²'],['لا يقل البعد بين الكونتر والحائط خلفه عن 1.00 م','At least 1.00 m between the counter and the wall behind it'],['لا يسمح بمسار عام خلف الكونتر يكشف الشاشات','No public route behind the counter that exposes screens']],
 eq:{c:[['كونتر','Counter']],g:[['حاسبات','Computers'],['نظام أرقام انتظار','Queue system']]}}),
OFF({id:'cash',d:'pub',n:['غرفة الحسابات والخزينة','Cashier and accounts'],rf:'4.1.2',p:88,W:2.4,H:2.6,min:6,who:'tech',
 add:[{t:'window',x:2.4,y:1.2,w:.9,v:1}],
 rq:[['المساحة لا تقل عن 6 م² وعلى اتصال سهل بالمدخل','At least 6 m², easily reached from the entrance']],eq:{c:[['مكتب','Desk'],['شباك','Service window']],g:[['خزينة','Safe']]}}),
/* ===== 4.2 Circulation ===== */
RM({id:'corr',d:'circ',n:['ممر حركة المرضى','Patient corridor'],rf:'4.2.1',p:88,W:7,H:2.1,min:0,fc:'corr',svc:1,
 it:[{t:'zone',x:5.6,y:0,w:1.4,h:2.1,v:2.1}],door:{w:'l',at:0,s:2.1,o:1},doors:[{w:'r',at:0,s:2.1,o:1},{w:'t',at:1.2,s:1.2,out:1,l:['غرفة مريض','Patient room']},{w:'t',at:3.6,s:1.1,out:1,l:['عيادة','Clinic']}],
 fig:[f('nurse',1.5,1.45,90),{t:'cart',x:1.85,y:1.25,a:0},f('vis',4,.75,-90),f('doctor',3.2,1.5,90)],
 rq:[['عرض مسارات الحركة 1.20 م على الأقل، و1.40 م مع منحدرات','Circulation routes at least 1.20 m wide, 1.40 m with ramps'],['ممرات ترولي المرضى 1.40 م، وتزيد إلى 2.10 م في مناطق الدوران','Patient trolley routes 1.40 m, rising to 2.10 m where trolleys turn'],['ممرات المرضى 1.50 م في الطوارئ والعمليات والولادة والمناظير والقسطرة','Patient corridors 1.50 m in emergency, theatres, obstetrics, endoscopy and cath lab'],['الطوارئ 1.80 م لطرقة الفرز والإنعاش؛ العمليات والولادة 2.10 م لدوران الترولي','Emergency 1.80 m at triage and resuscitation; theatres and obstetrics 2.10 m where trolleys turn'],['خالية من العوائق','Free of obstructions']],
 eq:{c:[['درابزين حماية','Handrail and bumper rail']],g:[]}}),
RM({id:'lift',d:'circ',n:['مصعد المرضى','Patient lift'],rf:'4.2.2.1',p:89,W:3,H:4.3,min:0,fc:'corr',svc:1,
 it:[FU('car',.95,0,1.1,2.1,{l:['كابينة 1.10 × 2.10','Car 1.10 × 2.10']}),{t:'zone',x:0,y:2.1,w:3,h:2.2,v:2.2}],door:{w:'b',at:0,s:3,o:1,l:['الممر','Corridor']},
 fig:[f('nurse',.5,3.2,0)],
 rq:[['مصعد واحد على الأقل للمرضى على ترولي: كابينة 1.10 × 2.10 م','At least one lift for patients on trolleys: car 1.10 × 2.10 m'],['البعد المواجه لباب المصعد لا يقل عن 2.20 م','At least 2.20 m clear in front of the lift door']],
 eq:{c:[['مصعد أسرة','Bed lift']],g:[]}}),
RM({id:'stair',d:'circ',n:['سلم الهروب','Escape stair'],rf:'4.2.2.2',p:90,W:2.6,H:5.4,min:0,fc:'corr',svc:1,
 it:[{t:'zone',x:0,y:0,w:2.6,h:1.8,v:1.8},FU('stair',0,1.8,1.2,3.6),FU('stair',1.4,1.8,1.2,3.6)],door:{w:'b',at:0,s:1.2,o:1},
 fig:[],
 rq:[['عرض الدرج لا يقل عن 1.20 م','Flight width at least 1.20 m'],['بسطة سلم الهروب لا تقل عن 2.60 × 1.80 م','Escape-stair landing at least 2.60 × 1.80 m'],['يجوز تقليل عمق البسطة عند زيادة عرض الدرج إلى 1.30 م','The landing may be shallower if the flight is 1.30 m wide']],
 eq:{c:[['درابزين','Handrails']],g:[]}}),
RM({id:'ramp',d:'circ',n:['منحدر المرضى','Patient ramp'],rf:'4.2.2.3',p:90,W:7.6,H:1.5,min:0,fc:'corr',svc:1,
 it:[{t:'zone',x:0,y:0,w:1.6,h:1.5,v:1.6},FU('ramp',1.6,0,6,1.5,{l:['ميل 1:12','Slope 1:12']})],door:{w:'l',at:0,s:1.5,o:1},
 fig:[],
 rq:[['الميل لا يزيد عن 1:12، والطول بدون بسطة لا يزيد عن 9 م','Slope no steeper than 1:12, at most 9 m between landings'],['عرض المنحدر لا يقل عن 1.50 م','Ramp at least 1.50 m wide'],['البسطة عند تغيير الاتجاه لا تقل عن 1.60 م','Landings at turns at least 1.60 m'],['فارق المنسوب بدون بسطة لا يزيد عن 0.75 م، وكوبستة إذا زاد عن 0.60 م','At most 0.75 m rise without a landing; a kerb if the rise exceeds 0.60 m']],
 eq:{c:[['درابزين على الجانبين','Handrails both sides']],g:[]}}),
/* ===== 4.3 Doors ===== */
RM({id:'doorw',d:'doors',n:['عروض الأبواب حسب نوع الفراغ','Door widths by room type'],rf:'4.3',p:90,W:8.6,H:2.1,min:0,fc:'corr',svc:1,
 it:[],door:{w:'l',at:0,s:2.1,o:1},doors:[{w:'r',at:0,s:2.1,o:1},
  {w:'t',at:.2,s:1.2,out:1,l:['مريض 1.20','Patient 1.20']},{w:'t',at:1.7,s:.95,out:1,l:['حمام 0.95','WC 0.95']},{w:'t',at:2.95,s:1.1,out:1,l:['عيادة 1.10','Clinic 1.10']},{w:'t',at:4.35,s:1.4,out:1,l:['هجين 1.40','Hybrid 1.40']},{w:'t',at:6.05,s:.95,out:1,l:['إداري 0.95','Office 0.95']},{w:'t',at:7.3,s:.9,out:1,l:['خدمي 0.90','Service 0.90']}],
 fig:[],
 rq:[['أي باب لدخول مريض على ترولي أو سرير لا يقل عن 1.20 م، و1.00 م للمترجلين والمقاعد المتحركة','Any door for a patient on a trolley or bed at least 1.20 m; 1.00 m for walking or wheelchair users'],['غرف المرضى والعزل والعمليات 1.20 م (العزل والعمليات ذاتية الغلق)؛ العمليات الهجين 1.40 م','Patient, isolation and operating rooms 1.20 m (isolation and ORs self-closing); hybrid OR 1.40 m'],['الحمامات 0.95 م تفتح للخارج أو منزلقة للمرضى','Toilets 0.95 m, opening outward or sliding for patients'],['العيادات والمعامل 1.10 م؛ الإدارية والخدمية 0.95 م؛ الغرف الخدمية 0.90 م','Clinics and labs 1.10 m; administrative 0.95 m; service rooms 0.90 m'],['المخازن الكبيرة 1.20 م تفتح للخارج','Large stores 1.20 m, opening outward']],
 eq:{c:[],g:[]}}),
/* ===== 4.4 Signage ===== */
RM({id:'signs',d:'sign',n:['اللافتات والعلامات الإرشادية','Signs and wayfinding'],rf:'4.4.3.3',p:92,W:6,H:2.1,min:0,fc:'corr',svc:1,
 it:[],door:{w:'l',at:0,s:2.1,o:1},doors:[{w:'r',at:0,s:2.1,o:1},{w:'t',at:1,s:1.2,out:1},{w:'t',at:3.6,s:1.1,out:1}],
 fig:[{t:'signR',x:2.55,y:.1,a:0},{t:'signR',x:4.95,y:.1,a:0},{t:'sign',x:5.6,y:1.05,a:90},{t:'ext',x:.3,y:.12,a:0},f('vis',3,1.3,90)],
 rq:[['ترقيم الغرف لأغراض الصيانة، ولافتة باسم ووظيفة كل غرفة عند بابها','Rooms numbered for maintenance, with a sign naming each room and its use at its door'],['تمييز لافتات التوجيه إلى الطوارئ عن لافتات مداخل المستشفى','Emergency direction signs distinct from hospital entrance signs'],['لافتات مخارج الطوارئ ومعدات الإطفاء ظاهرة','Emergency exit and fire-equipment signs clearly visible']],
 eq:{c:[['لافتات الغرف','Room signs'],['لافتات مخرج مضيئة','Illuminated exit signs']],g:[['طفاية حريق','Fire extinguisher']]}})
];
ROOMS.push(...ROOMS5);

/* ===== Part 2, Chapter 4: electrical, nurse call, ventilation and filters =====
   Hand-transcribed from scanned pages 165 to 189 of «المعايير التصميمية للمستشفيات والمنشآت الصحية – الجزء الثاني»,
   الباب الرابع: متطلبات نظم البناء والشبكات الخدمية. Clause numbers are written as printed in the book. */
/* Table 4-1 outlets in patient-care areas (guidance), p.168: [item, place, text] */
const P2O={
 o1:[1,['غرف المرضى','Patient rooms'],['مآخذ مزدوجة (Duplex) بطرف أرضي: مأخذ واحد لكل سرير على الأقل، ومأخذ لجهاز التليفزيون، ومأخذ على كل حائط بالغرفة، ومأخذ إضافي لكل سرير مزود بمحرك.','Duplex earthed outlets: at least one per bed, one for the TV, one on each wall of the room, and one more for each motorised bed.']],
 o2:[2,['العناية بالحالات الحرجة والعناية المركزة وحديثي الولادة','Critical care, ICU, paediatric critical care and newborn'],['6 مآخذ مزدوجة على جانبي رأس كل سرير أو مهد، 50% منها على الأقل على تغذية الطوارئ وبلون مميز.','6 duplex outlets on both sides of each bed or cot head; at least 50% on the emergency supply, in a distinct colour.']],
 o3:[3,['غرفة الرعاية المتوسطة','Intermediate care room'],['4 مآخذ مزدوجة لكل سرير، اثنان على كل جانب من جوانب السرير.','4 duplex outlets per bed, two on each side of the bed.']],
 o4:[4,['الحضانات','Nurseries'],['مأخذ مزدوج واحد (2) بتوصيلة أرضي لكل مهد لنوم الطفل.','Duplex earthed outlets (2) for each cot.']],
 o5:[5,['غرف المخاض والولادة والنقاهة (LDRP)','Labour, delivery, recovery, postpartum'],['نفس عدد المآخذ كما في غرف المرضى (البند 1).','The same outlets as patient rooms (item 1).']],
 o6:[6,['غرف علاج الإصابات والإنعاش','Trauma and resuscitation'],['8 مآخذ مزدوجة على جانبي رأس كل سرير.','8 duplex outlets on both sides of each bed head.']],
 o7:[7,['قسم الطوارئ: غرف الفحص والعلاج','Emergency: examination and treatment rooms'],['6 مآخذ مزدوجة على جانبي رأس كل سرير، 50% منها على تغذية الطوارئ، مميزة ببطاقة أو بلون خاص.','6 duplex outlets on both sides of each bed head; 50% on the emergency supply, marked by a label or a special colour.']],
 o8:[8,['طاولة العلاج أو الفحص','Treatment or examination table'],['2 مأخذ مزدوج.','2 duplex outlets.']],
 o9:[9,['غرف العمليات والتوليد','Operating and delivery'],['6 مآخذ في وضع مناسب لرأس طاولة العمليات، و16 مأخذ مفرد أو 8 مزدوجة إذا استُخدمت أشعة نقالة أو ليزر، مع مآخذ إضافية مخصصة لهذه الأجهزة.','6 outlets placed to suit the head of the table; 16 single or 8 duplex where mobile X-ray or laser is used, plus extra outlets dedicated to that equipment.']],
 o10:[10,['وحدات الغسيل الكلوي','Renal dialysis units'],['2 مأخذ مزدوج على جانبي رأس كل سرير أو كرسي، 50% منها على تغذية الطوارئ وبلون خاص.','2 duplex outlets on both sides of each bed or recliner head; 50% on the emergency supply, in a special colour.']]};
/* Table 4-2 lighting (guidance), pp.170-173: [group, row, horizontal lux, vertical lux, page] */
const LG2={ae:['مباني الرعاية الصحية','Healthcare buildings'],aut:['التشريح والمشرحة','Autopsy and mortuary'],cssd:['تجهيزات التعقيم المركزي','Central sterile supply'],cor:['الطرقات','Corridors'],cc:['مناطق الرعاية الحرجة','Critical care areas'],dent:['أماكن علاج الأسنان','Dental treatment'],cl:['حجرة النقاهة (العيادات)','Clinic rooms'],frac:['قسم الكسور','Fracture department'],lab:['المعامل','Laboratories'],lin:['غرف البياضات','Linen rooms'],nur:['قسم التمريض','Nursing department'],ns:['محطات التمريض','Nurse stations'],ob:['جناح التوليد','Obstetrics suite'],psy:['أقسام العلاج النفسي','Psychiatric departments'],wd:['غرف المرضى','Patient rooms'],pt:['قسم العلاج الطبيعي','Physiotherapy'],rec:['الإفاقة من التخدير','Recovery from anaesthesia'],rt:['جناح العلاج الإشعاعي','Radiotherapy suite'],or:['العمليات','Operating suite'],wt:['مناطق الانتظار','Waiting areas']};
const LUX={
 'ae.r':['ae',['استقبال الحوادث','Accident and emergency reception'],'500','100',170],'ae.a':['ae',['التخدير','Anaesthesia'],'500','100',170],
 'aut.g':['aut',['غرفة التشريح (عام)','Autopsy room, general'],'500','100',170],'aut.t':['aut',['طاولة التشريح','Autopsy table'],'3000–10000','500',170],'aut.m':['aut',['المشرحة','Mortuary'],'300','50',170],
 'cssd.i':['cssd',['الفحص (عام)','Inspection, general'],'500','100',170],'cssd.p':['cssd',['مكان الفحص','Inspection point'],'1000','300',170],'cssd.w':['cssd',['مكان العمل (عام)','Work area, general'],'300','50',170],'cssd.s':['cssd',['عملية التخزين','Storage'],'300','50',170],
 'cor.d':['cor',['مناطق التمريض، نهاراً','Nursing areas, day'],'100','30',170],'cor.n':['cor',['مناطق التمريض، ليلاً','Nursing areas, night'],'50','30',170],'cor.o':['cor',['مناطق العمليات والاستشفاء والمعامل','Operating, inpatient and laboratory areas'],'500','30',170],
 'cc.g':['cc',['عام','General'],'50','30',170],'cc.x':['cc',['الفحص','Examination'],'500','100',170],'cc.h':['cc',['غسيل الأيدي','Handwashing'],'1000','—',170],'cc.c':['cc',['حجرة منظار المثانة','Cystoscopy room'],'500','100',170],
 'dent.g':['dent',['عام','General'],'300','50',171],'dent.x':['dent',['جهاز الفحص','Examination unit'],'500','100',171],'dent.o':['dent',['جهاز تجويف الفم','Oral cavity'],'3000–10000','500',171],
 'cl.g':['cl',['عام','General'],'100','30',171],'cl.d':['cl',['وحدة الغسيل الكلوي','Renal dialysis unit'],'1000','300',171],'cl.e':['cl',['رسم القلب وحجرة العينات (عام)','ECG and specimen room, general'],'30','30',171],'cl.er':['cl',['عيادة الطوارئ الخارجية (عام)','Emergency outpatient clinic, general'],'500','100',171],'cl.en':['cl',['حجرة المنظار (عام)','Endoscopy room, general'],'500','100',171],'cl.v':['cl',['الفحص المهبلي','Vaginal examination'],'300','30',171],'cl.ey':['cl',['جراحة العيون','Eye surgery'],'3000–10000','500',171],
 'frac.g':['frac',['عام','General'],'500','100',171],'frac.t':['frac',['منطقة علاج الكسور','Fracture treatment area'],'1000','300',171],'frac.i':['frac',['منطقة العلاج بالاستنشاق','Inhalation therapy area'],'300','50',171],
 'lab.c':['lab',['معمل وظائف القلب','Cardiac function lab'],'500','100',171],'lab.s':['lab',['معمل جمع العينات','Specimen collection lab'],'500','100',171],
 'lin.s':['lin',['تنظيف البياضات المتسخة','Soiled linen'],'300','30',171],'lin.c':['lin',['غرفة البياضات النظيفة المركزية','Central clean linen'],'300','30',171],'lin.l':['lin',['غرف دواليب الملابس','Locker rooms'],'50','30',171],'lin.p':['lin',['حجرة العروض الطبية','Medical photography room'],'1000','300',171],'lin.r':['lin',['السجلات الطبية','Medical records'],'500','100',171],
 'nur.g':['nur',['عام','General'],'50','30',171],'nur.o':['nur',['الملاحظة والعلاج','Observation and treatment'],'500','100',171],
 'ns.g':['ns',['عام','General'],'300','50',172],'ns.d':['ns',['منصة الاستعلام','Enquiry desk'],'500','100',172],'ns.cd':['ns',['الطرقات، نهاراً','Corridors, day'],'50','30',172],'ns.cn':['ns',['الطرقات، ليلاً','Corridors, night'],'30','30',172],'ns.m':['ns',['غرف الأدوية','Medication rooms'],'500','100',172],
 'ob.g':['ob',['عام','General'],'100','30',172],'ob.i':['ob',['الغرف الداخلية','Inner rooms'],'500','100',172],'ob.c':['ob',['كشك الولادة','Delivery cubicle'],'1000','300',172],'ob.a':['ob',['استقبال حالات الولادة (عام)','Delivery reception, general'],'3000–10000','—',172],'ob.s':['ob',['منطقة غسيل وتعقيم الأيدي (عام)','Scrub area, general'],'1000','300',172],'ob.t':['ob',['طاولة الولادة','Delivery table'],'3000–10000','500',172],'ob.r':['ob',['الإفاقة','Resuscitation'],'3000–10000','500',172],'ob.p':['ob',['منطقة بعد الولادة','Postnatal area'],'500','100',172],
 'psy.g':['psy',['مناطق العلاج (عام)','Treatment areas, general'],'300','50',172],'psy.t':['psy',['طاولات ومنصات العلاج','Treatment tables and desks'],'500','100',172],
 'wd.g':['wd',['عام','General'],'50','30',172],'wd.o':['wd',['الملاحظة','Observation'],'30','30',172],'wd.x':['wd',['الفحص الدقيق','Close examination'],'500','100',172],'wd.r':['wd',['القراءة','Reading'],'300','50',172],'wd.w':['wd',['دورات المياه','Toilets'],'300','30',172],
 'pt.g':['pt',['الجمنازيوم','Gymnasium'],'300','50',172],'pt.h':['pt',['غرف العلاج بالمياه','Hydrotherapy rooms'],'300','50',172],'pt.c':['pt',['أكشاك العلاج','Treatment cubicles'],'300','50',172],
 'rec.g':['rec',['عام','General'],'500','100',172],'rec.i':['rec',['داخلي','Local'],'3000–10000','500',172],'rec.l':['rec',['معمل وظائف الرئتين','Lung function lab'],'500','100',172],
 'rt.g':['rt',['عام','General'],'30','30',173],'rt.i':['rt',['التصوير بالأشعة','Imaging'],'30','30',173],'rt.t':['rt',['قسم العلاج الإشعاعي','Radiotherapy'],'50','30',173],
 'or.g':['or',['غرف العمليات (عام)','Operating rooms, general'],'3000–10000','500',173],'or.t':['or',['منضدة العمليات','Operating table'],'3000–10000','500',173],'or.s':['or',['غرفة تنظيف الأيدي والتعقيم','Scrub room'],'1000','300',173],'or.st':['or',['غرفة الأدوات المعقمة','Sterile instruments room'],'300','50',173],'or.c':['or',['غرفة تنظيف الأدوات','Instrument cleaning room'],'500','100',173],'or.a':['or',['غرفة تخزين المخدر','Anaesthetic store'],'100','30',173],'or.p':['or',['حجرة التجهيز للجراحة','Surgical preparation room'],'500','100',173],'or.w':['or',['منطقة انتظار المريض لإجراء الجراحة','Patient waiting before surgery'],'500','100',173],'or.wc':['or',['دورات المياه','Toilets'],'100','30',173],'or.sv':['or',['غرفة الخدمات','Services room'],'300','100',173],
 'wt.g':['wt',['عام','General'],'100','30',173],'wt.r':['wt',['مكان للقراءة (موضعية)','Reading place (local)'],'300','50',173]};
/* Table 4-5 ventilation, pp.181-183: [row, pressure (طرد = air flows out, تغذية = air flows in), outdoor ACH, total ACH, all exhausted outdoors, recirculated by room units, RH %, design °C, page] */
const VEN={
 pr:[['غرفة مريض','Patient room'],'','2','6','','','','21–24',181],wc:[['غرفة دورة المياه','Toilet room'],'i','','10','y','','','',181],
 nur:[['جناح حضانة لحديثي الولادة','Newborn nursery suite'],'','2','6','','n','30–60','22–26',181],
 pe:[['غرفة عزل عن الوسط المحيط','Protective isolation room'],'i','2','12','','n','','24',181],aii:[['غرفة عزل لمنع العدوى بانتقال بالهواء','Airborne infection isolation room'],'i','2','12','y','n','','24',181],
 ante:[['غرفة عزل بالبهو (Ante-room)','Isolation ante-room'],'io','','10','','n','','',181],cor:[['ممر أو طرقة مرضى','Patient corridor'],'','','2','','','','',181],
 del:[['غرفة ولادة','Delivery room'],'o','3','15','','n','','20–23',181],ldr:[['غرفة مخاض / ولادة / إنعاش','Labour / delivery / recovery'],'','2','6','','','30–60','21–24',181],lpp:[['غرفة مخاض / نقاهة / نفاس بعد الولادة','Labour / recovery / postpartum'],'','2','6','','','','21–24',181],
 or:[['غرف عمليات جراحية','Operating rooms'],'o','3','15','','n','30–60','21–24',181],rec:[['غرفة نقاهة','Recovery room'],'','2','6','','n','30–60','21–24',181],
 icu:[['عناية حرجة أو مركزة','Critical or intensive care'],'','2','6','','n','30–60','21–24',181],imc:[['عناية متوسطة','Intermediate care'],'','2','6','','n','','21–24',181],
 nicu:[['عناية مركزة لحديثي الولادة','Neonatal intensive care'],'','2','6','','','30–60','21–24',181],trt:[['غرفة علاج','Treatment room'],'','','6','','n','30–60','21–24',181],
 tra:[['غرف علاج الإصابات (Trauma)','Trauma rooms'],'o','3','15','','n','30–60','21–24',181],bro:[['غرفة فحص الرئة بالأشعة','Chest / lung examination room'],'i','2','12','','n','30–60','21–24',181],
 tri:[['غرفة فرز (Triage)','Triage room'],'i','2','12','y','','30–60','21–24',181],ewt:[['غرفة انتظار','Waiting room'],'i','2','12','y','','','21–24',181],
 proc:[['غرفة إجراءات (Procedure room)','Procedure room'],'o','3','15','','n','30–60','21–24',181],las:[['غرفة علاج العيون بالليزر','Laser eye room'],'o','3','15','','n','30–60','21–24',181],
 xs:[['أشعة سينية (جراحة / عناية مركزة / قسطرة)','X-ray (surgery / critical care / catheterisation)'],'o','','8','','n','30–60','21–24',181],
 meds:[['غرفة علاج بالأدوية','Medication room'],'o','','4','','','','',181],
 cw:[['غرفة عمل نظيفة – غرفة حجز في مكان نظيف','Clean workroom or clean holding'],'o','','4','','','','',182],soil:[['غرفة تشغيل نفايات أو الاحتفاظ بفضلات','Soiled workroom or soiled holding'],'i','','10','y','','','',182],
 ex:[['غرفة فحص','Examination room'],'','','6','','','','24',182],tr2:[['غرفة علاج','Treatment room'],'','','6','','','','24',182],pt:[['علاج طبيعي وعلاج بالمياه','Physical therapy and hydrotherapy'],'i','','6','','','','24',182],
 endo:[['غرفة مناظير جهاز هضمي','GI endoscopy room'],'','2','6','','n','30–60','20–23',182],ecl:[['غرفة تجهيز أجهزة المناظير','Endoscope cleaning room'],'i','','10','y','n','','',182],
 img:[['تصوير أشعة سينية تشخيصية وعلاجية','Diagnostic and treatment X-ray'],'','','6','','','','24',182],dark:[['غرفة مظلمة','Darkroom'],'i','','10','y','n','','',182],iwt:[['غرفة انتظار للتصوير','Imaging waiting room'],'','2','12','y','','','21–24',182],
 lab:[['معامل: عمومية','Laboratory, general'],'','','6','','','','24',182],bch:[['كيمياء حيوية','Biochemistry'],'i','','6','y','n','','24',182],cyt:[['علم الخلايا','Cytology'],'i','','6','y','n','','24',182],gls:[['غسيل زجاج','Glass washing'],'i','','10','y','','','24',182],
 his:[['علم الأنسجة','Histology'],'i','','6','y','n','','24',182],mic:[['علم الجراثيم','Microbiology'],'i','','6','y','n','','24',182],nuc:[['طب نووي','Nuclear medicine'],'i','','10','y','','','24',182],
 pat:[['علم الأمراض','Pathology'],'i','','12','y','n','','24',182],ser:[['علم الأمصال','Serology'],'i','','10','y','n','','21',182],ster:[['تعقيم','Sterilising'],'i','','','y','','','21',182],
 aut:[['غرفة تشريح','Autopsy room'],'i','','','y','n','','21',182],body:[['غرفة الاحتفاظ بجثث غير مجمدة','Non-refrigerated body holding'],'i','','','y','n','','21',182],
 ph:[['صيدلية','Pharmacy'],'o','','4','','','','',182],food:[['مركز إعداد أطعمة','Food preparation'],'','','10','','n','','',182],ware:[['غسيل بالماء','Warewashing'],'i','','10','y','n','','',182],
 dst:[['تخزين معتمد على تاريخ صلاحية','Dietary storage'],'i','','2','','','','',182],lau:[['مغسلة / عام','Laundry, general'],'','','10','y','','','',182],sl:[['ملايات متسخة (تصنيف وتخزين)','Soiled linen sorting and storage'],'i','','10','y','n','','',182],
 cl:[['تخزين ملايات نظيفة','Clean linen storage'],'o','','2','','','','',182],chu:[['ملاءات متسخة وغرفة مهملات','Soiled linen and trash room'],'i','','10','y','n','','',182],bp:[['غرفة تخزين أواني أسرة','Bedpan room'],'i','','10','y','n','','24',182],
 bath:[['غرفة حمام','Bathroom'],'i','','10','y','n','','',183],jan:[['غرفة تدبير مؤن','Janitor’s closet'],'i','','10','y','','','',183],
 eto:[['غرفة تعقيم بغاز أكسيد الإيثيلين','Ethylene oxide sterilizer room'],'i','','10','y','n','30–60','24',183],steq:[['غرفة معدات التعقيم','Sterilizer equipment room'],'i','','10','y','','','',183],
 dec:[['غرفة المهمات المتسخة أو لإزالة التلوث','Soiled or decontamination room'],'i','','6','y','n','','20–23',183],cwk:[['غرفة عمل نظيفة (التعقيم المركزي)','Clean workroom (central supply)'],'o','','4','','n','30–60','24',183],sst:[['مخزن تعقيم','Sterile storage'],'o','','4','','','70 max','',183]};
/* Table 4-4 nurse call, p.178: device columns, 2 = required, 1 = optional */
const NCD=[['موقع المريض','Patient station'],['موقع الحمام','Bath station'],['طاقم الطوارئ','Staff emergency'],['موقع النداء','Code call'],['التمريض الرئيسي','Nurse master station'],['موقع الخدمة','Duty station']];
const NCT={
 bed:[['سرير مريض مقيم','Inpatient bed'],'221000'],wc:[['حمام وتواليت المريض','Patient bath and toilet'],'020000'],ns:[['محطة التمريض','Nurse station'],'000020'],
 cln:[['غرفة تنظيف','Clean room'],'000002'],sup:[['غرفة إمدادات','Supply room'],'000001'],sw:[['ورشة صيانة المعدات الملوثة','Soiled workroom'],'000002'],sh:[['غرفة تجميع المعدات الملوثة','Soiled holding'],'000001'],
 prep:[['غرفة معالجة تحضيرية','Medication preparation room'],'000002'],ex:[['غرفة فحص وعلاج','Examination and treatment room'],'102002'],lng:[['استراحة الطاقم المعالج','Staff lounge'],'000002'],
 lin:[['مخزن البياضات النظيفة','Clean linen store'],'000001'],nou:[['غرفة التغذية','Nourishment room'],'000001'],eqs:[['مخزن معدات','Equipment store'],'000001'],mp:[['غرفة متعددة الأغراض','Multipurpose room'],'000001'],
 or:[['العمليات (خروج من العمليات)','Operating suite'],'002100'],prr:[['غرف تجهيز','Preparation rooms'],'002100'],del:[['وحدة ولادة','Delivery unit'],'202200'],
 pacu:[['الإنعاش بعد التخدير','Post-anaesthesia recovery'],'102210'],ph2:[['الإنعاش – مرحلة ثانية','Phase II recovery'],'202110'],er:[['غرف طوارئ وحجر صحي','Emergency and isolation rooms'],'202210'],
 pp:[['منطقة تجهيز المرضى','Patient preparation area'],'202110'],icu:[['أسرة الرعاية المركزة','Intensive care beds'],'202210'],nb:[['رعاية حديثي الولادة','Newborn care'],'002010'],
 ang:[['تصوير الأوعية بالأشعة','Angiography'],'102210'],mri:[['أشعة الرنين المغناطيسي','MRI'],'102200'],opx:[['فحص العيادات الخارجية','Outpatient examination'],'100100'],
 opw:[['انتظار العيادات الخارجية','Outpatient waiting'],'100000'],sec:[['أماكن اختلاء مرضى نفسانيين','Psychiatric seclusion'],'002000'],opwc:[['حمامات العيادات الخارجية','Outpatient toilets'],'010000'],psy:[['غرف مرضى نفسانيين','Psychiatric patient rooms'],'100000']};
/* Table 4-6 filters, p.189: [row, banks, bank 1, bank 2] */
const FLT={
 a:[['مناطق العناية بالمرضى والعلاج والتشخيص، والمناطق التي توفر خدمات مباشرة أو إمدادات نظيفة مثل التعقيم أو العمليات النظيفة','Patient care, treatment and diagnosis, and areas giving direct service or clean supplies such as sterilising or clean procedures'],2,'MERV 8 (30%)','MERV 14 (90%)'],
 b:[['غرفة عزل المرضى','Protective isolation room'],2,'MERV 8 (30%)','MERV 17 (99.9%)'],
 c:[['المعامل','Laboratories'],1,'MERV 13 (80%)',''],
 d:[['الإدارة والمخازن الرئيسية ومناطق الاحتفاظ بالنفايات ومناطق إعداد الأطعمة والمغاسل','Administration, main stores, waste holding, food preparation and laundries'],1,'MERV 8 (30%)','']};
/* Table 4-3 medical location groups, p.174 */
const MGR={0:['لا توجد به أجزاء مستخدمة (Applied parts) مع المريض.','No applied parts are used on the patient.'],1:['أجزاء مستخدمة مع المريض خارجياً، أو جراحياً في أي جزء من الجسم عدا ما في المجموعة 2.','Applied parts used externally, or invasively anywhere on the body except as in group 2.'],2:['أجزاء مستخدمة في تطبيقات مثل إجراءات داخل القلب وغرف العمليات والمعالجات الحيوية التي قد يعرّض انقطاع التغذية فيها حياة المريض للخطر.','Applied parts used for intracardiac procedures, operating theatres and vital treatments where loss of supply could endanger the patient’s life.']};
/* Power (clauses 4/2/3/1 to 3/3/2/4, pp.165-166): u = on UPS (and the generator), g = equipment on the emergency generator, l = emergency lighting only */
const PWR={u:[['يتغذى من مصدر غير قابل للفصل UPS بالإضافة لمولد الطوارئ','On an uninterruptible supply (UPS) as well as the emergency generator'],'3/3/2/4',166],g:[['أجهزة الغرفة على مولد الطوارئ (يعمل خلال 15 إلى 60 ثانية عبر مفتاح ATS)','Room equipment on the emergency generator (on within 15 to 60 s via an ATS)'],'1/3/2/4',165],l:[['إنارة طوارئ جزئية فقط','Partial emergency lighting only'],'2/3/2/4',165]};
/* Room → Part 2 data. Fields: outlets | lighting rows | ventilation rows | nurse call row | filter | medical location group | power */
const MEPMAP=`single|o1|wd.g,wd.r,wd.x,wd.o|pr,wc|bed|a|1|l
shared|o1|wd.g,wd.r,wd.x,wd.o|pr,wc|bed|a|1|l
iso|o1|wd.g,wd.x|aii,ante|er|a|1|l
icu|o2|cc.g,cc.x,cc.h|icu|icu|a|2|u
exam|o8|nur.o|ex|opx|a|1|
exam-surg|o8|nur.o|ex|opx|a|1|g
exam-gyn|o8|nur.o,cl.v|ex|opx|a|1|
minor|o8|cc.x,or.p|proc|ex|a|1|g
dental|o8|dent.g,dent.x,dent.o|ex|opx|a|1|g
triage|o7|ae.r|tri|er|a|1|g
resus|o6|ae.r,cc.x|tra|er|a|2|g
obs|o7|wd.g,wd.x|pr|er|a|1|g
plaster|o8|frac.g,frac.t|tr2|ex|a|1|g
or|o9|or.g,or.t|or|or|a|2|u
or-major|o9|or.g,or.t|or|or|a|2|u
or-hybrid|o9|or.g,or.t|or,xs|or|a|2|u
anes||ae.a||prr|a|2|u
pacu||rec.g,rec.i|rec|pacu|a|1|g
cs|o9|or.g,or.t,ob.r|or|del|a|2|u
labor|o5|ob.g,ob.i|ldr|del|a|1|g
delivery|o9|ob.t,ob.r,ob.s|del|del|a|1|g
ldr|o5|ob.i,ob.t,ob.r|ldr|del|a|1|g
ldrp|o5|ob.i,ob.t,ob.p|lpp|del|a|1|g
xray||rt.i|img||a|1|g
fluoro||rt.i|img||a|1|g
ct||rt.i|img||a|1|u
mri||rt.i|img|mri|a|1|u
mammo||rt.i|img||a|1|g
us|o8|wd.x|ex|opx|a|1|
dexa||rt.i|img||a|1|g
pano||rt.i|img||a|1|g
cbct||rt.i|img||a|1|g
ir|o9|cc.x|xs|ang|a|2|u
angio|o9|cc.x|xs|ang|a|2|u
gcam||rt.i|img||a|1|g
pet||rt.i|img||a|1|g
hot||lab.s|nuc||c|0|g
inj|o8|wd.x|img||a|1|
oncw|o1|wd.g,wd.r,wd.x,wd.o|pr,wc|bed|a|1|l
obath||wd.w|bath|wc|a|0|
chemo|o10|nur.o|trt|ex|a|1|g
chemos|o10|nur.o|trt|bed|a|1|g
linac||rt.t|img||a|1|g
hdr||rt.t|img||a|1|g
gk||rt.t|img||a|1|g
cyber||rt.t|img||a|1|g
ns||ns.g,ns.d,ns.cd,ns.cn|||a|0|l
cleanu||||cln|a|0|
dirtyu|||soil|sw|d|0|
jan|||jan||d|0|
med||ns.m|meds|prep|a|0|g
staff||||lng|d|0|
oncall||wd.g,wd.r||||0|
wcr||wd.w|wc|wc||0|
bathr||wd.w|bath|wc||0|
accbath||wd.w|bath|wc||0|
accwc||wd.w|wc|wc||0|
peds|o1|wd.g,wd.r,wd.x,wd.o|pr,wc|bed|a|1|l
pedd|o1|wd.g,wd.r,wd.x,wd.o|pr,wc|bed|a|1|l
milk||||nou|a|0|
spneeds|o1|wd.g,wd.x|pr|bed|a|1|l
nursery|o4|wd.g,wd.x|nur|nb|a|1|g
obroom|o5|ob.p,wd.r|lpp,wc|bed|a|1|l
burnbath||wd.w|bath|wc|a|1|
burndress|o8|nur.o|trt|ex|a|1|g
family||wt.g,wt.r||||0|
seclusion||psy.g|pr|sec|a|0|
dayroom||psy.g,wt.r||mp|a|0|
pulmproc|o8|rec.l|bro|ex|a|1|g
neuro|o1|wd.g,wd.r,wd.x,wd.o|pr,wc|bed|a|1|l
geri|o1|wd.g,wd.r,wd.x,wd.o|pr,wc|bed|a|1|l
dcs|o1|wd.g,wd.r,wd.x|pr,wc|bed|a|1|l
picu|o2|cc.g,cc.x,cc.h|icu|icu|a|2|u
nicus|o2|cc.g,cc.x,cc.h|nicu|nb|a|2|u
nicuo|o2|cc.g,cc.x,cc.h|nicu|nb|a|2|u
imcu|o3|cc.g,cc.x|imc|icu|a|1|g
bmt|o1|wd.g,wd.x|pe,ante|bed|b|1|g
bmharv|o8|or.p|proc|ex|a|1|g
bmproc||lab.s|lab||c|0|g
cryo|||lab||c|0|g
isowait||wt.g|ewt|opw|a|0|
vitals|o8|wd.x|ex|opx|a|1|
physmed|o8|nur.o|ex|opx|a|1|
bloodsamp|o8|lab.s|ex|opx|a|1|
sampprep||lab.s|lab||c|0|g
erlab||lab.s|bch||c|0|g
preop||or.p,or.w|rec|pp|a|1|u
anesw||or.c|cw||a|0|
frozen||lab.s|pat||c|0|g
orctrl||ns.g,ns.d||ns|a|0|l
prf|o8|cc.x|proc|ex|a|1|g
pacs||ns.g||||0|g
report||ns.g||||0|
uptake||wt.g|iwt||a|0|
nmwaste|||soil||d|0|
rtplan||ns.g||||0|
mould||psy.g|ex||a|0|
mouldprep|||||d|0|
dosim||lab.s|lab||c|0|g
ldrb|o1|rt.t,wd.g|pr|bed|a|1|l
physoff||ns.g||||0|
rteng||ns.g||||0|g
calstore|||||d|0|
duty||lab.s|bch||c|0|g
samprec||lab.s|lab||c|0|
biochem||lab.s|bch||c|0|g
micro||lab.s|mic||c|0|g
tb||lab.s|mic||c|0|g
viro||lab.s|mic||c|0|g
pcr||lab.s|mic||c|0|g
immuno||lab.s|ser||c|0|g
genet||lab.s|lab||c|0|g
donor|o8|lab.s|ex|opx|a|1|g
xmatch||lab.s|ser||c|0|g
bbstore|||lab||c|0|g
histo||lab.s|his||c|0|g
cyto||lab.s|cyt||c|0|g
fna|o8|lab.s|ex|opx|a|1|
mhead||lab.s|lab||c|0|
pteval|o8|pt.c|ex|opx|a|1|
ptcub|o8|pt.c|pt||a|1|
gym||pt.g|pt||a|0|
hydro||pt.h|pt||a|1|
adl||pt.c|pt||a|0|
speech||psy.g|ex||a|0|
ot||pt.c|pt||a|0|
dialst|o10|cl.d|trt||a|1|u
pd|o10|cl.d|trt||a|1|u
dialiso|o10|cl.d|aii,ante|er|a|1|u
endor|o8|cl.en|endo|ex|a|1|g
endoprep|o8|rec.g|rec|pp|a|1|g
endowash|||ecl||a|0|
cubicle||wt.g||||0|
cathlab|o9|cc.x|xs||a|2|u
cathctrl||ns.g|||a|0|u
chemomed||ns.m|ph|prep|a|0|g
ivflab||lab.s|cwk||a|0|g
andro||lab.s|lab||c|0|g
eggst|||lab||c|0|g
sperm||wd.w|||a|0|
ivfprep|o8|rec.g|rec|pp|a|1|g
cssdrec||cssd.w|dec||a|0|
trolw||cssd.w|dec||a|0|
pack||cssd.i,cssd.p|cwk,steq||a|0|g
sterst||cssd.s|sst||a|0|
recmgr||lin.r||||0|
recsort||lin.r||||0|
recstore||lin.r|||d|0|
reccomp||lin.r||||0|g
phrec||ns.g|ph||d|0|
phdry||cssd.s|ph||d|0|
phcent||ns.m|ph||a|0|g
retail||ns.d|ph||a|0|
compound||ns.m|ph||a|0|g
dispense||ns.m|ph||a|0|
phsup||ns.g|||d|0|
mdrawers||aut.m|body||d|0|g
mprep||aut.g,aut.t|aut||d|0|
mfam||wt.g,wt.r||||0|
kitrec|||dst||d|0|
kitwaste|||soil||d|0|g
linen||lin.c|cl||d|0|
cstore|||||d|0|
biomed||cssd.p||||0|
spare|||||d|0|
engmgr||ns.g|||d|0|
itroom|||||d|0|g
exec||ns.g|||d|0|
off2||ns.g|||d|0|
openoff||ns.g|||d|0|
meet||ns.g|||d|0|
adstore|||||d|0|
recep||ns.d,wt.g|||d|0|l
cash||ns.d|||d|0|
corr||cor.d,cor.n,cor.o|cor||||l
lift||||||0|g
stair||||||0|l
ramp||cor.d,cor.n|||||l`;
const MEP={};MEPMAP.split('\n').forEach(l=>{const[id,o,lx,v,n,f,gr,pw]=l.split('|');MEP[id]={o,l:lx?lx.split(','):[],v:v?v.split(','):[],n,f,g:gr===''?null:+gr,pw}});
