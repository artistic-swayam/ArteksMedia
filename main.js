
const tl = gsap.timeline();
const link=document.querySelector(".link");

//animations
gsap.from(".clip-top,.clip-bottom",2,{
    delay:1,
    height:"50vh",
    ease:"power4.inOut"
})
gsap.to(".marque",3.5,{
    delay:0.75,
    top:"50%",
    ease:"power4.inOut"
})
gsap.from(".clip-top .marque,.clip-bottom .marque",5,{
    delay:1,
    left:"100%",
    ease:"power3.inOut"
})
gsap.from(".clip-center .marque",5,{
    delay:1,
    left:"-50%",
    
    ease:"power3.inOut"
})
//

gsap.to(".clip-top",2,{
    delay:6,
    clipPath:"inset(0 0 100% 0)",
    ease:"power4.inOut"
})
gsap.to(".clip-bottom",2,{
    delay:6,
    clipPath:"inset(100% 0 0 0)",
    ease:"power4.inOut"
})
gsap.to(".clip-top .marque,.clip-bottom .marque,.clip-center .marque span",1,{
    delay:6,
    opacity:0,
    ease:"power2.inOut"
})

// //debugging and action play
// document.addEventListener("DOMContentLoaded", () => {
//     const video = document.querySelector(".show-reel");
//     video.play().catch(() => {
//       console.log("Autoplay blocked. User interaction required.");
//     });
//   });
// document.addEventListener("DOMContentLoaded", () => {
//   const video = document.querySelector(".show-reel");

//   // Play video on user interaction
//   const playVideo = () => {
//     video.play().then(() => {
//       console.log("Video playback started.");
//     }).catch((error) => {
//       console.log("Video playback failed:", error);
//     });
//   };
//   let clip=document.querySelector(".clip-center");
//   // Trigger play on any user interaction
//   document.addEventListener("click", playVideo);
//   document.addEventListener("touchstart", playVideo);
//   document.addEventListener("keydown", playVideo);
// });


//shery js
// Shery.makeMagnet(".logo" /* Element to target.*/, {

//    ease: "cubic-bezier(0.23, 1, 0.320, 1)",
//    duration: 1,
//  });
// Shery.mouseFollower();9

//lenis
gsap.registerPlugin(ScrollTrigger);
const splitTypes = document.querySelectorAll(".reveal");
splitTypes.forEach((char,i)=>{

  const text = new SplitType(char,{types:"chars"});
  console.log(text);
  gsap.from(text.chars,{
    scrollTrigger:{
      trigger:char,
      start:"top 80%",
      end:"top 20%",
      scrub:true,

    },
    stagger:0.1,
    opacity:0.2,
  })
})


const lenis = new Lenis();

// Listen for the scroll event and log the event data9ppe+w8pww+8euu8errr88iruee+o98e7wep8ipree+uppw78p98pp+wurpup+puepr
lenis.on('scroll', (e) => {
  console.log(e);
});
// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);



const openBtn = document.querySelector(".menu-i");
  const closeBtn = document.querySelector(".close-i");
  const menu = document.querySelector(".overlay");
  //const nav = document.querySelector(".old-nav");

  openBtn.addEventListener("click", () => {
    menu.style.display = "flex";
    //nav.style.display = "none";
    // show it first
    gsap.fromTo(menu,
      { y: "-100%" },
      { y: "0%", duration: .6, ease: "power3.out" }
    );
    gsap.from(closeBtn, {
      rotate: "180deg",
      duration: 1.2, ease: "power3.out"
    });
    gsap.from(openBtn, {
      rotate: "180deg",
      duration: 1.2, ease: "power3.out"
    });
  });

  // CLOSE
  closeBtn.addEventListener("click", () => {
    menu.style.display = "none";
    gsap.to(menu, {
      y: "-100%",

      duration: 0.5,
      ease: "power3.in",
      onComplete: () => {
        menu.style.display = "none"; // hide after animation
      }
    });
    gsap.from(closeBtn, {
      rotate: "90deg",
      duration: 1.2, ease: "power3.out"
    })
  });
