# AP Computer Science A 模擬考 Section II 詳細參考解答

## 第 1 題

### 課程主題

- AP Computer Science A / Java：`ArrayList` 與抽象資料型別操作
- AP Computer Science A / Java：client code 設計與既有 API 的正確重用

### 解題核心

- `countA` 不需要知道 `WordSet` 的內部儲存方式，只要用題目提供的 `size()` 與 `findKth()` 逐一檢查即可。
- `removeA` 的關鍵是避免一邊走訪、一邊因刪除造成排序位置改變而漏刪；因為所有以 `A` 開頭的單字在字典序中會排在最前面，所以每次刪掉 `findKth(1)` 就能安全處理。

### 步驟說明

1. 在 `countA` 中，令計數器從 `0` 開始。
2. 用 `k = 1` 走到 `s.size()`，每次取出 `s.findKth(k)`。
3. 若該單字第一個字母是 `"A"`，就把計數器加一。
4. 在 `removeA` 中，先呼叫 `countA(s)` 得到需要刪除的單字數量。
5. 重複執行固定次數，每次都取目前字典序第一個單字 `findKth(1)` 並移除。

### Java 參考程式

```java
public class WordSetClient
{
    /** 回傳集合中以字母 A 開頭的單字數量。 */
    public static int countA(WordSet s)
    {
        // count 用來累計符合條件的單字數量。
        int count = 0;

        for (int k = 1; k <= s.size(); k++)
        {
            String word = s.findKth(k);

            if (word.substring(0, 1).equals("A"))
            {
                count++;
            }
        }

        return count;
    }

    /**
     * 移除集合中所有以字母 A 開頭的單字。
     * 前置條件：s 不為 null。
     */
    public static void removeA(WordSet s)
    {
        // numToRemove 用來記錄一開始有多少個 A 開頭單字。
        int numToRemove = countA(s);

        for (int i = 0; i < numToRemove; i++)
        {
            String firstWord = s.findKth(1);
            s.remove(firstWord);
        }
    }
}
```

### 程式說明

- 這題不是在考你自己實作集合，而是在考「如何正確使用既有方法」。
- `countA` 的時間複雜度來自 `findKth` 的呼叫次數，但在 AP CSA 題目中只要邏輯正確即可。
- `removeA` 若嘗試用 `for (k = 1; k <= s.size(); k++)` 邊掃邊刪，會因刪除後排名改變而容易漏掉元素；先算數量再反覆刪最前面的 `A` 單字是更穩定的 client-code 寫法。

## 第 2 題

### 課程主題

- AP Computer Science A / Java：繼承與子類別建構子
- AP Computer Science A / Java：`super(...)` 呼叫與物件導向建模

### 解題核心

- `Outfit` 是一種 `ClothingItem`，所以應該繼承 `ClothingItem`。
- 題目要求只有一個建構子，因此描述與價格都必須在這個建構子建立時一次算好，再透過 `super(...)` 交給父類別。
- 價格判斷不是看總價是否超過 `100`，而是看任兩件商品的價格總和是否大於等於 `100`。

### 步驟說明

1. 宣告 `Outfit extends ClothingItem`。
2. 建構子參數型別固定為 `Shoes shoes, Pants pants, Top top`，這樣才符合題目要求，也能讓錯誤順序在編譯期被擋掉。
3. 描述字串依序串接鞋子、褲子、上衣描述，最後補上 `" outfit"`。
4. 分別取出三件商品價格，先算總價。
5. 檢查三種兩兩組合，只要任一組價格和大於等於 `100`，就用 `0.75`；否則用 `0.90`。

### Java 參考程式

```java
public class Outfit extends ClothingItem
{
    /** 建立一套由鞋子、褲子與上衣組成的穿搭。 */
    public Outfit(Shoes shoes, Pants pants, Top top)
    {
        super(buildDescription(shoes, pants, top), buildPrice(shoes, pants, top));
    }

    /** 組合穿搭描述文字。 */
    private static String buildDescription(Shoes shoes, Pants pants, Top top)
    {
        return shoes.getDescription() + "/" + pants.getDescription() + "/"
                + top.getDescription() + " outfit";
    }

    /** 依題目規則計算穿搭價格。 */
    private static double buildPrice(Shoes shoes, Pants pants, Top top)
    {
        // shoePrice、pantsPrice、topPrice 用來記錄三件商品價格。
        double shoePrice = shoes.getPrice();
        double pantsPrice = pants.getPrice();
        double topPrice = top.getPrice();
        double total = shoePrice + pantsPrice + topPrice;

        if (shoePrice + pantsPrice >= 100
                || shoePrice + topPrice >= 100
                || pantsPrice + topPrice >= 100)
        {
            return total * 0.75;
        }

        return total * 0.90;
    }
}
```

### 程式說明

- 這題考的是「用繼承表達 is-a 關係」以及「在子類別建構子中彙整資料」。
- 使用固定型別的建構子參數，也是在利用 Java 的型別系統保證不合法順序無法編譯。
- 把描述與價格拆成輔助方法，能讓建構子只保留建立物件所需的主流程，邏輯更清楚。

## 第 3 題

### 課程主題

- AP Computer Science A / Java：`ArrayList` 走訪與刪除
- AP Computer Science A / Java：字串搜尋與類別方法設計

### 解題核心

- `printNotes` 屬於標準的依索引走訪輸出。
- `removeNotes` 的陷阱在於刪除元素後後面索引會左移，因此從前往後刪容易漏掉下一個元素；由後往前刪最安全。

### 步驟說明

1. 在 `printNotes` 中，從索引 `0` 走到 `noteList.size() - 1`。
2. 每列輸出時用 `(i + 1)` 作為人類可讀編號，再接上備忘錄文字。
3. 在 `removeNotes` 中，從最後一個索引往前掃描。
4. 每次取出備忘錄內容，利用 `indexOf(str) >= 0` 判斷是否包含指定字串。
5. 若包含就刪除該索引；因為是倒著走，所以不會影響尚未檢查的元素。

### Java 參考程式

```java
public class NoteKeeper
{
    /** 備忘錄清單。 */
    private ArrayList<Note> noteList;

    /** 依題目格式逐行列印所有備忘錄。 */
    public void printNotes()
    {
        for (int i = 0; i < noteList.size(); i++)
        {
            Note currentNote = noteList.get(i);
            System.out.println((i + 1) + ". " + currentNote.getNote());
        }
    }

    /**
     * 移除所有包含指定字串的備忘錄。
     * 若沒有任何備忘錄符合條件，清單保持不變。
     */
    public void removeNotes(String str)
    {
        for (int i = noteList.size() - 1; i >= 0; i--)
        {
            Note currentNote = noteList.get(i);

            if (currentNote.getNote().indexOf(str) >= 0)
            {
                noteList.remove(i);
            }
        }
    }
}
```

### 程式說明

- 這題在 AP CSA 很典型，重點是理解 `ArrayList` 刪除會造成索引改變。
- `printNotes` 沒有任何演算法陷阱，但它測的是你能否把資料結構內容按指定格式輸出。
- `removeNotes` 用倒序刪除的技巧，之後在許多 `ArrayList` 題型都會重複出現，屬於高頻考點。

## 第 4 題

### 課程主題

- AP Computer Science A / Java：二維陣列走訪
- AP Computer Science A / Java：方法分工與搜尋演算法

### 解題核心

- `twoTogether` 的責任是「找一列並保留兩格」，`findAdjacent` 的責任是「在單列中找出符合條件的起點」。
- 這題最重要的是方法分工：不要在 `twoTogether` 裡重新寫一大段搜尋邏輯，而是重用 `findAdjacent`。
- `findAdjacent` 必須只做查找，不得改變座位狀態。

### 步驟說明

1. 在 `twoTogether` 中，逐列檢查是否有兩個相鄰空位。
2. 每一列呼叫 `findAdjacent(row, 2)`，若回傳不是 `-1`，表示找到起始座位。
3. 找到後把該列兩個位置設成 `1`，並立刻回傳 `true`。
4. 在 `findAdjacent` 中，枚舉每個可能的起點 `start`。
5. 對每個起點再檢查長度為 `seatsNeeded` 的區段是否全部為 `0`；若是，回傳該起點，否則繼續找。

### Java 參考程式

```java
public class Show
{
    /** 這場演出的座位狀態。 */
    private int[][] seats;

    private final int SEATS_PER_ROW = 0;
    private final int NUM_ROWS = 0;

    /**
     * 嘗試保留兩個相鄰空位。
     * 成功時標記座位並回傳 true，否則回傳 false。
     */
    public boolean twoTogether()
    {
        for (int row = 0; row < NUM_ROWS; row++)
        {
            // startSeat 表示找到的連續空位起始座號。
            int startSeat = findAdjacent(row, 2);

            if (startSeat != -1)
            {
                seats[row][startSeat] = 1;
                seats[row][startSeat + 1] = 1;
                return true;
            }
        }

        return false;
    }

    /**
     * 在指定列中找出長度為 seatsNeeded 的最左側連續空位。
     * 若找不到則回傳 -1。
     */
    public int findAdjacent(int row, int seatsNeeded)
    {
        for (int start = 0; start <= SEATS_PER_ROW - seatsNeeded; start++)
        {
            // allEmpty 用來記錄目前候選區段是否全部空著。
            boolean allEmpty = true;

            for (int offset = 0; offset < seatsNeeded; offset++)
            {
                if (seats[row][start + offset] != 0)
                {
                    allEmpty = false;
                }
            }

            if (allEmpty)
            {
                return start;
            }
        }

        return -1;
    }
}
```

### 程式說明

- `twoTogether` 與 `findAdjacent` 分別對應「修改狀態」與「查找位置」兩種工作，這正是物件導向設計中常見的單一職責思維。
- `findAdjacent` 每次都檢查固定長度區段是否全為空位，這是標準的巢狀迴圈搜尋。
- 題目允許找到任一合法位置後就停止，因此一旦成功保留就可以直接 `return true`，不需要繼續找其他答案。
