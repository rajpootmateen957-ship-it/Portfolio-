

document.body.classList.add("js-enabled");
const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

if(hasGSAP){
gsap.registerPlugin(ScrollTrigger);
}

/* REVEAL TEXT */

document.querySelectorAll(".reveal").forEach(function(elem){

let parent=document.createElement("span");
let child=document.createElement("span");

parent.classList.add("parent");
child.classList.add("child");

child.innerText=elem.innerText;

parent.appendChild(child);
elem.innerHTML="";
elem.appendChild(parent);

});


/* CLOCK */

function liveClock(){

let el=document.getElementById("clock");
if(!el) return;

let now=new Date();

let h=String(now.getHours()).padStart(2,"0");
let m=String(now.getMinutes()).padStart(2,"0");

el.innerHTML=h + ":" + m;

}

liveClock();
setInterval(liveClock,30000);


/* LOADER TIMELINE */

if(hasGSAP){
let tl=gsap.timeline();

tl.to(".child",{
y:"-110%",
duration:1.4,
stagger:.15,
ease:"power4.inOut",
delay:.6
})

.to("#loader",{
height:0,
duration:1,
ease:"power4.inOut",
onComplete:function(){
document.getElementById("loader").style.display="none";
}
})

.fromTo("#green",
{
height:0
},
{
height:"100vh",
duration:.8
},"-=.5")

.to("#green",{
height:0,
duration:.8,
ease:"power4.inOut"
})

.to("#home",{
opacity:1,
duration:.5
},"-=.4")

.from("#nav a",{
y:-20,
opacity:0,
duration:1,
stagger:.08
},"-=.5")

.from(".hero-text",{
y:120,
opacity:0,
duration:1.2,
stagger:.1,
ease:"expo.out"
},"-=.8")

.from(".info-block",{
y:20,
opacity:0,
duration:1,
stagger:.1
},"-=1")

.from(".scroll-arrow",{
scale:0,
opacity:0,
duration:.7
},"-=1");
}else{
let loader=document.getElementById("loader");
if(loader) loader.style.display="none";
let home=document.getElementById("home");
if(home) home.style.opacity="1";
}


/* WORK SECTION */

if(hasGSAP){
gsap.from(".work-line",{
scrollTrigger:{
trigger:"#work",
start:"top 75%",
once:true
},
y:40,
duration:1,
stagger:.12,
immediateRender:false
});

gsap.from(".card--back",{
scrollTrigger:{
trigger:"#work",
start:"top 75%",
once:true
},
x:300,
rotate:0,
duration:1.2,
immediateRender:false
});

gsap.from(".card--mid",{
scrollTrigger:{
trigger:"#work",
start:"top 75%",
once:true
},
x:260,
rotate:0,
duration:1.2,
delay:.1,
immediateRender:false
});

gsap.from(".card--front",{
scrollTrigger:{
trigger:"#work",
start:"top 75%",
once:true
},
x:220,
rotate:0,
duration:1.2,
delay:.2,
immediateRender:false
});
}


/* FEATURED WORK */

let featuredItems=document.querySelectorAll(".fw-item");

if(hasGSAP && featuredItems.length){
gsap.fromTo(".fw-item",
{
y:60,
autoAlpha:0
},
{
y:0,
autoAlpha:1,
duration:1,
stagger:.15,
ease:"power3.out",
immediateRender:false,
scrollTrigger:{
trigger:"#featwork",
start:"top 85%",
once:true
}
});
}else{
featuredItems.forEach(function(item){
item.style.opacity="1";
item.style.transform="none";
});
}


/* HOVER IMAGE MOVE */

let featworkSection=document.getElementById("featwork");
let featworkBaseColor="#0d0d0d";
let featworkHoverColors=["#1f3a5f","#3e2a52","#17443b","#513a2a"];
let featworkCards=document.querySelectorAll(".fw-item");
let hoverPreviewImages=[
"https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=900&q=80",
"https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80",
"https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=900&q=80",
"https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80"
];

featworkCards.forEach(function(card,index){
let wrap=card.querySelector(".fw-img-wrap");
let baseImg=wrap ? wrap.querySelector("img") : null;
let slideTimer=null;
let currentSlide=0;

if(wrap){
let stack=document.createElement("div");
stack.className="fw-hover-stack";

hoverPreviewImages.forEach(function(src,index){
let preview=document.createElement("img");
preview.src=src;
preview.alt="Project preview detail " + (index + 1);
preview.loading="lazy";
if(index===0) preview.classList.add("is-active");
stack.appendChild(preview);
});

wrap.appendChild(stack);
}

function togglePreviewSlide(nextIndex){
let previews=card.querySelectorAll(".fw-hover-stack img");
previews.forEach(function(preview,idx){
preview.classList.toggle("is-active",idx===nextIndex);
});
}

card.addEventListener("mouseenter",function(){
card.classList.add("is-hover");

if(featworkSection){
let colorIndex=index % featworkHoverColors.length;
featworkSection.style.backgroundColor=featworkHoverColors[colorIndex];
}

togglePreviewSlide(0);
currentSlide=0;

if(slideTimer) clearInterval(slideTimer);
slideTimer=setInterval(function(){
currentSlide=(currentSlide + 1) % hoverPreviewImages.length;
togglePreviewSlide(currentSlide);
},700);
});

card.addEventListener("mousemove",function(e){
if(!baseImg) return;

let x=(e.offsetX/card.offsetWidth - .5) * 20;
let y=(e.offsetY/card.offsetHeight - .5) * 20;

if(hasGSAP){
gsap.to(baseImg,{
x:x,
y:y,
duration:.6
});
}else{
baseImg.style.transform="translate(" + x + "px," + y + "px)";
}

});

card.addEventListener("mouseleave",function(){
card.classList.remove("is-hover");

if(featworkSection){
featworkSection.style.backgroundColor=featworkBaseColor;
}

if(slideTimer){
clearInterval(slideTimer);
slideTimer=null;
}
togglePreviewSlide(0);
if(!baseImg) return;

if(hasGSAP){
gsap.to(baseImg,{
x:0,
y:0,
duration:.6
});
}else{
baseImg.style.transform="translate(0,0)";
}

});

});


/* FOOTER */

if(hasGSAP){
gsap.from("#footer .footer-top h2",{
scrollTrigger:{
trigger:"#footer",
start:"top 85%",
once:true
},
y:80,
duration:1.2,
immediateRender:false
});

gsap.from("#footer a",{
scrollTrigger:{
trigger:"#footer",
start:"top 85%",
once:true
},
scale:.5,
duration:1,
delay:.2,
immediateRender:false
});

gsap.from("#footer .footer-bottom p",{
scrollTrigger:{
trigger:"#footer",
start:"top 85%",
once:true
},
y:30,
duration:1,
stagger:.2,
delay:.4,
immediateRender:false
});
}


/* SMOOTH BUTTON */

let footerBtn=document.querySelector(".footer-top a");
if(footerBtn){
footerBtn.addEventListener("mouseenter",function(){
if(hasGSAP){
gsap.to(this,{
scale:1.08,
duration:.3
});
}else{
this.style.transform="scale(1.08)";
}
});

footerBtn.addEventListener("mouseleave",function(){
if(hasGSAP){
gsap.to(this,{
scale:1,
duration:.3
});
}else{
this.style.transform="scale(1)";
}
});
}

/* PROMINENT TEXT ANIMATIONS */

function revealFromSingleLetter(element){
if(!element || element.dataset.revealDone==="true") return;
let original=element.dataset.scrambleOriginal || element.textContent;
if(!original) return;

element.dataset.scrambleOriginal=original;
let chars=original.split("");
let visible=chars.map(function(char){
return char===" " ? " " : " ";
});

let pivot=Math.floor(chars.length/2);
for(let i=0;i<chars.length;i++){
if(chars[i]!==" "){
pivot=i;
break;
}
}

visible[pivot]=chars[pivot];
element.textContent=visible.join("");

let step=1;
let timer=setInterval(function(){
let left=pivot-step;
let right=pivot+step;
let changed=false;

if(left>=0){
visible[left]=chars[left];
changed=true;
}

if(right<chars.length){
visible[right]=chars[right];
changed=true;
}

element.textContent=visible.join("");
step+=1;

if(!changed || (left<0 && right>=chars.length)){
clearInterval(timer);
element.textContent=original;
element.dataset.revealDone="true";
}
},45);
}

let revealTargets=document.querySelectorAll(".work-line,.fw-name,.fw-tag,.fw-num,.featwork-title,.footer-top h2,.hero-text");
revealTargets.forEach(function(el,index){
el.dataset.scrambleOriginal=el.textContent;
setTimeout(function(){
revealFromSingleLetter(el);
},index*110);
});

document.querySelectorAll(".hero-text,.featwork-title,.footer-top h2").forEach(function(el){
el.classList.add("text-shine");
});

/* GLOBAL IMAGE FALLBACK */
document.querySelectorAll("img").forEach(function(img){
img.addEventListener("error",function(){
img.src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'><rect width='100%25' height='100%25' fill='%231a1a1a'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23d0d0d0' font-size='34' font-family='Arial'>Image unavailable</text></svg>";
});
});