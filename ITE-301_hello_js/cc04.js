const bills = [125, 555, 44];
const tips = [];
const totals = [];

const calTip = function(bill){
    if(bill >= 50 && bill <= 300){
        return 0.2 * bill;
    }
    else
        return 0.15 * bill;
};

tips.push(calTip(bills[0]));
tips.push(calTip(bills[1]));
tips.push(calTip(bills[2]));

totals.push(tips[0] + bills[0]);
totals.push(tips[1] + bills[1]);
totals.push(tips[2] + bills[2]);

console.log(bills);
console.log(tips);
console.log(totals);
