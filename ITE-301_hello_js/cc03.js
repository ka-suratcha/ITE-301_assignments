const F_1 = 23;
const F_2 = 23;
const F_3 = 71;
const F_sum = F_1 + F_2 + F_3;

const W_1 = 65;
const W_2 = 54;
const W_3 = 49;
const W_sum = W_1 + W_2 + W_3;

const calAverage = function(sum){
    return (sum)/3
};

const showWinner = function(avgFlamingo,avgWildchery){
    if(avgFlamingo>avgWildchery)
        console.log(`Flamingo win (${avgFlamingo} vs. ${avgWildchery})`);
    else
        console.log(`Wildchery win (${avgFlamingo} vs. ${avgWildchery})`);
};

showWinner(calAverage(F_sum),calAverage(W_sum));