//터미널에서 node 입력한 후에 REPL 모드에서 실행해보기
/*
const c = 10; //결과 : undefined
c.age = 20; // 결과 : 20
c.age;      // 결과 : undefined
*/
const c = 10;
console.log(c.age = 20); // 일시적으로 객체로 승급되어 age속성을 추가할 수 있다.
console.log(c.age); // 일시적으로 승급된 것이라 추가했던 age속성이 이미 사라졌다.

/*
터미널에서 node 입력한 후에 REPL 모드에서 실행해보기
문자열 객체에 대해서도 prototype을 적용해보자!
String.prototype.hyo = 'hyo';  //결과 : 'hyo'
String.prototype.hyo   //결과 : 'hyo'
*/

//기본 자료형에 프로토타입을 이용해서 메소드를 정의함!!
String.prototype.hyo = 'hyo';
console.log(String.prototype.hyo)