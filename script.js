// site behaviour: languages, menu, form

const T = {
  en:{
    nav_services:"Services", nav_about:"About", nav_approach:"Approach", nav_contact:"Contact", nav_book:"Book a session",
    hero_eyebrow:"Speech & Language Therapy", hero_title_1:"Every voice deserves", hero_title_2:"to be heard",
    hero_sub:"Personalized speech-language therapy for children and adults, from first words to regaining speech after illness.",
    hero_cta1:"Book an evaluation", hero_cta2:"Explore services",
    trust_1:"Years of experience", trust_2:"Patients supported", trust_3:"Areas of care", trust_4:"Languages spoken",
    services_eyebrow:"Our services", services_title:"How we can help", services_sub:"Evidence-based therapy tailored to each person's needs and pace.",
    svc1_t:"Language development", svc1_d:"Support for children with delayed or disordered spoken language.",
    svc2_t:"Speech & articulation", svc2_d:"Correcting pronunciation, phonological and speech-sound difficulties.",
    svc3_t:"Stuttering & fluency", svc3_d:"Techniques to build smoother, more confident speech.",
    svc4_t:"Reading & writing", svc4_d:"Help with dyslexia, dysorthographia and learning difficulties.",
    svc5_t:"Voice therapy", svc5_d:"Rehabilitation for hoarseness, vocal fatigue and voice disorders.",
    svc6_t:"Neurological rehab", svc6_d:"Regaining speech and swallowing after stroke or brain injury.",
    about_eyebrow:"About", about_title:"Meet your orthophonist", about_photo:"Add your photo here",
    about_p1:"Loubna is a licensed speech-language therapist passionate about helping people communicate with confidence.",
    about_p2:"Every treatment plan starts with listening, to the patient, the family, and the goals that matter most to them.",
    cred1:"State-licensed speech-language therapist", cred2:"Care for children & adults", cred3:"Sessions in Arabic, French & English",
    approach_eyebrow:"Our approach", approach_title:"Your path with us", approach_sub:"A clear, supportive process from first visit to lasting progress.",
    step1_t:"Assessment", step1_d:"A full evaluation to understand needs and set clear goals.",
    step2_t:"Personalized plan", step2_d:"A therapy plan built around the patient's life and priorities.",
    step3_t:"Therapy sessions", step3_d:"Regular, engaging sessions with exercises to practice at home.",
    step4_t:"Follow-up", step4_d:"Ongoing tracking so progress is visible and lasting.",
    contact_eyebrow:"Contact", contact_title:"Book your first session", contact_sub:"Fill in the form and we'll get back to you within 24 hours.",
    f_name:"Full name", f_name_ph:"e.g. Sara Alami", f_phone:"Phone", f_email:"Email",
    f_service:"Reason for visit", f_service_default:"Select a service", f_date:"Preferred date",
    f_msg:"Message", f_msg_ph:"Tell us a little about your situation...", f_submit:"Send request",
    f_success:"Thank you! Your request has been received. We'll contact you shortly.",
    i_addr:"Address", i_addr_v:"12 Rue Example, Casablanca, Morocco", i_phone:"Phone",
    i_hours:"Opening hours", i_hours_v:"Mon-Fri: 9:00-18:00 · Sat: 9:00-13:00",
    foot_tagline:"Speech & language therapy in Casablanca. Helping every voice find its way.",
    foot_explore:"Explore", foot_reach:"Reach us", foot_rights:"All rights reserved.", foot_pfe:"Final-year project (PFE)"
  },
  fr:{
    nav_services:"Services", nav_about:"À propos", nav_approach:"Notre approche", nav_contact:"Contact", nav_book:"Prendre RDV",
    hero_eyebrow:"Orthophonie", hero_title_1:"Chaque voix mérite", hero_title_2:"d'être entendue",
    hero_sub:"Une prise en charge orthophonique personnalisée pour enfants et adultes, des premiers mots à la récupération de la parole.",
    hero_cta1:"Demander un bilan", hero_cta2:"Voir les services",
    trust_1:"Années d'expérience", trust_2:"Patients accompagnés", trust_3:"Domaines de soin", trust_4:"Langues parlées",
    services_eyebrow:"Nos services", services_title:"Comment nous aidons", services_sub:"Une rééducation fondée sur des preuves, adaptée au rythme de chacun.",
    svc1_t:"Développement du langage", svc1_d:"Accompagnement des enfants présentant un retard ou trouble du langage oral.",
    svc2_t:"Parole & articulation", svc2_d:"Correction de la prononciation et des troubles phonologiques.",
    svc3_t:"Bégaiement & fluence", svc3_d:"Des techniques pour une parole plus fluide et sereine.",
    svc4_t:"Langage écrit", svc4_d:"Prise en charge de la dyslexie, dysorthographie et troubles d'apprentissage.",
    svc5_t:"Rééducation de la voix", svc5_d:"Rééducation des enrouements, de la fatigue vocale et des troubles de la voix.",
    svc6_t:"Rééducation neurologique", svc6_d:"Récupération de la parole et de la déglutition après un AVC.",
    about_eyebrow:"À propos", about_title:"Votre orthophoniste", about_photo:"Ajoutez votre photo ici",
    about_p1:"Loubna est orthophoniste diplômée, passionnée par l'idée d'aider chacun à communiquer avec confiance.",
    about_p2:"Chaque prise en charge commence par l'écoute : du patient, de sa famille et des objectifs qui comptent le plus.",
    cred1:"Orthophoniste diplômée d'État", cred2:"Prise en charge enfants & adultes", cred3:"Séances en arabe, français & anglais",
    approach_eyebrow:"Notre approche", approach_title:"Votre parcours avec nous", approach_sub:"Un parcours clair et bienveillant, du premier rendez-vous aux progrès durables.",
    step1_t:"Le bilan", step1_d:"Une évaluation complète pour cerner les besoins et fixer des objectifs.",
    step2_t:"Plan personnalisé", step2_d:"Un plan de rééducation adapté à la vie et aux priorités du patient.",
    step3_t:"Les séances", step3_d:"Des séances régulières et motivantes, avec des exercices à la maison.",
    step4_t:"Le suivi", step4_d:"Un suivi continu pour des progrès visibles et durables.",
    contact_eyebrow:"Contact", contact_title:"Réservez votre première séance", contact_sub:"Remplissez le formulaire, nous vous répondrons sous 24 heures.",
    f_name:"Nom complet", f_name_ph:"ex. Sara Alami", f_phone:"Téléphone", f_email:"E-mail",
    f_service:"Motif de consultation", f_service_default:"Choisir un service", f_date:"Date souhaitée",
    f_msg:"Message", f_msg_ph:"Décrivez brièvement votre situation...", f_submit:"Envoyer la demande",
    f_success:"Merci ! Votre demande a bien été reçue. Nous vous contacterons très bientôt.",
    i_addr:"Adresse", i_addr_v:"12 Rue Example, Casablanca, Maroc", i_phone:"Téléphone",
    i_hours:"Horaires", i_hours_v:"Lun-Ven : 9h00-18h00 · Sam : 9h00-13h00",
    foot_tagline:"Orthophonie à Casablanca. Pour que chaque voix trouve son chemin.",
    foot_explore:"Explorer", foot_reach:"Nous joindre", foot_rights:"Tous droits réservés.", foot_pfe:"Projet de fin d'études (PFE)"
  },
  ar:{
    nav_services:"الخدمات", nav_about:"نبذة", nav_approach:"منهجنا", nav_contact:"اتصل بنا", nav_book:"احجز موعد",
    hero_eyebrow:"تقويم النطق واللغة", hero_title_1:"كل صوت يستحق", hero_title_2:"أن يُسمَع",
    hero_sub:"علاج شخصي لاضطرابات النطق واللغة للأطفال والكبار، من الكلمات الأولى إلى استعادة الكلام بعد المرض.",
    hero_cta1:"احجز جلسة تقييم", hero_cta2:"تصفّح الخدمات",
    trust_1:"سنوات من الخبرة", trust_2:"حالة تمت مرافقتها", trust_3:"مجالات الرعاية", trust_4:"لغات نتحدث بها",
    services_eyebrow:"خدماتنا", services_title:"كيف يمكننا المساعدة", services_sub:"علاج قائم على الأدلة ومصمّم وفق احتياج كل شخص وإيقاعه.",
    svc1_t:"تطوّر اللغة", svc1_d:"دعم الأطفال الذين يعانون من تأخّر أو اضطراب في اللغة المنطوقة.",
    svc2_t:"النطق والمخارج", svc2_d:"تصحيح النطق واضطرابات الأصوات الكلامية والفونولوجية.",
    svc3_t:"التأتأة والطلاقة", svc3_d:"تقنيات لكلام أكثر انسيابية وثقة.",
    svc4_t:"القراءة والكتابة", svc4_d:"معالجة عسر القراءة والكتابة وصعوبات التعلّم.",
    svc5_t:"علاج الصوت", svc5_d:"إعادة تأهيل بحّة الصوت والإجهاد الصوتي واضطرابات الصوت.",
    svc6_t:"التأهيل العصبي", svc6_d:"استعادة الكلام والبلع بعد الجلطة أو إصابات الدماغ.",
    about_eyebrow:"نبذة", about_title:"تعرّف على أخصائية النطق", about_photo:"أضف صورتك هنا",
    about_p1:"لبنى أخصائية نطق ولغة مرخّصة، شغوفة بمساعدة الناس على التواصل بثقة.",
    about_p2:"تبدأ كل خطة علاجية بالإصغاء: للمريض ولعائلته وللأهداف الأهم بالنسبة له.",
    cred1:"أخصائية نطق ولغة مرخّصة من الدولة", cred2:"رعاية للأطفال والكبار", cred3:"جلسات بالعربية والفرنسية والإنجليزية",
    approach_eyebrow:"منهجنا", approach_title:"مسارك معنا", approach_sub:"مسار واضح وداعم من أول زيارة إلى تقدّم دائم.",
    step1_t:"التقييم", step1_d:"تقييم شامل لفهم الاحتياجات وتحديد أهداف واضحة.",
    step2_t:"خطة مخصّصة", step2_d:"خطة علاجية مبنية على حياة المريض وأولوياته.",
    step3_t:"الجلسات العلاجية", step3_d:"جلسات منتظمة وممتعة مع تمارين للتدرّب في المنزل.",
    step4_t:"المتابعة", step4_d:"متابعة مستمرة لتقدّم واضح ودائم.",
    contact_eyebrow:"تواصل", contact_title:"احجز جلستك الأولى", contact_sub:"املأ النموذج وسنعاود التواصل معك خلال 24 ساعة.",
    f_name:"الاسم الكامل", f_name_ph:"مثال: سارة العلمي", f_phone:"الهاتف", f_email:"البريد الإلكتروني",
    f_service:"سبب الزيارة", f_service_default:"اختر خدمة", f_date:"التاريخ المفضّل",
    f_msg:"رسالة", f_msg_ph:"أخبرنا قليلاً عن حالتك...", f_submit:"إرسال الطلب",
    f_success:"شكرًا! تم استلام طلبك وسنتواصل معك قريبًا.",
    i_addr:"العنوان", i_addr_v:"12 شارع المثال، الدار البيضاء، المغرب", i_phone:"الهاتف",
    i_hours:"ساعات العمل", i_hours_v:"الإثنين-الجمعة: 9:00-18:00 · السبت: 9:00-13:00",
    foot_tagline:"تقويم النطق واللغة بالدار البيضاء. لنساعد كل صوت أن يجد طريقه.",
    foot_explore:"استكشف", foot_reach:"تواصل معنا", foot_rights:"جميع الحقوق محفوظة.", foot_pfe:"مشروع نهاية الدراسة (PFE)"
  }
};

const body = document.body;
const htmlEl = document.documentElement;

function setLang(lang){
  const dict = T[lang];
  if(!dict) return;

  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const k = el.getAttribute("data-i18n");
    if(dict[k] !== undefined) el.textContent = dict[k];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{
    const k = el.getAttribute("data-i18n-ph");
    if(dict[k] !== undefined) el.setAttribute("placeholder", dict[k]);
  });

  htmlEl.lang = lang;
  htmlEl.dir = (lang === "ar") ? "rtl" : "ltr";
  body.classList.remove("lang-en","lang-fr","lang-ar");
  body.classList.add("lang-" + lang);

  document.querySelectorAll(".lang button").forEach(b=>{
    b.classList.toggle("active", b.dataset.lang === lang);
  });

  try{ localStorage.setItem("elan_lang", lang); }catch(e){}
}

document.querySelectorAll(".lang button").forEach(b=>{
  b.addEventListener("click", ()=> setLang(b.dataset.lang));
});

// restore the saved language
let saved = "en";
try{ saved = localStorage.getItem("elan_lang") || "en"; }catch(e){}
setLang(saved);

// mobile menu
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
burger.addEventListener("click", ()=> navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a=>
  a.addEventListener("click", ()=> navLinks.classList.remove("open"))
);

// reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold:0.12 });
document.querySelectorAll(".reveal").forEach(el=> io.observe(el));

// booking form. set FORM_ENDPOINT below to actually send it.
const FORM_ENDPOINT = "";

const form = document.getElementById("bookForm");
const success = document.getElementById("success");

function showThanks(){
  success.classList.add("show");
  form.querySelectorAll("input, select, textarea").forEach(f=> f.value = "");
  success.scrollIntoView({ behavior:"smooth", block:"center" });
  setTimeout(()=> success.classList.remove("show"), 6000);
}

form.addEventListener("submit", async (e)=>{
  e.preventDefault();
  if(!form.checkValidity()){ form.reportValidity(); return; }

  // Demo mode, no endpoint configured yet
  if(!FORM_ENDPOINT){ showThanks(); return; }

  const data = new URLSearchParams({
    name:    document.getElementById("name").value,
    email:   document.getElementById("email").value,
    phone:   document.getElementById("phone").value,
    service: document.getElementById("service").value,
    date:    document.getElementById("date").value,
    message: document.getElementById("msg").value
  });

  const btn = form.querySelector('button[type="submit"]');
  const label = btn.textContent;
  btn.disabled = true; btn.textContent = "…";

  try{
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: data
    });
    if(res.ok){ showThanks(); }
    else { alert("Something went wrong. Please try again."); }
  }catch(err){
    alert("Network error. Please try again.");
  }finally{
    btn.disabled = false; btn.textContent = label;
  }
});

// year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
