# AP Computer Science A 模擬考 Section B 中文版

## Section II

- 時間：1 小時 30 分鐘
- 題數：4 題

### 作答說明

- 請完整寫出你的作答過程。
- 程式片段必須以 Java 撰寫。
- 請將答案寫在另附的自由作答本上。
- 假設 Quick Reference 中的類別在需要時都已匯入。
- 除非題目另有說明，方法呼叫的參數皆不為 `null`，且方法只會在其前置條件滿足時被呼叫。
- 作答時可以呼叫題目中所定義類別裡可存取的方法；若可以直接呼叫既有方法，卻改寫大量等價程式碼，將無法獲得完整分數。

## 第 1 題

`WordSet` 類別的部分實作如下。它用來儲存一組 `String` 物件，集合中的單字沒有特定順序，且不會有重複值。每個單字只包含大寫英文字母。

```java
public class WordSet
{
    /** Constructor initializes set to empty. */
    public WordSet()
    { /* implementation not shown */ }

    /** Returns the number of words in set. */
    public int size()
    { /* implementation not shown */ }

    /** Adds word to set. */
    public void insert(String word)
    { /* implementation not shown */ }

    /** Removes word from set if present, else does nothing. */
    public void remove(String word)
    { /* implementation not shown */ }

    /** Returns kth word in alphabetical order, where 1 <= k <= size(). */
    public String findKth(int k)
    { /* implementation not shown */ }

    /** Returns true if set contains word, false otherwise. */
    public boolean contains(String word)
    { /* implementation not shown */ }

    // Other instance variables, constructors, and methods are not shown.
}
```

`findKth` 會回傳集合中字典序第 `k` 個單字，即使 `WordSet` 內部的儲存結構本身未排序也一樣。`k` 的範圍從 `1` 到 `N`，其中 `N` 是集合中的單字數量。例如，若 `WordSet s` 儲存的單字為 `{"GRAPE", "PEAR", "FIG", "APPLE"}`，則：

| `k` | `s.findKth(k)` 的值 |
|---|---|
| 1 | `APPLE` |
| 2 | `FIG` |
| 3 | `GRAPE` |
| 4 | `PEAR` |

### 類別資訊

```java
public class WordSet

public WordSet()
public int size()
public void insert(String word)
public void remove(String word)
public String findKth(int k)
public boolean contains(String word)
```

### (a)

撰寫一個用戶端方法 `countA`，回傳 `WordSet s` 中以字母 `"A"` 開頭的單字數量。撰寫時可以呼叫 `WordSet` 類別中的任何方法，並假設其行為皆符合規格。

完成方法 `countA`。

```java
/** Returns the number of words in s that begin with "A". */
public static int countA(WordSet s)
```

### (b)

撰寫一個用戶端方法 `removeA`，將非 `null` 的 `WordSet` 中所有以 `"A"` 開頭的單字移除。如果 `s` 中沒有這類單字，`removeA` 不做任何事。撰寫時可以呼叫第 (a) 小題指定的 `countA`，並假設 `countA` 的行為正確，無論你在第 (a) 小題寫了什麼。

完成方法 `removeA`。

```java
/**
 * Removes from WordSet s all words that begin with the letter "A".
 * Precondition: WordSet s is not null.
 * Postcondition: WordSet s contains no words that begin with "A",
 * but is otherwise unchanged.
 */
public static void removeA(WordSet s)
```

## 第 2 題

某服飾店販售鞋子、褲子與上衣。商店也允許顧客購買「穿搭組合（outfit）」，一組包含三件商品：一雙鞋、一件褲子與一件上衣。

每件服飾商品都有描述文字與價格。四種服飾項目由 `Shoes`、`Pants`、`Top` 與 `Outfit` 四個類別表示，而這四個類別都繼承自 `ClothingItem` 類別，如下所示。

```java
public class ClothingItem
{
    private String description;
    private double price;

    public ClothingItem()
    {
        description = "";
        price = 0;
    }

    public ClothingItem(String descr, double aPrice)
    {
        description = descr;
        price = aPrice;
    }

    public String getDescription()
    { return description; }

    public double getPrice()
    { return price; }
}
```

`ClothingItem` 與 `Shoes`、`Pants`、`Top`、`Outfit` 之間的關係為：這四個子類別都繼承自 `ClothingItem`。

商店允許顧客建立 `Outfit` 物件，每個 `Outfit` 由一雙鞋、一件褲子與一件上衣組成。`Outfit` 的描述字串由鞋子、褲子、上衣的描述依序組成，中間以 `"/"` 分隔，最後再接一個空格與 `"outfit"`。

`Outfit` 的價格規則如下：

- 若任兩件商品的價格總和大於或等於 `$100`，則三件商品總價打 75 折。
- 否則三件商品總價打 9 折。

例如：

- `sneakers ($40)`、`blue jeans ($50)`、`T-shirt ($10)` 的穿搭組合，其描述為 `"sneakers/blue jeans/T-shirt outfit"`，價格為 `0.90 * (40 + 50 + 10) = $90.00`。
- `loafers ($50)`、`cutoffs ($20)`、`dress-shirt ($60)` 的穿搭組合，其描述為 `"loafers/cutoffs/dress-shirt outfit"`，價格為 `0.75 * (50 + 20 + 60) = $97.50`。

請撰寫 `Outfit` 子類別，且你的實作只能有一個建構子，此建構子依序接收一雙鞋、一件褲子與一件上衣三個參數。

使用 `Outfit` 類別的用戶端程式必須能夠建立 `Outfit`、取得其描述、並取得其價格。你的實作需使下列程式碼表現如下：

```java
Shoes shoes;
Pants pants;
Top top;

/* Code to initialize shoes, pants, and top */

ClothingItem outfit = new Outfit(shoes, pants, top); // 可正常編譯
ClothingItem outfit = new Outfit(pants, shoes, top); // 編譯期錯誤
ClothingItem outfit = new Outfit(shoes, top, pants); // 編譯期錯誤
```

## 第 3 題

考慮一個 `NoteKeeper` 物件，它被設計用來儲存並操作一串簡短的備忘錄。以下是一些典型的備忘錄內容：

```text
pick up drycleaning
special dog chow
car registration
dentist Monday
dog license
```

一則備忘錄由以下 `Note` 類別表示：

```java
public class Note
{
    /** Returns a one-line note. */
    public String getNote()
    { /* implementation not shown */ }

    // There may be instance variables, constructors, and methods
    // that are not shown.
}
```

`NoteKeeper` 由下列類別表示：

```java
public class NoteKeeper
{
    /** The list of notes */
    private ArrayList<Note> noteList;

    /** Prints all notes in noteList, as described in part (a). */
    public void printNotes()
    { /* to be implemented in part (a) */ }

    /**
     * Removes all notes with specified string from noteList,
     * as described in part (b).
     * If none of the notes in noteList contains the given string,
     * the list remains unchanged.
     */
    public void removeNotes(String str)
    { /* to be implemented in part (b) */ }

    // There may be instance variables, constructors, and methods
    // that are not shown.
}
```

### (a)

撰寫 `NoteKeeper` 方法 `printNotes`。此方法需將 `noteList` 中所有備忘錄逐行列印，並為每則備忘錄加上編號，編號從 `1` 開始。輸出格式應如下所示：

```text
1. pick up drycleaning
2. special dog chow
3. car registration
4. dentist Monday
5. dog license
```

完成方法 `printNotes`。

```java
/** Prints all notes in noteList, as described in part (a). */
public void printNotes()
```

### (b)

撰寫 `NoteKeeper` 方法 `removeNotes`。`removeNotes` 需將 `noteList` 中所有包含參數字串的備忘錄移除，且保留其餘備忘錄原本的相對順序。

例如，若 `NoteKeeper notes` 的 `noteList` 內容如下：

```text
[pick up drycleaning, special dog chow, car registration,
 dentist Monday, dog license]
```

方法呼叫 `notes.removeNotes("dog")` 後，`notes` 的 `noteList` 應變成：

```text
[pick up drycleaning, car registration, dentist Monday]
```

若呼叫 `notes.removeNotes("cow")`，則列表應維持不變。

另一個例子，若 `noteList` 為：

```text
[pick up car, buy carrots, dog license, carpet cleaning]
```

則呼叫 `notes.removeNotes("car")` 後，`noteList` 應變成：

```text
[dog license]
```

完成方法 `removeNotes`。

```java
/**
 * Removes all notes with specified string from noteList,
 * as described in part (b).
 * If none of the notes in noteList contains the given string,
 * the list remains unchanged.
 */
public void removeNotes(String str)
```

## 第 4 題

考慮劇院座位管理問題。劇院座位可用一個二維整數陣列表示，其中：

- 值為 `0` 代表該座位可用
- 值為 `1` 代表該座位已被占用

例如，下列陣列表示一場演出的目前座位狀態：

```text
    [0] [1] [2] [3] [4] [5]
[0]  1   0   1   1   0   1
[1]  0   1   1   1   0   1
[2]  1   0   0   0   0   0
```

座位 `[1][3]` 已被占用，而座位 `[0][4]` 仍可使用。

一場演出可由以下 `Show` 類別表示：

```java
public class Show
{
    /** The seats for this show */
    private int[][] seats;

    private final int SEATS_PER_ROW = <some integer value>;
    private final int NUM_ROWS = <some integer value>;

    /**
     * Reserve two adjacent seats and return true if this was
     * successfully done, false otherwise, as described in part (a).
     */
    public boolean twoTogether()
    { /* to be implemented in part (a) */ }

    /**
     * Return the lowest seat number in the specified row for a
     * block of seatsNeeded empty adjacent seats, as described in part (b).
     */
    public int findAdjacent(int row, int seatsNeeded)
    { /* to be implemented in part (b) */ }

    // There may be instance variables, constructors, and methods
    // that are not shown.
}
```

### (a)

撰寫 `Show` 方法 `twoTogether`，嘗試保留兩個相鄰座位；若成功則回傳 `true`。若找不到兩個相鄰且皆未被占用的座位，則不得改變原本 `Show` 的狀態，並回傳 `false`。

例如，假設某場演出的狀態如下：

```text
    [0] [1] [2] [3] [4] [5]
[0]  0   0   1   1   0   1
[1]  0   1   0   1   0   1
[2]  1   0   0   0   1   1
```

呼叫 `twoTogether()` 應回傳 `true`，且最終座位狀態可以是以下三種任一種：

```text
    [0] [1] [2] [3] [4] [5]
[0]  1   1   1   1   0   1
[1]  0   1   0   1   0   1
[2]  1   0   0   0   1   1
```

或

```text
    [0] [1] [2] [3] [4] [5]
[0]  0   0   1   1   0   1
[1]  0   1   0   1   0   1
[2]  1   1   1   0   1   1
```

或

```text
    [0] [1] [2] [3] [4] [5]
[0]  0   0   1   1   0   1
[1]  0   1   0   1   0   1
[2]  1   0   1   1   1   1
```

若演出狀態如下：

```text
    [0] [1] [2] [3] [4] [5]
[0]  0   1   0   1   1   0
[1]  1   1   0   1   0   1
[2]  0   1   1   1   1   1
```

則呼叫 `twoTogether()` 應回傳 `false`，且二維陣列應維持不變。

### 類別資訊

```java
public class Show

private int[][] seats
private final int SEATS_PER_ROW
private final int NUM_ROWS
public boolean twoTogether()
public int findAdjacent(int row, int seatsNeeded)
```

完成方法 `twoTogether`。

```java
/**
 * Reserve two adjacent seats and return true if this was
 * successfully done, false otherwise, as described in part (a).
 */
public boolean twoTogether()
```

### (b)

撰寫 `Show` 方法 `findAdjacent`，在指定列中找出一段長度為 `seatsNeeded` 的連續空位區塊，並回傳其最小座位編號。若不存在符合條件的連續空位區塊，則回傳 `-1`。無論回傳值為何，都不得改變 `Show` 的狀態。

例如，若座位狀態如下：

```text
    [0] [1] [2] [3] [4] [5]
[0]  0   1   1   0   0   0
[1]  0   0   0   1   0   0
[2]  1   0   0   1   0   0
```

則下表為部分 `findAdjacent` 呼叫範例：

| 方法呼叫 | 回傳值 |
|---|---|
| `show.findAdjacent(0, 3)` | `3` |
| `show.findAdjacent(1, 3)` | `0` 或 `1` |
| `show.findAdjacent(2, 2)` | `1` 或 `4` |
| `show.findAdjacent(1, 5)` | `-1` |

完成方法 `findAdjacent`。

```java
/**
 * Return the lowest seat number in the specified row for a
 * block of seatsNeeded empty adjacent seats, as described in part (b).
 */
public int findAdjacent(int row, int seatsNeeded)
```

---

STOP  
END OF EXAM
