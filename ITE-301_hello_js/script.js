'use strict' //ไม่ยอมให้ declare ถ้าไม่กำหนด Declaration method 
// // let person = 'sonying';
// // let age = 30;
// // let massage = "I'm " + person + ', a ' + age + ' years old student.';  /*string*/

// // console.log(`I'm ${person}, a  ${age} years old student.`); /*!!!!!! เขียนแบบนี้ได้*/
// // // console.log(massage);
// const x = 18;
// const y = '18';

// console.log(`x type is ${typeof String(x)}`);
// console.log(`y type is ${typeof Number(y)}`);
// console.log(x + y);     //type casting ที่ y กลายเป็น string

// console.log('-----coercion & conversion-----');
// console.log('1'+ 1);              //type casting: type coercion        (แก้ให้)  ที่ 22
// console.log('1' + String(1));     //type casting: type conversion     (แก้เอง) *ควรทำแบบนี้*

// console.log('------------------------------');
// console.log(`'18' + 22 = ${'18'+ 22} (string)`);      //'18' + '22' = '1822'
// console.log(`'18' - 22 = ${'18' - 22} (number)`);     //28 - 22 = -4
// console.log(`'18' * 2 = ${'18' * 2} (number)`);      //18 * 2 = 36

// console.log('-------EX. type casting-------');
// //type casting: type coercion *ไม่ควรทำ*
// let n_1 = '1' + 1;    //'1' + '1' = '11'
// n_1 = n_1 - 1;          //11 - 1 = 10
// console.log(`let n_1 = '1' + 1 = '11'`);
// console.log(`n_1 - 1 = 11 - 1 = 10`);
// console.log(`n_1 = ${n_1}`);

// console.log('-----------------');
// //type casting: type conversion *ทำแบบนี้*
// let n_2 = '1' + String(1);  //'1'+'1' = 11
// n_2 = Number(n_2) - 1;      //11 - 1 = 10
// console.log(`let n_2 = '1' + String(1) = '11'`);
// console.log(`Number(n_2) - 1 = 11 - 1 = 10`);
// console.log(`${n_2}`);

// console.log("--------'10' - '4' - '3' - 2 + '5'--------");
// console.log('10' - '4' - '3' - 2 + '5');
// console.log(typeof('10' - '4' - '3' - 2 + '5'));
// console.log(typeof ('10' - '4'));
// //10 - 4 = 6 (coercion) number
// //6 - 3 = 3 (coercion) number
// //3 - 2 = 1 ??          number
// //'1' + '5' = (coercion) string


// console.log('---------Boolean----------');
// const bool = 4 > 3;
// console.log(typeof bool);
// const isSick = true;
// console.log(isSick === 4);  //= ไว้เทียบค่า

// let NaN_ = NaN - 5;
// console.log(NaN_);


// console.log('--------== strict-----------');
// let age = '18';
// if(Number(age) == 18) console.log('You are adult'); //type casting ทุกครั้ง กันงง
// else console.log('You aren not adult');

// // console.log('-------prompt---------');
// // const p = Number(prompt('enter number'));
// // if(p === 18) console.log(`You are adult (${p})`);

// console.log('-------use strict---------');
// let l = 1;
// var v = 2;
// const c =3;

// x = 7; //ทำไม่ได้ 

// let weightLoss = false;
// let n = true;
// if(n) weightLoss = true;
// if(weightLoss) console.log('Yes')

// console.log('-------funtion declaration---------');
// function calAge1(bYear) {
//     return 2022 - bYear;
// }
// console.log(calAge1(2001))

// console.log('-------funtion expression---------');
// const calAge2 = function (bYear) {
//     return 2022 - bYear;
// }
// console.log(calAge2(2000))

// console.log('-------funtion expression (arrow)---------');
// const calAge3 = bYear => {
//     return 2022 - bYear;
// }
// console.log(calAge3(1999))
// const calAge4 = (bYear, n) => 2022 - bYear -n;
// console.log(calAge4(1998, 4))

// console.log('-------array---------');
// const number = [5, 6, 7]; //[ ] bracket
// const friends = ['Chai', 'Sak', 'Ying'];
// console.log(number);
// console.log(friends);
// console.log(friends.length); //หาจำนวนสมาชิกได้
// console.log(friends[0]);
// console.log(friends[friends.length-1]);
// console.log(friends.indexOf('Ying'));

// console.log('CHANGE Chai to Choo');
// friends[0] = 'Choo';
// console.log(friends);
// console.log(friends.indexOf('Choo')); //หาตำแหน่งข้อมูลนี้
// console.log(friends.indexOf('Sak'));

// console.log('push Tee');
// console.log(friends.push('Tee'));
// console.log(friends);

// console.log('pop Tee in console.log');
// console.log(friends.pop()); //ดึงตัวนอกสุด
// console.log(friends);

// console.log('shift (Choo)');
// console.log(friends.shift()); //ดึงตัวในสุด  
// console.log(friends);

// console.log('unshift (Tee)');
// console.log(friends.unshift("Tee")); //เอาเข้าตัวในสุด  
// console.log(friends);

//object
//{} --> brace --> object
//[] --> bracket --> array
// -
// console.log(person);

// const person = {
//     brirthYear: 2001,ฏ
//     lastName: 'Wanit',
//     firstName: 'worawut',
//     role: 'Teacher',
//     friend: ['Anan', 'Pong', 'Yot'],
//     married: false,

//     calAge: function() {
//         return 2022 - this.brirthYear;
//     },
// };

// console.log(`${person.firstName} is a ${person.calAge()}-year ${person.role}, he is ${person.married ? 'yse' : 'not'} married`);
// document.querySelector('h1').textContent = 'ABC';       //select element
// document.querySelector('h1').textContent = 'XYZ';       
let v = '';
console.log(v);
console.log(typeof(v));
