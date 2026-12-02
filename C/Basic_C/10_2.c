// 포인터를 이용한 연산 실습
#include <stdio.h>

int main(void) {
    int i = 10;
    int *ptr = &i;
    
    *ptr = i + 20;
    printf("i의 값 : %d \n", i);
    
    i = i + 20;
    printf("i의 값 : %d \n", *ptr);
    
    return 0;
}