import Person from "./Person.js"; 
function Student(name, age, grade) {
  Person.call(this, name, age);
  this.grade = grade;
}
Student.prototype = Object.create(Person.prototype);

Student.compareScores = function (s1, s2) {
  return s1.grade - s2.grade;
};
export default Student;
