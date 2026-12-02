//클래스를 이용하여 객체를 형성하고 값이나 메소드를 변경하는 실습
//손코딩 시험문제 출제 가능성 있음!
class Car {
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }
}

let myCar = new Car("Tesla", "Model 3");
console.log("초기 객체: ", myCar);

//객체에 속성을 추가하는 부분
myCar.year = 2025;
myCar["color"] = "Red";
console.log("속성 추가 후: ", myCar);

//객체에 속성을 제거하고 다시 부여하는 부분
delete myCar.year;
delete myCar["color"];
console.log("속성 제거 후: ", myCar);