/* 다중 if 문을 실습하는 코드 --> 양수와 음수 여부를 검사한 후에 짝수와 홀수 여부를 검사하는 코드 */
#include <stdio.h>

int main(void)
{
    int input;
    printf("양수를 입력하세요.￦n");
    scanf("%d", &input);
    
    if(input>=0)
    {
        if(input%2==0)
            printf("입력한 수 %d는 짝수입니다.￦n", input);
        else
            printf("입력한 수 %d는 홀수입니다.￦", input);
            
    }
    else
    {
        printf("입력한 수 %d는 음수입니다.￦n", input);
    }
    return 0;
}