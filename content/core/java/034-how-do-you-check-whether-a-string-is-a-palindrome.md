---
id: q5c3xkmi6s
title: "How do you check whether a String is a palindrome?"
difficulty: EASY
---

```python
public class Main {
    public static void main(String[] args) {
        String s = "madam";
        int left = 0, right = s.length() - 1;

        boolean palindrome = true;

        while (left < right) {
            if (s.charAt(left) != s.charAt(right)) {
                palindrome = false;
                break;
            }
            left++;
            right--;
        }

        System.out.println(palindrome);
    }
}
```
