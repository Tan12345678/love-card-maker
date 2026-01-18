const templateRow = document.getElementById("templateRow");

const frontInput = document.getElementById("frontInput");
const girlInput = document.getElementById("girlInput");

const frontZoom = document.getElementById("frontZoom");
const frontX = document.getElementById("frontX");
const frontY = document.getElementById("frontY");

const girlZoom = document.getElementById("girlZoom");
const girlX = document.getElementById("girlX");
const girlY = document.getElementById("girlY");

const resetFront = document.getElementById("resetFront");
const resetGirl = document.getElementById("resetGirl");

const titleInput = document.getElementById("titleInput");
const nameInput = document.getElementById("nameInput");
const poemInput = document.getElementById("poemInput");

const fontSize = document.getElementById("fontSize");
const align = document.getElementById("align");
const textColor = document.getElementById("textColor");

const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const shareBtn = document.getElementById("shareBtn");

const book = document.getElementById("book");

const frontTemplateImg = document.getElementById("frontTemplateImg");
const frontImg = document.getElementById("frontImg");
const girlImg = document.getElementById("girlImg");

const poemPreview = document.getElementById("poemPreview");
const frontTitle = document.getElementById("frontTitle");
const frontName = document.getElementById("frontName");

/* ✅ Templates */
const templates = [
  {
    id:"aaheli_butterfly",
    name:"Butterfly Love",
    tag:"Elegant white",
    coverImg:"aaheli_front_1.png",
    defaultTitle:"for Aaheli with LOVE",
    defaultName:"Aaheli ✨"
  },
  {
    id:"aaheli_rose",
    name:"Rose Premium",
    tag:"Luxury feel",
    coverImg:"aaheli_front_2.png",
    defaultTitle:"for Aaheli with LOVE",
    defaultName:"Aaheli ✨"
  },
  {
    id:"aaheli_night",
    name:"Night Roses",
    tag:"Dreamy dark",
    coverImg:"aaheli_front_3.png",
    defaultTitle:"for Aaheli with LOVE",
    defaultName:"Aaheli ✨"
  }
];

let activeTemplate = templates[0];

function renderTemplates(){
  templateRow.innerHTML = "";
  templates.forEach(t=>{
    const div = document.createElement("div");
    div.className = "templateCard" + (t.id===activeTemplate.id ? " active":"");

    div.innerHTML = `
      <div class="mini">
        <div class="miniTitle">${t.name}</div>
        <div class="miniTag">${t.tag}</div>
      </div>
    `;

    div.addEventListener("click", ()=>{
      activeTemplate = t;
      applyTemplate();
      renderTemplates();
    });

    templateRow.appendChild(div);
  });
}

function applyTemplate(){
  frontTemplateImg.src = activeTemplate.coverImg;

  if(!titleInput.value.trim()){
    frontTitle.textContent = activeTemplate.defaultTitle;
  }
  if(!nameInput.value.trim()){
    frontName.textContent = activeTemplate.defaultName;
  }
}

/* ✅ Load images */
function loadImage(fileInput, targetImg){
  const file = fileInput.files && fileInput.files[0];
  if(!file) return;

  const reader = new FileReader();
  reader.onload = ()=>{
    targetImg.src = reader.result;
    targetImg.style.display = "block";

    const fb = targetImg.parentElement.querySelector(".fallback");
    if(fb) fb.style.display = "none";
  };
  reader.readAsDataURL(file);
}

/* Front Photo */
frontInput.addEventListener("change", ()=> loadImage(frontInput, frontImg));

/* Girl Photo */
girlInput.addEventListener("change", ()=> loadImage(girlInput, girlImg));

/* ✅ Apply transforms */
function applyTransforms(){
  frontImg.style.transform =
    `translate(${frontX.value}px, ${frontY.value}px) scale(${frontZoom.value})`;

  girlImg.style.transform =
    `translate(${girlX.value}px, ${girlY.value}px) scale(${girlZoom.value})`;
}

[frontZoom, frontX, frontY, girlZoom, girlX, girlY].forEach(el=>{
  el.addEventListener("input", applyTransforms);
});

/* Reset */
resetFront.addEventListener("click", ()=>{
  frontZoom.value = 1;
  frontX.value = 0;
  frontY.value = 0;
  applyTransforms();
});

resetGirl.addEventListener("click", ()=>{
  girlZoom.value = 1;
  girlX.value = 0;
  girlY.value = 0;
  applyTransforms();
});

/* ✅ Text */
titleInput.addEventListener("input", ()=>{
  frontTitle.textContent = titleInput.value.trim() || "for Aaheli with LOVE";
});

nameInput.addEventListener("input", ()=>{
  frontName.textContent = nameInput.value.trim() || "Aaheli ✨";
});

/* ✅ Poem Style */
function applyPoemStyle(){
  poemPreview.style.fontSize = fontSize.value + "px";
  poemPreview.style.textAlign = align.value;
  poemPreview.style.color = textColor.value;
}

poemInput.addEventListener("input", ()=>{
  const t = poemInput.value.trim();
  poemPreview.innerHTML = t ? t.replace(/\n/g,"<br/>") : "তুমি আমার সকাল, তুমি আমার রাত… 💗";
});

fontSize.addEventListener("input", applyPoemStyle);
align.addEventListener("change", applyPoemStyle);
textColor.addEventListener("input", applyPoemStyle);

/* Open Close */
openBtn.addEventListener("click", ()=>{
  applyPoemStyle();
  book.classList.add("open");
});
closeBtn.addEventListener("click", ()=>{
  book.classList.remove("open");
});

/* ✅ Share link */
function compressData(obj){
  return btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
}

shareBtn.addEventListener("click", ()=>{
  const data = {
    template: activeTemplate.id,

    title: frontTitle.textContent,
    name: frontName.textContent,
    poem: poemInput.value,
    poemSize: fontSize.value,
    poemAlign: align.value,
    poemColor: textColor.value,

    frontPhoto: frontImg.src || "",
    girlPhoto: girlImg.src || "",

    fx: frontX.value,
    fy: frontY.value,
    fz: frontZoom.value,

    gx: girlX.value,
    gy: girlY.value,
    gz: girlZoom.value
  };

  const encoded = compressData(data);
  const link = `${location.origin}${location.pathname.replace("index.html","")}view.html#${encoded}`;

  navigator.clipboard.writeText(link);
  alert("✅ Share link copied!\n\nSend this link to your love 💗");
});

/* INIT */
renderTemplates();
applyTemplate();
applyPoemStyle();
poemPreview.innerHTML = "তুমি আমার সকাল, তুমি আমার রাত… 💗";
applyTransforms();
