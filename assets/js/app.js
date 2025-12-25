


gsap.registerPlugin("ScrollTrigger");

let lenis = new Lenis();

lenis.on("scroll",ScrollTrigger.update());
gsap.ticker.add((time)=>{
    lenis.raf(time * 1000);
})

gsap.ticker.lagSmoothing(10);

ScrollTrigger.create({
    trigger: ".about",
    start: "top 20%",
    end: "+=300",
    scrub: true,
    markers: false,
    onEnter: ()=>{
        let abtSplited = new SplitType(".about h2",{type: "words",tagName: "h4"})
        let pspli = new SplitType(".abt-l-foot p",{type: "words",tagName: "span"})
        gsap.from(abtSplited.words,{
            y: 200,
            stagger: 0.01
        });

        gsap.from(pspli.words,{
            y: 100,
            stagger: 0.05
        })
    }
})

///expertise triger

ScrollTrigger.create({
    trigger: ".expertise",
    start: "top 80%",
    end: "+=200",
    scrub: 4,
    markers: false,
    onEnter:()=>{
        let exph2spli = new SplitType(".exp-top h2",{type: "words",tagName: "span"})
        gsap.from(exph2spli.words,{
            y: 200,
            overFlow: "hidden",
            stagger: 0.05
        })
    },
    onEnterBack:()=>{
            gsap.from(exph2spli.words,{
            y: 200,
            overFlow: "hidden",
            stagger: 0.05
        })
    }
})

//bars

let bars = document.querySelector(".bars");
let close = document.querySelector(".close");

bars.addEventListener("click",()=>{
    gsap.to(".nav-small",{
        left: 0
    });

    console.log("hiiii")
})

close.addEventListener("click",()=>{
    gsap.to(".nav-small",{
        left: -400
    });

    console.log("hiiii")
})