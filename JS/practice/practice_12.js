/*
강의 실습
_.chain(value) 기능 : 체이닝 모드로 여려 Lodash 함수를 연결해서 실행 가능하고 
마지막에 .value()를 호출해야 결과가 반환됨.
.flatten을 2번 적용해서 2중 배열을 벗겨보시오!
*/
const _ = require('lodash');  //라이브러리 객체 형성

console.log(_.chunk([1,2,3,4,5], 2));
console.log(_.uniq([1,2,2,3]));
console.log(_.flatten(_.flatten([1, [2, [3]]]))); // 실습 답

let result = _.chain([1, 2, 3, 4, 5])
              .map(n => n * 2)
              .filter(n => n > 5)
              .take(2)   //앞에서부터 정해진 개수만틈 가져옴
              .value();  //끝에 항상 붙여줘야 함! -> .chain 이랑 짝꿍!

console.log(result);
[1, 2, 3, 4, 5].map(function(element)
{
    //element : 배열의 현재 값
    return element * 2;
})