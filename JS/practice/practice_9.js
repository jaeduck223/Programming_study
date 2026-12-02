//박씨가 먹은 게 무엇인지 알려주는 것도 알려주게 변경하는 실습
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
//박씨가 먹은 것을 출력하게 하는 부분
Park.eat = function () {
    return 'watermellon'
}
console.log('박씨가 내년에는 몇 살인가?' + Park.nextYearAge());
console.log('박씨가 먹은 것은?' + Park.eat()); 