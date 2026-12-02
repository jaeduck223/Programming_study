/*
실습 1 : 교재 코드 2-14 이용해서 구 또는 원뿔의 부피까지 구하는 수식을 이용해서 
결과를 출력하는 결과 첨부
작성 시, 템플릿 문자열을 이용해서 출력하기!
*/

let pi = 3.14159265;
let radius = 10;
let high = 10;

console.log(`둘레: ${2 * pi * radius}`);
console.log(`넓이: ${pi * radius * radius}`);
console.log(`구의 부피: ${(4/3) * pi * radius * radius * radius}`);
console.log(`원뿔의 부피: ${(1/3) * pi * radius * radius * high}`);
