import Shape from "./Shape.js"; 
class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  calculateArea() {
    return this.width * this.height;
  }

  static compareAreas(rect1, rect2) {
    return rect1.calculateArea() - rect2.calculateArea();
  }
}
export default Rectangle;
