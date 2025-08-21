let chai_weight = 78;   //let mutable variable      (เปลี่ยนแปลงค่าได้)
let chai_height = 1.69; //const immutable variable  (เปลี่ยนแปลงค่าไม่ได้)
let sak_weight = 92;
let sak_height = 1.95;

let chai_bmi = chai_weight/chai_height ** 2;
let sak_bmi = sak_weight/sak_height ** 2;

let chaiHigherBMI = chai_bmi > sak_bmi;

console.log(`Chai's BMI is ${chai_bmi.toFixed(2)}, Sak's BMI is ${sak_bmi.toFixed(2)}`)
console.log(chaiHigherBMI);
chaiHigherBMI ? console.log("Chai's BMI is higher than Sak's!") : console.log("Sak's BMI is higher than Chai's!");