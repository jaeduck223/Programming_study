/*
add 함수와 not 함수 각각에 지정한 값인 학번 뒷자리 4자리와 bool 값인 True, False를 대입하여 값을 비교해 볼 것
본인 학번 : 20203010
*/
function add1(x, y) {
    return x + y;
}
const add2 = (x, y) => {
    return x + y;
};

const add3 = (x, y) => x + y;

const add4 = (x, y) => (x + y);

function not1(x) {
    return !x;
}

const not2 = x => !x;

//본인 학번 뒷자리 4개 대입 경우
console.log(add1(30, 10));
console.log(add2(30, 10));
console.log(add3(30, 10));
console.log(add4(30, 10));

//bool 값 대입하는 경우
console.log(not1(true));
console.log(not2(true));
console.log(not1(false));
console.log(not2(false));