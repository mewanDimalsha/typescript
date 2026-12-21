import 'dotenv/config';

const firstName: String = "Mewan";
console.log(firstName);
const cars: String[] = ["Toyota", "Honda", "Ford"];
console.log(cars);
let car: [String, String, Number, Boolean] = ["Toyota", "234", 2020, true];
console.log(car);

interface Car {
  brand: String;
  model: String;
  year: Number;
  isPetrol?: Boolean;
}

interface colouredCar extends Car {
  color: String;
}

const carObject: Car = {
  brand: "Toyota",
  model: "234",
  year: 2020,
  isPetrol: true,
};
console.log(carObject);

const enum Color {
  Red,
  Green,
  Blue,
}

let c: Color = Color.Green;
console.log(c);

function myCar(car: Car, Brand: String | number): void {
  console.log(
    `My car is a ${car.brand} ${car.model} from the year ${car.year}.`,
  );
}

myCar(carObject, "Toyota");

const year = "2020";

const yearNumber: number = parseInt(year);
console.log(yearNumber);
const yearNum: number = <number>(<unknown>year);
console.log(yearNum);

const myGeneric = <N, S = String>(year: N, model: S): [N, S] => [year, model];

console.log(myGeneric(2020, "Toyota"));

interface Person {
  name: String;
  age: Number;
  isMarried: Boolean;
}

const friend: Partial<Person> = {
  name: "John",
  age: 30,
  isMarried: false,
};
console.log(friend);

const car1: Readonly<Car> = {
  brand: "Honda",
  model: "Civic",
  year: 2019,
};
console.log(car1);

const car2: Pick<Car, "brand" | "model"> = {
  brand: "Ford",
  model: "Mustang",
};
console.log(car2);

const car3: Omit<Car, "isPetrol"> = {
  brand: "Tesla",
  model: "Model 3",
  year: 2021,
};
console.log(car3);

const animal: Record<string, string> = {
  dog: "bark",
  cat: "meow",
  cow: "moo",
};
console.log(animal);

type year = number | string | boolean;
const correctYear: Exclude<year, boolean> = 2020;
console.log(correctYear);
