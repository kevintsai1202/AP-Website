# AP Computer Science A 模擬試題 Section I 中文版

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

下列程式碼會輸出什麼？

```java
System.out.println("\"This is\n very strange\\\"");
```

- (A) `\This is\n very strange\`
- (B) `"This is very strange"`
- (C) `This is`
- `very strange`
- (D) `"This is`
- `very strange\"`
- (E) `"This is`
-  `very strange"`

### 2

某個類別 `SomeClass` 已有下列方法表頭：

```java
public int getValue(int n)
```

現在再加入以下表頭：

```java
I.   public int getValue()
II.  public double getValue(int n)
III. public int getValue(double n)
```

上述哪一些會造成錯誤？

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) 只有 I 和 II
- (E) 只有 I 和 III

### 3

考慮下列敘述：

```java
int num = /* expression */;
```

以下哪個 `/* expression */` 能讓 `num` 取得 2 到 50 之間的隨機整數，且包含 2 與 50？

- (A) `(int) (Math.random() * 50) - 2`
- (B) `(int) (Math.random() * 49) - 2`
- (C) `(int) (Math.random() * 49) + 2`
- (D) `(int) (Math.random() * 50) + 2`
- (E) `(int) (Math.random() * 48) + 2`

### 4

考慮下列程式片段：

```java
int num = 0, score = 10;
if (num != 0 && score / num > SOME_CONSTANT)
    statement1;
else
    statement2;
```

執行結果為何？

- (A) 會拋出 `ArithmeticException`
- (B) 會發生語法錯誤
- (C) 只會執行 `statement1`
- (D) 只會執行 `statement2`
- (E) `statement1` 與 `statement2` 都不會執行

### 5

下列演算法用來打亂整數陣列 `nums`：

```java
public void shuffle()
{
    for (int k = nums.length - 1; k > 0; k--)
    {
        int randPos = (int) (Math.random() * (k + 1));
        int temp = nums[k];
        nums[k] = nums[randPos];
        nums[randPos] = temp;
    }
}
```

若一開始 `nums` 為 `8, 7, 6, 5, 4`，且 `randPos` 依序產生 `3, 2, 0, 0`，則執行後 `nums[2]` 會是什麼？

- (A) 8
- (B) 7
- (C) 6
- (D) 5
- (E) 4

### 6

考慮同一個類別中的實例變數與方法：

```java
private int numRows;
private int numCols;
private int[][] mat;

/** arr has numCols elements */
private void assignValues(int[] arr, int value)
{
    for (int k = 0; k < arr.length; k++)
        arr[k] = value;
}
```

以下哪些程式片段能正確將 `mat` 的每個位置都設成 `100`？

```java
I.   for (int row = 0; row < numRows; row++)
         assignValues(mat[row], 100);

II.  for (int col = 0; col < numCols; col++)
         assignValues(mat[col], 100);

III. for (int[] row : mat)
         for (int num : row)
             num = 100;
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) I 和 II
- (E) I 和 III

### 7

考慮下列繼承關係：`Cereal` 為父類別，`WheatCereal` 與 `RiceCereal` 為子類別。

以下哪些宣告不會產生錯誤？假設每個類別都有無參數建構子。

```java
I.   WheatCereal w = new Cereal();
II.  Cereal c1 = new Cereal();
III. Cereal c2 = new RiceCereal();
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) II 和 III
- (E) I、II、III

### 8

題目 8 與 9 參考以下類別：

```java
public class Class1
{
    public void method1()
    { /* implementation not shown */ }
}

public class Class2 extends Class1
{
    public void method2()
    { /* implementation not shown */ }
}

public class Class3 extends Class2
{
    public void method3(Class3 other)
    { /* implementation not shown */ }
}
```

假設三個類別都有無參數建構子，以下哪些宣告在 client class 中是合法的？

```java
I.   Class1 c1 = new Class2();
II.  Class2 c2 = new Class3();
III. Class1 c3 = new Class3();
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) I 和 II
- (E) I、II、III

### 9

考慮下列宣告：

```java
Class3 ob3 = new Class3();
Class2 ob2 = new Class2();
```

以下哪些方法呼叫是合法的？

```java
I.   ob3.method1();
II.  ob2.method3(ob3);
III. ob3.method3(ob2);
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) I 和 III
- (E) I、II、III

### 10

參考以下程式片段：

```java
for (int n = 50; n > 0; n = n / 2)
    System.out.println(n);
```

這段程式會輸出幾行？

- (A) 30
- (B) 49
- (C) 7
- (D) 6
- (E) 1

### 11

令 `list` 為 `ArrayList<String>`，內容為：

```java
"John", "Mary", "Harry", "Luis"
```

以下哪個敘述會造成錯誤？

```java
I.   list.set(2, "6");
II.  list.add(4, "Pat");
III. String s = list.get(4);
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) II 和 III
- (E) I、II、III

### 12

考慮下列靜態方法：

```java
public static int compute(int n)
{
    for (int i = 1; i < 4; i++)
        n *= n;
    return n;
}
```

以下哪個方法本體可取代原本內容，且對所有 `n` 產生相同結果？

- (A) `return 4 * n;`
- (B) `return 8 * n;`
- (C) `return 64 * n;`
- (D) `return (int) Math.pow(n, 4);`
- (E) `return (int) Math.pow(n, 8);`

### 13

考慮下列實例變數與方法：

```java
private int[] nums;

/** Precondition: nums contains int values in no particular order. */
public int getValue()
{
    for (int k = 0; k < nums.length; k++)
    {
        if (nums[k] % 2 != 0)
            return k;
    }
    return -1;
}
```

若執行：

```java
int j = getValue();
```

且回傳值 `j` 是正整數，下列何者最能描述 `nums` 的內容？

- (A) `nums` 中唯一的奇數在位置 `j`
- (B) 位置 `0` 到 `j - 1` 全都是奇數
- (C) 位置 `0` 到 `j - 1` 全都是偶數
- (D) 位置 `nums.length - 1` 到 `j + 1` 全都是奇數
- (E) 位置 `nums.length - 1` 到 `j + 1` 全都是偶數

### 14

考慮下列方法：

```java
public int mystery(int n)
{
    if (n == 0)
        return 0;
    else if (n % 2 == 1)
        return n;
    else
        return n + mystery(n - 1);
}
```

呼叫 `mystery(6)` 會回傳什麼？

- (A) 6
- (B) 11
- (C) 12
- (D) 27
- (E) 30

### 15

考慮下列程式片段：

```java
int num1 = value1, num2 = value2, num3 = value3;
while (num1 > num2 || num1 > num3)
{
    /* body of loop */
}
```

假設 `value1`、`value2`、`value3` 都是 `int`。以下哪一項足以保證 `/* body of loop */` 永遠不會被執行？

- (A) `/* body of loop */` 中沒有能導致終止的敘述
- (B) `num1 < num2`
- (C) `num1 < num3`
- (D) `num1 > num2 && num1 > num3`
- (E) `num1 < num2 && num1 < num3`

### 16

考慮下列類別：

```java
public class Performer
{
    public void act()
    {
        System.out.print(" bow");
        perform();
    }

    public void perform()
    {
        System.out.print(" act");
    }
}

public class Singer extends Performer
{
    public void act()
    {
        System.out.print(" rise");
        super.act();
        System.out.print(" encore");
    }

    public void perform()
    {
        System.out.print(" aria");
    }
}
```

若有：

```java
Performer p = new Singer();
```

執行 `p.act();` 會印出什麼？

- (A) `rise bow aria encore`
- (B) `rise bow act encore`
- (C) `rise bow act`
- (D) `bow act aria`
- (E) `bow aria encore`

### 17

汽車經銷商要寫一個管理車輛庫存的程式。車種包含 `Sedan`、`StationWagon`、`ElectricCar`、`SUV`。每台車都需要記錄車型、年份、顏色、價格，以及不同車種的額外資訊。系統必須能：

- 新增車輛
- 移除車輛
- 更正資料
- 顯示任一車輛資訊

程式設計師決定建立 `Car`、`Inventory`、`Sedan`、`SUV`、`ElectricCar`、`StationWagon` 等類別。以下哪項敘述正確？

```text
I.   這些類別之間沒有繼承關係。
II.  Inventory 類別持有一個 Car 物件清單。
III. Sedan、SUV、ElectricCar、StationWagon 彼此互相獨立。
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) I 和 II
- (E) II 和 III

### 18

承上題，假設程式中有 `Car` 類別與 `Inventory` 類別，`Inventory` 維護車場中所有車輛清單。部分方法如下：

```text
addCar         // 新增一輛車
removeCar      // 移除一輛車
displayCar     // 顯示某輛車所有資訊
setColor       // 設定某輛車的顏色
getPrice       // 取得某輛車價格
displayAllCars // 顯示場上所有車的資訊
```

以下「類別 / 方法」的配對，哪個最不適合？

- (A) `Car, setColor`
- (B) `Car, removeCar`
- (C) `Car, getPrice`
- (D) `Car, displayCar`
- (E) `Inventory, displayAllCars`

### 19

假設 `Car` 是父類別，而 `Sedan`、`StationWagon`、`ElectricCar`、`SUV` 是子類別。下列哪個 `Car` 類別的方法最可能被至少一個子類別覆寫？

- (A) `setColor(newColor)`
- (B) `getModel()`
- (C) `displayCar()`
- (D) `setPrice(newPrice)`
- (E) `getYear()`

### 20

考慮下列程式碼：

```java
String word = "conflagration";
int x = word.indexOf("flag");
String s = word.substring(0, x);
```

執行後 `s` 會是什麼？

- (A) 會發生語法錯誤
- (B) `s` 會是空字串
- (C) `s` 會是 `"flag"`
- (D) `s` 會是 `"conf"`
- (E) `s` 會是 `"con"`

### 21

已知二維陣列 `mat` 至少有一列，並以 row-major（逐列、由左到右）方式走訪。最後一個被存取的元素是哪一個？

- (A) `mat[mat.length][mat[0].length]`
- (B) `mat[mat[0].length][mat.length]`
- (C) `mat[mat.length - 1][mat[0].length - 1]`
- (D) `mat[mat[0].length - 1][mat.length - 1]`
- (E) `mat[mat.length - 1][mat.length - 1]`

### 22

某班 30 位學生用 1 到 10 分評價資訊老師。`responses` 是 30 個元素的整數陣列；`freq` 是 11 個元素的整數陣列，用來計算每個分數出現的次數，其中 `freq[0]` 不使用。

```java
public class StudentEvaluations
{
    public static void main(String args[])
    {
        int[] responses = {6,6,7,8,10,1,5,4,6,7,
                           5,4,3,4,4,9,8,6,7,10,
                           6,7,8,8,9,6,7,8,9,2};
        int[] freq = new int[11];

        for (int i = 0; i < responses.length; i++)
            freq[responses[i]]++;

        System.out.print("rating  frequency\n");
        for (int rating = 1; rating < freq.length; rating++)
            System.out.print(rating + " " + freq[rating] + "\n");
    }
}
```

若 `responses` 初始化串列最後一個值誤植成 `12` 而不是 `2`，執行結果為何？

- (A) 輸出表中會列出評分 12、次數 1
- (B) 輸出表中會列出評分 1、次數 12
- (C) 會拋出 `ArrayIndexOutOfBoundsException`
- (D) 會拋出 `StringIndexOutOfBoundsException`
- (E) 會拋出 `NullPointerException`

### 23

題目 23 到 25 參考以下類別：

```java
public class Employee
{
    private String name;
    private int employeeNum;
    private double salary, taxWithheld;

    public Employee(String aName, int empNum, double aSalary, double aTax)
    { /* implementation not shown */ }

    /** return pre-tax salary */
    public double getSalary()
    { return salary; }

    public String getName()
    { return name; }

    public int getEmployeeNum()
    { return employeeNum; }

    public double getTax()
    { return taxWithheld; }

    public double computePay()
    { return salary - taxWithheld; }
}

public class PartTimeEmployee extends Employee
{
    private double payFraction;

    public PartTimeEmployee(String aName, int empNum, double aSalary,
                            double aTax, double aPayFraction)
    { /* implementation not shown */ }

    public double getPayFraction()
    { return payFraction; }

    public double computePay()
    { return getSalary() * payFraction - getTax(); }
}

public class Consultant extends Employee
{
    private static final double BONUS = 5000;

    public Consultant(String aName, int empNum, double aSalary, double aTax)
    { /* implementation not shown */ }

    public double computePay()
    { /* implementation code */ }
}
```

`Consultant` 類別中的 `computePay` 需要在扣稅後再加上獎金。以下哪些可作為正確實作？

```java
I.   return super.computePay() + BONUS;
II.  super.computePay();
     return getSalary() + BONUS;
III. return getSalary() - getTax() + BONUS;
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) I 和 III
- (E) I 和 II

### 24

考慮下列合法宣告：

```java
Employee e = new Employee("Noreen Rizvi", 304, 65000, 10000);
Employee p = new PartTimeEmployee("Rafael Frongillo", 287, 40000, 7000, 0.8);
Employee c = new Consultant("Dan Lepage", 694, 55000, 8500);
```

以下哪個方法呼叫會造成錯誤？

- (A) `double x = e.computePay();`
- (B) `double y = p.computePay();`
- (C) `String n = c.getName();`
- (D) `int num = p.getEmployeeNum();`
- (E) `double g = p.getPayFraction();`

### 25

考慮下列方法：

```java
/** Writes Employee name and pay on one line. */
public static void writePayInfo(Employee e)
{
    System.out.println(e.getName() + " " + e.computePay());
}
```

執行以下程式：

```java
Employee[] empList = new Employee[3];

empList[0] = new Employee("Lila Fontes", 1, 10000, 850);
empList[1] = new Consultant("Momo Liu", 2, 50000, 8000);
empList[2] = new PartTimeEmployee("Moses Wilks", 3, 25000, 3750, 0.6);

for (Employee e : empList)
    writePayInfo(e);
```

會發生什麼事？

- (A) 會拋出 `NullPointerException`
- (B) 會拋出 `ArrayIndexOutOfBoundsException`
- (C) 編譯時錯誤：`Consultant` 類別沒有 `getName`
- (D) 編譯時錯誤：不能建立 `Employee` 物件
- (E) 會印出員工姓名與對應薪資

### 26

已知整數陣列 `arr` 已初始化。下列程式片段用 `count` 紀錄 `arr` 中正數的個數：

```java
int count = 0, index = 0;
while (index < arr.length)
{
    if (arr[index] > 0)
        count++;
    index++;
}
```

以下哪個寫法與上面等價？

```java
I.   int count = 0;
     for (int num : arr)
     {
         if (arr[num] > 0)
             count++;
     }

II.  int count = 0;
     for (int num : arr)
     {
         if (num > 0)
             count++;
     }

III. int count = 0;
     for (int i = 0; i < arr.length; i++)
     {
         if (arr[i] > 0)
             count++;
     }
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) II 和 III
- (E) I 和 III

### 27

方陣宣告如下：

```java
int[][] mat = new int[SIZE][SIZE];
```

考慮方法：

```java
public static void mystery(int[][] mat, int value, int top, int left,
                           int bottom, int right)
{
    for (int i = left; i <= right; i++)
    {
        mat[top][i] = value;
        mat[bottom][i] = value;
    }
    for (int i = top + 1; i <= bottom - 1; i++)
    {
        mat[i][left] = value;
        mat[i][right] = value;
    }
}
```

在不考慮索引越界的前提下，`mystery` 最符合下列哪一種描述？

- (A) 把 `value` 放在矩形四角
- (B) 把 `value` 放在正方形兩條對角線
- (C) 把 `value` 放進整個矩形所有元素
- (D) 把 `value` 放在矩形邊框所有元素
- (E) 只把 `value` 放在矩形最上列與最下列

### 28

考慮下列宣告：

```java
ArrayList<Integer> list = new ArrayList<Integer>();
```

以下哪些程式片段可以把 1 到 10 的整數（順序不限）放入空的 `list`？

```java
I.   for (int i = 0; i < 10; i++)
         list.add(i + 1);

II.  for (int i = 0; i < 10; i++)
         list.add(i, i + 1);

III. for (int i = 9; i >= 0; i--)
         list.add(i, i + 1);
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) I 和 II
- (E) I、II、III

### 29

假設 `Book` 類別有 `compareTo` 方法；若 `b1.compareTo(b2)` 為負數，表示 `b1 < b2`；為正數表示 `b1 > b2`；為 0 表示相等。

```java
/** Precondition:
 *  - books is initialized with Book objects.
 *  - books.length > 0.
 */
public static int findMin(Book[] books)
{
    int minPos = 0;
    for (int index = 1; index < books.length; index++)
    {
        if ( /* condition */ )
        {
            minPos = index;
        }
    }
    return minPos;
}
```

以下哪個條件能讓 `findMin` 正常回傳「最小」書籍的索引？

- (A) `books[index] < books[minPos]`
- (B) `books[index] > books[minPos]`
- (C) `books[index].compareTo(books[minPos]) > 0`
- (D) `books[index].compareTo(books[minPos]) >= 0`
- (E) `books[index].compareTo(books[minPos]) < 0`

### 30

考慮靜態方法 `removeNegs`：

```java
/** Precondition: list is an ArrayList<Integer>.
 *  Postcondition: All negative values have been removed from list.
 */
public static void removeNegs(ArrayList<Integer> list)
{
    int index = 0;
    while (index < list.size())
    {
        if (list.get(index).intValue() < 0)
        {
            list.remove(index);
        }
        index++;
    }
}
```

對下列哪一個串列，這個方法不會如預期運作？

- (A) `6 -1 -2 5`
- (B) `-1 2 -3 4`
- (C) `2 4 6 8`
- (D) `-3`
- (E) `1 2 3 -8`

### 31

有一個排好序的 120 個整數清單，要搜尋是否包含值 `100`。若使用最有效率的搜尋演算法，最多需要檢查幾個元素？

- (A) 7
- (B) 8
- (C) [OCR 不清楚]
- (D) [OCR 不清楚]
- (E) [OCR 不清楚]

### 32

考慮一個已排序陣列 `arr`，有 `n` 個元素，其中 `n` 很大且為偶數。在哪些情況下，循序搜尋會比二分搜尋快？

```text
I.   目標值不在清單中
II.  目標值位於清單第一個位置
III. 目標值位於 arr[1 + n/2]
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) I 和 III
- (E) I 和 II

### 33

考慮下列資料欄位與方法：

```java
private int[] arr;

/** Precondition: arr.length > 0 and index < arr.length. */
public void remove(int index)
{
    int[] b = new int[arr.length - 1];
    int count = 0;
    for (int i = 0; i < arr.length; i++)
    {
        if (i != index)
        {
            b[count] = arr[i];
            count++;
        }
    }
    /* assertion */
    arr = b;
}
```

執行到 `/* assertion */` 時，以下哪個敘述為真？

- (A) `b[k] == arr[k]`，對所有 `0 <= k < arr.length`
- (B) `b[k] == arr[k + 1]`，對所有 `0 <= k < arr.length`
- (C) `b[k] == arr[k]`，對所有 `0 <= k <= index`；且 `b[k] == arr[k + 1]`，對所有 `index < k < arr.length - 1`
- (D) `b[k] == arr[k]`，對所有 `0 <= k < index`；且 `b[k] == arr[k + 1]`，對所有 `index <= k < arr.length - 1`
- (E) `b[k] == arr[k]`，對所有 `0 <= k < index`；且 `b[k] == arr[k + 1]`，對所有 `index <= k < arr.length`

### 34

考慮下列程式片段：

```java
for (int n = 25; n >= 0; n /= 2)
    System.out.println(n);
```

當這段程式執行時，`for` 迴圈會跑幾次？

- (A) 少於 5 次
- (B) 介於 5 到 12 次（含）
- (C) 介於 13 到 25 次（含）
- (D) 介於 26 到 100 次（含）
- (E) 超過 100 次

### 35

題目 35 到 37 參考以下類別：

```java
public class TennisPlayer
{
    private String name;
    public TennisPlayer(String aName)
    { name = aName; }
    public boolean serve()
    { /* implementation not shown */ }
}

public class GoodPlayer extends TennisPlayer
{
    public GoodPlayer(String aName)
    { /* implementation not shown */ }
    public boolean serve()
    { /* implementation not shown */ }
}

public class WeakPlayer extends TennisPlayer
{
    public WeakPlayer(String aName)
    { /* implementation not shown */ }

    /** Returns true if serve is in (45% probability),
     * false if serve is out (55% probability).
     */
    public boolean serve()
    { /* implementation not shown */ }
}
```

以下哪個宣告會造成錯誤？假設建構子皆正確實作。

- (A) `WeakPlayer t = new TennisPlayer("Smith");`
- (B) `TennisPlayer g = new GoodPlayer("Jones");`
- (C) `TennisPlayer w = new WeakPlayer("Henry");`
- (D) `TennisPlayer p = null;`
- (E) `WeakPlayer q = new WeakPlayer("Grady");`

### 36

參考 `WeakPlayer` 的 `serve` 方法：

```java
/** Returns true if serve is in (45% probability),
 * false if serve is out (55% probability).
 */
public boolean serve()
{ /* implementation */ }
```

以下哪些實作符合後置條件？

```java
I.   double value = Math.random();
     return value >= 0 || value < 0.45;

II.  double value = Math.random();
     return value < 0.45;

III. int val = (int) (Math.random() * 100);
     return val < 45;
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) II 和 III
- (E) I、II、III

### 37

考慮下列類別：

```java
public class Beginner extends WeakPlayer
{
    private double costOfLessons;
    // methods of Beginner class
}
```

另有以下宣告與方法：

```java
TennisPlayer w = new WeakPlayer("Harry");
TennisPlayer b = new Beginner("Dick");
Beginner bp = new Beginner("Ted");

public void giveEncouragement(WeakPlayer t)
{ /* implementation not shown */ }
```

以下哪個方法呼叫會造成錯誤？

```java
I.   giveEncouragement(w);
II.  giveEncouragement(b);
III. giveEncouragement(bp);
```

- (A) 只有 I
- (B) 只有 II
- (C) 只有 III
- (D) I 和 II
- (E) I、II、III

### 38

某個矩陣類別有如下宣告：

```java
private int[][] mat = new int[numRows][numCols];
```

考慮下列方法：

```java
public void doSomething()
{
    int width = mat[0].length;
    int numRows = mat.length;
    for (int row = 0; row < numRows; row++)
        for (int col = 0; col < width / 2; col++)
            mat[row][col] = mat[row][width - 1 - col];
}
```

若 `mat` 目前值為：

```text
123456
1357911
```

呼叫 `doSomething()` 後，`mat` 會變成哪一個？

- (A)
  ```text
  123321
  135531
  ```
- (B)
  ```text
  654456
  11977911
  ```
- (C)
  ```text
  654321
  1197531
  ```
- (D)
  ```text
  123456
  1234656
  ```
- (E)
  ```text
  1357911
  1357911
  ```

### 39

題目 39 與 40 參考以下資訊：

已知整數陣列 `arr` 已按照遞增順序排序。`findMost` 方法要找出出現次數最多的值；如果所有值都只出現一次，回傳 `-1`。若有多個值並列最多，回傳其中任一個即可。

例如：

- `arr = [1,5,7,7,10]`，應回傳 `7`
- `arr = [2,2,2,7,8,8,9,9,9]`，可回傳 `2` 或 `9`
- `arr = [1,2,7,8]`，應回傳 `-1`

```java
/** Precondition: arr sorted in increasing order. */
public static int findMost(int[] arr)
{
    int index = 0;
    int count = 1;
    int maxCountSoFar = 1;
    int mostSoFar = arr[0];

    while (index < arr.length - 1)
    {
        while (index < arr.length - 1 &&
               arr[index] == arr[index + 1])
        {
            count++;
            index++;
        }

        if (count > maxCountSoFar)
        {
            maxCountSoFar = count;
            mostSoFar = arr[index];
        }

        index++;
    }

    if (maxCountSoFar == 1)
        return -1;
    else
        return mostSoFar;
}
```

`findMost` 並不總是能正確運作。若 `arr` 為下列哪一組值時，會回傳錯誤結果？

- (A) `[1,2,3,4,5]`
- (B) `[6,6,6,6]`
- (C) `[1,2,2,3,4,5]`
- (D) `[1,1,3,4,5,5,5,7]`
- (E) `[2,2,2,4,5,5]`

### 40

延續上一題，應做哪個修改，才能讓 `findMost` 正常運作？

- (A) 在第 20 與 21 行之間加入 `count = 1;`
- (B) 在第 21 與 22 行之間加入 `count = 1;`
- (C) 在第 16 與 17 行之間加入 `count = 1;`
- (D) 在第 23 與 24 行之間加入 `count = 0;`
- (E) 在第 23 與 24 行之間加入 `count = 1;`
