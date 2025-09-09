// Slider 
let slides = document.querySelectorAll(".slide");
let slideLength = slides.length;
let oneImg = document.querySelector("#testi-img").clientWidth;
let slidersImg =document.querySelector(".sliders-img");
let leftBtn = document.querySelector(".left-btn");
let rightBtn = document.querySelector(".right-btn");
let count = 0;
function slider (){
    slidersImg.style.transform = `translateX(${count*(252+100)}px)`;
    slidersImg.style.transition = `transform 0.3s ease-in-out`;
}
leftBtn.addEventListener("click",()=>{
    if(count>-slideLength+1){
        count--;
        slider();
    }
})
rightBtn.addEventListener("click",()=>{
    if(count<slideLength-5){
        count++;
        slider();
    }
})
//Slider end
let dropdown = document.querySelector(".dropdowns");
let ul = document.querySelector(".ul");
let liS = document.querySelectorAll(".li");
let navOpen = false;
dropdown.addEventListener("click",()=>{
    if(navOpen==false){
        ul.classList.add("visibility");
        navOpen = true;
        console.log("hi");
    }else{
        ul.classList.remove("visibility");
        navOpen = false;
    }
})
liS.forEach((li)=>{
    li.addEventListener("click",()=>{
        ul.classList.remove("visibility");
        navOpen = false;
    })
})