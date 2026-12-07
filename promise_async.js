function onSuccess(arg) {
  if (arg) {
    console.log(arg);
  } else {
    console.log(2);
  }
}

function main(callback) {
  // bahira ko function call garda kheri as arg send garinxa tehi lai nai callback vaninxa
  for (let i = 0; i < 10; i++) {
    if (i % 3 == 0) {
      callback(i);
    }
  }
}

// inline callback function
main(function (arg) {
  console.log(arg);
});

// passing onSuccess as callback
main(onSuccess);

 
// callback hell
// what to do if multiple callback is assigned to a single function
// it is so difficult to manage the code if nested callback is used but it is possible to manage the code if we use promise and async await

function askForMoney(amount) {
  setTimeout(() => {
    console.log("10 min ");
  }, 10000);
}

function gotoshop() {
  setTimeout(() => {
    console.log("20 min ");
  }, 30000);
}

function searchformobile() {
  setTimeout(() => {
    console.log("30 min ");
  }, 40000);
}

function buymobile() {
  setTimeout(() => {
    console.log("50 min ");
  }, 1000);
}

askForMoney(50000);
gotoshop();
searchformobile();
buymobile();



// nested callback is difficult to handle now this problem is solved by using promise and async await

async function mainPromise() {
  return new Promise((resolve, reject) => {
    resolve("resolved inside mainPromise");
  });
}
console.log(mainPromise()); 

fetch("https://facebook.com")
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((err) => {
    console.log(err);
  });

function mainfnt(num) {
  return new Promise((resolve, reject) => {
    if (num === 5) {
      resolve("hurry");
    }
    reject("bad");
  });
}

mainfnt(5)
  .then((data) => console.log(data))
  .catch((err) => {
    console.log(err);
  });

mainfnt(15)
  .then((data) => console.log(data))
  .catch((err) => {
    console.log(err);
  });

   
//build a promise based login check , create a function called login() where we pass username and psswd , that will return us the promise , 
// resolve the promise if the user is admin and psswd 12345 else invalid credentials as failed case , handle this as no error in server ( server error aaunu vayena ) use .then to handle success and .catch to handle error

const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

const rl = readline.createInterface({ input, output });

function Login(username, password) {
  return new Promise((resolve, reject) => {
    if (username === "admin" && password === "12345") {
      resolve({ success: true, message: "login successful", user: username });
    } else {
      reject(new Error("Invalid credentials"));
    }
  });
}

async function loginmain() {
  try {
    const username = (await rl.question("Enter username: ")).trim();
    const password = (await rl.question("Enter password: ")).trim();

    const result = await Login(username, password);
    console.log("Success:", result.message);
  } catch (err) {
    console.error("Login failed:", err.message);
  } finally {
    rl.close();
  }
}

loginmain();