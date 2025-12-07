import Rectangle from "./shapes/Rectangle.js";
import Circle from "./shapes/Circle.js";

import Person from "./persons/Person.js";
import Teacher from "./persons/Teacher.js";
import Student from "./persons/Student.js";

import { DataHandler } from "./modules/dataHandler.js";
import { mergeObjects, cloneObject } from "./modules/utils.js";
import { Employee } from "./modules/employee.js";
import { add, subtract, multiply, divide } from "./modules/calculator.js";
import config from "./modules/config.js";

import BankAccount from "./banking/BankAccount.js";


console.log("===== SHAPES TEST =====");

const rect1 = new Rectangle(4, 5);
const rect2 = new Rectangle(10, 2);
console.log("Rectangle Area 1:", rect1.calculateArea());
console.log("Rectangle Area 2:", rect2.calculateArea());
console.log("Compare Rectangles:", Rectangle.compareAreas(rect1, rect2));

const c1 = new Circle(3);
const c2 = new Circle(5);
console.log("Circle Area 1:", c1.calculateArea());
console.log("Circle Area 2:", c2.calculateArea());
console.log("Compare Circles:", Circle.compareAreas(c1, c2));


console.log("\n===== PERSONS TEST =====");

const person = new Person("Ahmed", 22);
person.introduce();

const teacher = new Teacher("Sara", 30, "Math");
teacher.introduce();

const student1 = new Student("Omar", 18, 88);
const student2 = new Student("Laila", 17, 92);
console.log("Compare Student Scores:", Student.compareScores(student1, student2));

console.log("\n===== MODULES TEST =====");


const handler = new DataHandler();
handler.fetchData();
handler.saveData({ name: "Test Data" });


const merged = mergeObjects({ a: 1 }, { b: 2 });
console.log("Merged:", merged);

const cloned = cloneObject({ x: 10, y: 20 });
console.log("Cloned:", cloned);


const employee = new Employee("Hassan", "Backend Developer");
employee.showDetails();

console.log("Add:", add(5, 3));
console.log("Subtract:", subtract(10, 4));
console.log("Multiply:", multiply(3, 3));
console.log("Divide:", divide(10, 2));


console.log("Config:", config);



console.log("\n===== BANKING SYSTEM TEST =====");

const acc1 = new BankAccount(1001, 5000, "savings");
const acc2 = new BankAccount(1002, 2000, "checking");

acc1.deposit(1000);
acc1.withdraw(600);
acc1.applyInterest(10);
acc1.transferFunds(2000, acc2);

console.log("Account 1 Summary:", acc1.getAccountSummary());
console.log("Account 1 Transactions: ", acc1.getTransactionHistory());

console.log("Account 2 Summary:", acc2.getAccountSummary());
console.log("Account 2 Transactions: ", acc2.getTransactionHistory());
