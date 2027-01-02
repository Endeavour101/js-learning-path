function makeGreeter(greeting) {
  return function (name) {
    return `${greeting}, ${name}`;
  };
}

let sayHello = makeGreeter("Hello");
console.log(sayHello("Boris"));
console.log(sayHello("X"));
console.log(sayHello("Y"));
console.log(sayHello("Z"));
let sayGoodbye = makeGreeter("Goodbye");
console.log(sayGoodbye("Bea"));
console.log(sayGoodbye("A"));
console.log(sayGoodbye("B"));
console.log(sayGoodbye("C"));

// CLOSURE

/* const outerFunction = (outerVariable) => {
  const innerFunction = (innerVariable) => {
    console.log("outerVariable:", outerVariable);
    console.log("innerVariable:", innerVariable);
  };
  return innerFunction;
};

const newFunction = outerFunction("outside");
console.log(`newFunctinon -> ${newFunction}`);
//console.log(`outerVariable -> ${outerVariable}`);
//console.log(`innerVariable -> ${innerVariable}`);
newFunction("inside");
// logs outerVariable: outside
// logs innerVariable: inside */

/* // written from scratch
const outerFunction = (outerVariable) => {
  // the closure itself
  const innerFunction = (innerFunction) => {
    console.log(`outerVariable: ${outerVariable}`);
    console.log(`innerFunction: ${innerFunction}`);
  };
  return innerFunction;
};

const newFunction = outerFunction("outside");
newFunction("inside"); */

/* function num() {
  a();
  function a() {
    console.log(c);
  }
}
let c = 30;
num(); */
