# 模擬考試 4 - Section A 答案與詳細解析

本文件包含 40 題選擇題的標準答案、課程主題與深度解析。

---

### 1
- **答案**: (A)
- **主題**: Basic Types & Variables
- **解析**: `int` 型別變數 `x` 被初始化為 10。之後 `x = 20` 將其更新為 20。最後 `System.out.print(x)` 輸出當前值 20。

### 2
- **答案**: (B)
- **主題**: Arithmetic Operators
- **解析**: `/` 運算子在處理整數時為整數除法（無條件捨去小數）。`15 / 2` 結果為 7。

### 3
- **答案**: (C)
- **主題**: Strings
- **解析**: `length()` 方法回傳字串中的字元總數。`"APCS"` 包含 4 個字元。

### 4
- **答案**: (B)
- **主題**: Conditionals
- **解析**: `val` 為 5，不滿足 `val > 10` 的條件，因此執行 `else` 區塊，印出 "Small"。

### 5
- **答案**: (C)
- **主題**: For Loops
- **解析**: 迴圈從 `i = 0` 開始，條件為 `i < 3`，`i` 每次增加 1。執行次數為 0, 1, 2 共 3 次。每次印出一個星號，故總共印出三個星號 `***`。

### 6
- **答案**: (D)
- **主題**: Classes & Objects
- **解析**: 定義一個類別時，使用 `class` 關鍵字，後接類別名稱。正確語法為 `public class Dog { ... }`。

### 7
- **答案**: (A)
- **主題**: Methods
- **解析**: 當方法不回傳任何值時，回傳型別應標註為 `void`。

### 8
- **答案**: (C)
- **主題**: Arrays
- **解析**: 陣列的索引 (Index) 從 0 開始。`temps[2]` 指向第三個元素，即 75。

### 9
- **答案**: (B)
- **主題**: Inheritance
- **解析**: 在 Java 中，子類別使用 `extends` 關鍵字來繼承父類別。例如 `public class Cat extends Animal`。

### 10
- **答案**: (E)
- **主題**: Logic Errors
- **解析**: 程式段落試圖存取 `data[data.length]`。由於索引是從 0 到 `length-1`，存取 `length` 會導致 `ArrayIndexOutOfBoundsException`。

### 11
- **答案**: (E)
- **主題**: String Objects
- **解析**: `entry[2]` 指向陣列第三個元素 "Spectre"。`carNames[0]` 指向 `brands` 第一個元素 "Toyota"。組合後為 "Toyota Spectre"。

### 12
- **答案**: (A)
- **主題**: String Methods
- **解析**: `indexOf("e")` 回傳字元 "e" 第一次出現的索引位置。在 "AP Computer Science A" 中，索引 0 是 'A'，索引 9 才是第一個 'e' (Computer 的第六個字元)。

### 13
- **答案**: (C)
- **主題**: If-Else Logic
- **解析**: 原程式中，如果 `value` 是 1，`count` 加 1；如果 `value` 是 2，`count` 加 2。這等同於在 `value` 為 1 或 2 時，直接將 `value` 的值加到 `count` 上。

### 14
- **答案**: (E)
- **主題**: Boolean Expressions
- **解析**: 
    - I 是直接將邏輯條件寫成一個布林運算式。
    - II 是使用反向邏輯 (De Morgan's Laws)。
    - III 使用多個 `if` 回傳 `true`，最後回傳 `false`，邏輯效果完全一致。

### 15
- **答案**: (C)
- **主題**: String Assignment
- **解析**: 
    1. `entry2 = entry1;` -> `entry2` 變為 "ap"
    2. `entry1 = entry1 + entry2;` -> `entry1` 變為 "ap" + "ap" = "apap"
    3. `entry3 = entry1 + entry2;` -> `entry3` 變為 "apap" + "ap" = "apapap"
    回傳 "apapap"。

### 16
- **答案**: (E)
- **主題**: Array Algorithms (Reverse)
- **解析**: 反轉陣列需要將 `i` 與 `length - 1 - i` 交換。關鍵是只需要遍歷到陣列的一半 (`length / 2`)。如果遍歷全程，會交換兩次導致陣列恢復原狀。

### 17
- **答案**: (C)
- **主題**: Loop Iteration Counting
- **解析**: 迴圈從 `start` 開始到 `stop` (包含等於)，次數計算公式為 `(包含的結束值 - 起始值) + 1`，即 `stop - start + 1`。

### 18
- **答案**: (B)
- **主題**: Math.random()
- **解析**: 
    1. `Math.random() * 30` 產生 [0, 30) 的隨機數。
    2. `+ 20` 產生 [20, 50) 的隨機數。
    3. `(int)` 強制轉型後為 20 到 49 的整數。
    4. `num += 5` 後範圍變為 25 到 54。
    5. `num / 5` 是整數除法，25/5=5, 54/5=10。結果範圍是 5 到 10 之間的整數。

### 19
- **答案**: (B)
- **主題**: ArrayList & Modulo
- **解析**: 
    - `k=0`: `words.add(substring(0))` -> "[computer]", `k++` (k=1), 迴圈結束 `k++` (k=2)
    - `k=2`: `words.add(substring(2))` -> "[computer, mputer]", `k++` (k=3), 迴圈結束 `k++` (k=4)
    - 以此類推，每次挑選偶數索引位置開始的子字串。

### 20
- **答案**: (D)
- **主題**: Logic Design
- **解析**: 觀察測資：當 x 等於 y 時回傳 true，不等時回傳 false。這是典型的相等判別 `x == y`。

### 21
- **答案**: (A)
- **主題**: ArrayList Manipulation
- **解析**: 此方法正確處理了 `remove` 時的索引偏移。只有在「沒有移除」時才遞增 `numWord`，確保被移除位置的新元素（原後方元素移過來的）能夠被下一次檢查。這能避免漏掉連續滿足條件的元素。

### 22
- **答案**: (C)
- **主題**: Recursion
- **解析**: 
    - `wO("APCS")` -> wacky="PCS", 呼叫 `wO("PCS")`, 印 "PCS"
    - `wO("PCS")` -> wacky="CS", 呼叫 `wO("CS")`, 印 "CS"
    - `wO("CS")` -> wacky="S", 呼叫 `wO("S")`, 印 "S"
    - `wO("S")` -> wacky="", 呼叫 `wO("")`, 印 ""
    - 遞迴返回順序印出：`""` + `"S"` + `"CS"` + `"PCS"`，最終合併輸出為 `SCSPCS`。

### 23
- **答案**: (D)
- **主題**: Boolean Equivalence
- **解析**: 
    - 原方法：兩個都非負才有效。
    - I: `!(num1 < 0 || num2 < 0)` 根據德摩根定律等同於 `(num1 >= 0 && num2 >= 0)`。
    - II: 分開檢查負數，任一為負就無效，否則有效。正確。
    - III: 錯誤。例如 `num1=5, num2=-10`，總和為負，但並不能涵蓋所有單一變數為負的情況（例如 10, -5 正確答案應為無效，但此處判斷有效）。

### 24
- **答案**: (C)
- **主題**: Instance Variables
- **解析**: `10.0 (初始)` + `5.0 (add)` - `2.0 (reduce)` = `13.0`。

### 25
- **答案**: (A)
- **主題**: ArrayList vs Array
- **解析**: 陣列可以存基本型別（int, double），但 `ArrayList` 只能儲存物件型別。

### 26
- **答案**: (B)
- **主題**: Array Shifts
- **解析**: 迴圈將每個元素後方的值往前移。`nums[0]=nums[1]`(2), `nums[1]=nums[2]`(3)... 直到最後一個元素 `nums[4]` 沒有被迴圈改動到，保持原值 5。故結果為 `{2, 3, 4, 5, 5}`。

### 27
- **答案**: (C)
- **主題**: Inheritance
- **解析**: 子類別不能直接存取父類別的 `private` 變數。Java 僅支援單一繼承。`super` 是呼叫父類別建構子的唯一方式。

### 28
- **答案**: (B)
- **主題**: Method Chaining
- **解析**: `s.substring(6)` 從索引 6 開始（包含 'W'）截取到最後，得到 "World"。接著 `toUpperCase()` 轉換為大寫。

### 29
- **答案**: (C)
- **主題**: Static Variables
- **解析**: `static` 變數 `count` 由所有 `Counter` 物件共享。建立兩個物件會執行兩次 `count++`，結果為 2。

### 30
- **答案**: (D)
- **主題**: Static Methods
- **解析**: 靜態方法 (Static Method) 不能直接存取非靜態（實例）變數。如果變數 `count` 不是 static，`getCount()` 卻是 static，程式會發生編譯錯誤。

### 31
- **答案**: (C)
- **主題**: 2D Arrays
- **解析**: 二維陣列是由陣列組成的陣列。`data[1]` 指向 `{3, 4, 5}` 這個長度為 3 的陣列。

### 32
- **答案**: (B)
- **主題**: final Keyword
- **解析**: `final class` 禁止被繼承，`final method` 禁止被覆寫 (override)。

### 33
- **答案**: (A)
- **主題**: Integer Division & Casting
- **解析**: `a / b` (10 / 3) 發生在整數運算中，結果為 3。其後將 3 賦值給 `double` 變數 `c`，自動轉型為 3.0。

### 34
- **答案**: (C)
- **主題**: Interfaces
- **解析**: 介面不能包含實例變數 (instance variables)，只能包含 `static final` 的常數。

### 35
- **答案**: (A)
- **主題**: Math.random() Indexing
- **解析**: 正確公式為 `(int)(Math.random() * length)`。這會產生 0 到 `length-1` 之間的隨機整數索引。

### 36
- **答案**: (D)
- **主題**: Complex Boolean Logic
- **解析**: 
    - I: `(7 < 15) || (15 < -6)` -> `true || false` -> `true`
    - II: `!(7 < 15) && (7 < -6)` -> `false && false` -> `false`
    - III: `(7 == 15) || !(15 == -6)` -> `false || !false` -> `true`
    故 I 與 III 為真。

### 37
- **答案**: (D)
- **主題**: Object References
- **解析**: 
    1. `c1=(0,10)`, `c2=(20,30)`, `c3` 指向 `c1` 的記憶體位置。
    2. `c3.setX(c2.getY())`: 透過 `c3` 修改了 `c1.x` = 30。此時 `c1=(30,10)`。
    3. `c3 = c2`: `c3` 現在改指向 `c2`。
    4. `c3.setY(c2.getX())`: 修改 `c2.y` = `c2.x`(20)。此時 `c2=(20,20)`。
    5. `c2.setX(c1.getX())`: 修改 `c2.x` = `c1.x`(30)。此時 `c2=(30,20)`。
    最終 `c1.getX()` 回傳 30。

### 38
- **答案**: (C)
- **主題**: Object References
- **解析**: 承上題追蹤，步驟 4 結尾 `c2.y` 被設為 20。步驟 5 僅修改 `c2.x`。因此 `c2.getY()` 回傳 20。

### 39
- **答案**: (C)
- **主題**: Polymorphism
- **解析**: 只要是 `Building` 或其子類別 `House` 的物件，都繼承了 `getSqFeet()` 方法。使用增強型 for 迴圈或普通 for 迴圈透過 `Building` 引用呼叫該方法皆合法。

### 40
- **答案**: (B)
- **主題**: Dynamic Dispatch (Polymorphism)
- **解析**: 雖然變數型別都是 `Building`，但 `getSize()` 是實體方法，會執行記憶體中「真實物件」的方法。
    - `b1` 是 `Building` 物件，執行 `Building.getSize()` -> "3 rooms and 2000 square feet"
    - `b2` 與 `b3` 都是指向 `House` 物件，執行 `House.getSize()` -> "2500 square feet and 4 bedrooms."
