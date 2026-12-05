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

//part-2
//singleton Object
const constructor = new Object(); // this is singleton
const r = {
  p: {
    q: {
      o: {
        p: "T",
        T: "p",
      },
    },
  },
};
console.log(r.p.q?.o); // accessing nested object
//spread operator
const obj1 = { 1: "a", 2: "b" };
const obj2 = { 1: "a", 2: "b" };
const obj = { ...obj1, ...obj2 };
console.log(obj);

//? for condition

//part3
// destructuring of array and obj
//obj destructuring
const course = {
  i: "princy",
  p: "yiu",
};
const { i, p: T } = course;
console.log(course);
