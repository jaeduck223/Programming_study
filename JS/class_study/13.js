//  ==과 === 연산자의 차이를 이해해서 Number 객체의 자료형이 어떻게 출력되는지 출력하고 비교
let numberFromLiteral = 273;
let numberFromConstructor = new Number(273);

console.log(typeof numberFromLiteral);  //"number"
console.log(typeof numberFromConstructor); // "object"

console.log(numberFromLiteral === 273);  // true
console.log(numberFromConstructor === 273); // false
console.log(numberFromConstructor == 273); // true
