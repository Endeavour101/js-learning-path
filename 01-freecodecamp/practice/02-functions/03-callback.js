/* let numbers = [1, 2, 3, 4, 5];

numbers.forEach((n) => console.log(n * 2));
numbers.forEach((n, index) => {
  console.log("result", n * 2);
  console.log("index", index);
});

///functionally the same  as above
numbers.forEach((n) => {
  n *= 2;
  console.log(n);
});

numbers.forEach((number, index, array) => {
  console.log(`Element ${number} is at index ${index} in array ${array}`);
}); */

/* function greeting() {
  console.log(`hello`);
}

function makeGreeting(callback) {
  console.log(`I am going to call hello...`);
  callback();
}

makeGreeting(greeting); */

/* function greeting(name, pin) {
  return `hello from callback...${name} (PIN: ${pin})`;
}

function doHMI(name, callTheCallback) {
  const PIN = "12345";
  console.log(`do something...`);
  let responcseFromCallback = callTheCallback(name, PIN);
  return responcseFromCallback;
}
let finalMessage = doHMI("john", greeting);
console.log(finalMessage); */

/* 

// there is no callback or closure in this example
function renderFinalMessage(isClosed, code) {
  if (isClosed === true) {
    console.log(`Data channel is closing. Code:${code}`);
  } else {
    console.log(`Data channel is opening. Code:${code}`);
  }
}
function handleDataChannel(inputMessage) {
  let isClosed = inputMessage === "close";
  let activationCode = 12345;
  renderFinalMessage(isClosed, activationCode);
}

handleDataChannel("open");
handleDataChannel("close");
handleDataChannel("open"); 

*/

/* // 1. Two separate callback functions that handle messaging differently
function logToConsole(isClosed, code) {
  if (isClosed) {
    console.log(`[CONSOLE] Channel is closing. Code: ${code}`);
  } else {
    console.log(`[CONSOLE] Channel is opening. Code: ${code}`);
  }
}

function logAlert(isClosed, code) {
  if (isClosed) {
    console.log(`⚠️ ALERT: Channel SHUTDOWN initiated with code ${code}!`);
  } else {
    console.log(`🌐 ALERT: Channel ONLINE initiated with code ${code}!`);
  }
}

// 2. The main handler engine. It accepts a CALLBACK function as its third parameter!
function handleDataChannel(inputMessage, activationCode, callbackFunction) {
  let isClosed = (inputMessage === "close");
  
  // Execute the callback function that was passed in!
  callbackFunction(isClosed, activationCode);
}

// 3. Now you can choose HOW to handle the message dynamically!
handleDataChannel("open", 12345, logToConsole); // Uses the console logger
handleDataChannel("close", 99999, logAlert);    // Uses the alert logger */

/* function decision(isRequest, weather) {
  if (isRequest) {
    return weather();
  }
  return "No weather advice requested"; // Fallback if isRequest is false
}

function hot() {
  console.log("You should wear sunglasses today!");
  return "done hot";
}

function cold() {
  console.log("You should wear a coat today!");
  return "done cold";
}

let advice = null;
advice = decision(true, hot);
console.log(advice);
advice = decision(true, cold);
console.log(advice);
advice = decision(false);
console.log(advice);
 */

/* 
// temperature measured in Celsius
function decision(isRequest, temperature, weatherHot, weatherChilly) {
  let weather = null;
  if (isRequest) {
    temperature > 22 ? (weather = weatherHot) : (weather = weatherChilly);
    return weather(temperature);
  } else {
    return "No weather advice requested"; // Fallback if isRequest is false
  }
}

function hot(temp) {
  console.log(`It's ${temp}°C - you should wear sunglasses today!`);
  return "done hot";
}

function cold(temp) {
  console.log(`It's ${temp}°C - you should wear a coat today!`);
  return "done cold";
}

let advice = null;
advice = decision(true, 18, hot, cold);
console.log(advice);
advice = decision(true, 33, hot, cold);
console.log(advice);
advice = decision(false);
console.log(advice); */

/* // callback example
function decision(isRequest, temperature, weatherHot, weatherChilly) {
  if (!isRequest) {
    return "No weather advice requested";
  }

  return temperature > 22
    ? weatherHot(temperature)
    : weatherChilly(temperature);
}

function hot(temp) {
  return `It's ${temp}°C — you should wear sunglasses today!`;
}

function cold(temp) {
  return `It's ${temp}°C — you should wear a coat today!`;
}

let advice = null;
advice = decision(true, 18, hot, cold);
console.log(advice);
advice = decision(true, 33, hot, cold);
console.log(advice);
advice = decision(false);
console.log(advice); */

//closure example

/* function report() {
  const city = "Fürth";
  return function () {
    return city;
  };
}

const result = report();
console.log(result()); */

/* function reply1() {
  //callback
  return "I am your reply";
}

function reply2() {
  //callback
  return "I am NOT your reply";
}

function action(whatToDo) {
  return whatToDo();
}

const result1 = action(reply1);
console.log(result1);

const result2 = action(reply2);
console.log(result2); */

/* function action(whatToDo) {
  return whatToDo();
}

const result = action(() => {
  return "I am your reply";
});
console.log(result); */

/* function action(whatToDo) {
  return whatToDo();
}

const result = action(() => "I am your reply");
console.log(result);

const result2 = action(() => "I am NOT your reply");
console.log(result2); */

/* function action(whatToDo) {
  const attribute = 22;
  return whatToDo(attribute);
}

const result = action((number) => `Hello ${number} - I am your reply`);
console.log(result); */

/* function action(attribute, whatToDo) {
  return whatToDo(attribute);
}

const result = action(22, (number) => `Hello ${number} - I am your reply`);
console.log(result); */

/* const action = (attribute, whatToDo) => {
  return whatToDo(attribute);
};

const result = action(22, (number) => `Hello ${number} - I am your reply`);
console.log(result); */

/* const action = (argument, whatToDo) => {
  argument++;
  return whatToDo(argument);
};

const result = action(22, (number) => `Hello ${number} - I am your reply`);
console.log(result); */

/* const checkout = (price, applyDiscount) => {
  const discountedPrice = applyDiscount(price);
  return discountedPrice + 5;
};

const finalTotal = checkout(40, (sum) => sum * 0.5);
console.log(finalTotal); */

// STEP #1
const checkout = (price, applyDiscount) => {
  const PLZ = 123;
  const discountedPrice = applyDiscount(price, PLZ); // the passed as argument callback is called
  return discountedPrice + 5;
};

// STEP #2
const finalTotal = checkout(40, (sum, PLZ) => {
  return `${sum * 0.5} in PLZ:${PLZ}`; // the callback is the arrow function - we have here a definition of an arrow function that si to be passed as argument to the checkout function
});

console.log(finalTotal);

/* const showGreetingMessage = (userName) => console.log(`Hello ${userName}`);

showGreetingMessage("Ronny"); */

/* const notes = ["do", "re", "me"];

notes.forEach((note) => console.log(note)); */

/* const myArry = [2, 3, 4, 5, 6];

function myForEach(array, callback) {
  for (let i = 0; i < array.length; i++) {
    callback(array[i], i);
  }
}

myForEach(myArry, (item) => console.log(item + 2));
myForEach(myArry, (item, num) => {
  console.log(`${item * 2}  -> ${num}`);
}); */
