const fs = require('fs'); // 모듈 추출함
//파일을 읽어 들임
fs.readFile(__dirname+'/textfile.txt', (error, file) =>{
//출력하는 부분
    console.log(file);
    console.log(file.toString());
});