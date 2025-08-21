const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
const tips = [];
const totals = [];

const calTip = function(bill){
    if(bill >= 50 && bill <= 300){
        return 0.2 * bill;
    }
    else
        return 0.15 * bill;
};

for (let i = 0; i < bills.length; i++) {
    tips.push(calTip(bills[i]));
    totals.push(tips[i] + bills[i]);
    
}

console.log(bills);
console.log(tips);
console.log(totals);
