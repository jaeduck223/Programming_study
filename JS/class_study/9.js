//초기 객체 형성 
// -> 객체에 속성을 추가하고 속성의 값을 변경하며 출력이 어떻게 바뀌는지 확인하는 강의 실습
const person = {
    name: '윤아준',
    age: 19,
    languages: ['Korean', 'English']
};
//속성 읽기
console.log(person.name);
console.log(person.age);
console.log(person.languages[0]);
//속성 쓰기 -> 객체의 수정
person.name = '김재덕';
person.age = 25;

//새 속성 추가하기
person.address = '경상남도 창원시 마산회원구 석전남8길 40';

console.log(person);
//속성 삭제하기
delete person.address;

console.log(person);

//속성이 객체에 존재하는지 확인하기
console.log('name' in person); //True output
console.log('phoneNumber' in person); //False output