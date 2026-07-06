// ===== Mobile Menu =====

let menu = document.querySelector("#menu");
let navbar = document.querySelector(".navbar");

menu.onclick = () => {
    navbar.classList.toggle("active");

    if(menu.classList.contains("fa-bars")){
        menu.classList.remove("fa-bars");
        menu.classList.add("fa-times");
    }else{
        menu.classList.remove("fa-times");
        menu.classList.add("fa-bars");
    }
};

// ===== Typing Effect =====

const words = [
    "Frontend Developer",
    "Web Designer",
    "JavaScript Developer",
    "UI Designer"
];

let wordIndex = 0;
let charIndex = 0;
let typing = document.querySelector(".typing");

function typeEffect(){

    if(charIndex < words[wordIndex].length){

        typing.textContent += words[wordIndex].charAt(charIndex);
        charIndex++;

        setTimeout(typeEffect,150);

    }else{

        setTimeout(eraseEffect,1500);

    }

}

function eraseEffect(){

    if(charIndex > 0){

        typing.textContent =
        words[wordIndex].substring(0,charIndex-1);

        charIndex--;

        setTimeout(eraseEffect,80);

    }else{

        wordIndex++;

        if(wordIndex >= words.length){
            wordIndex = 0;
        }

        setTimeout(typeEffect,300);

    }

}

window.onload = () =>{
    typeEffect();
};

// ===== Sticky Header =====

window.addEventListener("scroll",()=>{

    let header = document.querySelector("header");

    if(window.scrollY > 50){
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,.4)";
    }else{
        header.style.boxShadow = "none";
    }

});

// ===== Active Navigation =====

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll(".navbar a");

window.onscroll = () => {

    sections.forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if(top >= offset && top < offset + height){

            navLinks.forEach(link =>{
                link.classList.remove("active");
            });

            document.querySelector(".navbar a[href*="+id+"]")
            .classList.add("active");
        }

    });

};

// ===== Scroll To Top =====

document.querySelector("footer a").onclick = () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

};