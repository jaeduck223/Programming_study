/*
반지름을 매개변수로 가지는 함수를 선언하여서 반지름 값에 의한 원의 넓이, 구의 부피를 출력하는 함수를 
구현한 후, 실제 값을 출력하시오. -> 매개변수는 반지름으로!
*/
// 원의 넓이 정의
function jaedeok(radius) {
    return radius * radius * 3.14;
}
console.log('반지름이 100일 때, 원의 넓이는 : ', jaedeok(100));
console.log('반지름이 10일 때, 원의 넓이는 : ',jaedeok(10));

//구의 부피 함수 정의
function hyukjin(radius) {
    return (4/3) * 3.14 * radius * radius * radius;
}
console.log('반지름이 100일 때, 구의 부피는 : ', hyukjin(100));
console.log('반지름이 10일 때, 구의 부피는 : ', hyukjin(10));

//구의 넓이 함수 정의
function jeongmo(radius) {
    return 4 * 3.14 * radius * radius;
}
console.log('반지름이 100일 때, 구의 넓이는 : ', jeongmo(100));
console.log('반지름이 10일 때, 구의 넓이는 : ', jeongmo(10));