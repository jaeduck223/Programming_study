/* 정수를 입력 받아서 홀수인지 짝수인지를 조건문을 통해서 구분하는 코드  */
#include <stdio.h>

int main(void)
{
    int input;
    printf("양수를 입력하세요.￦n");
    scanf("%d", &input);
    
    if (input & 2 == 0)
        printf("입력한 수 %d는 짝수입니다.￦n", input);
    else
        printf("입력한 수 %d는 홀수입니다.", input);
        
    return 0;
}