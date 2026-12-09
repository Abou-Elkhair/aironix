from pathlib import Path
from html import escape
out = Path(__file__).resolve().parents[1]
# Stable product identifiers also carry product context into a quotation.
products=[
('galvanized','duct','rect','مجاري الهواء المجلفنة','Galvanized ductwork','مجاري هواء من الصاج المجلفن، بأشكال مستطيلة ودائرية حلزونية أو بدرزة طولية.','Galvanized sheet-metal ductwork in rectangular, spiral round and longitudinal-seam round configurations.','مستطيل أو دائري','Rectangular or round'),
('black-steel','duct','rect','دكت الصاج الأسود الملحوم','Welded black steel ductwork','قطاعات صاج أسود ملحومة بوصلات فلانشة، متاحة بمقطع مستطيل أو دائري حسب الرسومات.','Welded black steel sections with flanged connections, in rectangular or round profiles to project drawings.','فلانشة مستطيلة أو دائرية','Rectangular or round flanged'),
('stainless','duct','round','مجاري الستانلس ستيل','Stainless steel ductwork','قطاعات مستطيلة ودائرية من الستانلس ستيل، بدرزة طولية أو لحام أرجون بحسب البند.','Stainless steel rectangular and round sections with longitudinal seams or argon welding to suit the item.','درزة طولية أو لحام أرجون','Longitudinal seam or argon weld'),
('fittings','fitting','elbow','الأكواع والتحويلات','Elbows & transitions','قطع تربط مسارات الدكت عند تغيير الاتجاه أو مقطع المجرى.','Fittings that connect duct runs where direction or cross section changes.','أكواع، مخفضات وتحويلات','Elbows, reducers and transitions'),
('control','control','damper','دامبر التحكم في الهواء','Volume control dampers','ريش قابلة للضبط للتحكم في كمية الهواء المار داخل مجرى التهوية.','Adjustable blades regulate the volume of air passing through a ventilation duct.','التحكم في تدفق الهواء','Air volume regulation'),
('outlets','control','grille','مخارج وتوزيع الهواء','Air outlets & grilles','مخارج وشبكات وموزعات هواء للاختيار حسب الفراغ والمخططات.','Grilles, diffusers and registers selected to suit the space and drawings.','شبكات وموزعات','Grilles and diffusers'),
('flexible','fitting','connector','الوصلات المرنة','Flexible duct connectors','وصلات مرنة ضمن ملحقات شبكات مجاري الهواء. يحدد فريق المشروع الأبعاد ونوع الربط.','Flexible connections for duct systems, specified by dimensions and joint type.','وصلات مرنة','Flexible connections')]
projects=[
('zed','أبراج ZED','ZED Towers','أبراج سكنية','Residential towers','الشيخ زايد','Sheikh Zayed','تهوية الأبراج','Tower ventilation','Rowad RME · Redcon · Orascom','ECG','10'),
('suez','مجمع السويس الطبي','Suez Medical Complex','رعاية صحية','Healthcare','السويس','Suez','مباني العيادات والمستشفى','Clinic and hospital buildings','Al Marasem International','ECG','10'),
('bashteel','محطة قطارات بشتيل','Bashteel Railway Station','نقل وبنية تحتية','Transport infrastructure','بشتيل','Bashteel','تهوية وتكييف المحطة','Station ventilation and air conditioning','Hassan Allam','Diaa Consulting','11'),
('control-authority','هيئة الرقابة الإدارية','Administrative Control Authority','مبانٍ إدارية','Public administration','العاصمة الإدارية الجديدة','New Administrative Capital','المبنى الإداري','Administrative building','Concord for Engineering and Contracting','ECG','8'),
('bank','بنك الاستثمار العربي','Arab Investment Bank','قطاع مصرفي','Banking','العاصمة الإدارية الجديدة','New Administrative Capital','مبنى البنك','Bank building','El Soadaa Group','EHAF','8'),
('mivida','ميفيدا','MIVIDA','تطوير عقاري','Real estate','القاهرة الجديدة','New Cairo','مشروع ميفيدا','MIVIDA development','ASGC','RMC','9'),
('alamein-towers','أبراج العلمين الجديدة','New Alamein Towers','أبراج سكنية','Residential towers','العلمين الجديدة','New Alamein','تهوية وتكييف الأبراج','Tower ventilation and air conditioning','SIAC','ECG','10')]
groups={'all':('الكل','All'),'duct':('مجاري الهواء','Ductwork'),'fitting':('وصلات وملحقات','Fittings'),'control':('التحكم والتوزيع','Air control')}
wa='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.65"><path d="M20.5 11.7a8.6 8.6 0 0 1-12.8 7.5l-4.4 1.1 1.2-4.3A8.6 8.6 0 1 1 20.5 11.7Z"/><path fill="white" stroke="none" d="M8.6 7c-.4 0-1.4.5-1.4 1.8 0 2.6 3.7 6.7 6.9 7.1 1.4.2 2.7-.7 2.7-1.8 0-.3-1.9-1.3-2.2-1.2-.3 0-.8.9-1.1.9-.9-.1-3-1.7-3.5-2.9-.2-.4.8-.8.7-1.3L9.7 7.3c-.1-.3-.7-.3-1.1-.3Z"/></svg>'
for en in (False,True):
 def t(a,b):return b if en else a
 def url(key,other=False):
  english=not en if other else en
  return ('en.html' if english else 'index.html') if key=='home' else key+('-en' if english else '')+'.html'
 def a(key,label,cl='link',query=''):return f'<a class="{cl}" href="{url(key)}{query}">{label}</a>'
 def btn(key,label,query=''):return a(key,label,'button',query)
 def studio(kind):
  fallback={'grille':'outlets.jpg','connector':'round.png'}.get(kind,kind+'.png')
  return f'<figure class="studio" data-model="{kind}"><img src="assets/{fallback}" alt="{t("نموذج توضيحي لشكل المنتج","Illustrative product model")}"><canvas aria-hidden="true"></canvas><button class="orbit" type="button" hidden></button></figure>'
 def heading(title,desc=''):return f'<div class="heading"><div><h2>{title}</h2><p>{desc}</p></div></div>'
 def section(body,cl=''):return f'<section class="section {cl}"><div class="wrap">{body}</div></section>'
 def head(title,desc):return f'<section class="head"><div class="wrap"><div class="crumb">{a("home",t("الرئيسية","Home"))} / AIRONIX</div><h1>{title}</h1><p class="lead">{desc}</p></div></section>'
 def spec(rows):return '<dl class="spec">'+''.join(f'<div><dt>{k}</dt><dd>{v}</dd></div>' for k,v in rows)+'</dl>'
 def card(p):
  key,group,kind,ar,eg,da,de,*_=p
  return f'<article class="card" data-group="{group}">{studio(kind)}<div class="card-content"><h3>{a(key,t(ar,eg),"")}</h3><p>{t(da,de)}</p>{a(key,t("استعرض المنتج ←","Explore product →"))}</div></article>'
 photo_projects = ('bashteel','alamein-towers','suez')
 def project_card(p):
  key = p[0]
  name = t(p[1],p[2])
  visual = 'photo' if key in photo_projects else 'identity'
  return f'''<article class="project-tile">
   <a href="{url(key)}">
    <div class="project-visual {visual}"><img loading="lazy" decoding="async" src="assets/projects/{key}.jpg" alt=""></div>
    <div class="project-caption"><span class="sector">{t(p[3],p[4])}</span><h3>{name}</h3>
    <div class="project-place"><span>{t(p[5],p[6])}</span><span class="project-arrow" aria-hidden="true">{t('←','→')}</span></div></div>
   </a></article>'''
 def consultants():
  offices = [('ecg','ECG'),('ehaf','EHAF'),('dar','Dar Al-Handasah'),('khatib','Khatib & Alami'),('diaa','Diaa Consult'),('rmc','Raafat Miller Consulting'),('shaker','Shaker Consultancy Group'),('systra','SYSTRA')]
  logos = ''.join(f'<li><img loading="lazy" decoding="async" src="assets/consultants/{slug}.jpg" alt="{name}"></li>' for slug,name in offices)
  return section(heading(t('المكاتب الاستشارية','Consulting firms'),t('مكاتب استشارية مذكورة في بروفايل AIRONIX.','Consulting firms featured in the AIRONIX company profile.'))+f'<ul class="consultant-grid">{logos}</ul>','consultants')

 def contactband():return '<section class="contactband"><div class="wrap"><h2>'+t('عندك مخططات أو جدول كميات؟','Have drawings or a bill of quantities?')+'</h2>'+btn('quote',t('جهّز طلب التسعير','Prepare your enquiry'),'?item=boq')+'</div></section>'
 navitems=[('products',t('المنتجات','Products')),('manufacturing',t('التصنيع والجودة','Manufacturing')),('projects',t('المشروعات','Projects')),('about',t('عن الشركة','About'))]
 def page(key,title,desc,body,sectionkey=None):
  nav=''.join(f'<a href="{url(k)}"'+(' aria-current="page"' if k==(sectionkey or key) else '')+f'>{v}</a>' for k,v in navitems)
  lang=t('ar','en'); h=f'''<!doctype html><html lang="{lang}" dir="{t('rtl','ltr')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#102d31"><title>{title} | AIRONIX</title><meta name="description" content="{escape(desc,quote=True)}"><link rel="alternate" hreflang="{t('en','ar')}" href="{url(key,True)}"><link rel="stylesheet" href="style.css"><script defer src="site.js"></script><script defer src="studio.js"></script></head><body><a class="skip" href="#main">{t('انتقل للمحتوى','Skip to content')}</a><header><div class="wrap bar"><a class="logo" href="{url('home')}" aria-label="AIRONIX"><img src="assets/aironix.jpg" alt="AIRONIX"></a><nav class="navlinks" id="nav" aria-label="{t('القائمة الرئيسية','Main navigation')}">{nav}</nav>{btn('quote',t('اطلب عرض سعر','Get a quote'))}<a class="lang" href="{url(key,True)}" lang="{t('en','ar')}">{t('EN','عربي')}</a><button class="menu" aria-controls="nav" aria-expanded="false" aria-label="{t('القائمة','Menu')}">☰</button></div></header><main id="main">{body}</main>{'' if key=='quote' else contactband()}<footer><div class="wrap"><strong>AIRONIX</strong>{a('about',t('بيانات التواصل','Contact details'),'')}<a dir="ltr" href="tel:+201123686360">+20 112 368 6360</a><a href="mailto:info@aironixeg.com">info@aironixeg.com</a></div></footer><a class="float" href="https://wa.me/201123686360" target="_blank" rel="noopener" aria-label="{t('تواصل على واتساب','Contact AIRONIX on WhatsApp')}">{wa}</a></body></html>'''
  (out/url(key)).write_text(h)
 title=t('تصنيع وتوريد مجاري الهواء','HVAC ductwork manufacturing')
 intro=t('مجاري هواء ووصلات ودامبرز تُصنّع حسب رسومات ومواصفات مشروعك. من الصاج المجلفن إلى الستانلس ستيل.','Sheet-metal ducts, fittings and dampers manufactured to your project drawings, from galvanized steel to stainless steel.')
 hero=f'<section class="hero"><div class="wrap hero-grid"><div class="intro"><h1>{t("مجاري هواء","Engineered ductwork")}<em>{t("بمواصفات مشروعك.","for your project.")}</em></h1><p>{intro}</p><div class="actions">{btn("quote",t("اطلب عرض سعر","Request a quotation"))}{a("products",t("استكشف المنتجات","Explore products"),"button outline")}</div></div>{studio("elbow")}</div></section>'
 sectors='<div class="industry"><div class="wrap">'+''.join('<span>'+t(p[3],p[4])+'</span>' for p in projects[:5])+'</div></div>'
 selection='<div class="heading"><h2>'+t('من خطوط منتجاتنا','Explore our range')+'</h2>'+a('products',t('كل المنتجات ←','All products →'))+'</div><div class="cards">'+''.join(card(products[i]) for i in [0,3,4])+'</div>'
 prtitle=t('مشروعات وجهات مرجعية','Projects & references')
 refs=t('من المرافق الحكومية إلى البنوك والأبراج. استعرض مراجع بروفايل الشركة والجهات الواردة لكل مشروع.','Explore the company profile’s project references, from public facilities to banks and residential towers.')
 homeproj=heading(prtitle,refs)+'<div class="project-grid">'+''.join(project_card(next(p for p in projects if p[0]==key)) for key in photo_projects)+'</div><p style="margin-top:20px">'+a('projects',t('كل المراجع ←','All references →'),'button outline')+'</p>'
 def processblock():return '<div class="split"><img loading="lazy" src="assets/duct-installation.jpg" alt="'+t('قطاعات دكت مستطيل من بروفايل الشركة','Rectangular duct sections shown in the company profile')+'"><article class="content"><h2>'+t('من اللوح إلى مجرى الهواء','From sheet to duct')+'</h2><p>'+t('تبدأ القطعة من مقاس محدد على الرسم. يلي القص تشكيل الحواف وتجميع المقطع، ثم مراجعة الأبعاد والوصلات قبل التوريد.','Each section starts with the dimensions on a drawing. Cutting, edge forming and assembly are followed by checks on the dimensions and joints before supply.')+'</p>'+a('manufacturing',t('استكشف التصنيع والجودة','Explore manufacturing & quality'))+'</article></div>'
 page('home',title,intro,hero+sectors+section(selection)+section(homeproj,'contrast')+consultants()+section(processblock()))
 prodtitle=t('كتالوج المنتجات','Product catalogue')
 prodintro=t('اختر عائلة المنتج وحرّك النموذج لاستكشاف شكله، ثم شارك تفاصيل البند مع فريق التسعير.','Explore each product family, rotate the model, and share the item with our estimating team.')
 filters='<div class="filters" role="group" aria-label="'+t('عائلة المنتج','Product family')+'">'+''.join(f'<button class="chip" value="{key}" aria-pressed="{str(key=="all").lower()}">{t(*v)}</button>' for key,v in groups.items())+'</div>'
 page('products',prodtitle,prodintro,head(prodtitle,prodintro)+section(filters+'<div class="cards">'+''.join(card(p) for p in products)+'</div>'))
 for p in products:
  k,g,kind,ar,eg,da,de,sa,se=p
  name=t(ar,eg);desc=t(da,de)
  facts=spec([(t('العائلة','Family'),t(*groups[g])),(t('التكوين','Configuration'),t(sa,se)),(t('تحديد المقاس','Dimensions'),t('حسب رسومات المشروع','To project drawings'))])
  detail=f'<div class="detail">{studio(kind)}<article><p class="print-only">AIRONIX · {name}</p><h2>{t("بيانات المنتج","Product overview")}</h2>{facts}<div class="actions">{btn("quote",t("اطلب تسعير هذا البند","Quote this item"),"?item="+k)}<button class="button outline" onclick="window.print()">{t("طباعة ملخص المنتج","Print product brief")}</button></div></article></div>'
  page(k,name,desc,head(name,desc)+section(detail)+section(heading(t('منتجات ذات صلة','Related products'))+'<div class="cards">'+''.join(card(x) for x in sorted([x for x in products if x!=p],key=lambda x:x[1]!=g)[:2])+'</div>','tint'),'products')
 page('projects',prtitle,refs,head(prtitle,refs)+section('<div class="project-grid">'+''.join(project_card(p) for p in sorted(projects,key=lambda p:p[0] not in photo_projects))+'</div>')+consultants())
 for p in projects:
  k,ar,eg,sa,se,la,le,wa1,we,contractor,consultant,num=p
  n=t(ar,eg);desc=t('مرجع وارد في بروفايل الشركة، صفحة ','Reference listed in the company profile, page ')+num+'.'
  facts=spec([(t('القطاع','Sector'),t(sa,se)),(t('الموقع','Location'),t(la,le)),(t('وصف المرجع','Reference description'),t(wa1,we)),(t('المقاول المذكور','Listed contractor'),contractor),(t('الاستشاري المذكور','Listed consultant'),consultant)])
  page(k,n,desc,head(n,desc)+section('<div class="split"><article><h2>'+t('بطاقة المشروع','Project reference')+'</h2>'+facts+'</article><article class="content"><h3>'+t('مستندات التأهيل','Qualification documents')+'</h3><p>'+t('للتأكد من نطاق توريد AIRONIX أو طلب المستند الخاص ببند معين، اذكر المشروع والبند في طلبك.','To confirm AIRONIX’s supply scope or request supporting documents for an item, include the reference and item in your enquiry.')+'</p>'+btn('quote',t('اطلب تفاصيل المرجع','Request reference details'),'?item='+k)+'</article></div>'),'projects')
 mtitle=t('التصنيع والجودة','Manufacturing & quality')
 mdesc=t('مراحل تصنيع مجاري الهواء من مراجعة الرسومات إلى فحص القطعة.','How sheet-metal ducts move from the project drawings to a checked component.')
 steps=[('مراجعة الرسومات','Drawing review','تحديد الخامة والمقطع والمقاسات والوصلات المطلوبة.','Identify materials, section geometry, dimensions and connections.'),('القص والتشكيل','Cutting & forming','قص الألواح وتشكيل الحواف باستخدام معدات القص والثني.','Cut sheet stock and form edges with cutting and bending equipment.'),('التجميع واللحام','Assembly & welding','تجميع القطع أو لحامها وفق نوع الخامة وتفاصيل البند.','Assemble or weld sections to match the material and item details.'),('فحص القطعة','Component inspection','مراجعة الأبعاد والوصلات مقابل الرسم قبل تجهيز القطعة للتوريد.','Check dimensions and connections against the drawing before supply.')]
 page('manufacturing',mtitle,mdesc,head(mtitle,mdesc)+section('<div class="split"><img src="assets/duct-installation.jpg" alt="'+t('تفصيل مجرى هواء','Duct detail')+'"><article>'+''.join(f'<details {"open" if i==0 else ""}><summary>{t(x,y)}</summary><p>{t(xx,yy)}</p></details>' for i,(x,y,xx,yy) in enumerate(steps))+'</article></div>')+section(heading(t('مستندات المشروع','Project documentation'),t('اطلب ورقة بيانات البند أو مستند فحص الخامة لتقييمه وفق متطلبات المشروع.','Request item data or material inspection records for evaluation against project requirements.'))+btn('quote',t('اطلب مستندًا فنيًا','Request technical documents'),'?item=documents'),'tint'))
 about=t('عن AIRONIX','About AIRONIX')
 bio=t('شركة مصرية لتصنيع وتوريد مجاري الهواء الصاج وملحقاتها لأنظمة التكييف والتهوية. تأسست في ٢٠٢١ وتخدم متطلبات المشروعات التجارية والصناعية والسكنية.','Founded in 2021, AIRONIX manufactures and supplies sheet-metal ductwork and accessories for commercial, industrial and residential HVAC projects in Egypt.')
 address=t('فيلا ٣٢٨، جنوب الأكاديمية ج، شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة','Villa 328, South Academy C, North 90 Street, Fifth Settlement, New Cairo')
 page('about',about,bio,head(about,bio)+section('<div class="split"><article class="content"><h2>'+t('مكتب القاهرة الجديدة','New Cairo office')+'</h2><p>'+address+'</p><p dir="ltr"><a class="link" href="tel:+201123686360">+20 112 368 6360</a><br><a class="link" href="mailto:info@aironixeg.com">info@aironixeg.com</a></p></article><article>'+heading(t('ناقش احتياجات مشروعك','Discuss your project'))+btn('quote',t('تواصل مع التسعير','Contact estimating'))+'</article></div>'))
 options=[('general',t('استفسار عام','General enquiry')),('boq',t('عندي جدول كميات أو مخططات','Drawings or bill of quantities')),('documents',t('مستند فني','Technical documentation'))]+[(p[0],t(p[3],p[4])) for p in products]+[(p[0],t(p[1],p[2])) for p in projects]
 qtitle=t('اطلب عرض سعر','Request a quotation')
 qintro=t('جهّز بيانات المشروع ثم راجع الرسالة قبل فتح واتساب. تقدر ترفق المقايسة أو المخططات داخل المحادثة.','Prepare your project details, review your message and open WhatsApp. Attach drawings or your bill of quantities in the conversation.')
 fields=''.join(f'<label>{t(ar,eg)}<input name="{k}" type="{typ}" autocomplete="{auto}" required maxlength="100"></label>' for k,typ,auto,ar,eg in [('name','text','name','اسم مسؤول التواصل','Contact name'),('company','text','organization','الشركة','Company'),('phone','tel','tel','رقم الهاتف','Phone number')])
 form='<form class="form">'+fields+'<label>'+t('نوع الطلب','Enquiry type')+'<select name="item">'+''.join(f'<option value="{k}">{v}</option>' for k,v in options)+'</select></label><label>'+t('تفاصيل المشروع أو الكمية (اختياري)','Project details or quantity (optional)')+'<textarea name="notes" maxlength="1400"></textarea></label><button type="submit" class="button">'+t('معاينة الطلب','Review enquiry')+'</button><div id="preview" hidden tabindex="-1"><div class="review"></div><div class="actions"><a class="send button" target="_blank" rel="noopener">'+t('افتح واتساب','Open WhatsApp')+'</a><button class="copy button outline" type="button">'+t('نسخ الرسالة','Copy message')+'</button></div></div></form>'
 page('quote',qtitle,qintro,head(qtitle,qintro)+section('<div class="split formlayout">'+form+'<aside class="content"><h2>'+t('فريق التسعير','Estimating team')+'</h2><p>'+address+'</p><a dir="ltr" class="link" href="tel:+201123686360">+20 112 368 6360</a></aside></div>'))
