/* 정수를 입력 받아서 몇 등급인지를 조건에 따라 나누어서 판단하여 출력하는 코드  */
#include <stdio.h>

int main(void)
{
    int jumsu;
    printf("0점에서 100점 사이의 점수를 입력하세요.￦n");
    scanf("%d", &jumsu);
    
    if(jumsu >= 0 && jumsu <= 100)
        printf("입력한 점수는 %d입니다.￦n", jumsu);
    else
    {
        printf("0점에서 100점 사이를 입력하셔야 합니다.￦n");
        return 0;
    }
    
    if(jumsu>=0 && jumsu < 60)
        printf("%d점은 F학점입니다.\n", jumsu);
        
    else if(jumsu>=60 && jumsu < 70)
        printf("%d점은 D+학점입니다.재수강하세요.￦n", jumsu);
        
    else if(jumsu>=70 && jumsu < 80)
        printf("%d점은 C학점입니다.￦n", jumsu);
        
    else if(jumsu>=80 && jumsu < 90)
        printf("%d점은 B학점입니다.￦n", jumsu);
        
    else if(jumsu>90 && jumsu <= 100)
        printf("%d점은 A학점입니다.￦n", jumsu);
        

    return 0;
}