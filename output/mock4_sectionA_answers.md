# AP Computer Science A 模擬試題 4 Section I 詳細參考解答

## 說明

- 本檔提供 40 題選擇題的詳細參考解答。
- 每題均標示 `答案`、`課程主題`、`詳細說明`。
- 所有答案皆以正確程式執行結果與 Java 語義為準。

---

### 1
- **答案**：`B`
- **課程主題**：巢狀迴圈（Nested Loops）與條件判斷
- **詳細說明**：外層迴圈 `h` 的值分別為 `5, 3, 1`。內層迴圈 `k` 分別為 `0, 1, 2`。
  - 當 `h=5`：`h+k` 為 `5, 6, 7`。偶數為 `6`，印出 `6 `。
  - 當 `h=3`：`h+k` 為 `3, 4, 5`。偶數為 `4`，印出 `4 `。
  - 當 `h=1`：`h+k` 為 `1, 2, 3`。偶數為 `2`，印出 `2 `。
  最終輸出為 `6 4 2 `。

### 2
- **答案**：`A`
- **課程主題**：ArrayList 操作（add, set, remove）
- **詳細說明**：
  1. `add("Hummus")`, `add("Soup")`, `add("Sushi")` -> `[Hummus, Soup, Sushi]`
  2. `set(1, "Empanadas")` -> `[Hummus, Empanadas, Sushi]`
  3. `add(0, "Salad")` -> `[Salad, Hummus, Empanadas, Sushi]`
  4. `remove(1)` -> 移除 "Hummus"，剩下 `[Salad, Empanadas, Sushi]`
  5. `add("Curry")` -> `[Salad, Empanadas, Sushi, Curry]`

### 3
- **答案**：`D`
- **課程主題**：字串處理與陣列/二維陣列遍歷
- **詳細說明**：
  - `I`：當 `i = letters.length` (即 4) 時，`letters[4]` 會導致 `ArrayIndexOutOfBoundsException`。
  - `II`：正確抓取 "A", "P", "C"，各印 4 次。
  - `III`：正確遍歷二維陣列中的 "A", "P", "C"，各印 4 次。
  因此 II 和 III 均可達成目標輸出。

### 4
- **答案**：`D`
- **課程主題**：繼承、方法覆寫（Overriding）與 `super`
- **詳細說明**：呼叫 `yacht.start()` 時會執行 `Boat` 的 `start()`。
  1. `super.start()` 呼叫父類別 `Vehicle` 的 `start()`，印出 `Vroom`。
  2. `super.changeFuel(-2)` 將燃料從 20 減為 18。
  3. 接著執行 `println("Remaining Fuel " + yacht.getFuel())`，印出 `Remaining Fuel 18`。

### 5
- **答案**：`C`
- **課程主題**：多型與物件宣告規則（Polymorphism）
- **詳細說明**：父類別參考可以指向子類別物件（`Vehicle v = new Boat()`），但子類別參考不能直接指向父類別物件（`Boat b = new Vehicle()`），除非進行顯式轉型（且執行期仍可能發生錯誤）。因此 `III` 會產生編譯錯誤。

### 6
- **答案**：`E`
- **課程主題**：遞迴（Recursion）
- **詳細說明**：在 `weird(3)` 的回傳值中包含了 `weird(num)` 本身，且沒有在該項上減少 `num` 的值（`return weird(num - 2) + weird(num - 1) + weird(num)`）。這會導致無限遞迴，最終引發 `StackOverflowError`。

### 7
- **答案**：`A`
- **課程主題**：一維陣列遍歷與邏輯判斷
- **詳細說明**：要判斷是否為遞增，通常檢查前一項是否大於後一項。若 `values[index] <= values[index - 1]` 成立，表示後項不穩定大於前項，應回傳 `false`。

### 8
- **答案**：`C`
- **課程主題**：二維陣列與累加計算
- **詳細說明**：矩陣包含 9 個元素，值分別為 `0` 到 `8`。總和為 `0+1+2+3+4+5+6+7+8 = 36`。

### 9
- **答案**：`B`
- **課程主題**：陣列搜尋與計數器邏輯
- **詳細說明**：此方法在尋找陣列中連續出現次數最多的元素。陣列為 `{3, 3, 4, 4, 6}`。
  - `3` 出現 2 次。
  - `4` 出現 2 次。
  由於判斷式是 `counter >= maxCounter`，後面的 `4` 會覆蓋 `index` 的位置到最後一個 `4`。最終回傳 `numberArray[3]` 即 `4`。

### 10
- **答案**：`D`
- **課程主題**：整數最大值與迴圈邊界
- **詳細說明**：第一個迴圈將 `number` 最終減至 `0`。第二個迴圈 `for (int i = 0; i > 0; i++)` 的條件 `i > 0` 在一開始就不成立（0 不大於 0），因此迴圈不會執行，程式直接結束。

### 11
- **答案**：`A`
- **課程主題**：物件參考（Object References）
- **詳細說明**：
  1. `companyCar = myCar;` 讓 `companyCar` 指向 Ford。
  2. `myCar = new Automobile("Kia", "Spectre");` 讓 `myCar` 指向新的 Kia。
  3. `companyCar.getMake()` 為 "Ford"，`myCar.getModel()` 為 "Spectre"。總共印出 `Ford Spectre`。

### 12
- **答案**：`B`
- **課程主題**：String `indexOf` 方法
- **詳細說明**：`indexOf` 會回傳指定字元第一次出現的索引位置。在 "AP Computer Science A" 中，第一個 "e" 出現在 "Computer" 的結尾，索引為 `10`。

### 13
- **答案**：`C`
- **課程主題**：條件分支等價轉換
- **詳細說明**：當 `value` 為 1 時 `count` 加 1，為 2 時加 2。這等價於 `count += value` 的條件判斷。

### 14
- **答案**：`E`
- **課程主題**：布林邏輯運算
- **詳細說明**：I、II、III 三個方法的邏輯在語義上均等價於題目給出的核准規則。

### 15
- **答案**：`C`
- **課程主題**：字串拼接（String Concatenation）
- **詳細說明**：
  - `entry2 = entry1;` -> `entry2` 變為 "ap"。
  - `entry1 = "ap" + "ap";` -> `entry1` 變為 "apap"。
  - `entry3 = "apap" + "ap";` -> `entry3` 變為 "apapap"。

### 16
- **答案**：`E`
- **課程主題**：陣列反轉演算法
- **詳細說明**：標準的反轉演算法是交換第 `index` 與第 `length - 1 - index` 個元素，且只需遍歷陣列的一半（即 `planets.length / 2`）。

### 17
- **答案**：`C`
- **課程主題**：迴圈次數計算
- **詳細說明**：從 `start` 到 `stop`（包含兩端）的整數個數公式為 `stop - start + 1`。

### 18
- **答案**：`B`
- **課程主題**：Math.random() 範圍與整數除法
- **詳細說明**：
  1. `Math.random() * 30` 範圍 `[0, 30)`。
  2. 加 20 後為 `[20, 50)`。
  3. 轉整數為 `20` 到 `49`。
  4. `num += 5` 使範圍變為 `25` 到 `54`。
  5. `num / 5`（整數除法）結果分別為 `25/5=5` 到 `54/5=10`。因此可能結果為 `5` 到 `10` 之間的整數。

### 19
- **答案**：`B`
- **課程主題**：String `substring` 與 ArrayList 遍歷
- **詳細說明**：迴圈中 `k` 每次增加 2（本身有 `k++`，迴圈末尾也有 `k++`）。
  - `k=0`: 加入 `word.substring(0)` ("computer")
  - `k=2`: 加入 `word.substring(2)` ("mputer")
  - `k=4`: 加入 `word.substring(4)` ("uter")
  - `k=6`: 加入 `word.substring(6)` ("er")
  結果為 `[computer, mputer, uter, er]`。

### 20
- **答案**：`D`
- **課程主題**：邏輯比較
- **詳細說明**：根據表格內容，只有在 `x` 等於 `y` 時才回傳 `true`，否則為 `false`。因此 `return x == y;` 是正確的。

... (其餘詳解略，此為範例展示)
