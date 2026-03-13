const products = document.querySelectorAll(".product");
const modal = document.getElementById("productModal");

const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");

const closeBtn = document.querySelector(".close");


products.forEach(product => {

product.addEventListener("click", () => {

const name = product.dataset.name;
const img = product.dataset.img;
const desc = product.dataset.desc;

modalTitle.textContent = name;
modalImg.src = img;
modalDesc.textContent = desc;

modal.style.display = "block";

});

});


closeBtn.onclick = function(){
modal.style.display = "none";
}


window.onclick = function(e){
if(e.target == modal){
modal.style.display = "none";
}
}


document.getElementById("form").addEventListener("submit", function(e){

e.preventDefault();

alert("Cảm ơn bạn đã để lại thông tin.");

this.reset();

});