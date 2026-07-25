const download = document.getElementById("download");

const modal = document.getElementById("installModal");

const close = document.getElementById("closeModal");



download.onclick = function(e){

e.preventDefault();

modal.style.display = "flex";

};



close.onclick = function(){

modal.style.display = "none";

};



modal.onclick = function(e){

if(e.target === modal){

modal.style.display = "none";

}

};