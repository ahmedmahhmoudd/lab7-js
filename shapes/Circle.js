import Shape from "./Shape.js"; 
class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  calculateArea() {
    return Math.PI * this.radius ** 2;
  }

  static compareAreas(circle1, circle2) {
    return circle1.calculateArea() - circle2.calculateArea();
  }
}
export default Circle;
