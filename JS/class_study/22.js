function func_1(){
    setTimeout(function () {
        console.log('func_1 function is called');
    }, 300);
}
function func_2(){
    setTimeout(function () {
        console.log('func_2 function is called');
    }, 100);
} // setTimeout이 비동기적으로 실행되어서 func_2()부터 실행됨!
// func_1()과 func_2() 둘 다 백그라운드로 보내서 먼저 끝나는 func_2()가 실행 완료되어서 결과 출력하는 원리임!
//비동기적 파일 처리 예제
func_1();
func_2();