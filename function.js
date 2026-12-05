//saymyname jb khali likhte h to output me kuch nhi ata kyuki ye refernce h
// fn addEvner(parameters , default value deni ho to ex , username = "sam"){

// }
// addEvner(arguments)

//part2
//rest operator
function cal(...num1) {
  return num1;
}
console.log(cal(2, 3, 4, 5, 6));
let user = {
  p: "t",
  t: "p",
};
function hand(any) {
  return `${any.p} and ${any.t}`;
}
console.log(hand(user));
