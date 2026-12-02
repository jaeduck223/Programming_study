//교재 329쪽 코드 10-1 실습하고 정상 동작하는지 확인
const express = require('express');

const app = express();

app.use((request, response) => {
    response.send('<h1>Hello express</h1>');
});

app.listen(52273, () => {
    console.log('Server running at https://127.0.0.1:52273');
});