//교재 9-10 코드에 절대 경로를 추가한 코드 버전 -> 현재 자바스크립트 버전에 맞춤!
//모듈을 추출함
const fs = require('fs');
//파일을 읽어 들이고 이를 출력하는 버전(절대경로 추가한 코드)
//const file = fs.readFileSync(__dirname + '/textfile.txt');
const file = fs.readFileSync(__dirname+'/textfile.txt', {encoding:'utf8', flag:'r'}); // 바이너리 데이터 없이 바로 깔끔하게 출력됨!
//결과물 출력!!
console.log(file);
//console.log(file.toString());