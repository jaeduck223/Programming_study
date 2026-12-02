//교재 코드 9-14에 절대경로 추가함! -> 그래야 에러 발생하지 않음.
const fs = require('fs');

fs.writeFileSync(__filename+'output.txt', '야야양야야야야야야야');
console.log('끝!');