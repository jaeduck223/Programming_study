/*
실습 : 자주가는 웹사이트의 내부에 접속한 다음 해당 웹사이트의 정보를 불러온 다음 출력하시오.
*/
const url = require('url');

const parsedObject = url.parse('https://ecampus.changwon.ac.kr/mod/ubboard/article.php?id=363900&bwid=154360');
console.log(parsedObject);