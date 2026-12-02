//배열을 정렬하는 예제

let arrayA = [1,3,2,5,4,6,9,7,8]; // 기본 배열을 정렬하고 출력합니다.

arrayA.sort();
console.log('--문자열로 정렬---');
console.log('arrayA');
console.log();
console.log('--문자열로 정렬(역순)---');
console.log(arrayA.reverse());
console.log();
//기본 배열을 정렬하고 출력합니다.
arrayA.sort(function(itemA, itemB) {
    return itemA - itemB;
}); // 오름차순
console.log('-함수로 정렬');
console.log(arrayA);
arrayA.sort(function(itemA, itemB) {
    return itemB - itemA;
}); // 내림차순
console.log('-함수로 정렬(역순)');
console.log(arrayA);