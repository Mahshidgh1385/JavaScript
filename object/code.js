const Mark = {
    fullName: "Mark Miller",
    mass: 78,
    height: 1.69,
    calcBmi: function () {
        this.BMI = this.mass / (this.height ** 2);
        return this.BMI;
    }

}

const John = {
    fullName: "John Smith",
    mass: 92,
    height: 1.95,
    calcBmi: function () {
        this.BMI = this.mass / (this.height ** 2);
        return this.BMI;
    }
}

Mark.calcBmi();
John.calcBmi();
console.log(Mark.BMI, John.BMI);

if (Mark.BMI > John.BMI) {
    console.log(`${Mark.fullName}'s BMI (${Mark.BMI}) is heigher than ${John.fullName}'s (${John.BMI})`);

} else if (Mark.BMI < John.BMI) {
    console.log(`${John.fullName}'s BMI (${John.BMI}) is heigher than ${Mark.fullName}'s (${Mark.BMI})`);

}







