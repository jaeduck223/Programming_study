/*
var, let, const를 이용하여 scope 내용을 실습하고 결과를 출력하는 실습
변수에 값을 본인 학번 뒷자리 4자리를 입력하여 결과를 확인할 것
*/

//var 변수 선언자를 이용하는 부분
function func1() {
    if (true) {
        var a = 3010;  //본인 학번 : 20203010
        console.log(a);
    }
    console.log(a);
}
func1();
console.log(a);