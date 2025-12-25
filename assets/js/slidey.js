

let nxt = document.querySelector(".next");
let Prev = document.querySelector(".Prev");
let hslide = document.querySelector(".hslide");
let hSlider = document.querySelector(".h-slider");
let hero = document.querySelector(".hero");

let runtime = 3000;
let TimeAutoNext = 7000;
// let clearRunTime;

nxt.onclick = function(){
    clearInterval(TimeAutoNext)
    showSlide('next')
}

Prev.onclick = function(){
    clearInterval(TimeAutoNext)
    showSlide('Prev')
}


//auto run 
let AutoRun=()=>{
    setInterval(() => {
        // nxt.click();
        showSlide("prev")
    }, TimeAutoNext);
}


function showSlide(type){
    let hslides  = document.querySelectorAll(".hslide");
    let hslidesLength = hslides.length;
    if (type === 'next') {
        hSlider.appendChild(hslides[0]);
        hero.classList.add("next")
    }else{
        hSlider.prepend(hslides[hslidesLength - 1]);
        hero.classList.add("prev")
    }
}

AutoRun();

/////////Expertise slider////////
let sliderMother = document.querySelector(".exp-slider-container");
let sliderCont = document.querySelector(".exp-slider");
let slide = document.querySelector(".exp-slide");
let Nxtbtn = document.querySelector(".nextbtn");
let Prevbtn = document.querySelector(".prevbtn");


Nxtbtn.onclick = function(){
    slideyShow('next');
}

Prevbtn.onclick = function(){
    slideyShow('prev');
}

///auto slide run

let NextSlide=()=>{
    setInterval(() => {
        slideyShow("next")
    }, TimeAutoNext);
}

let slideyShow=(type)=>{
        let slides = sliderCont.querySelectorAll(".exp-slide");
        let slidesLength = slides.length;

    if (type === "next") {
        sliderCont.appendChild(slides[0]);
        sliderMother.classList.add("next");
    }else{
        sliderCont.prepend(slides[slidesLength - 1]);
        sliderMother.classList.add("prev")
    }
}

NextSlide();


////////Awwards Section Selsctor////
let awdboxes = document.querySelectorAll(".awd-01");
let awardboxes = document.querySelectorAll(".awd-01-det");


let clearActive=()=>{
    awdboxes.forEach((box)=>{
        box.classList.remove("active");
    });

    //remove for the awards
    awardboxes.forEach((award)=>{
        award.classList.remove("active");
    });
}

//now activate the awards by add a click event on each of the awds

awdboxes.forEach((box,i)=>{
    box.addEventListener("click",()=>{
        clearActive()
        box.classList.add("active")
        awardboxes[i].classList.add("active")
    })
})