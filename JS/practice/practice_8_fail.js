class Ticket {
    constructor (name, age) {
        this.name = name
        this.age = age
        this.price = price
    }
    hello() {
    if (age > 24) {
        console.log(${price} = 2000)
    } 
    else {
        price = 2000
    }

}
}


let person1 = new Ticket("제정모", 30);
let person2 = new Ticket("심혁진", 25);
let person3 = new Ticket("김재덕", 20);
    

console.log(`${person1.name}의 티켓 가격: ${person1.getPrice()}원`);
console.log(`${person2.name}의 티켓 가격: ${person2.getPrice()}원`);
console.log(`${person3.name}의 티켓 가격: ${person3.getPrice()}원`);