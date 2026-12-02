//클래스 객체 밖에서 객체를 생성하고 인스턴스를 지정하는 예제 
// -> 출력 값을 예측하는 시험 문제 출제 가능성 있음!
class Person {
    constructor (name, age, city) {
        this.name = name;
        this.age = age;
        this.city = city;
    }
    //메소드 생성
    nextYearAge() {
        return  Number(this.age) + 1;
    }
}
let Kim = new Person('Kim', '24', 'seoul');
Kim.eat = function () {
    return 'apple'
}
console.log('김씨가 내년에는 몇 살인가?' + Kim.nextYearAge());
console.log('김씨가 먹은 것은?' + Kim.eat());

let Park = new Person('Park', '31', 'Busan');

console.log('박씨가 내년에는 몇 살인가?' + Park.nextYearAge());
console.log('박씨가 먹은 것은?' + Park.eat()); // 박씨에 대해서는 먹은 게 무엇인지 출력이 안 됨!