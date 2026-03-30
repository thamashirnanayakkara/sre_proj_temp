/* HAMBURGER MENU */
function toggleMenu(){
let menu = document.getElementById("sideMenu");
if(menu){
menu.classList.toggle("show");
}
}

/* DUAL PRICE RANGE SLIDER */
let minSlider = document.getElementById("minPrice");
let maxSlider = document.getElementById("maxPrice");
let output = document.getElementById("rangeOutput");

function updatePrice(){
let min = parseInt(minSlider.value);
let max = parseInt(maxSlider.value);

if(min > max){
[minSlider.value, maxSlider.value] = [max, min];
min = minSlider.value;
max = maxSlider.value;
}

output.innerHTML = "LKR " + min + ".00 - LKR " + max + ".00";
}

if(minSlider && maxSlider){
updatePrice();
minSlider.oninput = updatePrice;
maxSlider.oninput = updatePrice;
}