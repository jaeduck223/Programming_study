//스코프 내부에서 변수 이름 중복하는 실습
let a = 1;
let b = 1;
{
    let a = 2;
    {
        let a = 3;
        console.log(a);
        console.log(b);
    }
    console.log(a);
    console.log(b);
}