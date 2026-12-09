from pathlib import Path
from html import escape
out = Path(__file__).resolve().parents[1]
# Stable product identifiers also carry product context into a quotation.
products=[
('galvanized','duct','rect','مجاري الهواء المجلفنة','Galvanized ductwork','مجاري هواء مستطيلة من الصاج المجلفن، أو دائرية بتشكيل حلزوني أو بدرزة طولية.','Galvanized sheet-metal ductwork in rectangular, spiral round and longitudinal-seam round configurations.','مستطيل أو دائري','Rectangular or round'),
('black-steel','duct','rect','دكت الصاج الأسود الملحوم','Welded black steel ductwork','قطاعات صاج أسود ملحومة بوصلات فلانشة، متاحة بمقطع مستطيل أو دائري حسب الرسومات.','Welded black steel sections with flanged connections, in rectangular or round profiles to project drawings.','فلانشة مستطيلة أو دائرية','Rectangular or round flanged'),
('stainless','duct','round','مجاري الهواء من الستانلس ستيل','Stainless steel ductwork','مجاري هواء من الستانلس ستيل بمقطع مستطيل أو دائري، مع خيار لحام الأرجون حسب المواصفة.','Stainless steel rectangular and round sections with longitudinal seams or argon welding to suit the item.','درزة طولية أو لحام أرجون','Longitudinal seam or argon weld'),
('fittings','fitting','elbow','الأكواع والتحويلات','Elbows & transitions','تغيّر الأكواع اتجاه مجرى الهواء، وتربط التحويلات بين مقطعين مختلفين في الشكل أو المقاس.','Elbows turn the duct run. Transitions connect sections of different shapes or sizes.','أكواع، مخفضات وتحويلات','Elbows, reducers and transitions'),
('control','control','damper','دامبر التحكم في الهواء','Volume control dampers','ريش قابلة للضبط للتحكم في كمية الهواء المار داخل مجرى التهوية.','Adjustable blades regulate the volume of air passing through a ventilation duct.','التحكم في تدفق الهواء','Air volume regulation'),
('outlets','control','grille','مخارج الهواء وشبكات التوزيع','Air outlets & grilles','شبكات وموزعات توجّه الهواء داخل المساحة وفق توزيع المخارج في المخطط.','Grilles, diffusers and registers selected to suit the space and drawings.','شبكات وموزعات','Grilles and diffusers'),
('flexible','fitting','connector','الوصلات المرنة','Flexible duct connectors','وصلات مرنة لشبكات التهوية. عند طلب التسعير، حدّد مقاس الوصلة وطريقة ربطها بالمجرى.','For pricing, specify the connector dimensions and how it attaches to the duct.','وصلات مرنة','Flexible connections')]
projects=[
('zed','أبراج ZED','ZED Towers','أبراج سكنية','Residential towers','الشيخ زايد','Sheikh Zayed','تهوية الأبراج','Tower ventilation','Rowad RME · Redcon · Orascom','ECG','10'),
('suez','مجمع السويس الطبي','Suez Medical Complex','رعاية صحية','Healthcare','السويس','Suez','مباني العيادات والمستشفى','Clinic and hospital buildings','Al Marasem International','ECG','10'),
('bashteel','محطة قطارات بشتيل','Bashteel Railway Station','نقل وبنية تحتية','Transport infrastructure','بشتيل','Bashteel','تهوية وتكييف المحطة','Station ventilation and air conditioning','Hassan Allam','Diaa Consulting','11'),
('control-authority','هيئة الرقابة الإدارية','Administrative Control Authority','مبانٍ إدارية','Public administration','العاصمة الإدارية الجديدة','New Administrative Capital','المبنى الإداري','Administrative building','Concord for Engineering and Contracting','ECG','8'),
('bank','بنك الاستثمار العربي','Arab Investment Bank','قطاع مصرفي','Banking','العاصمة الإدارية الجديدة','New Administrative Capital','مبنى البنك','Bank building','El Soadaa Group','EHAF','8'),
('mivida','ميفيدا','MIVIDA','تطوير عقاري','Real estate','القاهرة الجديدة','New Cairo','مشروع ميفيدا','MIVIDA development','ASGC','RMC','9'),
('madinaty','مدينتي','Madinaty','تطوير عمراني','Urban development','القاهرة الجديدة','New Cairo','منطقة الحرف والمنطقة الإدارية B10','Crafts Zone and B10 Administration Zone','Alex Construction','Dar Al-Handasah · Space','10'),
('alamein-towers','أبراج العلمين الجديدة','New Alamein Towers','أبراج سكنية','Residential towers','العلمين الجديدة','New Alamein','تهوية وتكييف الأبراج','Tower ventilation and air conditioning','SIAC','ECG','10')]
import csv
with (out / 'scripts/project-register.tsv').open(encoding='utf-8', newline='') as source:
 projects.extend(tuple(row) for row in csv.reader(source, delimiter='	'))
logo_keys = {'zed','mivida','madinaty','bank','control-authority','training-academy','housing-bank','seoudi'}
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
  names={'rect':('مجرى هواء مستطيل','rectangular duct'),'round':('مجرى هواء دائري','round duct'),'elbow':('كوع مجرى هواء','duct elbow'),'damper':('دامبر تحكم','volume control damper'),'grille':('شبكة توزيع هواء','air grille'),'connector':('وصلة مرنة','flexible connector')}
  alt=t('مجسّم ثلاثي الأبعاد','3D model')+' · '+t(*names[kind])
  fallback={'grille':'outlets.jpg','connector':'round.png'}.get(kind,kind+'.png')
  return f'<figure class="studio" data-model="{kind}"><img src="assets/{fallback}" alt="{alt}"><canvas aria-hidden="true"></canvas></figure>'
 def heading(title,desc=''):
  summary = f'<p>{desc}</p>' if desc else ''
  return f'<div class="heading"><div><h2>{title}</h2>{summary}</div></div>'
 def section(body,cl=''):return f'<section class="section {cl}"><div class="wrap">{body}</div></section>'
 def head(title,desc):return f'<section class="head"><div class="wrap"><div class="crumb">{a("home",t("الرئيسية","Home"))} / {title}</div><h1>{title}</h1><p class="lead">{desc}</p></div></section>'
 def spec(rows):return '<dl class="spec">'+''.join(f'<div><dt>{k}</dt><dd>{v}</dd></div>' for k,v in rows if v)+'</dl>'
 def card(p):
  key,group,kind,ar,eg,da,de,*_=p
  return f'<article class="card" data-group="{group}">{studio(kind)}<div class="card-content"><h3>{a(key,t(ar,eg),"")}</h3><p>{t(da,de)}</p>{a(key,t("تفاصيل المنتج ←","Product details →"))}</div></article>'
 def project_card(p):
  key=p[0]
  name=t(p[1],p[2])
  picture='identity' if key in logo_keys else 'photo'
  location=t(p[5],p[6])
  return f'''<article class="project-tile" data-sector="{t(p[3],p[4])}" data-project="{escape(' '.join(p[:-1]), quote=True)}">
   <a href="{url(key)}"><span class="project-visual {picture}"><img loading="lazy" src="assets/projects/{key}.jpg" alt=""></span>
   <span class="project-caption"><strong>{name}</strong><small>{t(p[3],p[4])} · {location}</small></span><span class="arrow" aria-hidden="true">{t('←','→')}</span></a></article>'''
 def consultants():
  offices = [('ecg','ECG'),('ehaf','EHAF'),('dar','Dar Al-Handasah'),('khatib','Khatib & Alami'),('diaa','Diaa Consult'),('rmc','Raafat Miller Consulting'),('shaker','Shaker Consultancy Group'),('systra','SYSTRA')]
  logos = ''.join(f'<li><img loading="lazy" decoding="async" src="assets/consultants/{slug}.jpg" alt="{name}"></li>' for slug,name in offices)
  return section(heading(t('المكاتب الاستشارية','Engineering consultants'))+f'<ul class="consultant-grid">{logos}</ul>','consultants')

 def contactband():return '<section class="contactband"><div class="wrap"><h2>'+t('هل لديك رسومات أو جدول كميات؟','Have drawings or a bill of quantities?')+'</h2>'+btn('quote',t('اطلب عرض سعر','Request a quote'),'?item=boq')+'</div></section>'
 navitems=[('products',t('المنتجات','Products')),('manufacturing',t('التصنيع والجودة','Manufacturing')),('projects',t('المشروعات','Projects')),('about',t('عن الشركة','About'))]
 def page(key,title,desc,body,sectionkey=None):
  nav=''.join(f'<a href="{url(k)}"'+(' aria-current="page"' if k==(sectionkey or key) else '')+f'>{v}</a>' for k,v in navitems)
  lang=t('ar','en'); h=f'''<!doctype html><html lang="{lang}" dir="{t('rtl','ltr')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#202327"><title>{title} | AIRONIX</title><meta name="description" content="{escape(desc,quote=True)}"><link rel="alternate" hreflang="{t('en','ar')}" href="{url(key,True)}"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600&amp;display=swap"><link rel="stylesheet" href="style.css"><script defer src="site.js"></script><script defer src="studio.js"></script></head><body><a class="skip" href="#main">{t('انتقل للمحتوى','Skip to content')}</a><header><div class="wrap bar"><a class="logo" href="{url('home')}" aria-label="AIRONIX"><img src="assets/aironix.jpg" alt="AIRONIX"></a><nav class="navlinks" id="nav" aria-label="{t('القائمة الرئيسية','Main navigation')}">{nav}</nav>{btn('quote',t('اطلب عرض سعر','Request a quote'))}<a class="lang" href="{url(key,True)}" lang="{t('en','ar')}">{t('EN','عربي')}</a><button class="menu" aria-controls="nav" aria-expanded="false" aria-label="{t('القائمة','Menu')}">☰</button></div></header><main id="main">{body}</main>{'' if key=='quote' else contactband()}<footer><div class="wrap"><strong>AIRONIX</strong>{a('about',t('بيانات التواصل','Contact details'),'')}<a dir="ltr" href="tel:+201123686360">+20 112 368 6360</a><a href="mailto:info@aironixeg.com">info@aironixeg.com</a></div></footer><a class="float" href="https://wa.me/201123686360" target="_blank" rel="noopener" aria-label="{t('تواصل على واتساب','Contact AIRONIX on WhatsApp')}">{wa}</a></body></html>'''
  (out/url(key)).write_text(h)
 title=t('تصنيع وتوريد مجاري الهواء','HVAC ductwork manufacturing')
 intro=t('نصنّع ونورّد مجاري الهواء ووصلاتها لأنظمة التكييف والتهوية، بالخامة والأبعاد المحددة في رسوماتك.','We manufacture and supply HVAC ducts and fittings in the materials and dimensions specified on your drawings.')
 hero=f'''<section class="cover"><div class="wrap spread">
 <div class="cover-copy"><p class="origin">{t('تصنيع مصري منذ ٢٠٢١','Manufactured in Egypt since 2021')}</p>
 <h1>{t('مجاري هواء','Ductwork')} <br>{t('حسب رسوماتك.','to your drawings.')}</h1>
 <p class="deck">{t('نصنّع مجاري الهواء المعدنية ووصلاتها للمقاولين والمكاتب الهندسية، من القطاعات المستقيمة إلى الأكواع والتحويلات.','We fabricate sheet-metal ducts and fittings for contractors and engineers, from straight sections to elbows and transitions.')}</p>
 <div class="actions">{btn('quote',t('اطلب عرض سعر','Request a quote'))}{a('projects',t('تصفّح المشروعات ←','Browse projects →'))}</div></div>
 <figure class="cover-photo"><img src="assets/duct-fabrication.jpg" alt="{t('تفصيل توضيحي لكوع مجرى هواء من الصاج المجلفن','Illustration of a galvanized sheet-metal elbow')}" width="1120" height="747" fetchpriority="high"></figure></div></section>'''
 def feature(p):
  key,g,kind,ar,eg,*_=p
  return f'<article class="feature">{studio(kind)}<a href="{url(key)}"><span>{t(ar,eg)}</span><span aria-hidden="true">{t("←","→")}</span></a></article>'
 selection='<div class="heading"><h2>'+t('منتجات المصنع','Ductwork & fittings')+'</h2>'+a('products',t('الكتالوج بالكامل ←','Full catalogue →'))+'</div><div class="features">'+''.join(feature(products[i]) for i in [0,3,4])+'</div>'
 refs=t('ابحث باسم المشروع أو الموقع أو المكتب الاستشاري.','Search by project, location or engineering consultant.')
 page('home',title,intro,hero+section(selection,'home-products')+consultants())
 prodtitle=t('كتالوج المنتجات','Product catalogue')
 prodintro=t('اختر فئة لعرض المنتجات. ستجد في كل صفحة الشكل المتاح وتفاصيل التوصيل، ويمكنك طلب سعر للبند مباشرة.','Filter by product type to compare profiles and connection options, then request a quote for the item you need.')
 filters='<div class="filters" role="group" aria-label="'+t('فئة المنتج','Product family')+'">'+''.join(f'<button class="chip" value="{key}" aria-pressed="{str(key=="all").lower()}">{t(*v)}</button>' for key,v in groups.items())+'</div>'
 page('products',prodtitle,prodintro,head(prodtitle,prodintro)+section(filters+'<div class="cards">'+''.join(card(p) for p in products)+'</div>'))
 product_fields={'galvanized':('شكل المقطع','Profile'),'black-steel':('نوع التوصيل','Connection'),'stainless':('طريقة التجميع','Joint type'),'control':('الوظيفة','Function'),'flexible':('نوع الوصلة','Connection')}
 for p in products:
  k,g,kind,ar,eg,da,de,sa,se=p
  name=t(ar,eg);desc=t(da,de)
  facts=spec([(t('الفئة','Family'),t(*groups[g])),(t(*product_fields.get(k,('الأنواع','Types'))),t(sa,se)),(t('الأبعاد','Dimensions'),t('حسب أبعاد الرسم','Made to drawing'))])
  detail=f'<div class="detail">{studio(kind)}<article><p class="print-only">AIRONIX · {name}</p><h2>{t("بيانات المنتج","Product overview")}</h2>{facts}<div class="actions">{btn("quote",t("اطلب سعر هذا المنتج","Request a quote for this item"),"?item="+k)}<button class="button outline" onclick="window.print()">{t("طباعة بيانات المنتج","Print product details")}</button></div></article></div>'
  page(k,name,desc,head(name,desc)+section(detail)+section(heading(t('منتجات ذات صلة','Related products'))+'<div class="cards">'+''.join(card(x) for x in sorted([x for x in products if x!=p],key=lambda x:x[1]!=g)[:2])+'</div>','tint'),'products')
 sectors=sorted({t(p[3],p[4]) for p in projects})
 sector_options=''.join(f'<option>{sector}</option>' for sector in sectors)
 directory=f'''<div class="directory-tools"><label><span>{t('بحث في المشروعات','Search projects')}</span><input type="search" id="project-search" placeholder="{t('اسم المشروع أو الموقع أو الاستشاري','Project, location or consultant')}"></label><label class="sector-filter"><span>{t("القطاع","Sector")}</span><select id="project-sector"><option value="">{t("جميع القطاعات","All sectors")}</option>{sector_options}</select></label><output id="project-count" aria-live="polite">{t('عدد المشروعات','Projects')} · {len(projects)}</output></div>'''
 directory+='<div class="project-grid">'+''.join(project_card(p) for p in projects)+'</div><p class="empty" hidden>'+t('لا توجد نتائج مطابقة. جرّب اسمًا آخر.','No matching projects. Try a different name.')+'</p>'
 page('projects',t('المشروعات','Projects'),refs,head(t('المشروعات','Projects'),t('مشروعات التكييف والتهوية في مصر','HVAC projects across Egypt'))+section(directory,'directory'))
 for p in projects:
  k,ar,eg,sa,se,la,le,wa1,we,contractor,consultant,num=p
  n=t(ar,eg);desc=t(sa,se)+' · '+t(la,le)
  if k not in logo_keys:
   media=f'<figure class="case-photo"><img src="assets/projects/{k}.jpg" alt="{n}"></figure>'
  else:
   media=f'<div class="case-identity"><span class="client-mark"><img src="assets/projects/{k}.jpg" alt=""></span><strong>{n}</strong></div>' 
  facts=spec([(t('الأعمال','Works') if k in ('zed','bashteel','alamein-towers') else t('المبنى أو المنطقة','Building or area'),t(wa1,we)),(t('المقاول','Contractor'),contractor),(t('استشاري المشروع','Project consultant'),consultant)])
  page(k,n,desc,head(n,desc)+section(media+'<div class="split"><article><h2>'+t('تفاصيل المشروع','Project details')+'</h2>'+facts+'</article><article class="content"><h3>'+t('هل تحتاج إلى مستند فني؟','Need technical documentation?')+'</h3><p>'+t('حدّد البند الذي تراجعه، وسيظهر اسم المشروع تلقائيًا في رسالتك إلى فريقنا.','Tell us which item you are reviewing. Your message will already include the project name.')+'</p>'+btn('quote',t('استفسر عن المشروع','Ask about this project'),'?item='+k)+'</article></div>'),'projects')
 mtitle=t('التصنيع والجودة','Manufacturing & quality')
 mdesc=t('نراجع الخامة والأبعاد قبل القص، ثم نفحص الوصلات بعد التجميع وقبل التوريد.','We check materials and dimensions before cutting, then inspect the assembled joints before dispatch.')
 steps=[('مراجعة الرسومات','Drawing review','تحديد الخامة والمقطع والمقاسات والوصلات المطلوبة.','Identify materials, section geometry, dimensions and connections.'),('القص والتشكيل','Cutting & forming','قص الألواح وتشكيل الحواف باستخدام معدات القص والثني.','Cut sheet stock and form edges with cutting and bending equipment.'),('التجميع واللحام','Assembly & welding','تجميع القطع أو لحامها وفق نوع الخامة وتفاصيل البند.','Assemble or weld sections to match the material and item details.'),('فحص القطعة','Component inspection','مراجعة الأبعاد والوصلات مقابل الرسم قبل تجهيز القطعة للتوريد.','Check dimensions and connections against the drawing before supply.')]
 page('manufacturing',mtitle,mdesc,head(mtitle,mdesc)+section('<div class="split"><img src="assets/duct-installation.jpg" alt="'+t('تفصيل مجرى هواء','Duct detail')+'"><article>'+''.join(f'<details {"open" if i==0 else ""}><summary>{t(x,y)}</summary><p>{t(xx,yy)}</p></details>' for i,(x,y,xx,yy) in enumerate(steps))+'</article></div>')+section(heading(t('مستندات المشروع','Project documentation'),t('اطلب ورقة بيانات البند أو مستند فحص الخامة لتقييمه وفق متطلبات المشروع.','Request item data or material inspection records for evaluation against project requirements.'))+btn('quote',t('اطلب مستندًا فنيًا','Request technical documents'),'?item=documents'),'tint'))
 about=t('عن AIRONIX','About AIRONIX')
 bio=t('منذ ٢٠٢١، نصنّع في مصر مجاري الهواء المعدنية وملحقاتها، ونورّدها لمشروعات التكييف والتهوية في المنشآت التجارية والصناعية والسكنية.','Founded in 2021, AIRONIX manufactures and supplies sheet-metal ductwork and accessories for commercial, industrial and residential HVAC projects in Egypt.')
 address=t('فيلا ٣٢٨، جنوب الأكاديمية ج، شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة','Villa 328, South Academy C, North 90 Street, Fifth Settlement, New Cairo')
 page('about',about,bio,head(about,bio)+section('<div class="split"><article class="content"><h2>'+t('مكتب القاهرة الجديدة','New Cairo office')+'</h2><p>'+address+'</p><p dir="ltr"><a class="link" href="tel:+201123686360">+20 112 368 6360</a><br><a class="link" href="mailto:info@aironixeg.com">info@aironixeg.com</a></p></article><article>'+heading(t('تسعير مجاري الهواء','Discuss your project'))+btn('quote',t('اطلب عرض سعر','Request a quote'))+'</article></div>'))
 project_keys={p[0] for p in projects}
 options=[('pricing',t('عرض سعر','Quotation')),('general',t('استفسار عام','General enquiry')),('boq',t('تسعير جدول كميات أو رسومات','Drawings or bill of quantities')),('documents',t('مستند فني','Technical documentation'))]+[(p[0],t(p[3],p[4])) for p in products]+[(p[0],t(p[1],p[2])) for p in projects]
 qtitle=t('اطلب عرض سعر','Request a quote')
 qintro=t('أدخل بيانات التواصل والبند المطلوب، ثم راجع رسالتك. يمكنك إرفاق الرسومات أو جدول الكميات عند إرسالها على واتساب.','Enter your contact details and select an item. Review your message, then attach any drawings or bill of quantities in WhatsApp.')
 fields=''.join(f'<label>{t(ar,eg)}<input name="{k}" type="{typ}" autocomplete="{auto}" required maxlength="100"></label>' for k,typ,auto,ar,eg in [('name','text','name','اسمك','Contact name'),('company','text','organization','الشركة','Company'),('phone','tel','tel','رقم الهاتف','Phone number')])
 form='<form class="form">'+fields+'<label>'+t('موضوع الرسالة','Enquiry subject')+'<select name="item">'+''.join(f'<option value="{k}" data-project="{str(k in project_keys).lower()}">{v}</option>' for k,v in options)+'</select></label><label>'+t('تفاصيل المشروع أو الكمية (اختياري)','Project details or quantity (optional)')+'<textarea name="notes" maxlength="1400"></textarea></label><button type="submit" class="button">'+t('مراجعة الرسالة','Review message')+'</button><div id="preview" hidden tabindex="-1"><div class="review"></div><div class="actions"><a class="send button" target="_blank" rel="noopener">'+t('متابعة إلى واتساب','Continue to WhatsApp')+'</a><button class="copy button outline" type="button">'+t('نسخ الرسالة','Copy message')+'</button></div></div></form>'
 page('quote',qtitle,qintro,head(qtitle,qintro)+section('<div class="split formlayout">'+form+'<aside class="content"><h2>'+t('اتصل بفريق التسعير','Call our estimating team')+'</h2><p>'+address+'</p><a dir="ltr" class="link" href="tel:+201123686360">+20 112 368 6360</a></aside></div>'))
