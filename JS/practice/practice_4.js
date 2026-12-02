/*
함수 선언과 this 키워드에 따른 결과 차이 비교하기 -> 학번 뒷자리 4자리 입력하기
본인 학번 : 20203010
*/
const obj = {
    value: 3010,
    regularFunc: function() {
        console.log(this.value);
    }
};
obj.regularFunc(); //10 -> function 키워드로 만든 함수는 호출 시점에 따라 결정

const obj1 = {
    value: 3010,
    arrowFunc: () => {
        console.log(this.value);
    }
};
obj1.arrowFunc(); //undefined -> 상위 스코프에서 값을 가져옴! - 자신만의 this를 가지지 않음!