/*
ES5 시절의 객체 표현 방식 -> 속성을 표현하는 방식이 바뀌었음.
*/

var sayNode = function() {
    console.log('Node');
};
var es = 'ES';
var oldObject = {
    sayJS: function() {
        console.log('JS');
    },
    sayNode: sayNode,
};
oldObject[es + 6] = 'Fantastic';
oldObject.sayNode();
oldObject.sayJS();
console.log(oldObject.ES6);
//최근 버전의 객체와 메소드 표현 방식
const newObject = {
    sayJS() {
        console.log('JS');
    },
    sayNode,  // 이미 지정된 변수의 이름을 속성 값으로 사용 가능
    [es + 6]: 'Fantastic',  // 대괄호를 이용해서 다른 변수에 저장된 문자열을 그대로 속성의 이름으로 사용 가능함.
};
newObject.sayNode();
newObject.sayJS();
console.log(newObject.ES6);