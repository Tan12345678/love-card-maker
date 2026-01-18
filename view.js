const book = document.getElementById("book");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");

const frontTemplateImg = document.getElementById("frontTemplateImg");
const frontImg = document.getElementById("frontImg");
const girlImg = document.getElementById("girlImg");

const poemPreview = document.getElementById("poemPreview");
const frontTitle = document.getElementById("frontTitle");
const frontName = document.getElementById("frontName");

function decodeData(str){
  return JSON.parse(decodeURIComponent(escape(atob(str))));
}

const templatesMap = {
  "aaheli_butterfly":"aaheli_front_1.png",
  "aaheli_rose":"aaheli_front_2.png",
  "aaheli_night":"aaheli_front_3.png"
};

function applyData(data){
  frontTemplateImg.src = templatesMap[data.template] || "aaheli_front_1.png";

  frontTitle.textContent = data.title || "for Aaheli with LOVE";
  frontName.textContent = data.name || "Aaheli ✨";

  poemPreview.style.fontSize = (data.poemSize || 18) + "px";
  poemPreview.style.textAlign = data.poemAlign || "center";
  poemPreview.style.color = data.poemColor || "#ff2e84";
  poemPreview.innerHTML = (data.poem || "তুমি আমার সকাল, তুমি আমার রাত… 💗").replace(/\n/g,"<br/>");

  if(data.frontPhoto){
    frontImg.src = data.frontPhoto;
    frontImg.style.transform = `translate(${data.fx}px, ${data.fy}px) scale(${data.fz})`;
  }

  if(data.girlPhoto){
    girlImg.src = data.girlPhoto;
    girlImg.style.transform = `translate(${data.gx}px, ${data.gy}px) scale(${data.gz})`;
  }
}

openBtn.addEventListener("click", ()=> book.classList.add("open"));
closeBtn.addEventListener("click", ()=> book.classList.remove("open"));

/* Load from URL hash */
try{
  const hash = location.hash.replace("#","");
  if(hash){
    const data = decodeData(hash);
    applyData(data);
  }
}catch(e){
  console.log("Invalid share link");
}
// ✅ Auto open after 1 sec for wow effect
setTimeout(()=>{
  book.classList.add("open");
}, 800);
