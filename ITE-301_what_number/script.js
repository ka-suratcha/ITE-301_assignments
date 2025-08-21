'use strict';

// console.log(document.querySelector('.class'));

// console.log(document.querySelector('.message').textContent);
// document.querySelector('.message').textContent = "ABC";

// console.log(Math.trunc(Math.random() * 6) + 1); // 0-6
let score = 20;
let highscore = 0;
let num = Math.trunc(Math.random() * 6) + 1;
console.log(num);
// document.querySelector('.number').textContent = num;
function Diplaymessage(message){
    document.querySelector('.message').textContent = message;
}

document.querySelector('.check').addEventListener('click', function() {
    var guess = Number(document.querySelector('.guess').value);
    if(guess === num){
        Diplaymessage("Correct!");
        highscore = score;
        document.querySelector('.highscore').textContent = highscore;
        document.querySelector('body').style.backgroundColor = '#55aa55'
    }
    else{
        Diplaymessage((guess < num) ? 'Too low' : 'Too high');
        score = score === 0 ? score : score - 1; //score can't lower than 0
        document.querySelector('.score').textContent = score;
    } 
    // else if(guess < num) {
    //     Diplaymessage("Too low");
    //     score = score === 0 ? score : score - 1; //score can't lower than 0
    //     document.querySelector('.score').textContent = score;
    // }
    // else{
    //     Diplaymessage("Too high");
    //     score = score === 0 ? score : score - 1; //score can't lower than 0
    //     document.querySelector('.score').textContent = score;
    // }
});

document.querySelector('.again').addEventListener('click', function() {
    score = 20;
    num = Math.trunc(Math.random() * 6) + 1;
    Diplaymessage('Start guessing...');
    document.querySelector('.guess').value = '';
    document.querySelector('.score').textContent = score;
    document.querySelector('body').style.backgroundColor = '#222';


});
