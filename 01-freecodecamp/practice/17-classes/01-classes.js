/* class Dog {
  constructor(name) {
    this.name = name;
  }
  bark() {
    console.log(`${this.name} says woof!`);
  }
}

const dog1 = new Dog("Gino");
const dog2 = new Dog("Balkan");
dog1.bark();
dog2.bark(); */

/* class Vehicle {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
}

class Car extends Vehicle {
  honk() {
    console.log("honk! honk!");
  }
}

let myCar = new Car("Mazda", 1991);
console.log(myCar.brand);
console.log(myCar.year);
myCar.honk(); */

/* class Vehicle {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
}

class Car extends Vehicle {
  constructor(brand, year, doors) {
    super(brand, year);
    this.doors = doors;
  }
  honk() {
    console.log("honk! honk!");
  }
}

let myCar = new Car("Mazda", 1991, 4);
console.log(myCar.brand);
console.log(myCar.year);
console.log(myCar.doors);
myCar.honk();
 */

/* class Movie {
  constructor(title, rating) {
    this.title = title;
    this.rating = rating;
  }

  static compareMovies(movieA, movieB) {
    if (movieA.rating > movieB.rating) {
      console.log(`${movieA.title} has higher rating`);
    } else if (movieA.rating > movieB.rating) {
      console.log(`${movieB.title} has higher rating`);
    } else {
      console.log("These movies have the same rating.");
    }
  }
}

let movieA = new Movie("Movie A", 33);
let movieB = new Movie("Movie B", 22);
Movie.compareMovies(movieA, movieB);
console.log(movieA); */

class Pizza {
  static numberOfPizzasSold = 0;

  constructor(type) {
    this.type = type;
    Pizza.numberOfPizzasSold++;
  }
}

let pizza1 = new Pizza("Margherita");
let pizza2 = new Pizza("Neapolitan");

console.log(Pizza.numberOfPizzasSold);
