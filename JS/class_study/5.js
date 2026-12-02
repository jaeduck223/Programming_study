const obj = {
    value: 10,
    regularFunc: function() {
        console.log(this.value);
    }
};
obj.regularFunc(); //10 -> function 키워드로 만든 함수는 호출 시점에 따라 결정

const obj1 = {
    value: 10,
    arrowFunc: () => {
        console.log(this.value);
    }
};
obj1.arrowFunc(); //undefined -> 상위 스코프에서 값을 가져옴! - 자신만의 this를 가지지 않음!