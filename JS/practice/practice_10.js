// 실습 : 석사 졸업 날짜를 출력
let date = new Date();
console.log(date);

date.setFullYear(date.getFullYear() + 2);
date.setMonth(date.getMonth() + 5);
date.setDate(date.getDate() + 3);

console.log(date);