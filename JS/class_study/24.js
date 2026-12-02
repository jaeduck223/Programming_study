//parallel 함수를 통해 다 백그라운드에 넘겨서 일찍 끝나는 순서대로 실행함 (실행은 병렬, 결과는 순서대로)
/*
parallel 함수를 통해 각 작업을 호출하고 모든 작업이 끝나면 완료 시점에 콜백을 호출하여 메인 쓰레드로 결과물들을 돌려줌. 실행은 병렬로, 결과는 선언 순서대로
실행 후 err과 result를 반환함. 작업 실행 도중 문제가 없었다면 error는 null로 반환되고, results에는 tasks 내에 정의된 작업의 순서에 맞게 결과값을 배열로 전달함.
*/
//timeline을 통한 함수의 실행 순서 이해하기!
const async = require('async');
let timestamp = new Date().getTime();

async.parallel([
    function (callback) {
        setTimeout(function () {
            console.log('one');
            callback(null, 'one');
        }, 2000); 
    },
    function (callback) {
        setTimeout(function () {
            console.log('two');
            callback(null, 'two');
        }, 1000); 
     },
    function (callback) {
        setTimeout(function () {
            console.log('three');
            callback(null, 'three');
        }, 3000);
    }
], function (err, results) {
    console.log(results, 'in', new Date().getTime() - timestamp, 'ms');
});