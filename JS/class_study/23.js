//22.js의 순차적 실행 코드  -> ㄱㅇ제로 동기적으로 동작하게 함!
/* 
async 모듈의 waterfall 함수는 함수를 순차적으로 실행함과 동시에 해당 작업의 결과를 다음 작업의 인자로 넘겨주는 특징. callback 함수의 첫 번째 인자는 
error 값이 들어가야 하며 두 번째 인자는 전달하려는 결과값이 들어감. error가 없으면 null로 입력
-arg 인자에는 앞 단계의 Callback 힘수에 의해 전달된 값이 저장되어 있음.
- 실행 후 err와 results를 반환함.
*/
const async = require('async');
let timestamp = new Date().getTime();

async.waterfall([
    function (callback) {
        setTimeout(function () {
            console.log('one');
            callback(null, 'one');
        }, 2000); //2초 후 one 출력 후 다음 함수에 전달
    },
    function (arg, callback) {
        setTimeout(function () {
            console.log('two');
            callback(null, 'two');
        }, 1000); 
        // 위의 함수가 끝난 후 실행되며 arg는 'one', 1초 후 "two" 출력 후 'two'를 다음 함수로 전달함
     },
    function (arg, callback) {
        setTimeout(function () {
            console.log('three');
            callback(null, 'three');
        }, 3000);
    }
], function (err, results) {
    console.log(results, 'in', new Date().getTime() - timestamp, 'ms');
});