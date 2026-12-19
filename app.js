import activities from "./activities.js";

const translations = {
  de: {
    eyebrow: "DEINE IDEE FÜR JETZT",
    headline: "Dein nächster<br><span>guter Moment</span><br>beginnt hier.",
    subheadline: "Kleine Ideen. Neue Energie. Finde etwas, das du jetzt machen kannst.",
    moodLabel: "Worauf hast du Lust?",
    all: "Alles",
    creative: "Kreativ",
    learn: "Lernen",
    fun: "Spaß",
    focus: "Produktiv",
    calm: "Runterkommen",
    upcycling: "Upcycling",
    timeLabel: "Wie viel Zeit hast du?",
    anyTime: "Egal, wie lange",
    pickedForYou: "FÜR DICH AUSGESUCHT",
    discoverTitle: "Was machen wir draus?",
    surprise: "Überrasch mich ↗",
    start: "Los geht's",
    nextIdea: "Nächste Idee",
    yourProgress: "DEIN FORTSCHRITT",
    littleWins: "Kleine Erfolge",
    completed: "Aktivitäten erledigt",
    progressHint: "Jeder kleine Schritt zählt.",
    savedIdeas: "DEINE SAMMLUNG",
    favorites: "Favoriten",
    saved: "gespeicherte Ideen",
    showFavorites: "Favoriten ansehen",
    community: "AUS IDEEN WIRD MEHR",
    shareIdeaTitle: "Hast du eine gute Idee?",
    shareIdeaCopy: "Erstelle deine eigene Aktivität und füge sie deiner Sammlung hinzu.",
    createIdea: "+ Idee erstellen",
    footer: "Mach etwas draus.",
    install: "Installieren",
    minutes: "Min.",
    emptyFavorites: "Noch keine Favoriten. Speichere eine Idee mit ♡.",
    noResults: "Keine passende Idee gefunden. Wähle einen anderen Filter.",
    activitySteps: "So geht's",
    done: "Als erledigt markieren",
    close: "Schließen",
    doneToast: "Stark! Aktivität erledigt.",
    savedToast: "Zu deinen Favoriten hinzugefügt.",
    removedToast: "Aus Favoriten entfernt.",
    sharedToast: "Link wurde kopiert.",
    shareFallback: "Teile diesen Link mit Freunden:",
    createTitle: "Eigene Idee erstellen",
    ideaName: "Titel",
    ideaDesc: "Kurze Beschreibung",
    ideaCategory: "Kategorie",
    ideaTime: "Dauer in Minuten",
    saveIdea: "Idee speichern",
    createdToast: "Deine Idee wurde hinzugefügt.",
    favoritesTitle: "Deine Favoriten",
    remove: "Entfernen",
    custom: "Eigene Idee",
    started: "Aktivität gestartet",
    startText: "Nimm dir einen Moment und probiere die Idee in deinem Tempo aus.",
    categoryNames: {
      creative: "Kreativ",
      learn: "Lernen",
      fun: "Spaß",
      focus: "Produktiv",
      calm: "Runterkommen",
      upcycling: "Upcycling"
    }
  },

  en: {
    eyebrow: "YOUR IDEA FOR RIGHT NOW",
    headline: "Your next<br><span>good moment</span><br>starts here.",
    subheadline: "Small ideas. Fresh energy. Find something you can do right now.",
    moodLabel: "What are you in the mood for?",
    all: "All",
    creative: "Creative",
    learn: "Learn",
    fun: "Fun",
    focus: "Productive",
    calm: "Unwind",
    upcycling: "Upcycling",
    timeLabel: "How much time do you have?",
    anyTime: "Any amount of time",
    pickedForYou: "PICKED FOR YOU",
    discoverTitle: "What shall we make of it?",
    surprise: "Surprise me ↗",
    start: "Let's go",
    nextIdea: "Next idea",
    yourProgress: "YOUR PROGRESS",
    littleWins: "Little wins",
    completed: "activities completed",
    progressHint: "Every little step counts.",
    savedIdeas: "YOUR COLLECTION",
    favorites: "Favorites",
    saved: "saved ideas",
    showFavorites: "View favorites",
    community: "IDEAS GROW HERE",
    shareIdeaTitle: "Got a good idea?",
    shareIdeaCopy: "Create your own activity and add it to your collection.",
    createIdea: "+ Create an idea",
    footer: "Make something of it.",
    install: "Install",
    minutes: "min",
    emptyFavorites: "No favorites yet. Save an idea with ♡.",
    noResults: "No matching idea found. Try another filter.",
    activitySteps: "How it works",
    done: "Mark as completed",
    close: "Close",
    doneToast: "Nice! Activity completed.",
    savedToast: "Added to your favorites.",
    removedToast: "Removed from favorites.",
    sharedToast: "Link copied.",
    shareFallback: "Share this link with friends:",
    createTitle: "Create your own idea",
    ideaName: "Title",
    ideaDesc: "Short description",
    ideaCategory: "Category",
    ideaTime: "Duration in minutes",
    saveIdea: "Save idea",
    createdToast: "Your idea has been added.",
    favoritesTitle: "Your favorites",
    remove: "Remove",
    custom: "Your own idea",
    started: "Activity started",
    startText: "Take a moment and try the idea at your own pace.",
    categoryNames: {
      creative: "Creative",
      learn: "Learn",
      fun: "Fun",
      focus: "Productive",
      calm: "Unwind",
      upcycling: "Upcycling"
    }
  }
};

const seed = [
 {id:"c1",cat:"creative",time:10,emoji:"🎨",title:{de:"Dein Mini-Moodboard",en:"Your mini moodboard"},desc:{de:"Sammle drei Farben, Bilder oder Wörter, die deine aktuelle Stimmung beschreiben.",en:"Collect three colors, images, or words that describe your current mood."},steps:{de:"1. Öffne deine Notizen oder nimm ein Blatt Papier.\n2. Wähle drei Farben, Bilder oder Wörter.\n3. Ordne sie so an, dass sie deine Stimmung zeigen.",en:"1. Open your notes or grab a sheet of paper.\n2. Pick three colors, images, or words.\n3. Arrange them to express your current mood."}},
 {id:"l1",cat:"learn",time:5,emoji:"🧠",title:{de:"Lerne ein neues Wort",en:"Learn a new word"},desc:{de:"Entdecke ein Wort in einer Sprache, die du spannend findest, und verwende es in einem Satz.",en:"Discover a word in a language you like and use it in a sentence."},steps:{de:"1. Wähle eine Sprache.\n2. Suche ein neues Wort.\n3. Schreibe einen Beispielsatz damit.",en:"1. Choose a language.\n2. Find a new word.\n3. Write an example sentence using it."}},
 {id:"f1",cat:"fun",time:10,emoji:"🎲",title:{de:"Erfinde ein Mini-Spiel",en:"Invent a mini game"},desc:{de:"Denk dir ein einfaches Spiel mit drei Regeln aus und teste es mit jemandem.",en:"Come up with a simple game with three rules and try it with someone."},steps:{de:"1. Such dir einen Gegenstand als Spielmaterial.\n2. Erfinde drei einfache Regeln.\n3. Erkläre das Spiel und probiert es aus.",en:"1. Pick an object to use in your game.\n2. Invent three simple rules.\n3. Explain the game and give it a try."}},
 {id:"p1",cat:"focus",time:5,emoji:"⚡",title:{de:"Der 5-Minuten-Reset",en:"The 5-minute reset"},desc:{de:"Wähle eine kleine Ecke deines Schreibtischs und bring sie in fünf Minuten in Ordnung.",en:"Choose one small corner of your desk and tidy it up in five minutes."},steps:{de:"1. Stelle einen Timer auf fünf Minuten.\n2. Räume nur eine kleine Fläche auf.\n3. Beende die Aufgabe, wenn der Timer klingelt.",en:"1. Set a timer for five minutes.\n2. Tidy just one small area.\n3. Stop when the timer rings."}},
 {id:"s1",cat:"calm",time:5,emoji:"🌿",title:{de:"Ein Moment ohne Bildschirm",en:"A screen-free moment"},desc:{de:"Lege dein Gerät kurz beiseite und entdecke bewusst drei Dinge in deiner Umgebung.",en:"Put your device aside for a moment and notice three things around you."},steps:{de:"1. Lege dein Gerät sicher beiseite.\n2. Schau dich in Ruhe um.\n3. Nimm drei Details wahr, die dir vorher nicht aufgefallen sind.",en:"1. Put your device somewhere safe.\n2. Look around calmly.\n3. Notice three details you hadn't spotted before."}},
 {id:"c2",cat:"creative",time:20,emoji:"✍️",title:{de:"Schreib eine Mini-Geschichte",en:"Write a mini story"},desc:{de:"Schreibe eine Geschichte mit genau drei Sätzen. Sie darf lustig, geheimnisvoll oder verrückt sein.",en:"Write a story in exactly three sentences. It can be funny, mysterious, or unusual."},steps:{de:"1. Wähle eine Figur und einen Ort.\n2. Schreibe drei Sätze: Anfang, Wendung, Ende.\n3. Gib deiner Geschichte einen Titel.",en:"1. Choose a character and a place.\n2. Write three sentences: beginning, twist, ending.\n3. Give your story a title."}},
 {id:"l2",cat:"learn",time:20,emoji:"🔎",title:{de:"Erklär es ganz einfach",en:"Explain it simply"},desc:{de:"Wähle ein Thema, das dich interessiert, und erkläre es in fünf einfachen Sätzen.",en:"Pick a topic you find interesting and explain it in five simple sentences."},steps:{de:"1. Wähle ein Thema.\n2. Notiere die fünf wichtigsten Gedanken.\n3. Erkläre es so, als wäre es für einen neugierigen Anfänger.",en:"1. Choose a topic.\n2. Note the five most important ideas.\n3. Explain it as if to a curious beginner."}},
 {id:"f2",cat:"fun",time:5,emoji:"📸",title:{de:"Finde ein Muster",en:"Find a pattern"},desc:{de:"Entdecke in deiner Umgebung ein interessantes Muster und halte es als Foto oder Skizze fest.",en:"Find an interesting pattern around you and capture it in a photo or sketch."},steps:{de:"1. Schau dich aufmerksam um.\n2. Entdecke Wiederholungen, Formen oder Farben.\n3. Halte dein Lieblingsmuster fest.",en:"1. Look around carefully.\n2. Spot repeating shapes, forms, or colors.\n3. Capture your favorite pattern."}},
 {id:"p2",cat:"focus",time:20,emoji:"🧩",title:{de:"Mach den Kopf frei",en:"Clear your mind"},desc:{de:"Schreibe alles auf, was dir gerade durch den Kopf geht, und markiere eine Sache für später.",en:"Write down what's on your mind and mark one thing to return to later."},steps:{de:"1. Schreibe ungefiltert deine Gedanken auf.\n2. Markiere, was wirklich wichtig ist.\n3. Wähle einen kleinen nächsten Schritt.",en:"1. Write down your thoughts freely.\n2. Mark what really matters.\n3. Choose one small next step."}}
];
let lang="de", category="all", current=null, pool=[], poolIndex=0, deferredInstall=null;
const $=s=>document.querySelector(s);
const getStore=(key, fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch(e){return fallback}};
const saveStore=(key,val)=>localStorage.setItem(key,JSON.stringify(val));
let custom=getStore("machbar_custom",[]), favorites=getStore("machbar_favorites",[]), completed=getStore("machbar_completed",[]);
const t=k=>translations[lang][k]??k;
const allActivities = () => {  
  const catalog = activities.map(a => ({
    ...a,
    cat: a.category,
    time: a.duration?.total?.max ?? 30,
    emoji: "✨",
    desc: a.description,
    steps: {
      de: Array.isArray(a.steps?.de)
        ? a.steps.de.map((s, i) => `${i + 1}. ${s}`).join("\n")
        : a.steps?.de || "",
      en: Array.isArray(a.steps?.en)
        ? a.steps.en.map((s, i) => `${i + 1}. ${s}`).join("\n")
        : a.steps?.en || ""
    }
  }));

  return [...catalog, ...seed, ...custom];
};
function applyLanguage(){document.documentElement.lang=lang;document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key]});$("#langToggle").textContent=lang==="de"?"EN":"DE";$("#timeSelect").options[0].textContent=t("anyTime");renderStats();renderCurrent();}
function categoryName(cat){return translations[lang].categoryNames[cat]||t(cat)}

function filtered(){
  const limit = $("#timeSelect").value;

  return allActivities().filter(a => {
    const matchesCategory =
      category === "all" || a.cat === category;

    const matchesTime =
      limit === "all" || a.time <= Number(limit);

    return matchesCategory && matchesTime;
  });
}

function chooseActivity(random=false){
  pool=filtered();
  if(!pool.length){
    current=null;
    renderCurrent();
    return;
  }
  if(random)poolIndex=Math.floor(Math.random()*pool.length);
  else poolIndex=(poolIndex+1)%pool.length;
  current=pool[poolIndex];


  renderCurrent();
}
function renderCurrent(){

  if(!current){
    $("#cardTitle").textContent=t("noResults");
    $("#cardDescription").textContent="";
    $("#resultCount").textContent="—";
    return;
  }

  const a=current;

  $("#cardEmoji").textContent=a.emoji;
  $("#cardTag").textContent=categoryName(a.cat).toUpperCase();
  $("#cardCategory").textContent=categoryName(a.cat);

  const duration = a.duration?.total;

  if(duration && duration.min != null && duration.max != null){
    $("#cardTime").textContent =
      duration.min === duration.max
        ? `${duration.max} ${t("minutes")}`
        : `${duration.min}–${duration.max} ${t("minutes")}`;
  } else {
    $("#cardTime").textContent=`${a.time} ${t("minutes")}`;
  }

  $("#cardTitle").textContent=a.title[lang]||a.title.de;
  $("#cardDescription").textContent=a.desc[lang]||a.desc.de;

  $("#favoriteBtn").classList.toggle("selected",favorites.includes(a.id));
  $("#favoriteBtn").textContent=favorites.includes(a.id)?"♥":"♡";

  $("#resultCount").textContent=`${pool.length?poolIndex+1:0} / ${pool.length}`;

  const colors={
    creative:"linear-gradient(135deg,#7654b9,#2a2450)",
    learn:"linear-gradient(135deg,#266f92,#1b284b)",
    fun:"linear-gradient(135deg,#bd704b,#48284f)",
    focus:"linear-gradient(135deg,#238b78,#1d3043)",
    calm:"linear-gradient(135deg,#548d83,#263d4c)",
    upcycling:"linear-gradient(135deg,#a17a45,#394b37)"
  };

  $("#cardArt").style.background=colors[a.cat]||colors.creative;
}
function renderStats(){ $("#completedCount").textContent=completed.length;$("#favoriteCount").textContent=favorites.length;$("#progressBar").style.width=`${Math.min(100,completed.length*10)}%`;}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2200)}
function openModal(title,body,actions=[]){$("#modalTitle").textContent=title;$("#modalBody").innerHTML=body;$("#modalActions").innerHTML="";actions.forEach(a=>{const b=document.createElement("button");b.className=a.class||"primary-btn";b.textContent=a.label;b.onclick=a.onClick;$("#modalActions").append(b)});$("#modalBackdrop").hidden=false}
function closeModal(){$("#modalBackdrop").hidden=true}




function startActivity(){
  if(!current)return;

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

  // Bild mit Sprachunterstützung
  const renderImage = (img, extraClass = "") => {
    if(!img)return "";

    const src = typeof img === "string" ? img : img.src;

    let alt = "";

    if(typeof img !== "string" && img.alt){
      alt = typeof img.alt === "object"
        ? (img.alt[lang] || img.alt.de || img.alt.en || "")
        : img.alt;
    }

    if(!src)return "";

    const safeSrc = escapeHTML(src);
    const safeAlt = escapeHTML(alt);

    return `
      <figure class="activity-image ${extraClass}">
        <img src="${safeSrc}" alt="${safeAlt}" loading="lazy">
        ${safeAlt ? `<figcaption>${safeAlt}</figcaption>` : ""}
      </figure>
    `;
  };

  // Beschreibung
  const description = current.desc?.[lang]
    || current.desc?.de
    || "";

  // Materialien
  const materials = current.materials?.[lang]
    || current.materials?.de
    || [];

  const materialImages = Array.isArray(current.materialImages)
    ? current.materialImages
    : [];

  const materialsHTML = materials.length
    ? `
      <section class="activity-materials">
        <h3>${lang === "de" ? "Materialien" : "Materials"}</h3>
        <p>${lang === "de"
          ? "Hake ab, was du bereits vorbereitet hast:"
          : "Check off everything you have prepared:"}</p>

        <ul class="material-checklist">
          ${materials.map(item => `
            <li>
              <label>
                <input type="checkbox">
                ${escapeHTML(item)}
              </label>
            </li>
          `).join("")}
        </ul>

        ${materialImages.map(img => renderImage(img, "material-image")).join("")}
      </section>
    `
    : "";

  // Sicherheit
  const safety = current.safety?.[lang]
    || current.safety?.de
    || "";

  const safetyHTML = safety
    ? `
      <section class="activity-safety">
        <h3>⚠️ ${lang === "de" ? "Sicherheit" : "Safety"}</h3>
        <p>${escapeHTML(safety)}</p>
      </section>
    `
    : "";

  // Arbeitsschritte
  const rawSteps = current.steps?.[lang]
    || current.steps?.de
    || "";

  const steps = Array.isArray(rawSteps)
    ? rawSteps
    : String(rawSteps).split("\n").map(step =>
        step.replace(/^\d+\.\s*/, "").trim()
      ).filter(Boolean);

  const stepImages = Array.isArray(current.stepImages)
    ? current.stepImages
    : [];

  const stepsHTML = steps.map((step, index) => `
    <div class="activity-step">
      <h4>${lang === "de" ? "Schritt" : "Step"} ${index + 1}</h4>
      <p>${escapeHTML(step)}</p>
      ${stepImages[index]
        ? renderImage(stepImages[index], "step-image")
        : ""}
    </div>
  `).join("");

  // Fertiges Ergebnis
  const resultHTML = current.resultImage
    ? `
      <section class="activity-result">
        <h3>${lang === "de" ? "So könnte dein Ergebnis aussehen" : "Your finished project"}</h3>
        ${renderImage(current.resultImage, "result-image")}
      </section>
    `
    : "";

  // Allgemeine Bilder älterer Aktivitäten
  const images = Array.isArray(current.images)
    ? current.images
    : [];

  const imageHTML = images.map(img => renderImage(img)).join("");

  openModal(
    t("started"),
    `
      <section class="activity-introduction">
        <h3>${lang === "de" ? "Das erwartet dich" : "Your project"}</h3>
        <p>${escapeHTML(description)}</p>
      </section>

      ${materialsHTML}

      ${safetyHTML}

      <section class="activity-instructions">
        <h3>${lang === "de" ? "Deine Arbeitsschritte" : "Your steps"}</h3>
        ${stepsHTML}
      </section>

      ${resultHTML}

      ${imageHTML}
    `,
    [
      {
        label:t("done"),
        onClick:()=>{
          if(!completed.includes(current.id)){
            completed.push(current.id);
            saveStore("machbar_completed",completed);
          }
          renderStats();
          closeModal();
          toast(t("doneToast"));
        }
      },
      {
        label:t("close"),
        class:"outline-btn",
        onClick:closeModal
      }
    ]
  );
}




function toggleFavorite(){if(!current)return;if(favorites.includes(current.id)){favorites=favorites.filter(x=>x!==current.id);toast(t("removedToast"))}else{favorites.push(current.id);toast(t("savedToast"))}saveStore("machbar_favorites",favorites);renderStats();renderCurrent()}
async function shareCurrent(){if(!current)return;const url=new URL(location.href);url.searchParams.set("idea",current.id);const text=`${current.title[lang]||current.title.de} – MACHBAR`;try{if(navigator.share)await navigator.share({title:"MACHBAR",text,url:url.toString()});else{await navigator.clipboard.writeText(`${text}\n${url}`);toast(t("sharedToast"))}}catch(e){if(e.name!=="AbortError")toast(t("shareFallback")+" "+url)}}
function showFavorites(){const items=allActivities().filter(a=>favorites.includes(a.id));const body=items.length?`<div class="idea-list">${items.map(a=>`<div class="idea-row"><div><strong>${escapeHtml(a.title[lang]||a.title.de)}</strong><small>${categoryName(a.cat)} · ${a.time} ${t("minutes")}</small></div><button data-remove="${a.id}">${t("remove")}</button></div>`).join("")}</div>`:`<div class="empty">${t("emptyFavorites")}</div>`;openModal(t("favoritesTitle"),body,[{label:t("close"),onClick:closeModal}]);$("#modalBody").querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{favorites=favorites.filter(x=>x!==b.dataset.remove);saveStore("machbar_favorites",favorites);renderStats();showFavorites()})}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showCreate(){const cats=["creative","learn","fun","focus","calm"];openModal(t("createTitle"),`<label class="field-label">${t("ideaName")}</label><input class="field" id="newTitle" maxlength="60" placeholder="..."><label class="field-label">${t("ideaDesc")}</label><textarea class="field" id="newDesc" maxlength="220" rows="3" placeholder="..."></textarea><label class="field-label">${t("ideaCategory")}</label><select class="field" id="newCat">${cats.map(c=>`<option value="${c}">${categoryName(c)}</option>`).join("")}</select><label class="field-label">${t("ideaTime")}</label><input class="field" id="newTime" type="number" min="1" max="120" value="10">`,[{label:t("saveIdea"),onClick:saveIdea},{label:t("close"),class:"outline-btn",onClick:closeModal}])}
function saveIdea(){const title=$("#newTitle").value.trim(),desc=$("#newDesc").value.trim(),cat=$("#newCat").value,time=Math.max(1,Math.min(120,Number($("#newTime").value)||10));if(!title||!desc){toast(lang==="de"?"Bitte Titel und Beschreibung ausfüllen.":"Please add a title and description.");return}const item={id:"u"+Date.now(),cat,time,emoji:"✨",title:{de:title,en:title},desc:{de:desc,en:desc},steps:{de:"1. Lies deine Idee.\n2. Probiere sie in deinem Tempo aus.\n3. Markiere sie als erledigt.",en:"1. Read your idea.\n2. Try it at your own pace.\n3. Mark it as completed."}};custom.push(item);saveStore("machbar_custom",custom);category="all";document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active",c.dataset.category==="all"));$("#timeSelect").value="all";closeModal();pool=filtered();poolIndex=pool.findIndex(x=>x.id===item.id);current=item;renderCurrent();toast(t("createdToast"))}
$("#categoryChips").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active",c===b));chooseActivity(true)});
$("#timeSelect").addEventListener("change",()=>chooseActivity(true));$("#nextBtn").onclick=()=>chooseActivity(false);$("#surpriseBtn").onclick=()=>chooseActivity(true);$("#startBtn").onclick=startActivity;$("#favoriteBtn").onclick=toggleFavorite;$("#shareBtn").onclick=shareCurrent;$("#showFavoritesBtn").onclick=showFavorites;$("#createBtn").onclick=showCreate;$("#closeModal").onclick=closeModal;$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});$("#langToggle").onclick=()=>{lang=lang==="de"?"en":"de";applyLanguage()};
window.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("#installBtn").hidden=false});$("#installBtn").onclick=async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("#installBtn").hidden=true};
if("serviceWorker"in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
applyLanguage();const requested=new URLSearchParams(location.search).get("idea");if(requested){const found=allActivities().find(a=>a.id===requested);if(found){current=found;pool=filtered();poolIndex=Math.max(0,pool.findIndex(a=>a.id===found.id));renderCurrent()}else chooseActivity(true)}else chooseActivity(true);

