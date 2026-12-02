
//예외처리 예제(강제 예외 발생)
function sum (x, y) {
    return x + y; //"abc1" -> 우리는 숫자 2개의 합을 원하지만, 문자열이 입력으로 들어 왔다고 가정
}
console.log(sum("abc", 1))

function sum1(x, y) {
    if (typeof x !== 'number' || typeof y !== 'number') {
        throw "숫자를 입력하세요."   //throw를 사용해 강제로 예외로 발생시키지만, 단순 문자열을 출력하면 에러 추적이 불편함!
    }
    return x + y;
}
console.log(sum1("abc", 1))

function sum2(x, y) {
    if (typeof x !== 'number' || typeof y !== 'number') {
        throw new Error("숫자를 입력하세요.")   //Error 객체를 throw 하면 스택 추적이 포함되어 어디서 문제가 있는지 파악할 수 있음!
    }
    return x + y;
}
console.log(sum2("abc", 1))

function sum3(x, y) {
    if (typeof x !== 'number' || typeof y !== 'number') {
        throw "숫자를 입력하세요."   //throw를 사용해 강제로 예외로 발생시키지만, 단순 문자열을 출력하면 에러 추적이 불편함!
    }
    return x + y;
}
try {
    sum3("abc", 1)
} catch (e) {
    console.log(e); // "숫자를 입력하세요."
}   // e.message를 출력하면 사용자에게 메시지를 보여주며 프로그램이 멈추지 않고 계속 실행될 수 있음!
