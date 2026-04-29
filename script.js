

gsap.registerPlugin(ScrollTrigger);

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


/* WORK SECTION */

gsap.from(".work-line",{
scrollTrigger:{
trigger:"#work",
start:"top 70%"
},
y:40,
opacity:0,
duration:1,
stagger:.12
});

gsap.from(".card--back",{
scrollTrigger:{
trigger:"#work",
start:"top 70%"
},
x:300,
rotate:0,
opacity:0,
duration:1.2
});

gsap.from(".card--mid",{
scrollTrigger:{
trigger:"#work",
start:"top 70%"
},
x:260,
rotate:0,
opacity:0,
duration:1.2,
delay:.1
});

gsap.from(".card--front",{
scrollTrigger:{
trigger:"#work",
start:"top 70%"
},
x:220,
rotate:0,
opacity:0,
duration:1.2,
delay:.2
});


/* FEATURED WORK */

gsap.from(".fw-item",{
scrollTrigger:{
trigger:"#featwork",
start:"top 75%"
},
y:80,
opacity:0,
duration:1,
stagger:.15
});


/* HOVER IMAGE MOVE */

document.querySelectorAll(".fw-item").forEach(function(card){

card.addEventListener("mousemove",function(e){

let img=card.querySelector("img");

let x=(e.offsetX/card.offsetWidth - .5) * 20;
let y=(e.offsetY/card.offsetHeight - .5) * 20;

gsap.to(img,{
x:x,
y:y,
duration:.6
});

});

card.addEventListener("mouseleave",function(){

let img=card.querySelector("img");

gsap.to(img,{
x:0,
y:0,
duration:.6
});

});

});


/* FOOTER */

gsap.from("#footer .footer-top h2",{
scrollTrigger:{
trigger:"#footer",
start:"top 80%"
},
y:80,
opacity:0,
duration:1.2
});

gsap.from("#footer a",{
scrollTrigger:{
trigger:"#footer",
start:"top 80%"
},
scale:.5,
opacity:0,
duration:1,
delay:.2
});

gsap.from("#footer .footer-bottom p",{
scrollTrigger:{
trigger:"#footer",
start:"top 80%"
},
y:30,
opacity:0,
duration:1,
stagger:.2,
delay:.4
});


/* SMOOTH BUTTON */

document.querySelector(".footer-top a").addEventListener("mouseenter",function(){

gsap.to(this,{
scale:1.08,
duration:.3
});

});

document.querySelector(".footer-top a").addEventListener("mouseleave",function(){

gsap.to(this,{
scale:1,
duration:.3
});

});