/*
본인의 학번을 키 값으로 입력하여 웹 사이트 서버에 접속하여 자신의 학번이 사이트에 뜨게끔 하시오.
*/
const express = require('express');
const app = express();

app.get('/page/:id', (request, response) => {
    const id = request.params.id;
    response.send(`<h1>${id} Page</h1>`);
});

app.listen(52273, () => {
    console.log('Server running at http://127.0.0.1:52273');
});