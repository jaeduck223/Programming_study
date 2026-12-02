/*
속성과 메소드에서 메소드 내부에서 this 키워드가 동작하는 지를 확인하는 코드
*/
let object = {
    name: '바나나',
    price: 1200,
    print: function() {
        console.log(`${this.name}의 가격은 ${this.price}원입니다.`)
    }
};
object.print();