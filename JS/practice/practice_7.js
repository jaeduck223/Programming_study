/*
name에 챗지피티 대신 학번과 이름을 대입하여 외부 함수와 내부함수의 결과를 비교하여 실습하기
*/

const obj = {
name : "jaedeok",
student_number: 20203010,
    outer: function() {
        console.log("outer this: ", this.name);
        console.log("outer this: ", this.student_number);

        const inner = () => {
            console.log("inner this:", this.name);
            console.log("innter this:", this.student_number);
        };
        inner();
    }
};
obj.outer();