(()=>{
 'use strict';
 const form=document.getElementById('application');
 if(!form)return;
 // GTM observes #application.is-success .application-success after a confirmed Web3Forms response.
 const success=()=>{
  form.classList.add('is-success');
  form.innerHTML='<div class="application-success" tabindex="-1" role="status" aria-live="polite"><img class="success-logo" src="assets/5x5-tekstil-programi-logo.png" alt="5x5 Tekstil Programı" width="568" height="249" loading="eager" fetchpriority="high"><h2>Başvurunuz alındı.</h2><p>Markanızı ve mevcut reklam yapınızı inceleyeceğiz. Programa uygun bulunmanız halinde sizinle telefon veya WhatsApp üzerinden iletişime geçeceğiz.</p><p>Başvurunuzun alınması, programa kabul edildiğiniz anlamına gelmez.</p></div>';
  const panel=form.querySelector('.application-success');
  panel.focus({preventScroll:true});
  const alignCard=(behavior='smooth')=>{
   const offset=window.visualViewport?.offsetTop||0;
   window.scrollTo({top:Math.max(0,window.scrollY+form.getBoundingClientRect().top-offset-24),behavior});
  };
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const logo=panel.querySelector('.success-logo');
  const settle=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>alignCard(reduced?'instant':'smooth')));
  if(document.readyState!=='complete')window.addEventListener('load',settle,{once:true});
  document.fonts?.ready.then(settle);
  if(logo.complete)settle();else{logo.addEventListener('load',settle,{once:true});logo.addEventListener('error',settle,{once:true});}
  // Re-align after a mobile keyboard finishes closing; never depend on focus scrolling.
  const viewport=window.visualViewport;
  const onResize=()=>alignCard('instant');
  viewport?.addEventListener('resize',onResize);
  setTimeout(()=>viewport?.removeEventListener('resize',onResize),1000);

 };
 const fields=[...form.querySelectorAll('input[required],select[required]')];
 const status=document.getElementById('form-status');
 const button=form.querySelector('button[type="submit"]');
 const label=button.querySelector('.submit-label');
 let sending=false;let submitted=false;let started=false;
 const initialLabel=label.textContent;
 const requestId=window.crypto?.randomUUID?.() || Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');

 form.addEventListener('input',()=>{if(!started){started=true;window.fiveByFiveMeasure?.('form_start');}},{once:true});
  // Local snapshot of https://data.iana.org/TLD/tlds-alpha-by-domain.txt (2026121700).
  const tlds = new Set('aaa aarp abb abbott abbvie abc able abogado abudhabi ac academy accenture accountant accountants aco actor ad ads adult ae aeg aero aetna af afl africa ag agakhan agency ai aig airbus airforce airtel akdn al alibaba alipay allfinanz allstate ally alsace alstom am amazon americanexpress americanfamily amex amfam amica amsterdam analytics android anquan anz ao aol apartments app apple aq aquarelle ar arab aramco archi army arpa art arte as asda asia associates at athleta attorney au auction audi audible audio auspost author auto autos aw aws ax axa az azure ba baby baidu banamex band bank bar barcelona barclaycard barclays barefoot bargains baseball basketball bauhaus bayern bb bbc bbt bbva bcg bcn bd be beats beauty beer berlin best bestbuy bet bf bg bh bharti bi bible bid bike bing bingo bio biz bj black blackfriday blockbuster blog bloomberg blue bm bms bmw bn bnpparibas bo boats boehringer bofa bom bond boo book booking bosch bostik boston bot boutique box br bradesco bridgestone broadway broker brother brussels bs bt build builders business buy buzz bv bw by bz bzh ca cab cafe cal call calvinklein cam camera camp canon capetown capital capitalone car caravan cards care career careers cars casa case cash casino cat catering catholic cba cbn cbre cc cd center ceo cern cf cfa cfd cg ch chanel channel charity chase chat cheap chintai christmas chrome church ci cipriani circle cisco citadel citi citic city ck cl claims cleaning click clinic clinique clothing cloud club clubmed cm cn co coach codes coffee college cologne com commbank community company compare computer comsec condos construction consulting contact contractors cooking cool coop corsica country coupon coupons courses cpa cr credit creditcard creditunion cricket crown crs cruise cruises cu cuisinella cv cw cx cy cymru cyou cz dad dance data date dating datsun day dclk dds de deal dealer deals degree delivery dell deloitte delta democrat dental dentist desi design dev dhl diamonds diet digital direct directory discount discover dish diy dj dk dm dnp do docs doctor dog domains dot download drive dtv dubai dupont durban dvag dvr dz earth eat ec eco edeka edu education ee eg email emerck energy engineer engineering enterprises epson equipment er ericsson erni es esq estate et eu eurovision eus events exchange expert exposed express extraspace fage fail fairwinds faith family fan fans farm farmers fashion fast fedex feedback ferrari ferrero fi fidelity fido film final finance financial fire firestone firmdale fish fishing fit fitness fj fk flickr flights flir florist flowers fly fm fo foo food football ford forex forsale forum foundation fox fr free fresenius frl frogans frontier ftr fujitsu fun fund furniture futbol fyi ga gal gallery gallo gallup game games gap garden gay gb gbiz gd gdn ge gea gent genting george gf gg ggee gh gi gift gifts gives giving gl glass gle global globo gm gmail gmbh gmo gmx gn godaddy gold goldpoint golf goodyear goog google gop got gov gp gq gr grainger graphics gratis green gripe grocery group gs gt gu gucci guge guide guitars guru gw gy hair hamburg hangout haus hbo hdfc hdfcbank health healthcare help here hermes hiphop hisamitsu hitachi hiv hk hkt hm hn hockey holdings holiday homedepot homegoods homes homesense honda horse hospital host hosting hot hotels hotmail house how hr hsbc ht hu hughes hyatt hyundai ibm icbc ice icu id ie ieee ifm ikano il im imamat imdb immo immobilien in inc industries infiniti info ing ink institute insurance insure int international intuit investments io ipiranga iq ir irish is ismaili ist istanbul it itau itv jaguar java jcb je jeep jetzt jewelry jio jll jm jmp jnj jo jobs joburg jot joy jp jpmorgan jprs juegos kaufen kddi ke kerryhotels kerryproperties kfh kg kh ki kia kids kim kindle kitchen kiwi km kn koeln komatsu kosher kp kpmg kpn kr krd kred kuokgroup kw ky kyoto kz la lacaixa lamborghini lamer land landrover lanxess lasalle lat latino latrobe law lawyer lb lc lds lease leclerc lefrak legal lego lexus lgbt li lidl life lifeinsurance lifestyle lighting like lilly limited limo lincoln link live living lk llc llp loan loans locker locus lol london lotte lotto love lpl lplfinancial lr ls lt ltd ltda lu lundbeck luxe luxury lv ly ma madrid maif maison makeup man management mango map market marketing markets marriott marshalls mattel mba mc mckinsey md me med media meet melbourne meme memorial men menu merck merckmsd mg mh miami microsoft mil mini mint mit mitsubishi mk ml mlb mls mm mma mn mo mobi mobile moda moe moi mom monash money monster mormon mortgage moscow moto motorcycles mov movie mp mq mr ms msd mt mtn mtr mu museum music mv mw mx my mz na nab nagoya name navy nba nc ne nec net netbank netflix network neustar new news next nextdirect nexus nf nfl ng ngo nhk ni nico nike nikon ninja nissan nissay nl no nokia norton now nowruz nowtv np nr nra nrw ntt nu nyc nz obi observer office okinawa olayan olayangroup ollo om omega one ong onl online ooo open oracle orange org organic origins osaka otsuka ott ovh pa page panasonic paris pars partners parts party pay pccw pe pet pf pfizer pg ph pharmacy phd philips phone photo photography photos physio pics pictet pictures pid pin ping pink pioneer pizza pk pl place play playstation plumbing plus pm pn pnc pohl poker politie porn post pr praxi press prime pro prod productions prof progressive promo properties property protection pru prudential ps pt pub pw pwc py qa qpon quebec quest racing radio re read realestate realtor realty recipes red redumbrella rehab reise reisen reit reliance ren rent rentals repair report republican rest restaurant review reviews rexroth rich richardli ricoh ril rio rip ro rocks rodeo rogers room rs rsvp ru rugby ruhr run rw rwe ryukyu sa saarland safe safety sakura sale salon samsclub samsung sandvik sandvikcoromant sanofi sap sarl sas save saxo sb sbi sbs sc scb schaeffler schmidt scholarships school schule schwarz science scot sd se search seat secure security seek select sener services seven sew sex sexy sfr sg sh shangrila sharp shell shia shiksha shoes shop shopping shouji show si silk sina singles site sj sk ski skin sky skype sl sling sm smart smile sn sncf so soccer social softbank software sohu solar solutions song sony soy spa space sport spot sr srl ss st stada staples star statebank statefarm stc stcgroup stockholm storage store stream studio study style su sucks supplies supply support surf surgery suzuki sv swatch swiss sx sy sydney systems sz tab taipei talk taobao target tatamotors tatar tattoo tax taxi tc tci td tdk team tech technology tel temasek tennis teva tf tg th thd theater theatre tiaa tickets tienda tips tires tirol tj tjmaxx tjx tk tkmaxx tl tm tmall tn to today tokyo tools top toray toshiba total tours town toyota toys tr trade trading training travel travelers travelersinsurance trust trv tt tube tui tunes tushu tv tvs tw tz ua ubank ubs ug uk unicom university uno uol ups us uy uz va vacations vana vanguard vc ve vegas ventures verisign versicherung vet vg vi viajes video vig viking villas vin vip virgin visa vision viva vivo vlaanderen vn vodka volvo vote voting voto voyage vu wales walmart walter wang wanggou watch watches weather weatherchannel web webcam weber website wed wedding weibo weir wf whoswho wien wiki williamhill win windows wine winners wme woodside work works world wow ws wtc wtf xbox xerox xin xn--11b4c3d xn--1ck2e1b xn--1qqw23a xn--2scrj9c xn--30rr7y xn--3bst00m xn--3ds443g xn--3e0b707e xn--3hcrj9c xn--3pxu8k xn--42c2d9a xn--45br5cyl xn--45brj9c xn--45q11c xn--4dbrk0ce xn--4gbrim xn--54b7fta0cc xn--55qw42g xn--55qx5d xn--5su34j936bgsg xn--5tzm5g xn--6frz82g xn--6qq986b3xl xn--80adxhks xn--80ao21a xn--80aqecdr1a xn--80asehdb xn--80aswg xn--8y0a063a xn--90a3ac xn--90ae xn--90ais xn--9dbq2a xn--9et52u xn--9krt00a xn--b4w605ferd xn--bck1b9a5dre4c xn--c1avg xn--c2br7g xn--cck2b3b xn--cckwcxetd xn--cg4bki xn--clchc0ea0b2g2a9gcd xn--czr694b xn--czrs0t xn--czru2d xn--d1acj3b xn--d1alf xn--e1a4c xn--eckvdtc9d xn--efvy88h xn--fct429k xn--fhbei xn--fiq228c5hs xn--fiq64b xn--fiqs8s xn--fiqz9s xn--fjq720a xn--flw351e xn--fpcrj9c3d xn--fzc2c9e2c xn--fzys8d69uvgm xn--g2xx48c xn--gckr3f0f xn--gecrj9c xn--gk3at1e xn--h2breg3eve xn--h2brj9c xn--h2brj9c8c xn--hxt814e xn--i1b6b1a6a2e xn--imr513n xn--io0a7i xn--j1aef xn--j1amh xn--j6w193g xn--jlq480n2rg xn--jvr189m xn--kcrx77d1x4a xn--kprw13d xn--kpry57d xn--kput3i xn--l1acc xn--lgbbat1ad8j xn--mgb9awbf xn--mgba3a3ejt xn--mgba3a4f16a xn--mgba7c0bbn0a xn--mgbaam7a8h xn--mgbab2bd xn--mgbah1a3hjkrd xn--mgbai9azgqp6j xn--mgbayh7gpa xn--mgbbh1a xn--mgbbh1a71e xn--mgbc0a9azcg xn--mgbca7dzdo xn--mgbcpq6gpa1a xn--mgberp4a5d4ar xn--mgbgu82a xn--mgbi4ecexp xn--mgbpl2fh xn--mgbt3dhd xn--mgbtx2b xn--mgbx4cd0ab xn--mix891f xn--mk1bu44c xn--mxtq1m xn--ngbc5azd xn--ngbe9e0a xn--ngbrx xn--node xn--nqv7f xn--nqv7fs00ema xn--nyqy26a xn--o3cw4h xn--ogbpf8fl xn--otu796d xn--p1acf xn--p1ai xn--pgbs0dh xn--pssy2u xn--q7ce6a xn--q9jyb4c xn--qcka1pmc xn--qxa6a xn--qxam xn--rhqv96g xn--rovu88b xn--rvc1e0am3e xn--s9brj9c xn--ses554g xn--t60b56a xn--tckwe xn--tiq49xqyj xn--unup4y xn--vermgensberater-ctb xn--vermgensberatung-pwb xn--vhquv xn--vuq861b xn--w4r85el8fhu5dnra xn--w4rs40l xn--wgbh1c xn--wgbl6a xn--xhq521b xn--xkc2al3hye2a xn--xkc2dl3a5ee0h xn--y9a3aq xn--yfro4i67o xn--ygbi2ammx xn--zfr164b xxx xyz yachts yahoo yamaxun yandex ye yodobashi yoga yokohama you youtube yt yun za zappos zara zero zip zm zone zuerich zw'.split(' '));
  const externalHosts = [
    'instagram.com', 'instagr.am', 'facebook.com', 'fb.com', 'tiktok.com', 'linkedin.com',
    'x.com', 'twitter.com', 'threads.com', 'threads.net', 'pinterest.com', 'youtube.com', 'youtu.be',
    'whatsapp.com', 'wa.me', 't.me', 'linktr.ee', 'linkin.bio', 'beacons.ai', 'bit.ly', 'tinyurl.com',
    'trendyol.com', 'ty.gl', 'hepsiburada.com', 'n11.com', 'ciceksepeti.com', 'pazarama.com',
    'amazon.com', 'amazon.com.tr', 'etsy.com', 'shopier.com', 'dolap.com', 'sahibinden.com'
  ];
  function website(value) {
    const match = value.match(/^(?:https?:\/\/)?([\p{L}\p{N}\p{M}-]+(?:\.[\p{L}\p{N}\p{M}-]+)+)\/?$/iu);
    if (!match) return '';
    try {
      const host = new URL('https://' + match[1]).hostname;
      const domain = host.replace(/^www\./, '');
      const labels = domain.split('.');
      if (host.length > 253 || labels.length < 2 || !tlds.has(labels[labels.length - 1])) return '';
      if (!labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) return '';
      if (/^(?:(?:av|bel|biz|com|dr|edu|gen|gov|info|k12|kep|mil|name|net|org|pol|tel|tv|web)\.tr|(?:co|org|ac|gov)\.uk|com\.(?:au|br))$/.test(domain)) return '';
      if (externalHosts.some(site => domain === site || domain.endsWith('.' + site))) return '';
      return match[1].toLowerCase();
    } catch (_) {
      return '';
    }
  }
  function errorFor(field) {
    const value = field.value.trim();
    switch (field.id) {
      case 'apply-name':
        return /^[\p{L}\p{M}.'’\- ]+$/u.test(value) && value.split(/\s+/).filter(word => /\p{L}/u.test(word)).length >= 2
          ? '' : 'Lütfen adınızı ve soyadınızı girin.';
      case 'apply-website':
        return website(value) ? '' : 'Lütfen markanıza ait geçerli bir e-ticaret sitesi adresi girin.';
      case 'apply-phone':
        return /^(?:\+90|0090|90|0)?(?:[2345]\d{9}|850\d{7})$/.test(value.replace(/[\s().-]/g, ''))
          ? '' : 'Lütfen geçerli bir telefon numarası girin.';
      case 'apply-spend':
        return value ? '' : 'Lütfen aylık Meta reklam harcamanızı seçin.';
      case 'apply-revenue':
        return value ? '' : 'Lütfen aylık ortalama e-ticaret cironuzu seçin.';
    }
  }
  function validate(field) {
    const error = errorFor(field);
    document.getElementById(field.id.replace('apply-', 'error-')).textContent = error;
    field.setAttribute('aria-invalid', String(Boolean(error)));
    return !error;
  }
  fields.forEach(field => {
    field.addEventListener('input', () => {
      status.textContent = '';
      if (field.getAttribute('aria-invalid') === 'true') validate(field);
    });
    field.addEventListener('blur', () => {
      if (field.value.trim() && validate(field) && field.id === 'apply-website') {
        field.value = website(field.value.trim());
      }
    });
  });
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(sending||submitted)return;
  window.fiveByFiveMeasure?.('form_submit_attempt');
  if(form.elements.namedItem('_honey').value)return;
  status.textContent='';
  const invalid=fields.filter(field=>!validate(field));
  if(invalid.length){invalid[0].focus();return;}
  const payload=Object.fromEntries(new FormData(form));
  fields.forEach(field=>payload[field.name]=field.value.trim());
  payload.website=website(payload.website);
  payload.application_id=requestId;
  // Preserve the monthly Web3Forms subject for inbox filters.
  try{
   const month=new Intl.DateTimeFormat('tr-TR',{month:'long',year:'numeric',timeZone:'Europe/Istanbul'}).format(new Date());
   payload.subject='5x5 Tekstil Programı — '+month+' başvurusu';
  }catch(_){}
  const source=new URLSearchParams(location.search);
  for(const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term']){
   const value=source.get(key);if(value)payload[key]=value.replace(/[\u0000-\u001f\u007f]/g,'').slice(0,150);
  }
  const endpoint=new URL(form.action);
  const labelMap={name:'Ad Soyad',website:'Web Sitesi',phone:'Telefon / WhatsApp',spend:'Aylık Meta Reklam Harcaması',revenue:'Aylık E-Ticaret Cirosu',application_id:'Başvuru ID'};
  for(const[key,label]of Object.entries(labelMap)){if(key in payload){payload[label]=payload[key];delete payload[key];}}
  sending=true;button.disabled=true;form.setAttribute('aria-busy','true');label.textContent='Başvurunuz gönderiliyor...';
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),30000);
  try{
   const response=await fetch(endpoint.href,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload),signal:controller.signal});
   const result=await response.json();
   if(!response.ok||!(result.success===true||result.success==='true'))throw new Error('Submission rejected');
   submitted=true;
  }catch(error){
   window.fiveByFiveMeasure?.('form_submit_error');
   status.textContent='Başvurunuz gönderilemedi. Lütfen bilgilerinizi kontrol ederek tekrar deneyin.';
   status.classList.add('submission-error');
  }finally{
   clearTimeout(timer);sending=false;form.removeAttribute('aria-busy');button.disabled=false;label.textContent=initialLabel;
  }
  if(submitted){
   success();
   window.fiveByFiveMeasure?.('application_success',requestId);
  }
 });
 form.noValidate=true;
})();
