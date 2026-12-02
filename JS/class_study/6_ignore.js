/*
타이머 내장함수를 이용해서 3초 후 카운트가 시작됩니다. 먼저 출력 후, 함수 호출 3초 뒤에 카운트 시작! 3초 카운트는 "1초가 지났습니다." 
10부터 역으로 카운트해서 로켓 발사를 하는 기능을 구현하시오.
-> 이 소스코드는 다시 실습해보자!
*/

let count = 3;
console.log("3초 후 카운트가 시작됩니다.");

setTimeout(function () {
    clearInterval(count);
    setTimeout(function() {
        let i = 10;
        console.log(i);
        i--;
        clearInterval(i);
    }, 10000);
    console.log('발사!');
}, 3000);

/*
clearInterval(function() {
    let i = 10;
    console.log(i);
    i--;
    clearInterval(10000);
}, 10000);
console.log('발사!');
*/