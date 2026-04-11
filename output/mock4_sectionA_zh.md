# AP Computer Science A 模擬試題 4 Section I 中文版

## 說明

- 時間：1 小時 30 分
- 題數：40 題
- 作答方式：依題意選出最佳答案。
- 備註：
  - 假設 Quick Reference 中的類別已在需要處匯入。
  - 假設變數與方法都宣告在某個外層類別中。
  - 假設沒有物件或類別前綴的方法呼叫，都出現在某個外層類別的內容中。
  - 除非題目另有說明，方法呼叫中的參數皆不為 `null`。

## 題目

### 1

考慮下列程式碼片段：

```java
for (int h = 5; h >= 0; h = h - 2)
{
    for (int k = 0; k < 3; k++)
    {
        if ((h + k) % 2 == 0)
            System.out.print((h + k) + " ");
    }
}
```

執行該程式碼片段會輸出什麼？

- (A) `5 3 1`
- (B) `6 4 2`
- (C) `5 1 3 1 2 1 1`
- (D) `6 4 2 0`
- (E) `5 1 3 1 2 1 1 0 0`

### 2

考慮下列程式碼片段：

```java
ArrayList<String> foods = new ArrayList<String>();
foods.add("Hummus");
foods.add("Soup");
foods.add("Sushi");
foods.set(1, "Empanadas");
foods.add(0, "Salad");
foods.remove(1);
foods.add("Curry");
System.out.println(foods);
```

執行該程式碼片段會輸出什麼？

- (A) `[Salad, Empanadas, Sushi, Curry]`
- (B) `[Hummus, Salad, Empanadas, Sushi, Curry]`
- (C) `[Hummus, Soup, Sushi, Empenadas, Salad, Curry]`
- (D) `[Soup, Empanadas, Sushi, Curry]`
- (E) `[Hummus, Sushi, Salad, Curry]`

### 3

考慮下列輸出：`AAAAPPPPCCCC`。以下哪一個程式片段能產生此結果？

```java
I. String[] letters = {"A", "P", "C", "S"};
   for (int i = letters.length; i > 0; i--)
   {
       if (!letters[i].equals("S"))
       {
           for (int k = 0; k < 4; k++)
               System.out.print(letters[k] + " ");
       }
   }

II. String letters = "APCS";
    for (int i = 0; i < letters.length(); i++)
    {
        String s = letters.substring(i, i + 1);
        for (int num = 0; num < 4; num++)
        {
            if (!s.equals("S"))
                System.out.print(s + " ");
        }
    }

III. String[][] letters = { {"A", "P"}, {"C", "S"} };
     for (String[] row : letters)
     {
         for (String letter : row)
         {
             if (!letter.equals("S"))
             {
                 for (int k = 0; k < 4; k++)
                     System.out.print(letter);
             }
         }
     }
```

- (A) 只有 I
- (B) 只有 II
- (C) I 和 II
- (D) II 和 III
- (E) I, II 和 III

### 4

題目 4-5 參考以下兩個類別：

```java
public class Vehicle
{
    private int fuel;
    public Vehicle(int fuelAmt)
    {
        fuel = fuelAmt;
    }
    public void start()
    {
        System.out.println("Vroom");
    }
    public void changeFuel(int change)
    {
        fuel = fuel + change;
    }
    public int getFuel()
    {
        return fuel;
    }
}

public class Boat extends Vehicle
{
    public Boat(int fuelAmount)
    {
        super(fuelAmount);
    }
    public void start()
    {
        super.start();
        super.changeFuel(-2);
    }
}
```

假設 client 程式中出現以下宣告：
`Boat yacht = new Boat(20);`
`yacht.start();`
`System.out.println("Remaining Fuel " + yacht.getFuel());`

執行 `yacht.start()` 的結果會印出什麼？

- (A) `Vroom`
- (B) `Remaining Fuel 18`
- (C) `Remaining Fuel 20`
- (D) `Vroom` 換行 `Remaining Fuel 18`
- (E) `Vroom` 換行 `Remaining Fuel 20`

### 5

下列哪一項敘述會導致編譯錯誤？

```java
I.   Boat sailboat = new Boat(2);
II.  Vehicle tanker = new Boat(20);
III. Boat tugboat = new Vehicle(10);
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) II 和 III
- (E) 以上皆不會導致編譯錯誤

### 6

考慮下列遞迴方法：

```java
public int weird(int num)
{
    if (num <= 0)
        return num;
    return weird(num - 2) + weird(num - 1) + weird(num);
}
```

呼叫 `weird(3)` 會回傳什麼值？

- (A) -2
- (B) 3
- (C) 4
- (D) 8
- (E) 不會回傳任何值，遞迴會導致堆疊溢位 (Stack Overflow) 錯誤。

### 7

考慮下列方法：

```java
public boolean verifyValues(int[] values)
{
    for (int index = values.length - 1; index > 0; index--)
    {
        /* missing code */
            return false;
    }
    return true;
}
```

`verifyValues` 預計在陣列遞增（由小到大）時回傳 `true`，否則回傳 `false`。
哪一段程式碼最適合取代 `/* missing code */`？

- (A) `if (values[index] <= values[index - 1])`
- (B) `if (values[index + 1] < values[index])`
- (C) `if (values[index] >= values[index - 1])`
- (D) `if (values[index] > values[index - 1])`
- (E) `if (values[index] < values[index + 1])`

### 8

考慮下列程式碼片段：

```java
int[][] matrix = new int[3][3];
int value = 0;
for (int row = 0; row < matrix.length; row++)
{
    for (int column = 0; column < matrix[row].length; column++)
    {
        matrix[row][column] = value;
        value++;
    }
}
int sum = 0;
for (int[] row : matrix)
{
    for (int number : row)
        sum = sum + number;
}
```

執行後 `sum` 的值為何？

- (A) 0
- (B) 9
- (C) 36
- (D) 45
- (E) 72

### 9

考慮下列方法：

```java
public int doStuff(int[] numberArray)
{
    int index = 0;
    int maxCounter = 1;
    int counter = 1;
    for (int k = 1; k < numberArray.length; k++)
    {
        if (numberArray[k] == numberArray[k - 1])
        {
            counter++;
            if (counter >= maxCounter)
            {
                maxCounter = counter;
                index = k;
            }
        }
        else
        {
            counter = 1;
        }
    }
    return numberArray[index];
}

int[] intArray = {3, 3, 4, 4, 6};
System.out.println(doStuff(intArray));
```

執行該程式碼片段會輸出什麼？

- (A) 3
- (B) 4
- (C) 5
- (D) 6
- (E) `IndexOutOfBoundsException`

### 10

考慮下列程式碼片段：

```java
int number = Integer.MAX_VALUE;
while (number > 0)
{
    number = number / 2;
}
for (int i = number; i > 0; i++)
{
    System.out.print(i + " ");
}
```

執行該程式碼片段會輸出什麼？

- (A) 0
- (B) 1
- (C) 1073741823
- (D) 什麼都不會印出。程式碼片段會正常終止。
- (E) 什麼都不會印出。第一個迴圈是無限迴圈。

### 11

考慮下列類別：

```java
public class Automobile
{
    private String make, model;
    public Automobile(String myMake, String myModel)
    {
        make = myMake;
        model = myModel;
    }
    public String getMake() { return make; }
    public String getModel() { return model; }
}
```

在另一個類別中出現以下程式碼：

```java
Automobile myCar = new Automobile("Ford", "Fusion");
Automobile companyCar = new Automobile("Toyota", "Corolla");
companyCar = myCar;
myCar = new Automobile("Kia", "Spectre");
System.out.println(companyCar.getMake() + " " + myCar.getModel());
```

執行後會輸出什麼？

- (A) `Ford Spectre`
- (B) `Ford Fusion`
- (C) `Kia Spectre`
- (D) `Toyota Corolla`
- (E) `Toyota Spectre`

### 12

已知：
`String course = "AP Computer Science A";`
呼叫 `course.indexOf("e")` 的回傳值為何？

- (A) 9
- (B) 10
- (C) 18
- (D) `9, 15, 18`
- (E) `10, 16, 19`

### 13

考慮下列程式碼片段：

```java
if (value == 1)
    count += 1;
else if (value == 2)
    count += 2;
```

下列哪一段可以取代上述程式碼並達到相同效果？

- (A) `if (value == 1 || value == 2) count += 1;`
- (B) `if (value == 1 || value == 2) count += 2;`
- (C) `if (value == 1 || value == 2) count += value;`
- (D) `if (value == 1 && value == 2) count += 1;`
- (E) `if (value == 1 && value == 2) count += value;`

### 14

銀行在核准貸款時，若客戶滿足下列任一條件即可核准：
- 信用評分 > 640
- 有聯署人 (cosigner)
- 信用評分 >= 590 且有抵押品 (collateral)

下列哪一個方法能正確評估客戶資格？

```java
I. public boolean canGetLoan(int credit, boolean cosigner, boolean coll)
   {
       if (credit > 640 || cosigner || (credit >= 590 && coll))
           return true;
       return false;
   }

II. public boolean canGetLoan(int credit, boolean cosigner, boolean coll)
    {
        if (!(credit > 640 || cosigner || (credit >= 590 && coll)))
            return false;
        else
            return true;
    }

III. public boolean canGetLoan(int credit, boolean cosigner, boolean coll)
     {
         if (coll && credit >= 590) return true;
         if (credit > 640) return true;
         if (cosigner) return true;
         return false;
     }
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) I 和 III
- (E) I, II 和 III

### 15

考慮下列方法：

```java
public String mixItUp(String entry1, String entry2)
{
    entry2 = entry1;
    entry1 = entry1 + entry2;
    String entry3 = entry1 + entry2;
    return entry3;
}
```

呼叫 `mixItUp("ap", "cs")` 會回傳什麼？

- (A) `"apap"`
- (B) `"apcsap"`
- (C) `"apapap"`
- (D) `"apcscs"`
- (E) `"APAPAPAP"`

### 16

假設 `planets` 是一個已正確初始化、包含行星名稱的陣列。哪一個程式片段能將 `planets` 的元素反轉？

- (A) `for (int index = planets.length / 2; index >= 0; index--) { ... }`
- (B) `int index = planets.length / 2; while (index >= 0) { ... index--; }`
- (C) `String[] newPlanets = new String[planets.length]; for (int i = planets.length - 1; i >= 0; i--) { newPlanets[i] = planets[i]; } planets = newPlanets;`
- (D) `for (int index = 0; index < planets.length; index++) { String temp = planets[index]; planets[index] = planets[planets.length - 1 - index]; planets[planets.length - 1 - index] = temp; }`
- (E) `for (int index = 0; index < planets.length / 2; index++) { String temp = planets[index]; planets[index] = planets[planets.length - 1 - index]; planets[planets.length - 1 - index] = temp; }`

### 17

考慮下列程式片段：

```java
for (int i = start; i <= stop; i++)
    System.out.println("AP Computer Science A Rocks!!!");
```

字串會印出幾次？

- (A) `stop - start - 1`
- (B) `stop - start`
- (C) `stop - start + 1`
- (D) `stop - 1`
- (E) `stop`

### 18

考慮下列程式碼片段：

```java
int num = (int) (Math.random() * 30 + 20);
num += 5;
num = num / 5;
System.out.print(num);
```

可能印出的值為何？

- (A) 4 到 10 之間的任何實數 (不含 10)
- (B) 5 到 10 之間的任何整數 (包含 5 與 10)
- (C) 20 到 49 之間的任何整數 (包含 20 與 49)
- (D) 25 到 54 之間的任何整數 (包含 25 與 54)
- (E) 30 到 50 之間的任何實數 (包含 30 與 50)

### 19

考慮下列程式碼片段：

```java
String word = "computer";
ArrayList<String> words = new ArrayList<String>();
for (int k = 0; k < word.length(); k++)
{
    words.add(word.substring(k));
    k++;
}
System.out.println(words);
```

執行後會輸出什麼？

- (A) `[computer, omputer, mputer, puter, uter, ter, er, r]`
- (B) `[computer, mputer, uter, er]`
- (C) `[computer, comput, comp, co]`
- (D) `[computer, computer, computer, computer]`
- (E) `[c, m, u, e]`

### 20

考慮下列未完成的方法：

```java
public boolean validation(int x, int y)
{
    /* missing code */
}
```

結果表如下：
x=5, y=5 -> true
x=10, y=10 -> true
x=1, y=2 -> false
x=4, y=5 -> false

哪一段程式碼可以產生上述結果？

- (A) `return x > y;`
- (B) `return (x + y) > 1;`
- (C) `return (x + y) % 2 == 0;`
- (D) `return (x == y);`
- (E) `return (x + y) % 2 > (y + y) % 2;`

### 21

考慮下列方法，旨在移除 `words` 中長度小於 6 的字串：

```java
public void letterCountCheck(ArrayList<String> words)
{
    int numWord = 0;
    while (numWord < words.size())
    {
        if (words.get(numWord).length() < 6)
        {
            words.remove(numWord);
        }
        else
        {
            numWord++;
        }
    }
}
```

下列哪一項關於該方法的敘述是正確的？

- (A) 方法能正常運作。
- (B) `while` 條件應改為 `numWord <= words.size()`。
- (C) 應該在 `remove` 之後加上 `numWord++`，即使在 `if` 區塊中。
- (D) `words.get(numWord)` 會導致 `NullPointerException`。
- (E) 此方法不需要 `else` 區塊。

### 22

考慮下列遞迴方法：

```java
public void wackyOutput(String wacky)
{
    if (wacky.length() < 1)
        return;
    wacky = wacky.substring(1, wacky.length());
    wackyOutput(wacky);
    System.out.print(wacky);
}
```

呼叫 `wackyOutput("APCS")` 會輸出什麼？

- (A) `PCS`
- (B) `SCPA`
- (C) `SCSPCS`
- (D) `PCSCS S`
- (E) `SCSPCSAPCS`

### 23

考慮下列方法：

```java
public String calculate(int num1, int num2)
{
    if (num1 >= 0 && num2 >= 0)
        return "Numbers are valid";
    return "Numbers are not valid";
}
```

下列哪一個方法會產生與 `calculate` 完全相同的結果？

```java
I. public String calculate1(int num1, int num2)
   {
       if (!(num1 < 0 || num2 < 0))
           return "Numbers are valid";
       else
           return "Numbers are not valid";
   }

II. public String calculate2(int num1, int num2)
    {
        if (num1 < 0) return "Numbers are not valid";
        if (num2 < 0) return "Numbers are not valid";
        else return "Numbers are valid";
    }

III. public String calculate3(int num1, int num2)
     {
         if (num1 + num2 < 0) return "Numbers are not valid";
         return "Numbers are valid";
     }
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) I 和 II
- (E) I, II 和 III

### 24

考慮下列類別宣告：

```java
public class TestClass
{
    private double value;
    public TestClass(double value)
    {
        this.value = value;
    }
    public void addValue(double add)
    {
        value += add;
    }
    public void reduceValue(double reduce)
    {
        value -= reduce;
    }
    public double getValue()
    {
        return value;
    }
}
```

執行下段程式碼：
`TestClass t = new TestClass(10.0);`
`t.addValue(5.0);`
`t.reduceValue(2.0);`
`System.out.println(t.getValue());`

會輸出什麼？

- (A) 10.0
- (B) 15.0
- (C) 13.0
- (D) 8.0
- (E) 編譯錯誤

### 25

下列關於 `ArrayList` 與 `Array` 的比較何者正確？

- (A) `ArrayList` 只能儲存物件，不能儲存基本型別 (primitive types)。
- (B) `Array` 的長度在建立後可以動態改變。
- (C) `ArrayList` 使用 `[]` 來存取元素。
- (D) `Array` 具有 `size()` 方法來取得長度。
- (E) 兩者都支援自動裝箱 (Autoboxing)。

### 26

考慮下段程式碼：

```java
int[] nums = {1, 2, 3, 4, 5};
for (int i = 0; i < nums.length - 1; i++)
{
    nums[i] = nums[i + 1];
}
```

執行後 `nums` 的內容為何？

- (A) `{1, 2, 3, 4, 5}`
- (B) `{2, 3, 4, 5, 5}`
- (C) `{2, 3, 4, 5, 1}`
- (D) `{1, 1, 2, 3, 4}`
- (E) `{2, 2, 3, 4, 5}`

### 27

在 Java 中，下列對於繼承 (Inheritance) 的敘述何者正確？

- (A) 子類別可以繼承父類別的所有 `private` 變數且直接存取。
- (B) 一個類別可以同時繼承多個父類別。
- (C) 子類別可以使用 `super` 關鍵字呼叫父類別的建構子。
- (D) 父類別可以存取子類別中新定義的方法。
- (E) 所有的類別預設都繼承自 `String` 類別。

### 28

考慮下段程式碼：

```java
String s = "Hello World";
String res = s.substring(6).toUpperCase();
```

`res` 的值為何？

- (A) `HELLO`
- (B) `WORLD`
- (C) `HELLO WORLD`
- (D) `hELLO wORLD`
- (E) `O WORLD`

### 29

題目 29-30 參考以下類別：

```java
public class Counter
{
    private static int count = 0;
    public Counter()
    {
        count++;
    }
    public static int getCount()
    {
        return count;
    }
}
```

執行下列程式碼：
`Counter c1 = new Counter();`
`Counter c2 = new Counter();`
`System.out.println(Counter.getCount());`

輸出結果為何？

- (A) 0
- (B) 1
- (C) 2
- (D) 每個物件都有獨立的 count。
- (E) 編譯錯誤

### 30

承上題，若將 `static` 關鍵字從 `count` 移除，輸出結果會變為何？

- (A) 0
- (B) 1
- (C) 2
- (D) 程式將無法編譯，因為 `getCount` 是 `static` 的。
- (E) 執行時拋出例外。

### 31

考慮下段程式碼：

```java
int[][] data = { {1, 2}, {3, 4, 5}, {6} };
System.out.println(data[1].length);
```

輸出結果為何？

- (A) 1
- (B) 2
- (C) 3
- (D) 6
- (E) `ArrayIndexOutOfBoundsException`

### 32

下列哪一個關鍵字用來建立一個不能被繼承的類別？

- (A) `static`
- (B) `final`
- (C) `private`
- (D) `abstract`
- (E) `void`

### 33

考慮下段程式碼：

```java
int a = 10;
int b = 3;
double c = a / b;
```

`c` 的值為何？

- (A) 3.0
- (B) 3.3333333333333335
- (C) 3
- (D) 3.33
- (E) 0.3

### 34

下列關於介面 (Interface) 的敘述何者錯誤？

- (A) 介面中的方法預設通常是 `public abstract` 的。
- (B) 類別可以實作 (implement) 多個介面。
- (C) 介面可以包含實例變數 (instance variables)。
- (D) 介面不能被實例化 (instantiated)。
- (E) 介面可以用來定義一組共同的行為。

### 35

假設 `names` 是一個字串陣列。下列哪一段程式碼能正確隨機選取陣列中的一個元素？

- (A) `String student = names[(int) (Math.random() * names.length)];`
- (B) `String student = names[Math.random() * names.length];`
- (C) `String student = names[(int) Math.random() * names.length];`
- (D) `String student = names[Math.random(names.length)];`
- (E) `String student = names[(int) (Math.random() * (names.length + 1))];`

### 36

已知：`int a = 7, b = 15, c = -6;`
下列哪一個布林運算式的結果為 `true`？

- (I) `(a < b) || (b < c)`
- (II) `!(a < b) && (a < c)`
- (III) `(a == b) || !(b == c)`

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) I 和 III
- (E) I, II 和 III

### 37

題目 37-38 參考以下類別與宣告：

```java
public class Coordinates
{
    private int x, y;
    public Coordinates(int myX, int myY)
    {
        x = myX;
        y = myY;
    }
    public void setX(int myX) { x = myX; }
    public int getX() { return x; }
    public void setY(int myY) { y = myY; }
    public int getY() { return y; }
}

Coordinates c1 = new Coordinates(0, 10);
Coordinates c2 = new Coordinates(20, 30);
Coordinates c3 = c1;
c3.setX(c2.getY());
c3 = c2;
c3.setY(c2.getX());
c2.setX(c1.getX());
```

呼叫 `c1.getX()` 會回傳什麼值？

- (A) 0
- (B) 10
- (C) 20
- (D) 30
- (E) 參考遺失

### 38

呼叫 `c2.getY()` 會回傳什麼值？

- (A) 0
- (B) 10
- (C) 20
- (D) 30
- (E) 以上皆非

### 39

題目 39-40 參考以下類別：

```java
public class Building
{
    private int sqFeet;
    private int numRooms;
    public Building(int ft, int rms)
    {
        sqFeet = ft;
        numRooms = rms;
    }
    public int getSqFeet() { return sqFeet; }
    public String getSize()
    {
        return numRooms + " rooms and " + sqFeet + " square feet";
    }
}

public class House extends Building
{
    private int numBedRooms;
    public House(int ft, int rms, int bedrms)
    {
        super(ft, rms);
        numBedRooms = bedrms;
    }
    public String getSize()
    {
        return super.getSqFeet() + " square feet and " + numBedRooms + " bedrooms.";
    }
}
```

假設 `ArrayList<Building> list` 已被填充且包含多個 `Building` 或 `House` 物件。下列哪段程式碼能正確印出每個建築的平方英尺？

```java
I.   for (int i = 0; i < list.size(); i++)
         System.out.println(list.get(i).getSqFeet());
II.  for (Building b : list)
         System.out.println(b.getSqFeet());
```

- (A) 只有 I
- (B) 只有 II
- (C) I 和 II 均正確
- (D) 兩者均錯誤
- (E) 必須先轉型為 House 才能呼叫 getSqFeet()

### 40

考慮下列程式碼片段：

```java
Building b1 = new Building(2000, 3);
Building b2 = new House(2500, 8, 4);
Building b3 = b2;

for (Building b : new Building[]{b1, b2, b3})
    System.out.println(b.getSize());
```

最後一行的輸出結果為何？

- (A) `3 rooms and 2000 square feet` 換行 `8 rooms and 2500 square feet` 換行 `8 rooms and 2500 square feet`
- (B) `3 rooms and 2000 square feet` 換行 `2500 square feet and 4 bedrooms.` 換行 `2500 square feet and 4 bedrooms.`
- (C) `2000 square feet and 3 bedrooms.` 換行 `2500 square feet and 4 bedrooms.` 換行 `2500 square feet and 4 bedrooms.`
- (D) `3 rooms and 2000 square feet` 換行 `2500 square feet and 4 bedrooms.` 換行 `3 rooms and 2000 square feet`
- (E) 編譯錯誤，因為 `House` 的 `getSize` 覆寫了父類別。
