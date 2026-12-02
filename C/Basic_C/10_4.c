// 포인터를 이용하여 두 수를 바꾸는 실습
#include <stdio.h>

void Swap(int*a, int*b);
int main(void) {
    int x = 10;
    int y = 5;
    printf("Swap() 함수 실행 전 \n");
    printf("x = %d, y = %d이다.\n\n", x, y);
    
    Swap(&x, &y);
    printf("Swap() 함수 실행 후 \n");
    printf("x = %d, y = %d이다.\n", x, y);
    
    return 0;
}

void Swap(int* a, int* b)
{
    int temp;
    temp = *a;
    *a = *b;
    *b = temp;
}
