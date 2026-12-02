try {
    //예외를 강제로 발생시킵니다.
    throw '강제 예외';
} catch (exception) {
    //예외 객체를 출력합니다.
    console.log('예외가 발생했습니다.');
    console.log(exception);
}