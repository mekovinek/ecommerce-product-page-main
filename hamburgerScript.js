const button = document.querySelector("#hamburger");
let displayed = false;

button.addEventListener("click", () => {
    const nav = document.querySelector("nav");
    const darker = document.getElementById("darker");
    console.log(darker.classList);
    nav.classList.toggle("hidden");
    darker.classList.toggle("hidden");
    button.children[0].classList.toggle("hidden");
    button.children[1].classList.toggle("hidden");
    button.classList.toggle("b1");
    if(displayed){
        displayed = false; 
    } else {
        displayed = true;
    }
});

const mediaQuery = window.matchMedia("(max-width: 1240px)").addEventListener("change", (e) => {
    const nav = document.querySelector("nav");
    const darker = document.querySelector("#darker");

    if(e.matches){
        if(displayed){
            nav.classList.remove("hidden");
            darker.classList.remove("hidden");
        }else{
            nav.classList.add("hidden");
            darker.classList.add("hidden");
        }
    } else {
        nav.classList.remove("hidden");
        darker.classList.add("hidden");
    }

});

if(window.matchMedia("(max-width: 1240px)").matches){
    const nav = document.querySelector("nav");
    nav.classList.add("hidden");
}else{
    const nav = document.querySelector("nav");
    const darker = document.querySelector("#darker");
    darker.classList.add("hidden");
    nav.classList.remove("hidden");
}