//singleton constructor se bnta h litrals se nhi
//Object.create

//object literals
const key1 = Symbol("sy");

const jsuser = {
  email: "princy@gmail",
  [key1]: "Sysmbol",
  age: 10,
};
console.log(jsuser[key1]);
// Object.freeze(jsuser)
jsuser.greeting = function () {
  console.log(`hello ${this.email}`);
};
console.log(jsuser.greeting());
