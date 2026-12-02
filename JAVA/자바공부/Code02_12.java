public class Main {
    public static void main(String[] args) {
        int num1;
        double num2;
        String str1;
        
        str1 = "3";
        num1 = Integer.parseInt(str1);
        System.out.println("문자열에서 정수로 변환 : " + num1);
        
        str1 = "3.14";
        num2 = Double.parseDouble(str1);
        System.out.println("문자열에서 실수로 변환 : " + num2);
    }
}