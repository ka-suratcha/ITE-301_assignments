'use strict';
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnOpenModal = document.querySelectorAll('.show-modal');  //เรื่องอันแรกที่เจอ
const btnCloseModal = document.querySelector('.close-modal');
console.log(btnOpenModal);

const closeModal = function() {
    modal.classList.add('hidden');
    overlay.classList.add('hidden');
}

const openModal = function() {
    modal.classList.remove('hidden');
    overlay.classList.remove('hidden');
    modal.style.background = '#717171'; //js เปลี่ยน css
    console.log('Button click');
}

 // console.log(modal.classList);
for(let i = 0; i < 3; ++i){
    btnOpenModal[i].addEventListener('click', openModal);
}

btnCloseModal.addEventListener('click',closeModal);

overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function(e) {
    if(e.key == 'Escape'){
        closeModal();
    }
    // console.log(e.key); //check key
});