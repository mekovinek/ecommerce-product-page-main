const thubnails = document.querySelectorAll(".thumbnail");
const lightboxThumbnails = document.querySelectorAll(".lightbox-thumbnail");
const mainImg = document.getElementById("main-img");
let prepareCount = 0;
const countButtons = document.querySelectorAll("#quantity button");
const countDisplay = document.getElementById("count");
const addBttn = document.getElementById("add-to-cart");
let cartCount = 0;
const binBttn = document.getElementById("bttn-cart-bin");
const cartIcon = document.getElementById("cart-icon");
const lightboxImg = document.getElementById("lightbox-main-img");
const lightbox = document.getElementById("lightbox")

const bttnPrevious = document.getElementById("previous");
const bttnNext = document.getElementById("next");
let currLightboxImg = 1;

thubnails.forEach(el => {
    el.addEventListener("change", event => {
        if(el.checked){
            mainImg.src = `./images/image-product-${el.value}.jpg`;
        }
    });
});

countButtons[0].addEventListener("click", event => {
    if(prepareCount > 0){
        prepareCount--;
    }
    countDisplay.textContent = prepareCount;
});

countButtons[1].addEventListener("click", event => {
    prepareCount++;
    countDisplay.textContent = prepareCount;
});

addBttn.addEventListener("click", event => {
    cartCount += prepareCount;
    prepareCount = 0;
    countDisplay.textContent = prepareCount;

    reloadCart();
});

binBttn.addEventListener("click", event => {
    cartCount = 0;
    reloadCart();
});

function reloadCart(){
    const filed = document.getElementById("cart-filed");
    const empty = document.getElementById("cart-empty");

    if(cartCount > 0){
        filed.style.display = "flex";
        empty.style.display = "none";
    }else{
        filed.style.display = "none";
        empty.style.display = "block";
    }

    document.getElementById("cart-count").textContent = cartCount;
    document.getElementById("cart-price-multiplied").textContent = `$${cartCount * 125}.00`;
}

cartIcon.addEventListener("click", event => {
    document.getElementById("cart").classList.toggle("hidden");
});

lightboxThumbnails.forEach(el => {
    el.addEventListener("change", event => {
        if(el.checked){
            currLightboxImg = parseInt(el.value);
            lightboxImg.src = `./images/image-product-${el.value}.jpg`;
        }
    });
});

mainImg.addEventListener("click", event => {
    lightbox.style.display = "flex";
});

document.getElementById("lightbox-quit").addEventListener("click", event => {
    lightbox.style.display = "none";
});

bttnPrevious.addEventListener("click", event => {
    if(currLightboxImg == 1){
        currLightboxImg = 4;
    }else{
        currLightboxImg--;
    }
    

    lightboxImg.src = `./images/image-product-${currLightboxImg}.jpg`;
    reloadLightboxThumbnails();

});

bttnNext.addEventListener("click", event => {
    if(currLightboxImg == 4){
        currLightboxImg = 1;
    }else{
        currLightboxImg++;
    }
    

    lightboxImg.src = `./images/image-product-${currLightboxImg}.jpg`;
    reloadLightboxThumbnails();

});

function reloadLightboxThumbnails(){
    lightboxThumbnails.forEach(el => {
        if(el.checked == true){
            el.checked = false;
        }
    });

    lightboxThumbnails[currLightboxImg-1].checked = true;
}