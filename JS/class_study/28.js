/*
http://localhost:3000/about
http://localhost:3000
웹 주소창에 입력 시 다른 출력 값을 나오는 실습 
*/
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello, Express!');
});

app.get('/about', (req, res) => {
    res.send('This is the About page.');
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});