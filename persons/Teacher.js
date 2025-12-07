import Person from "./Person.js"; 
function Teacher(name, age, subject) {
  Person.call(this, name, age);
  this.subject = subject;
}
Teacher.prototype = Object.create(Person.prototype);
export default Teacher;
