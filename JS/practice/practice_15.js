//5주차 1강 실습 햄버거 만드는 코드를 구현한 뒤 실행 시간과 함께 출력하시오.....!!!

const async = require('async');
let timestamp = new Date().getTime();

async.parallel({
    bun: function(callback) {
        setTimeout(function() {
            console.log("빵 준비 완료!");
            callback(null, "빵");
        }, 3000);
    },
    patty: function(callback) {
        setTimeout(function() {
            console.log("패티 준비 완료!");
            callback(null, "패티");
        }, 4000);
    },
    veggies: function(callback) {
        setTimeout(function() {
            console.log("야채 준비 완료!");
            callback(null, "야채");
        }, 1000);
    }


}, function(err, results) {
    console.log("\n===햄버거 재료 준비 현황===");
    console.log("bun: ", results.bun);
    console.log("patty: ", results.patty);
    console.log("veggies: ", results.veggies);

    console.log("\n====최종 results 객체 =====");
    console.log(results);
    console.log("걸린 시간은 : ", new Date().getTime() - timestamp, 'ms');
});        
