const chai = {
    fullName: 'Chai Bangna',
    mass: 78,
    height: 1.69,
    calcBMI: function () {
      this.bmi = (this.mass / this.height ** 2).toFixed(2);
      return this.bmi;
    },
  };
  
  const sak = {
    fullName: 'Sak Klongtei',
    mass: 92,
    height: 1.95,
    calcBMI: function () {
      this.bmi = (this.mass / this.height ** 2).toFixed(2);
      return this.bmi;
    },
  };
  
  chai.calcBMI();
  sak.calcBMI();
  
  console.log(chai.bmi, sak.bmi);
  
  if (chai.bmi > sak.bmi) {
    console.log(
      `${chai.fullName}'s BMI (${chai.bmi}) is higher than ${sak.fullName}'s BMI (${sak.bmi})`
    );
  } else if (sak.bmi > chai.bmi) {
    console.log(
      `${sak.fullName}'s BMI (${sak.bmi}) is higher than ${chai.fullName}'s BMI (${chai.bmi})`
    );
  }