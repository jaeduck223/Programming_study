//인자를 전달하는 방법 관련 실습 --> 값과 주소
#include <stdio.h>

void CountIncrement1(int n);
void CountIncrement2(int* n);

int main(void)
{
    int a = 10;
    printf("a의 초기값 : %d\n", a);
    
    CountIncrement1(a);
    printf("CountIncrement1() 함수의 실행 후의 값 : %d\n", a);
    
    CountIncrement2(&a);
    printf("CountIncrement2() 함수의 실행 후의 값 : %d\n", a);
    
    return 0;
}

void CountIncrement1(int n) {
    n++;
}

void CountIncrement2(int* n) {
    (*n)++;
}