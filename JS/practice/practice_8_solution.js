/*
놀이공원 클래스를 형성한 뒤에 나이에 따른 가격이 다르게 나오도록 코드를 구성하시오.
*/

class Ticket {
    constructor(name, age) {
        this.name = name;
        this.age = age;
        this.price = this.Price(); // 실수한 부분 -> this.price = Price();로 선언하여 문제가 해결안됨!
    }

    Price() {
        if (this.age > 24) {    //조건문 속 조건 구간의 잘못된 설정한 부분 age가 아닌 this.age로 선언하여야 됨!
            return 2000;
        } else {
            return 1500; 
        }
    }
//getPrice()라는 함수를 선언하여 클래스 내부에 메소드를 선언하는 부분
    getPrice() {
        return this.price;
    }
}

let person1 = new Ticket("제정모", 30);
let person2 = new Ticket("심혁진", 25);
let person3 = new Ticket("김재덕", 20);

console.log(`${person1.name}의 티켓 가격: ${person1.getPrice()}원`);
console.log(`${person2.name}의 티켓 가격: ${person2.getPrice()}원`);
console.log(`${person3.name}의 티켓 가격: ${person3.getPrice()}원`);
