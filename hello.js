var firstName = "Mewan";
console.log(firstName);
var cars = ["Toyota", "Honda", "Ford"];
console.log(cars);
var car = ["Toyota", "234", 2020, true];
console.log(car);
var carObject = {
    brand: "Toyota",
    model: "234",
    year: 2020,
    isPetrol: true,
};
console.log(carObject);
var c = 1 /* Color.Green */;
console.log(c);
function myCar(car, Brand) {
    console.log("My car is a ".concat(car.brand, " ").concat(car.model, " from the year ").concat(car.year, "."));
}
myCar(carObject, "Toyota");
var year = "2020";
var yearNumber = parseInt(year);
console.log(yearNumber);
var yearNum = year;
console.log(yearNum);
var myGeneric = function (year, model) { return [year, model]; };
console.log(myGeneric(2020, "Toyota"));
var friend = {
    name: "John",
    age: 30,
    isMarried: false,
};
console.log(friend);
var car1 = {
    brand: "Honda",
    model: "Civic",
    year: 2019,
};
console.log(car1);
