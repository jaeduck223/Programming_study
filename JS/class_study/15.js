//split() 메소드를 실습함!

let string = '감자,고구마,바나나,사과';
let array = string.split(',');
console.log(array);

let string2 = array.join("") // 붙여서 합침
console.log(string2);
string2 = array.join(",")  // 콤마로 분리해서 합침
console.log(string2);