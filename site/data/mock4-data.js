window.QUIZ_DATA = {
  "sectionA": [
    {
      "type": "multiple-choice",
      "number": 1,
      "label": "Mock 4 · 第 1 題",
      "promptHtml": "<p>考慮下列程式碼片段：</p>\n<pre><code class=\"language-java\">for (int h = 5; h &gt;= 0; h = h - 2)\n{\n    for (int k = 0; k &lt; 3; k++)\n    {\n        if ((h + k) % 2 == 0)\n            System.out.print((h + k) + \" \");\n    }\n}</code></pre>\n<p>執行該程式碼片段會輸出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>5 3 1</code>"
        },
        {
          "key": "B",
          "html": "<code>6 4 2</code>"
        },
        {
          "key": "C",
          "html": "<code>5 1 3 1 2 1 1</code>"
        },
        {
          "key": "D",
          "html": "<code>6 4 2 0</code>"
        },
        {
          "key": "E",
          "html": "<code>5 1 3 1 2 1 1 0 0</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "Nested Loops"
      ],
      "explanationHtml": "<p>外層迴圈 <code>h</code> 依序為 5, 3, 1（每次減 2，直到 <code>h &lt; 0</code>）。內層 <code>k</code> 為 0, 1, 2。只有當 <code>(h + k) % 2 == 0</code> 時才印出 <code>h+k</code>：<br>h=5: k=1 → 6%2=0 → 印 6；h=3: k=1 → 4%2=0 → 印 4；h=1: k=1 → 2%2=0 → 印 2。輸出為 <code>6 4 2</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 2,
      "label": "Mock 4 · 第 2 題",
      "promptHtml": "<p>考慮下列程式碼片段：</p>\n<pre><code class=\"language-java\">ArrayList&lt;String&gt; foods = new ArrayList&lt;String&gt;();\nfoods.add(\"Hummus\");\nfoods.add(\"Soup\");\nfoods.add(\"Sushi\");\nfoods.set(1, \"Empanadas\");\nfoods.add(0, \"Salad\");\nfoods.remove(1);\nfoods.add(\"Curry\");\nSystem.out.println(foods);</code></pre>\n<p>執行該程式碼片段會輸出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>[Salad, Empanadas, Sushi, Curry]</code>"
        },
        {
          "key": "B",
          "html": "<code>[Hummus, Salad, Empanadas, Sushi, Curry]</code>"
        },
        {
          "key": "C",
          "html": "<code>[Hummus, Soup, Sushi, Empenadas, Salad, Curry]</code>"
        },
        {
          "key": "D",
          "html": "<code>[Soup, Empanadas, Sushi, Curry]</code>"
        },
        {
          "key": "E",
          "html": "<code>[Hummus, Sushi, Salad, Curry]</code>"
        }
      ],
      "answer": "A",
      "topic": [
        "ArrayList Methods"
      ],
      "explanationHtml": "<p>逐步追蹤：add(\"Hummus\") → [Hummus]；add(\"Soup\") → [Hummus, Soup]；add(\"Sushi\") → [Hummus, Soup, Sushi]；set(1, \"Empanadas\") → [Hummus, Empanadas, Sushi]；add(0, \"Salad\") → [Salad, Hummus, Empanadas, Sushi]；remove(1) 移除索引 1 的 \"Hummus\" → [Salad, Empanadas, Sushi]；add(\"Curry\") → [Salad, Empanadas, Sushi, Curry]。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 3,
      "label": "Mock 4 · 第 3 題",
      "promptHtml": "<p>考慮下列輸出：<code>AAAAPPPPCCCC</code>。以下哪一個程式片段能產生此結果？</p>\n<pre><code class=\"language-java\">I. String[] letters = {\"A\", \"P\", \"C\", \"S\"};\n   for (int i = letters.length; i &gt; 0; i--)\n   {\n       if (!letters[i].equals(\"S\"))\n       {\n           for (int k = 0; k &lt; 4; k++)\n               System.out.print(letters[k] + \" \");\n       }\n   }\n\nII. String letters = \"APCS\";\n    for (int i = 0; i &lt; letters.length(); i++)\n    {\n        String s = letters.substring(i, i + 1);\n        for (int num = 0; num &lt; 4; num++)\n        {\n            if (!s.equals(\"S\"))\n                System.out.print(s + \" \");\n        }\n    }\n\nIII. String[][] letters = { {\"A\", \"P\"}, {\"C\", \"S\"} };\n     for (String[] row : letters)\n     {\n         for (String letter : row)\n         {\n             if (!letter.equals(\"S\"))\n             {\n                 for (int k = 0; k &lt; 4; k++)\n                     System.out.print(letter);\n             }\n         }\n     }</code></pre>",
      "options": [
        {
          "key": "A",
          "html": "只有 I"
        },
        {
          "key": "B",
          "html": "只有 II"
        },
        {
          "key": "C",
          "html": "I 和 II"
        },
        {
          "key": "D",
          "html": "II 和 III"
        },
        {
          "key": "E",
          "html": "I, II 和 III"
        }
      ],
      "answer": "D",
      "topic": [
        "Loops & Strings"
      ],
      "explanationHtml": "<p>片段 I：迴圈從 <code>i = letters.length = 4</code> 開始，第一次執行 <code>letters[4]</code> 即超出範圍，拋出 <code>ArrayIndexOutOfBoundsException</code>，不產生輸出。<br>片段 II：對 \"A\", \"P\", \"C\"（跳過 \"S\"）各印 4 次，能產生 AAAAPPPPCCCC。<br>片段 III：對 \"A\", \"P\", \"C\"（跳過 \"S\"）各印 4 次，同樣產生 AAAAPPPPCCCC。<br>故 II 和 III 均正確，答案為 D。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 4,
      "label": "Mock 4 · 第 4 題",
      "promptHtml": "<p>題目 4-5 參考以下兩個類別：</p>\n<pre><code class=\"language-java\">public class Vehicle\n{\n    private int fuel;\n    public Vehicle(int fuelAmt)\n    {\n        fuel = fuelAmt;\n    }\n    public void start()\n    {\n        System.out.println(\"Vroom\");\n    }\n    public void changeFuel(int change)\n    {\n        fuel = fuel + change;\n    }\n    public int getFuel()\n    {\n        return fuel;\n    }\n}\n\npublic class Boat extends Vehicle\n{\n    public Boat(int fuelAmount)\n    {\n        super(fuelAmount);\n    }\n    public void start()\n    {\n        super.start();\n        super.changeFuel(-2);\n    }\n}</code></pre>\n<p>假設 client 程式中出現以下宣告： <code>Boat yacht = new Boat(20);</code> <code>yacht.start();</code> <code>System.out.println(\"Remaining Fuel \" + yacht.getFuel());</code></p>\n<p>執行 <code>yacht.start()</code> 的結果會印出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>Vroom</code>"
        },
        {
          "key": "B",
          "html": "<code>Remaining Fuel 18</code>"
        },
        {
          "key": "C",
          "html": "<code>Remaining Fuel 20</code>"
        },
        {
          "key": "D",
          "html": "<code>Vroom</code> 換行 <code>Remaining Fuel 18</code>"
        },
        {
          "key": "E",
          "html": "<code>Vroom</code> 換行 <code>Remaining Fuel 20</code>"
        }
      ],
      "answer": "A",
      "topic": [
        "Inheritance & super"
      ],
      "explanationHtml": "<p>呼叫 <code>yacht.start()</code> 執行 <code>Boat.start()</code>：第一行 <code>super.start()</code> 呼叫 <code>Vehicle.start()</code>，印出 \"Vroom\"；第二行 <code>super.changeFuel(-2)</code> 修改燃料但不產生輸出。因此 <code>yacht.start()</code> 只印出 <code>Vroom</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 5,
      "label": "Mock 4 · 第 5 題",
      "promptHtml": "<p>下列哪一項敘述會導致編譯錯誤？</p>\n<pre><code class=\"language-java\">I.   Boat sailboat = new Boat(2);\nII.  Vehicle tanker = new Boat(20);\nIII. Boat tugboat = new Vehicle(10);</code></pre>",
      "options": [
        {
          "key": "A",
          "html": "只有 I"
        },
        {
          "key": "B",
          "html": "只有 II"
        },
        {
          "key": "C",
          "html": "只有 III"
        },
        {
          "key": "D",
          "html": "II 和 III"
        },
        {
          "key": "E",
          "html": "以上皆不會導致編譯錯誤"
        }
      ],
      "answer": "C",
      "topic": [
        "For Loops"
      ],
      "explanationHtml": "<p>迴圈從 <code>i = 0</code> 開始，條件為 <code>i &lt; 3</code>，<code>i</code> 每次增加 1。執行次數為 0, 1, 2 共 3 次。每次印出一個星號，故總共印出三個星號 <code>***</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 6,
      "label": "Mock 4 · 第 6 題",
      "promptHtml": "<p>考慮下列遞迴方法：</p>\n<pre><code class=\"language-java\">public int weird(int num)\n{\n    if (num &lt;= 0)\n        return num;\n    return weird(num - 2) + weird(num - 1) + weird(num);\n}</code></pre>\n<p>呼叫 <code>weird(3)</code> 會回傳什麼值？</p>",
      "options": [
        {
          "key": "A",
          "html": "-2"
        },
        {
          "key": "B",
          "html": "3"
        },
        {
          "key": "C",
          "html": "4"
        },
        {
          "key": "D",
          "html": "8"
        },
        {
          "key": "E",
          "html": "不會回傳任何值，遞迴會導致堆疊溢位 (Stack Overflow) 錯誤。"
        }
      ],
      "answer": "E",
      "topic": [
        "Recursion"
      ],
      "explanationHtml": "<p><code>weird(3)</code> 展開為 <code>weird(1) + weird(2) + weird(3)</code>。其中 <code>weird(3)</code> 又呼叫自己，且 <code>num = 3 &gt; 0</code> 永遠不觸發 base case，造成無限遞迴，最終導致 <code>StackOverflowError</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 7,
      "label": "Mock 4 · 第 7 題",
      "promptHtml": "<p>考慮下列方法：</p>\n<pre><code class=\"language-java\">public boolean verifyValues(int[] values)\n{\n    for (int index = values.length - 1; index &gt; 0; index--)\n    {\n        /* missing code */\n            return false;\n    }\n    return true;\n}</code></pre>\n<p><code>verifyValues</code> 預計在陣列遞增（由小到大）時回傳 <code>true</code>，否則回傳 <code>false</code>。 哪一段程式碼最適合取代 <code>/* missing code */</code>？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>if (values[index] &lt;= values[index - 1])</code>"
        },
        {
          "key": "B",
          "html": "<code>if (values[index + 1] &lt; values[index])</code>"
        },
        {
          "key": "C",
          "html": "<code>if (values[index] &gt;= values[index - 1])</code>"
        },
        {
          "key": "D",
          "html": "<code>if (values[index] &gt; values[index - 1])</code>"
        },
        {
          "key": "E",
          "html": "<code>if (values[index] &lt; values[index + 1])</code>"
        }
      ],
      "answer": "A",
      "topic": [
        "Methods"
      ],
      "explanationHtml": "<p>當方法不回傳任何值時，回傳型別應標註為 <code>void</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 8,
      "label": "Mock 4 · 第 8 題",
      "promptHtml": "<p>考慮下列程式碼片段：</p>\n<pre><code class=\"language-java\">int[][] matrix = new int[3][3];\nint value = 0;\nfor (int row = 0; row &lt; matrix.length; row++)\n{\n    for (int column = 0; column &lt; matrix[row].length; column++)\n    {\n        matrix[row][column] = value;\n        value++;\n    }\n}\nint sum = 0;\nfor (int[] row : matrix)\n{\n    for (int number : row)\n        sum = sum + number;\n}</code></pre>\n<p>執行後 <code>sum</code> 的值為何？</p>",
      "options": [
        {
          "key": "A",
          "html": "0"
        },
        {
          "key": "B",
          "html": "9"
        },
        {
          "key": "C",
          "html": "36"
        },
        {
          "key": "D",
          "html": "45"
        },
        {
          "key": "E",
          "html": "72"
        }
      ],
      "answer": "C",
      "topic": [
        "Arrays"
      ],
      "explanationHtml": "<p>陣列的索引 (Index) 從 0 開始。<code>temps[2]</code> 指向第三個元素，即 75。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 9,
      "label": "Mock 4 · 第 9 題",
      "promptHtml": "<p>考慮下列方法：</p>\n<pre><code class=\"language-java\">public int doStuff(int[] numberArray)\n{\n    int index = 0;\n    int maxCounter = 1;\n    int counter = 1;\n    for (int k = 1; k &lt; numberArray.length; k++)\n    {\n        if (numberArray[k] == numberArray[k - 1])\n        {\n            counter++;\n            if (counter &gt;= maxCounter)\n            {\n                maxCounter = counter;\n                index = k;\n            }\n        }\n        else\n        {\n            counter = 1;\n        }\n    }\n    return numberArray[index];\n}\n\nint[] intArray = {3, 3, 4, 4, 6};\nSystem.out.println(doStuff(intArray));</code></pre>\n<p>執行該程式碼片段會輸出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "3"
        },
        {
          "key": "B",
          "html": "4"
        },
        {
          "key": "C",
          "html": "5"
        },
        {
          "key": "D",
          "html": "6"
        },
        {
          "key": "E",
          "html": "<code>IndexOutOfBoundsException</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "Inheritance"
      ],
      "explanationHtml": "<p>在 Java 中，子類別使用 <code>extends</code> 關鍵字來繼承父類別。例如 <code>public class Cat extends Animal</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 10,
      "label": "Mock 4 · 第 10 題",
      "promptHtml": "<p>考慮下列程式碼片段：</p>\n<pre><code class=\"language-java\">int number = Integer.MAX_VALUE;\nwhile (number &gt; 0)\n{\n    number = number / 2;\n}\nfor (int i = number; i &gt; 0; i++)\n{\n    System.out.print(i + \" \");\n}</code></pre>\n<p>執行該程式碼片段會輸出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "0"
        },
        {
          "key": "B",
          "html": "1"
        },
        {
          "key": "C",
          "html": "1073741823"
        },
        {
          "key": "D",
          "html": "什麼都不會印出。程式碼片段會正常終止。"
        },
        {
          "key": "E",
          "html": "什麼都不會印出。第一個迴圈是無限迴圈。"
        }
      ],
      "answer": "D",
      "topic": [
        "Loop Analysis"
      ],
      "explanationHtml": "<p><code>while</code> 迴圈每次將 <code>number</code> 除以 2（整數除法），最終 1/2=0，迴圈正常結束。結束後 <code>number = 0</code>。<code>for</code> 迴圈從 <code>i = 0</code> 開始，條件 <code>0 &gt; 0</code> 為 false，迴圈從未執行。因此什麼都不印出，程式正常終止。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 11,
      "label": "Mock 4 · 第 11 題",
      "promptHtml": "<p>考慮下列類別：</p>\n<pre><code class=\"language-java\">public class Automobile\n{\n    private String make, model;\n    public Automobile(String myMake, String myModel)\n    {\n        make = myMake;\n        model = myModel;\n    }\n    public String getMake() { return make; }\n    public String getModel() { return model; }\n}</code></pre>\n<p>在另一個類別中出現以下程式碼：</p>\n<pre><code class=\"language-java\">Automobile myCar = new Automobile(\"Ford\", \"Fusion\");\nAutomobile companyCar = new Automobile(\"Toyota\", \"Corolla\");\ncompanyCar = myCar;\nmyCar = new Automobile(\"Kia\", \"Spectre\");\nSystem.out.println(companyCar.getMake() + \" \" + myCar.getModel());</code></pre>\n<p>執行後會輸出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>Ford Spectre</code>"
        },
        {
          "key": "B",
          "html": "<code>Ford Fusion</code>"
        },
        {
          "key": "C",
          "html": "<code>Kia Spectre</code>"
        },
        {
          "key": "D",
          "html": "<code>Toyota Corolla</code>"
        },
        {
          "key": "E",
          "html": "<code>Toyota Spectre</code>"
        }
      ],
      "answer": "A",
      "topic": [
        "Object References"
      ],
      "explanationHtml": "<p>追蹤參考：<code>myCar → [Ford, Fusion]</code>；<code>companyCar = myCar</code> 後 companyCar 也指向同一物件 [Ford, Fusion]；接著 <code>myCar = new Automobile(\"Kia\", \"Spectre\")</code> 讓 myCar 指向新物件，但 companyCar 仍指向 [Ford, Fusion]。故 <code>companyCar.getMake() = \"Ford\"</code>，<code>myCar.getModel() = \"Spectre\"</code>，輸出 \"Ford Spectre\"。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 12,
      "label": "Mock 4 · 第 12 題",
      "promptHtml": "<p>已知： <code>String course = \"AP Computer Science A\";</code> 呼叫 <code>course.indexOf(\"e\")</code> 的回傳值為何？</p>",
      "options": [
        {
          "key": "A",
          "html": "9"
        },
        {
          "key": "B",
          "html": "10"
        },
        {
          "key": "C",
          "html": "18"
        },
        {
          "key": "D",
          "html": "<code>9, 15, 18</code>"
        },
        {
          "key": "E",
          "html": "<code>10, 16, 19</code>"
        }
      ],
      "answer": "A",
      "topic": [
        "String Methods"
      ],
      "explanationHtml": "<p><code>indexOf(\"e\")</code> 回傳字元 \"e\" 第一次出現的索引位置。在 \"AP Computer Science A\" 中，索引 0 是 'A'，索引 9 才是第一個 'e' (Computer 的第六個字元)。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 13,
      "label": "Mock 4 · 第 13 題",
      "promptHtml": "<p>考慮下列程式碼片段：</p>\n<pre><code class=\"language-java\">if (value == 1)\n    count += 1;\nelse if (value == 2)\n    count += 2;</code></pre>\n<p>下列哪一段可以取代上述程式碼並達到相同效果？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>if (value == 1 || value == 2) count += 1;</code>"
        },
        {
          "key": "B",
          "html": "<code>if (value == 1 || value == 2) count += 2;</code>"
        },
        {
          "key": "C",
          "html": "<code>if (value == 1 || value == 2) count += value;</code>"
        },
        {
          "key": "D",
          "html": "<code>if (value == 1 &amp;&amp; value == 2) count += 1;</code>"
        },
        {
          "key": "E",
          "html": "<code>if (value == 1 &amp;&amp; value == 2) count += value;</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "If-Else Logic"
      ],
      "explanationHtml": "<p>原程式中，如果 <code>value</code> 是 1，<code>count</code> 加 1；如果 <code>value</code> 是 2，<code>count</code> 加 2。這等同於在 <code>value</code> 為 1 或 2 時，直接將 <code>value</code> 的值加到 <code>count</code> 上。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 14,
      "label": "Mock 4 · 第 14 題",
      "promptHtml": "<p>銀行在核准貸款時，若客戶滿足下列任一條件即可核准： - 信用評分 &gt; 640 - 有聯署人 (cosigner) - 信用評分 &gt;= 590 且有抵押品 (collateral)</p>\n<p>下列哪一個方法能正確評估客戶資格？</p>\n<pre><code class=\"language-java\">I. public boolean canGetLoan(int credit, boolean cosigner, boolean coll)\n   {\n       if (credit &gt; 640 || cosigner || (credit &gt;= 590 &amp;&amp; coll))\n           return true;\n       return false;\n   }\n\nII. public boolean canGetLoan(int credit, boolean cosigner, boolean coll)\n    {\n        if (!(credit &gt; 640 || cosigner || (credit &gt;= 590 &amp;&amp; coll)))\n            return false;\n        else\n            return true;\n    }\n\nIII. public boolean canGetLoan(int credit, boolean cosigner, boolean coll)\n     {\n         if (coll &amp;&amp; credit &gt;= 590) return true;\n         if (credit &gt; 640) return true;\n         if (cosigner) return true;\n         return false;\n     }</code></pre>",
      "options": [
        {
          "key": "A",
          "html": "只有 I"
        },
        {
          "key": "B",
          "html": "只有 II"
        },
        {
          "key": "C",
          "html": "只有 III"
        },
        {
          "key": "D",
          "html": "I 和 III"
        },
        {
          "key": "E",
          "html": "I, II 和 III"
        }
      ],
      "answer": "E",
      "topic": [
        "Boolean Expressions"
      ],
      "explanationHtml": "<p>- I 是直接將邏輯條件寫成一個布林運算式。     - II 是使用反向邏輯 (De Morgan's Laws)。     - III 使用多個 <code>if</code> 回傳 <code>true</code>，最後回傳 <code>false</code>，邏輯效果完全一致。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 15,
      "label": "Mock 4 · 第 15 題",
      "promptHtml": "<p>考慮下列方法：</p>\n<pre><code class=\"language-java\">public String mixItUp(String entry1, String entry2)\n{\n    entry2 = entry1;\n    entry1 = entry1 + entry2;\n    String entry3 = entry1 + entry2;\n    return entry3;\n}</code></pre>\n<p>呼叫 <code>mixItUp(\"ap\", \"cs\")</code> 會回傳什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>\"apap\"</code>"
        },
        {
          "key": "B",
          "html": "<code>\"apcsap\"</code>"
        },
        {
          "key": "C",
          "html": "<code>\"apapap\"</code>"
        },
        {
          "key": "D",
          "html": "<code>\"apcscs\"</code>"
        },
        {
          "key": "E",
          "html": "<code>\"APAPAPAP\"</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "String Assignment"
      ],
      "explanationHtml": "<p>1. <code>entry2 = entry1;</code> -&gt; <code>entry2</code> 變為 \"ap\"     2. <code>entry1 = entry1 + entry2;</code> -&gt; <code>entry1</code> 變為 \"ap\" + \"ap\" = \"apap\"     3. <code>entry3 = entry1 + entry2;</code> -&gt; <code>entry3</code> 變為 \"apap\" + \"ap\" = \"apapap\"     回傳 \"apapap\"。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 16,
      "label": "Mock 4 · 第 16 題",
      "promptHtml": "<p>假設 <code>planets</code> 是一個已正確初始化、包含行星名稱的陣列。哪一個程式片段能將 <code>planets</code> 的元素反轉？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>for (int index = planets.length / 2; index &gt;= 0; index--) { ... }</code>"
        },
        {
          "key": "B",
          "html": "<code>int index = planets.length / 2; while (index &gt;= 0) { ... index--; }</code>"
        },
        {
          "key": "C",
          "html": "<code>String[] newPlanets = new String[planets.length]; for (int i = planets.length - 1; i &gt;= 0; i--) { newPlanets[i] = planets[i]; } planets = newPlanets;</code>"
        },
        {
          "key": "D",
          "html": "<code>for (int index = 0; index &lt; planets.length; index++) { String temp = planets[index]; planets[index] = planets[planets.length - 1 - index]; planets[planets.length - 1 - index] = temp; }</code>"
        },
        {
          "key": "E",
          "html": "<code>for (int index = 0; index &lt; planets.length / 2; index++) { String temp = planets[index]; planets[index] = planets[planets.length - 1 - index]; planets[planets.length - 1 - index] = temp; }</code>"
        }
      ],
      "answer": "E",
      "topic": [
        "Array Algorithms (Reverse)"
      ],
      "explanationHtml": "<p>反轉陣列需要將 <code>i</code> 與 <code>length - 1 - i</code> 交換。關鍵是只需要遍歷到陣列的一半 (<code>length / 2</code>)。如果遍歷全程，會交換兩次導致陣列恢復原狀。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 17,
      "label": "Mock 4 · 第 17 題",
      "promptHtml": "<p>考慮下列程式片段：</p>\n<pre><code class=\"language-java\">for (int i = start; i &lt;= stop; i++)\n    System.out.println(\"AP Computer Science A Rocks!!!\");</code></pre>\n<p>字串會印出幾次？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>stop - start - 1</code>"
        },
        {
          "key": "B",
          "html": "<code>stop - start</code>"
        },
        {
          "key": "C",
          "html": "<code>stop - start + 1</code>"
        },
        {
          "key": "D",
          "html": "<code>stop - 1</code>"
        },
        {
          "key": "E",
          "html": "<code>stop</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "Loop Iteration Counting"
      ],
      "explanationHtml": "<p>迴圈從 <code>start</code> 開始到 <code>stop</code> (包含等於)，次數計算公式為 <code>(包含的結束值 - 起始值) + 1</code>，即 <code>stop - start + 1</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 18,
      "label": "Mock 4 · 第 18 題",
      "promptHtml": "<p>考慮下列程式碼片段：</p>\n<pre><code class=\"language-java\">int num = (int) (Math.random() * 30 + 20);\nnum += 5;\nnum = num / 5;\nSystem.out.print(num);</code></pre>\n<p>可能印出的值為何？</p>",
      "options": [
        {
          "key": "A",
          "html": "4 到 10 之間的任何實數 (不含 10)"
        },
        {
          "key": "B",
          "html": "5 到 10 之間的任何整數 (包含 5 與 10)"
        },
        {
          "key": "C",
          "html": "20 到 49 之間的任何整數 (包含 20 與 49)"
        },
        {
          "key": "D",
          "html": "25 到 54 之間的任何整數 (包含 25 與 54)"
        },
        {
          "key": "E",
          "html": "30 到 50 之間的任何實數 (包含 30 與 50)"
        }
      ],
      "answer": "B",
      "topic": [
        "Math.random()"
      ],
      "explanationHtml": "<p>1. <code>Math.random() * 30</code> 產生 [0, 30) 的隨機數。     2. <code>+ 20</code> 產生 [20, 50) 的隨機數。     3. <code>(int)</code> 強制轉型後為 20 到 49 的整數。     4. <code>num += 5</code> 後範圍變為 25 到 54。     5. <code>num / 5</code> 是整數除法，25/5=5, 54/5=10。結果範圍是 5 到 10 之間的整數。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 19,
      "label": "Mock 4 · 第 19 題",
      "promptHtml": "<p>考慮下列程式碼片段：</p>\n<pre><code class=\"language-java\">String word = \"computer\";\nArrayList&lt;String&gt; words = new ArrayList&lt;String&gt;();\nfor (int k = 0; k &lt; word.length(); k++)\n{\n    words.add(word.substring(k));\n    k++;\n}\nSystem.out.println(words);</code></pre>\n<p>執行後會輸出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>[computer, omputer, mputer, puter, uter, ter, er, r]</code>"
        },
        {
          "key": "B",
          "html": "<code>[computer, mputer, uter, er]</code>"
        },
        {
          "key": "C",
          "html": "<code>[computer, comput, comp, co]</code>"
        },
        {
          "key": "D",
          "html": "<code>[computer, computer, computer, computer]</code>"
        },
        {
          "key": "E",
          "html": "<code>[c, m, u, e]</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "ArrayList & Modulo"
      ],
      "explanationHtml": "<p>- <code>k=0</code>: <code>words.add(substring(0))</code> -&gt; \"[computer]\", <code>k++</code> (k=1), 迴圈結束 <code>k++</code> (k=2)     - <code>k=2</code>: <code>words.add(substring(2))</code> -&gt; \"[computer, mputer]\", <code>k++</code> (k=3), 迴圈結束 <code>k++</code> (k=4)     - 以此類推，每次挑選偶數索引位置開始的子字串。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 20,
      "label": "Mock 4 · 第 20 題",
      "promptHtml": "<p>考慮下列未完成的方法：</p>\n<pre><code class=\"language-java\">public boolean validation(int x, int y)\n{\n    /* missing code */\n}</code></pre>\n<p>結果表如下： x=5, y=5 -&gt; true x=10, y=10 -&gt; true x=1, y=2 -&gt; false x=4, y=5 -&gt; false</p>\n<p>哪一段程式碼可以產生上述結果？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>return x &gt; y;</code>"
        },
        {
          "key": "B",
          "html": "<code>return (x + y) &gt; 1;</code>"
        },
        {
          "key": "C",
          "html": "<code>return (x + y) % 2 == 0;</code>"
        },
        {
          "key": "D",
          "html": "<code>return (x == y);</code>"
        },
        {
          "key": "E",
          "html": "<code>return (x + y) % 2 &gt; (y + y) % 2;</code>"
        }
      ],
      "answer": "D",
      "topic": [
        "Logic Design"
      ],
      "explanationHtml": "<p>觀察測資：當 x 等於 y 時回傳 true，不等時回傳 false。這是典型的相等判別 <code>x == y</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 21,
      "label": "Mock 4 · 第 21 題",
      "promptHtml": "<p>考慮下列方法，旨在移除 <code>words</code> 中長度小於 6 的字串：</p>\n<pre><code class=\"language-java\">public void letterCountCheck(ArrayList&lt;String&gt; words)\n{\n    int numWord = 0;\n    while (numWord &lt; words.size())\n    {\n        if (words.get(numWord).length() &lt; 6)\n        {\n            words.remove(numWord);\n        }\n        else\n        {\n            numWord++;\n        }\n    }\n}</code></pre>\n<p>下列哪一項關於該方法的敘述是正確的？</p>",
      "options": [
        {
          "key": "A",
          "html": "方法能正常運作。"
        },
        {
          "key": "B",
          "html": "<code>while</code> 條件應改為 <code>numWord &lt;= words.size()</code>。"
        },
        {
          "key": "C",
          "html": "應該在 <code>remove</code> 之後加上 <code>numWord++</code>，即使在 <code>if</code> 區塊中。"
        },
        {
          "key": "D",
          "html": "<code>words.get(numWord)</code> 會導致 <code>NullPointerException</code>。"
        },
        {
          "key": "E",
          "html": "此方法不需要 <code>else</code> 區塊。"
        }
      ],
      "answer": "A",
      "topic": [
        "ArrayList Manipulation"
      ],
      "explanationHtml": "<p>此方法正確處理了 <code>remove</code> 時的索引偏移。只有在「沒有移除」時才遞增 <code>numWord</code>，確保被移除位置的新元素（原後方元素移過來的）能夠被下一次檢查。這能避免漏掉連續滿足條件的元素。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 22,
      "label": "Mock 4 · 第 22 題",
      "promptHtml": "<p>考慮下列遞迴方法：</p>\n<pre><code class=\"language-java\">public void wackyOutput(String wacky)\n{\n    if (wacky.length() &lt; 1)\n        return;\n    wacky = wacky.substring(1, wacky.length());\n    wackyOutput(wacky);\n    System.out.print(wacky);\n}</code></pre>\n<p>呼叫 <code>wackyOutput(\"APCS\")</code> 會輸出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>PCS</code>"
        },
        {
          "key": "B",
          "html": "<code>SCPA</code>"
        },
        {
          "key": "C",
          "html": "<code>SCSPCS</code>"
        },
        {
          "key": "D",
          "html": "<code>PCSCS S</code>"
        },
        {
          "key": "E",
          "html": "<code>SCSPCSAPCS</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "Recursion"
      ],
      "explanationHtml": "<p>- <code>wO(\"APCS\")</code> -&gt; wacky=\"PCS\", 呼叫 <code>wO(\"PCS\")</code>, 印 \"PCS\"     - <code>wO(\"PCS\")</code> -&gt; wacky=\"CS\", 呼叫 <code>wO(\"CS\")</code>, 印 \"CS\"     - <code>wO(\"CS\")</code> -&gt; wacky=\"S\", 呼叫 <code>wO(\"S\")</code>, 印 \"S\"     - <code>wO(\"S\")</code> -&gt; wacky=\"\", 呼叫 <code>wO(\"\")</code>, 印 \"\"     - 遞迴返回順序印出：<code>\"\"</code> + <code>\"S\"</code> + <code>\"CS\"</code> + <code>\"PCS\"</code>，最終合併輸出為 <code>SCSPCS</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 23,
      "label": "Mock 4 · 第 23 題",
      "promptHtml": "<p>考慮下列方法：</p>\n<pre><code class=\"language-java\">public String calculate(int num1, int num2)\n{\n    if (num1 &gt;= 0 &amp;&amp; num2 &gt;= 0)\n        return \"Numbers are valid\";\n    return \"Numbers are not valid\";\n}</code></pre>\n<p>下列哪一個方法會產生與 <code>calculate</code> 完全相同的結果？</p>\n<pre><code class=\"language-java\">I. public String calculate1(int num1, int num2)\n   {\n       if (!(num1 &lt; 0 || num2 &lt; 0))\n           return \"Numbers are valid\";\n       else\n           return \"Numbers are not valid\";\n   }\n\nII. public String calculate2(int num1, int num2)\n    {\n        if (num1 &lt; 0) return \"Numbers are not valid\";\n        if (num2 &lt; 0) return \"Numbers are not valid\";\n        else return \"Numbers are valid\";\n    }\n\nIII. public String calculate3(int num1, int num2)\n     {\n         if (num1 + num2 &lt; 0) return \"Numbers are not valid\";\n         return \"Numbers are valid\";\n     }</code></pre>",
      "options": [
        {
          "key": "A",
          "html": "只有 I"
        },
        {
          "key": "B",
          "html": "只有 II"
        },
        {
          "key": "C",
          "html": "只有 III"
        },
        {
          "key": "D",
          "html": "I 和 II"
        },
        {
          "key": "E",
          "html": "I, II 和 III"
        }
      ],
      "answer": "D",
      "topic": [
        "Boolean Equivalence"
      ],
      "explanationHtml": "<p>- 原方法：兩個都非負才有效。     - I: <code>!(num1 &lt; 0 || num2 &lt; 0)</code> 根據德摩根定律等同於 <code>(num1 &gt;= 0 &amp;&amp; num2 &gt;= 0)</code>。     - II: 分開檢查負數，任一為負就無效，否則有效。正確。     - III: 錯誤。例如 <code>num1=5, num2=-10</code>，總和為負，但並不能涵蓋所有單一變數為負的情況（例如 10, -5 正確答案應為無效，但此處判斷有效）。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 24,
      "label": "Mock 4 · 第 24 題",
      "promptHtml": "<p>考慮下列類別宣告：</p>\n<pre><code class=\"language-java\">public class TestClass\n{\n    private double value;\n    public TestClass(double value)\n    {\n        this.value = value;\n    }\n    public void addValue(double add)\n    {\n        value += add;\n    }\n    public void reduceValue(double reduce)\n    {\n        value -= reduce;\n    }\n    public double getValue()\n    {\n        return value;\n    }\n}</code></pre>\n<p>執行下段程式碼： <code>TestClass t = new TestClass(10.0);</code> <code>t.addValue(5.0);</code> <code>t.reduceValue(2.0);</code> <code>System.out.println(t.getValue());</code></p>\n<p>會輸出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "10.0"
        },
        {
          "key": "B",
          "html": "15.0"
        },
        {
          "key": "C",
          "html": "13.0"
        },
        {
          "key": "D",
          "html": "8.0"
        },
        {
          "key": "E",
          "html": "編譯錯誤"
        }
      ],
      "answer": "C",
      "topic": [
        "Instance Variables"
      ],
      "explanationHtml": "<p><code>10.0 (初始)</code> + <code>5.0 (add)</code> - <code>2.0 (reduce)</code> = <code>13.0</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 25,
      "label": "Mock 4 · 第 25 題",
      "promptHtml": "<p>下列關於 <code>ArrayList</code> 與 <code>Array</code> 的比較何者正確？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>ArrayList</code> 只能儲存物件，不能儲存基本型別 (primitive types)。"
        },
        {
          "key": "B",
          "html": "<code>Array</code> 的長度在建立後可以動態改變。"
        },
        {
          "key": "C",
          "html": "<code>ArrayList</code> 使用 <code>[]</code> 來存取元素。"
        },
        {
          "key": "D",
          "html": "<code>Array</code> 具有 <code>size()</code> 方法來取得長度。"
        },
        {
          "key": "E",
          "html": "兩者都支援自動裝箱 (Autoboxing)。"
        }
      ],
      "answer": "A",
      "topic": [
        "ArrayList vs Array"
      ],
      "explanationHtml": "<p>陣列可以存基本型別（int, double），但 <code>ArrayList</code> 只能儲存物件型別。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 26,
      "label": "Mock 4 · 第 26 題",
      "promptHtml": "<p>考慮下段程式碼：</p>\n<pre><code class=\"language-java\">int[] nums = {1, 2, 3, 4, 5};\nfor (int i = 0; i &lt; nums.length - 1; i++)\n{\n    nums[i] = nums[i + 1];\n}</code></pre>\n<p>執行後 <code>nums</code> 的內容為何？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>{1, 2, 3, 4, 5}</code>"
        },
        {
          "key": "B",
          "html": "<code>{2, 3, 4, 5, 5}</code>"
        },
        {
          "key": "C",
          "html": "<code>{2, 3, 4, 5, 1}</code>"
        },
        {
          "key": "D",
          "html": "<code>{1, 1, 2, 3, 4}</code>"
        },
        {
          "key": "E",
          "html": "<code>{2, 2, 3, 4, 5}</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "Array Shifts"
      ],
      "explanationHtml": "<p>迴圈將每個元素後方的值往前移。<code>nums[0]=nums[1]</code>(2), <code>nums[1]=nums[2]</code>(3)... 直到最後一個元素 <code>nums[4]</code> 沒有被迴圈改動到，保持原值 5。故結果為 <code>{2, 3, 4, 5, 5}</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 27,
      "label": "Mock 4 · 第 27 題",
      "promptHtml": "<p>在 Java 中，下列對於繼承 (Inheritance) 的敘述何者正確？</p>",
      "options": [
        {
          "key": "A",
          "html": "子類別可以繼承父類別的所有 <code>private</code> 變數且直接存取。"
        },
        {
          "key": "B",
          "html": "一個類別可以同時繼承多個父類別。"
        },
        {
          "key": "C",
          "html": "子類別可以使用 <code>super</code> 關鍵字呼叫父類別的建構子。"
        },
        {
          "key": "D",
          "html": "父類別可以存取子類別中新定義的方法。"
        },
        {
          "key": "E",
          "html": "所有的類別預設都繼承自 <code>String</code> 類別。"
        }
      ],
      "answer": "C",
      "topic": [
        "Inheritance"
      ],
      "explanationHtml": "<p>子類別不能直接存取父類別的 <code>private</code> 變數。Java 僅支援單一繼承。<code>super</code> 是呼叫父類別建構子的唯一方式。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 28,
      "label": "Mock 4 · 第 28 題",
      "promptHtml": "<p>考慮下段程式碼：</p>\n<pre><code class=\"language-java\">String s = \"Hello World\";\nString res = s.substring(6).toUpperCase();</code></pre>\n<p><code>res</code> 的值為何？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>HELLO</code>"
        },
        {
          "key": "B",
          "html": "<code>WORLD</code>"
        },
        {
          "key": "C",
          "html": "<code>HELLO WORLD</code>"
        },
        {
          "key": "D",
          "html": "<code>hELLO wORLD</code>"
        },
        {
          "key": "E",
          "html": "<code>O WORLD</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "Method Chaining"
      ],
      "explanationHtml": "<p><code>s.substring(6)</code> 從索引 6 開始（包含 'W'）截取到最後，得到 \"World\"。接著 <code>toUpperCase()</code> 轉換為大寫。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 29,
      "label": "Mock 4 · 第 29 題",
      "promptHtml": "<p>題目 29-30 參考以下類別：</p>\n<pre><code class=\"language-java\">public class Counter\n{\n    private static int count = 0;\n    public Counter()\n    {\n        count++;\n    }\n    public static int getCount()\n    {\n        return count;\n    }\n}</code></pre>\n<p>執行下列程式碼： <code>Counter c1 = new Counter();</code> <code>Counter c2 = new Counter();</code> <code>System.out.println(Counter.getCount());</code></p>\n<p>輸出結果為何？</p>",
      "options": [
        {
          "key": "A",
          "html": "0"
        },
        {
          "key": "B",
          "html": "1"
        },
        {
          "key": "C",
          "html": "2"
        },
        {
          "key": "D",
          "html": "每個物件都有獨立的 count。"
        },
        {
          "key": "E",
          "html": "編譯錯誤"
        }
      ],
      "answer": "C",
      "topic": [
        "Static Variables"
      ],
      "explanationHtml": "<p><code>static</code> 變數 <code>count</code> 由所有 <code>Counter</code> 物件共享。建立兩個物件會執行兩次 <code>count++</code>，結果為 2。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 30,
      "label": "Mock 4 · 第 30 題",
      "promptHtml": "<p>承上題，若將 <code>static</code> 關鍵字從 <code>count</code> 移除，輸出結果會變為何？</p>",
      "options": [
        {
          "key": "A",
          "html": "0"
        },
        {
          "key": "B",
          "html": "1"
        },
        {
          "key": "C",
          "html": "2"
        },
        {
          "key": "D",
          "html": "程式將無法編譯，因為 <code>getCount</code> 是 <code>static</code> 的。"
        },
        {
          "key": "E",
          "html": "執行時拋出例外。"
        }
      ],
      "answer": "D",
      "topic": [
        "Static Methods"
      ],
      "explanationHtml": "<p>靜態方法 (Static Method) 不能直接存取非靜態（實例）變數。如果變數 <code>count</code> 不是 static，<code>getCount()</code> 卻是 static，程式會發生編譯錯誤。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 31,
      "label": "Mock 4 · 第 31 題",
      "promptHtml": "<p>考慮下段程式碼：</p>\n<pre><code class=\"language-java\">int[][] data = { {1, 2}, {3, 4, 5}, {6} };\nSystem.out.println(data[1].length);</code></pre>\n<p>輸出結果為何？</p>",
      "options": [
        {
          "key": "A",
          "html": "1"
        },
        {
          "key": "B",
          "html": "2"
        },
        {
          "key": "C",
          "html": "3"
        },
        {
          "key": "D",
          "html": "6"
        },
        {
          "key": "E",
          "html": "<code>ArrayIndexOutOfBoundsException</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "2D Arrays"
      ],
      "explanationHtml": "<p>二維陣列是由陣列組成的陣列。<code>data[1]</code> 指向 <code>{3, 4, 5}</code> 這個長度為 3 的陣列。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 32,
      "label": "Mock 4 · 第 32 題",
      "promptHtml": "<p>下列哪一個關鍵字用來建立一個不能被繼承的類別？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>static</code>"
        },
        {
          "key": "B",
          "html": "<code>final</code>"
        },
        {
          "key": "C",
          "html": "<code>private</code>"
        },
        {
          "key": "D",
          "html": "<code>abstract</code>"
        },
        {
          "key": "E",
          "html": "<code>void</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "final Keyword"
      ],
      "explanationHtml": "<p><code>final class</code> 禁止被繼承，<code>final method</code> 禁止被覆寫 (override)。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 33,
      "label": "Mock 4 · 第 33 題",
      "promptHtml": "<p>考慮下段程式碼：</p>\n<pre><code class=\"language-java\">int a = 10;\nint b = 3;\ndouble c = a / b;</code></pre>\n<p><code>c</code> 的值為何？</p>",
      "options": [
        {
          "key": "A",
          "html": "3.0"
        },
        {
          "key": "B",
          "html": "3.3333333333333335"
        },
        {
          "key": "C",
          "html": "3"
        },
        {
          "key": "D",
          "html": "3.33"
        },
        {
          "key": "E",
          "html": "0.3"
        }
      ],
      "answer": "A",
      "topic": [
        "Integer Division & Casting"
      ],
      "explanationHtml": "<p><code>a / b</code> (10 / 3) 發生在整數運算中，結果為 3。其後將 3 賦值給 <code>double</code> 變數 <code>c</code>，自動轉型為 3.0。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 34,
      "label": "Mock 4 · 第 34 題",
      "promptHtml": "<p>下列關於介面 (Interface) 的敘述何者錯誤？</p>",
      "options": [
        {
          "key": "A",
          "html": "介面中的方法預設通常是 <code>public abstract</code> 的。"
        },
        {
          "key": "B",
          "html": "類別可以實作 (implement) 多個介面。"
        },
        {
          "key": "C",
          "html": "介面可以包含實例變數 (instance variables)。"
        },
        {
          "key": "D",
          "html": "介面不能被實例化 (instantiated)。"
        },
        {
          "key": "E",
          "html": "介面可以用來定義一組共同的行為。"
        }
      ],
      "answer": "C",
      "topic": [
        "Interfaces"
      ],
      "explanationHtml": "<p>介面不能包含實例變數 (instance variables)，只能包含 <code>static final</code> 的常數。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 35,
      "label": "Mock 4 · 第 35 題",
      "promptHtml": "<p>假設 <code>names</code> 是一個字串陣列。下列哪一段程式碼能正確隨機選取陣列中的一個元素？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>String student = names[(int) (Math.random() * names.length)];</code>"
        },
        {
          "key": "B",
          "html": "<code>String student = names[Math.random() * names.length];</code>"
        },
        {
          "key": "C",
          "html": "<code>String student = names[(int) Math.random() * names.length];</code>"
        },
        {
          "key": "D",
          "html": "<code>String student = names[Math.random(names.length)];</code>"
        },
        {
          "key": "E",
          "html": "<code>String student = names[(int) (Math.random() * (names.length + 1))];</code>"
        }
      ],
      "answer": "A",
      "topic": [
        "Math.random() Indexing"
      ],
      "explanationHtml": "<p>正確公式為 <code>(int)(Math.random() * length)</code>。這會產生 0 到 <code>length-1</code> 之間的隨機整數索引。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 36,
      "label": "Mock 4 · 第 36 題",
      "promptHtml": "<p>已知：<code>int a = 7, b = 15, c = -6;</code> 下列哪一個布林運算式的結果為 <code>true</code>？</p>\n<p>- (I) <code>(a &lt; b) || (b &lt; c)</code> - (II) <code>!(a &lt; b) &amp;&amp; (a &lt; c)</code> - (III) <code>(a == b) || !(b == c)</code></p>",
      "options": [
        {
          "key": "A",
          "html": "只有 I"
        },
        {
          "key": "B",
          "html": "只有 II"
        },
        {
          "key": "C",
          "html": "只有 III"
        },
        {
          "key": "D",
          "html": "I 和 III"
        },
        {
          "key": "E",
          "html": "I, II 和 III"
        }
      ],
      "answer": "D",
      "topic": [
        "Complex Boolean Logic"
      ],
      "explanationHtml": "<p>- I: <code>(7 &lt; 15) || (15 &lt; -6)</code> -&gt; <code>true || false</code> -&gt; <code>true</code>     - II: <code>!(7 &lt; 15) &amp;&amp; (7 &lt; -6)</code> -&gt; <code>false &amp;&amp; false</code> -&gt; <code>false</code>     - III: <code>(7 == 15) || !(15 == -6)</code> -&gt; <code>false || !false</code> -&gt; <code>true</code>     故 I 與 III 為真。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 37,
      "label": "Mock 4 · 第 37 題",
      "promptHtml": "<p>題目 37-38 參考以下類別與宣告：</p>\n<pre><code class=\"language-java\">public class Coordinates\n{\n    private int x, y;\n    public Coordinates(int myX, int myY)\n    {\n        x = myX;\n        y = myY;\n    }\n    public void setX(int myX) { x = myX; }\n    public int getX() { return x; }\n    public void setY(int myY) { y = myY; }\n    public int getY() { return y; }\n}\n\nCoordinates c1 = new Coordinates(0, 10);\nCoordinates c2 = new Coordinates(20, 30);\nCoordinates c3 = c1;\nc3.setX(c2.getY());\nc3 = c2;\nc3.setY(c2.getX());\nc2.setX(c1.getX());</code></pre>\n<p>呼叫 <code>c1.getX()</code> 會回傳什麼值？</p>",
      "options": [
        {
          "key": "A",
          "html": "0"
        },
        {
          "key": "B",
          "html": "10"
        },
        {
          "key": "C",
          "html": "20"
        },
        {
          "key": "D",
          "html": "30"
        },
        {
          "key": "E",
          "html": "參考遺失"
        }
      ],
      "answer": "D",
      "topic": [
        "Object References"
      ],
      "explanationHtml": "<p>1. <code>c1=(0,10)</code>, <code>c2=(20,30)</code>, <code>c3</code> 指向 <code>c1</code> 的記憶體位置。     2. <code>c3.setX(c2.getY())</code>: 透過 <code>c3</code> 修改了 <code>c1.x</code> = 30。此時 <code>c1=(30,10)</code>。     3. <code>c3 = c2</code>: <code>c3</code> 現在改指向 <code>c2</code>。     4. <code>c3.setY(c2.getX())</code>: 修改 <code>c2.y</code> = <code>c2.x</code>(20)。此時 <code>c2=(20,20)</code>。     5. <code>c2.setX(c1.getX())</code>: 修改 <code>c2.x</code> = <code>c1.x</code>(30)。此時 <code>c2=(30,20)</code>。     最終 <code>c1.getX()</code> 回傳 30。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 38,
      "label": "Mock 4 · 第 38 題",
      "promptHtml": "<p>呼叫 <code>c2.getY()</code> 會回傳什麼值？</p>",
      "options": [
        {
          "key": "A",
          "html": "0"
        },
        {
          "key": "B",
          "html": "10"
        },
        {
          "key": "C",
          "html": "20"
        },
        {
          "key": "D",
          "html": "30"
        },
        {
          "key": "E",
          "html": "以上皆非"
        }
      ],
      "answer": "C",
      "topic": [
        "Object References"
      ],
      "explanationHtml": "<p>承上題追蹤，步驟 4 結尾 <code>c2.y</code> 被設為 20。步驟 5 僅修改 <code>c2.x</code>。因此 <code>c2.getY()</code> 回傳 20。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 39,
      "label": "Mock 4 · 第 39 題",
      "promptHtml": "<p>題目 39-40 參考以下類別：</p>\n<pre><code class=\"language-java\">public class Building\n{\n    private int sqFeet;\n    private int numRooms;\n    public Building(int ft, int rms)\n    {\n        sqFeet = ft;\n        numRooms = rms;\n    }\n    public int getSqFeet() { return sqFeet; }\n    public String getSize()\n    {\n        return numRooms + \" rooms and \" + sqFeet + \" square feet\";\n    }\n}\n\npublic class House extends Building\n{\n    private int numBedRooms;\n    public House(int ft, int rms, int bedrms)\n    {\n        super(ft, rms);\n        numBedRooms = bedrms;\n    }\n    public String getSize()\n    {\n        return super.getSqFeet() + \" square feet and \" + numBedRooms + \" bedrooms.\";\n    }\n}</code></pre>\n<p>假設 <code>ArrayList&lt;Building&gt; list</code> 已被填充且包含多個 <code>Building</code> 或 <code>House</code> 物件。下列哪段程式碼能正確印出每個建築的平方英尺？</p>\n<pre><code class=\"language-java\">I.   for (int i = 0; i &lt; list.size(); i++)\n         System.out.println(list.get(i).getSqFeet());\nII.  for (Building b : list)\n         System.out.println(b.getSqFeet());</code></pre>",
      "options": [
        {
          "key": "A",
          "html": "只有 I"
        },
        {
          "key": "B",
          "html": "只有 II"
        },
        {
          "key": "C",
          "html": "I 和 II 均正確"
        },
        {
          "key": "D",
          "html": "兩者均錯誤"
        },
        {
          "key": "E",
          "html": "必須先轉型為 House 才能呼叫 getSqFeet()"
        }
      ],
      "answer": "C",
      "topic": [
        "Polymorphism"
      ],
      "explanationHtml": "<p>只要是 <code>Building</code> 或其子類別 <code>House</code> 的物件，都繼承了 <code>getSqFeet()</code> 方法。使用增強型 for 迴圈或普通 for 迴圈透過 <code>Building</code> 引用呼叫該方法皆合法。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 40,
      "label": "Mock 4 · 第 40 題",
      "promptHtml": "<p>考慮下列程式碼片段：</p>\n<pre><code class=\"language-java\">Building b1 = new Building(2000, 3);\nBuilding b2 = new House(2500, 8, 4);\nBuilding b3 = b2;\n\nfor (Building b : new Building[]{b1, b2, b3})\n    System.out.println(b.getSize());</code></pre>\n<p>最後一行的輸出結果為何？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>3 rooms and 2000 square feet</code> 換行 <code>8 rooms and 2500 square feet</code> 換行 <code>8 rooms and 2500 square feet</code>"
        },
        {
          "key": "B",
          "html": "<code>3 rooms and 2000 square feet</code> 換行 <code>2500 square feet and 4 bedrooms.</code> 換行 <code>2500 square feet and 4 bedrooms.</code>"
        },
        {
          "key": "C",
          "html": "<code>2000 square feet and 3 bedrooms.</code> 換行 <code>2500 square feet and 4 bedrooms.</code> 換行 <code>2500 square feet and 4 bedrooms.</code>"
        },
        {
          "key": "D",
          "html": "<code>3 rooms and 2000 square feet</code> 換行 <code>2500 square feet and 4 bedrooms.</code> 換行 <code>3 rooms and 2000 square feet</code>"
        },
        {
          "key": "E",
          "html": "編譯錯誤，因為 <code>House</code> 的 <code>getSize</code> 覆寫了父類別。"
        }
      ],
      "answer": "B",
      "topic": [
        "Dynamic Dispatch (Polymorphism)"
      ],
      "explanationHtml": "<p>雖然變數型別都是 <code>Building</code>，但 <code>getSize()</code> 是實體方法，會執行記憶體中「真實物件」的方法。     - <code>b1</code> 是 <code>Building</code> 物件，執行 <code>Building.getSize()</code> -&gt; \"3 rooms and 2000 square feet\"     - <code>b2</code> 與 <code>b3</code> 都是指向 <code>House</code> 物件，執行 <code>House.getSize()</code> -&gt; \"2500 square feet and 4 bedrooms.\"</p>"
    }
  ],
  "sectionB": [
    {
      "type": "free-response",
      "number": 1,
      "label": "Mock 4 · Section II 第 1 題",
      "promptHtml": "<p>十七世紀時，Location Numerals 被發明為一種新的數字表示方式。Location Numerals 與今日使用的二進位系統相似，不同之處在於 Location Numerals 使用英文字母依序表示 2 的次方，從 <code>A = 2^0</code> 一直到 <code>Z = 2^25</code>。</p>\n<p>要將一個十進位數字表示為 Location Numeral，會先將該數字拆成 2 的次方和，再將每個 2 的次方換成對應的字母。</p>\n<pre><code class=\"language-text\">A = 2^0    B = 2^1    C = 2^2    D = 2^3    E = 2^4    ...依此類推</code></pre>\n<p>以十進位數字 <code>19</code> 為例：</p>\n<ul><li><code>19</code> 可以表示為 <code>16 + 2 + 1 = 2^4 + 2^1 + 2^0</code>。</li><li>對應的字母為 <code>E</code>、<code>B</code>、<code>A</code>，因此 Location Numeral 表示法為 <code>EBA</code>。</li></ul>\n<p>更多範例如下：</p>\n<table><thead><tr><th>十進位</th><th>2 的次方和</th><th>Location Numeral</th></tr></thead><tbody><tr><td><code>7</code></td><td><code>4 + 2 + 1 = 2^2 + 2^1 + 2^0</code></td><td><code>CBA</code></td></tr><tr><td><code>17</code></td><td><code>16 + 1 = 2^4 + 2^0</code></td><td><code>EA</code></td></tr><tr><td><code>12</code></td><td><code>8 + 4 = 2^3 + 2^2</code></td><td><code>DC</code></td></tr></tbody></table>\n<p><code>LocationNumeral</code> 類別的部分實作如下：</p>\n<pre><code class=\"language-java\">public class LocationNumeral\n{\n    private String alphabet = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\";\n\n    /**\n     * Returns the decimal value of a single LN letter.\n     *\n     * @param letter String containing a single LN letter\n     * @return the decimal value of that letter\n     * Precondition: the parameter contains a single uppercase letter\n     */\n    public int getLetterValue(String letter)\n    { /* to be implemented in part (a) */ }\n\n    /**\n     * Returns the decimal value of a Location Numeral.\n     *\n     * @param numeral String representing a Location Numeral\n     * @return the decimal value of the Location Numeral.\n     * Precondition: The characters in the parameter are uppercase letters A-Z only.\n     */\n    public int getDecimalValue(String numeral)\n    { /* to be implemented in part (b) */ }\n\n    /**\n     * Builds a Location Numeral.\n     *\n     * @param value int representing the LN value\n     * @return String which represents the LN\n     * Precondition: 2^0 &lt;= value &lt; 2^26\n     * Postcondition: The letters in the returned String are in descending alphabetical order\n     */\n    public String buildLocationNumeral(int value)\n    { /* to be implemented in part (c) */ }\n\n    /* Additional instance variables, constructors, and methods not shown */\n}</code></pre>\n<h4>(a)</h4>\n<p>撰寫方法 <code>getLetterValue</code>，回傳單一 LN 字母的數值。</p>\n<p>每個 LN 字母的值等於 <code>2</code> 的某次方，該次方由該字母在 <code>alphabet</code> 字串中的位置決定。例如傳入字母 <code>\"E\"</code> 時，方法應回傳 <code>16</code>，也就是 <code>2^4</code>。</p>\n<p>完成方法 <code>getLetterValue</code>。</p>\n<pre><code class=\"language-java\">/**\n * Returns the decimal value of a single LN letter.\n *\n * @param letter String containing a single LN letter\n * @return the decimal value of that letter\n * Precondition: the parameter contains a single uppercase letter\n */\npublic int getLetterValue(String letter)</code></pre>\n<h4>(b)</h4>\n<p>撰寫方法 <code>getDecimalValue</code>，此方法接收一個 Location Numeral 字串並回傳其十進位數值。</p>\n<p>例如傳入字串 <code>\"ECA\"</code> 時，方法會加總 <code>E</code>、<code>C</code>、<code>A</code> 的十進位值並回傳結果，也就是 <code>16 + 4 + 1 = 21</code>。</p>\n<p>可假設 <code>getLetterValue</code> 已能正確運作，無論你在第 (a) 小題中的實作為何。</p>\n<p>完成方法 <code>getDecimalValue</code>。</p>\n<pre><code class=\"language-java\">/**\n * Returns the decimal value of a Location Numeral.\n *\n * @param numeral String representing a Location Numeral\n * @return the decimal value of the Location Numeral.\n * Precondition: The characters in the parameter are uppercase letters A-Z only.\n */\npublic int getDecimalValue(String numeral)</code></pre>\n<h4>(c)</h4>\n<p>撰寫方法 <code>buildLocationNumeral</code>，此方法接收一個十進位整數值，並回傳該數值的 Location Numeral 表示法。</p>\n<p>例如傳入值 <code>43</code> 時，方法應回傳字串 <code>\"FDBA\"</code>，代表 <code>32 + 8 + 2 + 1</code>。</p>\n<p>完成方法 <code>buildLocationNumeral</code>。</p>\n<pre><code class=\"language-java\">/**\n * Builds a Location Numeral.\n *\n * @param value int representing the LN value\n * @return String which represents the LN\n * Precondition: 2^0 &lt;= value &lt; 2^26\n * Postcondition: The letters in the returned String are in descending alphabetical order\n */\npublic String buildLocationNumeral(int value)</code></pre>",
      "topic": [
        "AP Computer Science A / Java：字串索引與 `substring`",
        "AP Computer Science A / Java：迴圈、累加與二進位權重",
        "AP Computer Science A / Java：貪婪法建構表示式"
      ],
      "explanationHtml": "<h4>解題核心</h4><ul><li><code>alphabet.indexOf(letter)</code> 可取得字母在英文字母表中的索引，該索引正好是 2 的次方指數。</li><li><code>getDecimalValue</code> 應把 Location Numeral 中的每一個字母逐一轉成十進位值並累加。</li><li><code>buildLocationNumeral</code> 要由最大可用字母往小字母檢查；只要目前值足夠扣除該字母代表的 2 的次方，就把該字母加入答案並扣除其值。</li></ul><h4>步驟說明</h4><ol><li>在 <code>getLetterValue</code> 中，用 <code>alphabet.indexOf(letter)</code> 找出字母位置。</li><li>從 <code>1</code> 開始乘以 <code>2</code>，重複乘 <code>position</code> 次，得到 <code>2^position</code>。</li><li>在 <code>getDecimalValue</code> 中，用迴圈逐一取出 <code>numeral</code> 的單一字母，並呼叫 <code>getLetterValue</code>。</li><li>在 <code>buildLocationNumeral</code> 中，從 <code>alphabet</code> 最後一個字母往前檢查。</li><li>若目前 <code>value</code> 大於或等於該字母代表值，就把字母接到結果字串後方，並從 <code>value</code> 扣除該代表值。</li></ol>",
      "code": "public class LocationNumeral\n{\n    private String alphabet = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\";\n\n    /** 回傳單一 LN 字母對應的十進位值。 */\n    public int getLetterValue(String letter)\n    {\n        // position 是該字母在 alphabet 中的位置，也就是 2 的指數。\n        int position = alphabet.indexOf(letter);\n        int value = 1;\n\n        for (int i = 0; i < position; i++)\n        {\n            value *= 2;\n        }\n\n        return value;\n    }\n\n    /** 回傳整個 Location Numeral 字串的十進位值。 */\n    public int getDecimalValue(String numeral)\n    {\n        // total 用來累加每個 LN 字母的十進位值。\n        int total = 0;\n\n        for (int i = 0; i < numeral.length(); i++)\n        {\n            String letter = numeral.substring(i, i + 1);\n            total += getLetterValue(letter);\n        }\n\n        return total;\n    }\n\n    /** 依遞減字母順序建立 Location Numeral 表示法。 */\n    public String buildLocationNumeral(int value)\n    {\n        // result 保存目前已建立的 LN 字串。\n        String result = \"\";\n\n        for (int i = alphabet.length() - 1; i >= 0; i--)\n        {\n            String letter = alphabet.substring(i, i + 1);\n            int letterValue = getLetterValue(letter);\n\n            if (value >= letterValue)\n            {\n                result += letter;\n                value -= letterValue;\n            }\n        }\n\n        return result;\n    }\n}",
      "programNoteHtml": "<ul><li>這題的本質是二進位表示法，只是把每個 bit 位置改用英文字母表示。</li><li>第 (c) 小題要求結果字母依遞減字母順序排列，因此從 <code>Z</code> 往 <code>A</code> 掃描最直接。</li><li>由於每個 2 的次方最多使用一次，找到符合的字母後扣掉即可，不需要 <code>while</code> 重複扣同一個字母。</li></ul>"
    },
    {
      "type": "free-response",
      "number": 2,
      "label": "Mock 4 · Section II 第 2 題",
      "promptHtml": "<p>二次函數是二次多項式，可寫成 <code>y = ax^2 + bx + c</code>，其中 <code>a</code>、<code>b</code>、<code>c</code> 為實數且 <code>a != 0</code>。二次函數的 x 截距，也稱為根，可以用二次公式求出：</p>\n<pre><code class=\"language-text\">x = (-b ± sqrt(b^2 - 4ac)) / (2a)</code></pre>\n<p>判別式 <code>b^2 - 4ac</code> 可用來判斷根的型態：</p>\n<ul><li>若判別式大於 <code>0</code>，函數有 <code>2</code> 個實根。</li><li>若判別式等於 <code>0</code>，函數有 <code>1</code> 個實根。</li><li>若判別式小於 <code>0</code>，函數有虛根，也就是 <code>0</code> 個實根。</li></ul>\n<p>範例如下：</p>\n<table><thead><tr><th>函數</th><th>判別式</th><th>實根</th></tr></thead><tbody><tr><td><code>y = 1x^2 - 25</code></td><td><code>100.0</code></td><td><code>5.0, -5.0</code></td></tr><tr><td><code>y = 1.2x^2 + 3.6x + 2.7</code></td><td><code>0.0</code></td><td><code>-1.5</code></td></tr><tr><td><code>y = 2x^2 - 4.1x + 5.2</code></td><td><code>-24.79</code></td><td><code>none</code></td></tr></tbody></table>\n<p>假設下列程式碼片段出現在 <code>Quadratic</code> 以外的某個類別中。這段程式碼示範如何用 <code>Quadratic</code> 類別表示上表中的三個方程式。</p>\n<pre><code class=\"language-java\">double discrim, root1, root2;\n\nQuadratic q1 = new Quadratic(1, 0, -25);\ndiscrim = q1.getDiscriminant();       // discrim is assigned 100.0\nif (discrim &gt; 0)\n{\n    root1 = q1.root1();               // root1 is assigned 5.0\n    root2 = q1.root2();               // root2 is assigned -5.0\n}\nelse if (discrim == 0)\n    root1 = q1.root1();\n\nQuadratic q2 = new Quadratic(1.2, 3.6, 2.7);\ndiscrim = q2.getDiscriminant();       // discrim is assigned 0.0\nif (discrim &gt; 0)\n{\n    root1 = q2.root1();\n    root2 = q2.root2();\n}\nelse if (discrim == 0)\n    root1 = q2.root1();               // root1 is assigned -1.5\n\nQuadratic q3 = new Quadratic(2, -4.1, 5.2);\ndiscrim = q3.getDiscriminant();       // discrim is assigned -24.79\nif (discrim &gt; 0)\n{\n    root1 = q3.root1();\n    root2 = q3.root2();\n}\nelse if (discrim == 0)\n    root1 = q3.root1();</code></pre>\n<p>撰寫 <code>Quadratic</code> 類別。你的實作必須包含：</p>\n<ul><li>一個建構子，依序接收三個 <code>double</code> 參數，分別代表 <code>a</code>、<code>b</code>、<code>c</code>。可假設 <code>a</code> 不為 <code>0</code>。</li><li>方法 <code>getDiscriminant</code>，計算並回傳判別式。</li><li>方法 <code>root1</code> 與 <code>root2</code>，分別計算方程式可能的兩個根。</li></ul>\n<p>你的類別在被上方程式碼片段呼叫時，必須產生註解中指定的結果。</p>",
      "topic": [
        "AP Computer Science A / Java：類別設計與實例變數",
        "AP Computer Science A / Java：建構子、封裝與方法回傳值",
        "AP Computer Science A / Java：`Math.sqrt` 與算術公式實作"
      ],
      "explanationHtml": "<h4>解題核心</h4><ul><li><code>Quadratic</code> 需要保存三個係數 <code>a</code>、<code>b</code>、<code>c</code>，供後續方法使用。</li><li>判別式公式為 <code>b * b - 4 * a * c</code>。</li><li>兩個根分別使用 <code>+ Math.sqrt(discriminant)</code> 與 <code>- Math.sqrt(discriminant)</code>。</li></ul><h4>步驟說明</h4><ol><li>宣告三個 <code>private double</code> 實例變數。</li><li>建構子依序接收 <code>a</code>、<code>b</code>、<code>c</code>，並將參數存入實例變數。</li><li><code>getDiscriminant</code> 回傳 <code>b * b - 4 * a * c</code>。</li><li><code>root1</code> 回傳 <code>(-b + Math.sqrt(getDiscriminant())) / (2 * a)</code>。</li><li><code>root2</code> 回傳 <code>(-b - Math.sqrt(getDiscriminant())) / (2 * a)</code>。</li></ol>",
      "code": "public class Quadratic\n{\n    // aCoef、bCoef、cCoef 分別保存二次函數的三個係數。\n    private double aCoef;\n    private double bCoef;\n    private double cCoef;\n\n    /** 建立二次函數 y = ax^2 + bx + c。 */\n    public Quadratic(double a, double b, double c)\n    {\n        aCoef = a;\n        bCoef = b;\n        cCoef = c;\n    }\n\n    /** 回傳判別式 b^2 - 4ac。 */\n    public double getDiscriminant()\n    {\n        return bCoef * bCoef - 4 * aCoef * cCoef;\n    }\n\n    /** 回傳使用加號版本二次公式得到的根。 */\n    public double root1()\n    {\n        return (-bCoef + Math.sqrt(getDiscriminant())) / (2 * aCoef);\n    }\n\n    /** 回傳使用減號版本二次公式得到的根。 */\n    public double root2()\n    {\n        return (-bCoef - Math.sqrt(getDiscriminant())) / (2 * aCoef);\n    }\n}",
      "programNoteHtml": "<ul><li>題目中的用戶端程式會先檢查判別式，再決定是否呼叫 <code>root1</code> 或 <code>root2</code>，所以類別本身不需要處理虛根輸出。</li><li>使用 <code>getDiscriminant()</code> 可避免在兩個求根方法中重複撰寫判別式公式。</li><li>實例變數設為 <code>private</code>，符合 AP CSA 對封裝的基本要求。</li></ul>"
    },
    {
      "type": "free-response",
      "number": 3,
      "label": "Mock 4 · Section II 第 3 題",
      "promptHtml": "<p>某印刷工廠維護多台印刷機，每台機器都裝有一卷紙。</p>\n<pre><code class=\"language-java\">public class Machine\n{\n    private PaperRoll paper;\n\n    public Machine(PaperRoll roll)\n    { paper = roll; }\n\n    public PaperRoll getPaperRoll()\n    { return paper; }\n\n    /**\n     * Returns the current partial roll and replaces it with the new roll.\n     * @param pRoll a new full PaperRoll\n     * @return the old nearly empty PaperRoll\n     */\n    public PaperRoll replacePaper(PaperRoll pRoll)\n    { /* to be implemented in part (a) */ }\n\n    /* Additional implementation not shown */\n}\n\npublic class PaperRoll\n{\n    private double meters;\n\n    public PaperRoll()\n    { meters = 1000; }\n\n    public double getMeters()\n    { return meters; }\n\n    /* Additional implementation not shown */\n}</code></pre>\n<p>工廠使用陣列 <code>machines</code> 追蹤所有印刷機，並使用兩個清單追蹤紙卷供應：</p>\n<ul><li><code>newRolls</code>：保存全新的紙卷。</li><li><code>usedRolls</code>：保存從印刷機取下、已不夠使用的剩餘紙卷。</li></ul>\n<p>每天開始時，<code>usedRolls</code> 會清空，<code>newRolls</code> 會補滿。當 <code>newRolls</code> 中的紙卷不足以替所有需要更換紙卷的機器補紙時，工廠會停止當天運作直到補貨。此時會計算當天使用的紙張總量。</p>\n<p><code>PrintingFactory</code> 類別的部分實作如下：</p>\n<pre><code class=\"language-java\">public class PrintingFactory\n{\n    // All machines available in the company\n    private Machine[] machines;\n\n    // The available full paper rolls (1000 meters each)\n    private ArrayList&lt;PaperRoll&gt; newRolls = new ArrayList&lt;PaperRoll&gt;();\n\n    // The used paper roll remnants (less than 4.0 meters each)\n    private ArrayList&lt;PaperRoll&gt; usedRolls = new ArrayList&lt;PaperRoll&gt;();\n\n    public PrintingFactory(int numMachines)\n    { machines = new Machine[numMachines]; }\n\n    /**\n     * Replaces the PaperRoll for any machine that has a\n     * PaperRoll with less than 4.0 meters of paper remaining.\n     * The used roll is added to usedRolls.\n     * A new roll is removed from newRolls.\n     * Precondition: newRolls is not empty.\n     */\n    public void replacePaperRolls()\n    { /* to be implemented in part (b) */ }\n\n    /**\n     * Returns the total amount of paper that has been used.\n     * @return the total amount of paper that has been used from the PaperRolls\n     *         in the usedRolls list plus the paper that has\n     *         been used from the PaperRolls on the machines.\n     */\n    public double getPaperUsed()\n    { /* to be implemented in part (c) */ }\n\n    /* Additional implementation not shown */\n}</code></pre>\n<h4>(a)</h4>\n<p>撰寫 <code>Machine</code> 類別的 <code>replacePaper</code> 方法。此方法會回傳目前幾乎用完的 <code>PaperRoll</code>，並將機器上的紙卷替換為參數傳入的新紙卷。</p>\n<p>完成方法 <code>replacePaper</code>。</p>\n<pre><code class=\"language-java\">/**\n * Returns the current partial roll and replaces it with the new roll.\n * @param pRoll a new full PaperRoll\n * @return the old nearly empty PaperRoll\n */\npublic PaperRoll replacePaper(PaperRoll pRoll)</code></pre>\n<h4>(b)</h4>\n<p>撰寫 <code>PrintingFactory</code> 類別的 <code>replacePaperRolls</code> 方法。</p>\n<p>每個工作週期結束時，會檢查 <code>machines</code> 中的每個 <code>Machine</code> 物件，判斷其 <code>PaperRoll</code> 是否需要更換。當紙卷剩餘紙量少於 <code>4.0</code> 公尺時即需更換。用過的紙卷會加入 <code>usedRolls</code>，新紙卷則會從 <code>newRolls</code> 移除。</p>\n<p>完成方法 <code>replacePaperRolls</code>。</p>\n<pre><code class=\"language-java\">/**\n * Replaces the PaperRoll for any machine in array machines that has\n * a PaperRoll with less than 4.0 meters of paper remaining.\n * The used roll is added to usedRolls.\n * A new roll is removed from newRolls.\n */\npublic void replacePaperRolls()</code></pre>\n<h4>(c)</h4>\n<p>撰寫 <code>PrintingFactory</code> 類別的 <code>getPaperUsed</code> 方法。</p>\n<p>一天結束時，工廠會加總所有 <code>usedRolls</code> 清單中紙卷已用掉的紙量，以及仍在所有印刷機上的紙卷已用掉的紙量。全新紙卷有 <code>1000</code> 公尺紙。</p>\n<p>例如，一天結束時工廠狀態如下：</p>\n<table><thead><tr><th>機器上紙卷剩餘量</th><th>機器上紙卷已用量</th></tr></thead><tbody><tr><td><code>900.0</code></td><td><code>100.0</code></td></tr><tr><td><code>250.0</code></td><td><code>750.0</code></td></tr><tr><td><code>150.0</code></td><td><code>850.0</code></td></tr></tbody></table>\n<table><thead><tr><th><code>usedRolls</code> 紙卷剩餘量</th><th><code>usedRolls</code> 紙卷已用量</th></tr></thead><tbody><tr><td><code>3.5</code></td><td><code>996.5</code></td></tr><tr><td><code>2.0</code></td><td><code>998.0</code></td></tr><tr><td><code>1.5</code></td><td><code>998.5</code></td></tr><tr><td><code>3.0</code></td><td><code>997.0</code></td></tr></tbody></table>\n<p>總使用量為：</p>\n<pre><code class=\"language-text\">100.0 + 750.0 + 850.0 + 996.5 + 998.0 + 998.5 + 997.0 = 5690.0 meters</code></pre>\n<p>完成方法 <code>getPaperUsed</code>。</p>\n<pre><code class=\"language-java\">/**\n * Returns the total amount of paper that has been used.\n * @return the total amount of paper that has been used from the PaperRolls\n *         in the usedRolls list plus the paper that has\n *         been used from the PaperRolls on the machines.\n */\npublic double getPaperUsed()</code></pre>",
      "topic": [
        "AP Computer Science A / Java：物件參考與狀態替換",
        "AP Computer Science A / Java：陣列與 `ArrayList` 走訪",
        "AP Computer Science A / Java：資料累加與物件方法重用"
      ],
      "explanationHtml": "<h4>解題核心</h4><ul><li><code>Machine.replacePaper</code> 必須先保存舊紙卷，再把 <code>paper</code> 指向新紙卷，最後回傳舊紙卷。</li><li><code>PrintingFactory.replacePaperRolls</code> 要檢查每台機器的紙卷剩餘量；少於 <code>4.0</code> 公尺才更換。</li><li><code>getPaperUsed</code> 對每卷紙都使用 <code>1000 - getMeters()</code> 計算已用紙量，並加總 <code>usedRolls</code> 與仍在機器上的紙卷。</li></ul><h4>步驟說明</h4><ol><li>在 <code>replacePaper</code> 中，用區域變數保存目前 <code>paper</code>。</li><li>將 <code>paper</code> 指向傳入的新紙卷 <code>pRoll</code>。</li><li>回傳保存的舊紙卷。</li><li>在 <code>replacePaperRolls</code> 中，逐一走訪 <code>machines</code>。</li><li>若機器上的紙卷剩餘量小於 <code>4.0</code>，就從 <code>newRolls</code> 移除一卷新紙，呼叫該機器的 <code>replacePaper</code>，再把回傳的舊紙卷加入 <code>usedRolls</code>。</li><li>在 <code>getPaperUsed</code> 中，分別走訪 <code>usedRolls</code> 與 <code>machines</code>，累加每卷紙已使用的公尺數。</li></ol>",
      "code": "public class Machine\n{\n    private PaperRoll paper;\n\n    /** 將目前紙卷換成新紙卷，並回傳舊紙卷。 */\n    public PaperRoll replacePaper(PaperRoll pRoll)\n    {\n        // oldRoll 保存更換前機器上的紙卷。\n        PaperRoll oldRoll = paper;\n        paper = pRoll;\n        return oldRoll;\n    }\n}\n\npublic class PrintingFactory\n{\n    private Machine[] machines;\n    private ArrayList<PaperRoll> newRolls = new ArrayList<PaperRoll>();\n    private ArrayList<PaperRoll> usedRolls = new ArrayList<PaperRoll>();\n\n    /** 更換所有剩餘紙量少於 4.0 公尺的機器紙卷。 */\n    public void replacePaperRolls()\n    {\n        for (int i = 0; i < machines.length; i++)\n        {\n            PaperRoll currentRoll = machines[i].getPaperRoll();\n\n            if (currentRoll.getMeters() < 4.0)\n            {\n                PaperRoll newRoll = newRolls.remove(0);\n                PaperRoll usedRoll = machines[i].replacePaper(newRoll);\n                usedRolls.add(usedRoll);\n            }\n        }\n    }\n\n    /** 回傳所有紙卷已使用的總公尺數。 */\n    public double getPaperUsed()\n    {\n        // totalUsed 累加 usedRolls 與機器上紙卷的已用紙量。\n        double totalUsed = 0.0;\n\n        for (int i = 0; i < usedRolls.size(); i++)\n        {\n            totalUsed += 1000.0 - usedRolls.get(i).getMeters();\n        }\n\n        for (int i = 0; i < machines.length; i++)\n        {\n            PaperRoll currentRoll = machines[i].getPaperRoll();\n            totalUsed += 1000.0 - currentRoll.getMeters();\n        }\n\n        return totalUsed;\n    }\n}",
      "programNoteHtml": "<ul><li><code>replacePaper</code> 測的是物件參考替換，不需要建立新的舊紙卷物件。</li><li><code>replacePaperRolls</code> 應重用 <code>Machine.replacePaper</code>，因為題目已經提供它作為更換紙卷的封裝方法。</li><li><code>getPaperUsed</code> 要同時計算已取下紙卷與仍在機器上的紙卷，漏掉任一來源都會低估當天用紙量。</li></ul>"
    },
    {
      "type": "free-response",
      "number": 4,
      "label": "Mock 4 · Section II 第 4 題",
      "promptHtml": "<p>六角格網（hex grid）是一種二維地圖，常被遊戲用來表示棋子、船艦、機器人或其他遊戲物件可移動的區域。</p>\n<p><code>GamePiece</code> 類別用來表示 <code>HexGrid</code> 遊戲中需要的各種遊戲物件。<code>GamePiece</code> 的實作未列出。可使用無參數建構子建立 <code>GamePiece</code> 物件。</p>\n<p><code>HexGrid</code> 類別使用 <code>GamePiece</code> 物件的二維陣列表示六角格網。每個 <code>GamePiece</code> 的座標代表其在 <code>HexGrid</code> 上的列與欄位置。許多六角格不會放置任何 <code>GamePiece</code>，因此其值為 <code>null</code>。</p>\n<p>在 <code>HexGrid</code> 中，列以交錯水平方式排列，其中偶數欄的六角格會比奇數欄更高；但欄在視覺上仍保持垂直對齊，不受列值影響。</p>\n<p>以下是某個 <code>HexGrid</code> 物件的示意，包含數個指定位置的 <code>GamePiece</code>。每個 <code>GamePiece</code> 以 <code>(row, column)</code> 標示其位置。</p>\n<pre><code class=\"language-text\">欄 0、欄 2、欄 4 比欄 1、欄 3 更高。\n範例位置包含 (0, 3)、(2, 0)、(2, 4)。</code></pre>\n<p><code>HexGrid</code> 類別的部分實作如下：</p>\n<pre><code class=\"language-java\">public class HexGrid\n{\n    /**\n     * A two-dimensional array of the GamePiece objects in the game.\n     * Each GamePiece is located in a specific hex cell as determined\n     * by its row and column number.\n     */\n    private GamePiece[][] grid;\n\n    /**\n     * Returns the number of GamePiece objects currently occupying\n     * any hex cell in the grid.\n     *\n     * @return the number of GamePiece objects currently in the grid.\n     */\n    public int getGamePieceCount()\n    { /* to be implemented in part (a) */ }\n\n    /**\n     * Returns an ArrayList of the GamePiece objects in the same column as\n     * and with a lower row number than the GamePiece at the location\n     * specified by the parameters.\n     * If there is no GamePiece at the specified location, the method returns null.\n     *\n     * @param row the row of the GamePiece in question\n     * @param column the column of the GamePiece in question\n     * @return an ArrayList of the GamePiece objects \"above\" the indicated\n     *         GamePiece, or null if no such object exists\n     */\n    public ArrayList&lt;GamePiece&gt; isAbove(int row, int col)\n    { /* to be implemented in part (b) */ }\n\n    /**\n     * Adds GamePiece objects randomly to the grid.\n     * @param number the number of GamePiece objects to add\n     * @return true if GamePieces were added successfully;\n     *         false if there were not enough blank spaces in the grid\n     *         to add the requested objects\n     */\n    public boolean addRandom(int number)\n    { /* to be implemented in part (c) */ }\n\n    /* Additional implementation not shown */\n}</code></pre>\n<h4>(a)</h4>\n<p>撰寫方法 <code>getGamePieceCount</code>。此方法回傳六角格網中的 <code>GamePiece</code> 物件數量。</p>\n<p>完成方法 <code>getGamePieceCount</code>。</p>\n<pre><code class=\"language-java\">/**\n * Returns the number of GamePiece objects currently occupying\n * any hex cell in the grid.\n *\n * @return the number of GamePiece objects currently in the grid.\n */\npublic int getGamePieceCount()</code></pre>\n<h4>(b)</h4>\n<p>撰寫方法 <code>isAbove</code>。此方法回傳一個 <code>ArrayList</code>，其中包含與指定位置的 <code>GamePiece</code> 同欄、但列號較小，也就是位於其「上方」的所有 <code>GamePiece</code> 物件。</p>\n<p>若指定位置沒有 <code>GamePiece</code>，方法應回傳 <code>null</code>。若指定位置有 <code>GamePiece</code>，但其上方沒有任何 <code>GamePiece</code>，則回傳空的 <code>ArrayList</code>。回傳清單中的物件可以是任何順序。</p>\n<p>以下圖的字母代表不同的 <code>GamePiece</code>：</p>\n<ul><li>若以 <code>C</code> 的列與欄呼叫此方法，會回傳包含 <code>A</code> 與 <code>B</code> 的 <code>ArrayList</code>。</li><li>若以 <code>F</code> 的列與欄呼叫此方法，會回傳包含 <code>E</code> 的 <code>ArrayList</code>。</li><li>若以 <code>E</code> 的列與欄呼叫此方法，會回傳空的 <code>ArrayList</code>。</li><li>若以空格的列與欄呼叫此方法，會回傳 <code>null</code>。</li></ul>\n<p>完成方法 <code>isAbove</code>。</p>\n<pre><code class=\"language-java\">/**\n * Returns an ArrayList of the GamePiece objects in the same column as\n * and with a lower row number than the GamePiece at the location\n * specified by the parameters.\n * If there is no GamePiece at the specified location, the method returns null.\n *\n * @param row the row of the GamePiece in question\n * @param column the column of the GamePiece in question\n * @return an ArrayList of the GamePiece objects \"above\" the indicated\n *         GamePiece, or null if no object exists at the specified location\n */\npublic ArrayList&lt;GamePiece&gt; isAbove(int row, int col)</code></pre>\n<h4>(c)</h4>\n<p>撰寫方法 <code>addRandom</code>。此方法的參數代表要隨機新增到格網中的 <code>GamePiece</code> 物件數量。<code>GamePiece</code> 只能加入目前為空，也就是值為 <code>null</code> 的位置。</p>\n<p>若空格數不足以完成所有新增，則不能新增任何 <code>GamePiece</code>，且方法回傳 <code>false</code>。若成功新增所有物件，方法回傳 <code>true</code>。</p>\n<p>可假設 <code>getGamePieceCount</code> 已能正確運作，無論你在第 (a) 小題中的實作為何。你必須在第 (c) 小題中適當使用 <code>getGamePieceCount</code> 才能取得完整分數。</p>\n<p>完成方法 <code>addRandom</code>。</p>\n<pre><code class=\"language-java\">/**\n * Adds GamePiece objects randomly to the grid.\n * @param number the number of GamePiece objects to add\n * @return true if GamePieces were added successfully;\n *         false if there were not enough empty cells in the grid\n *         to add the requested objects. In this case no objects will be added.\n */\npublic boolean addRandom(int number)</code></pre>",
      "topic": [
        "AP Computer Science A / Java：二維陣列走訪",
        "AP Computer Science A / Java：`ArrayList` 建立與回傳",
        "AP Computer Science A / Java：隨機索引、空位檢查與狀態保護"
      ],
      "explanationHtml": "<h4>解題核心</h4><ul><li><code>getGamePieceCount</code> 只需統計 <code>grid</code> 中非 <code>null</code> 的元素。</li><li><code>isAbove</code> 先判斷指定位置是否有 <code>GamePiece</code>；若沒有，直接回傳 <code>null</code>。</li><li>第 (c) 小題要求失敗時不能新增任何物件，因此要先用 <code>getGamePieceCount</code> 確認空格是否足夠，再開始隨機新增。</li></ul><h4>步驟說明</h4><ol><li>在 <code>getGamePieceCount</code> 中，用巢狀迴圈走訪 <code>grid</code> 每個位置。</li><li>只要該位置不是 <code>null</code>，計數器加一。</li><li>在 <code>isAbove</code> 中，若 <code>grid[row][col] == null</code>，回傳 <code>null</code>。</li><li>否則建立 <code>ArrayList&lt;GamePiece&gt;</code>，掃描同一欄中列號小於 <code>row</code> 的位置，將非 <code>null</code> 物件加入清單。</li><li>在 <code>addRandom</code> 中，先計算總格數與目前物件數，判斷空格是否足夠。</li><li>若不足，直接回傳 <code>false</code>，不修改 <code>grid</code>。</li><li>若足夠，重複產生隨機列欄，只有抽到空格時才新增 <code>new GamePiece()</code> 並增加成功新增數。</li></ol>",
      "code": "public class HexGrid\n{\n    private GamePiece[][] grid;\n\n    /** 回傳目前 grid 中的 GamePiece 數量。 */\n    public int getGamePieceCount()\n    {\n        // count 用來累計非 null 的 GamePiece 物件數量。\n        int count = 0;\n\n        for (int row = 0; row < grid.length; row++)\n        {\n            for (int col = 0; col < grid[row].length; col++)\n            {\n                if (grid[row][col] != null)\n                {\n                    count++;\n                }\n            }\n        }\n\n        return count;\n    }\n\n    /** 回傳同欄且列號較小的所有 GamePiece；指定位置為空時回傳 null。 */\n    public ArrayList<GamePiece> isAbove(int row, int col)\n    {\n        if (grid[row][col] == null)\n        {\n            return null;\n        }\n\n        // abovePieces 保存位於指定物件上方的所有 GamePiece。\n        ArrayList<GamePiece> abovePieces = new ArrayList<GamePiece>();\n\n        for (int r = 0; r < row; r++)\n        {\n            if (grid[r][col] != null)\n            {\n                abovePieces.add(grid[r][col]);\n            }\n        }\n\n        return abovePieces;\n    }\n\n    /** 隨機新增指定數量的 GamePiece，空格不足時不做任何新增。 */\n    public boolean addRandom(int number)\n    {\n        // totalCells 是 grid 中可放置位置的總數。\n        int totalCells = grid.length * grid[0].length;\n        int emptyCells = totalCells - getGamePieceCount();\n\n        if (number > emptyCells)\n        {\n            return false;\n        }\n\n        // added 記錄已成功新增的 GamePiece 數量。\n        int added = 0;\n\n        while (added < number)\n        {\n            int row = (int) (Math.random() * grid.length);\n            int col = (int) (Math.random() * grid[row].length);\n\n            if (grid[row][col] == null)\n            {\n                grid[row][col] = new GamePiece();\n                added++;\n            }\n        }\n\n        return true;\n    }\n}",
      "programNoteHtml": "<ul><li>第 (c) 小題明確要求使用 <code>getGamePieceCount</code>，因此先算空格數是必要步驟。</li><li>因為新增前已確認空格足夠，<code>while</code> 迴圈最終一定能找到足夠空格。</li><li><code>isAbove</code> 的「上方」只看同欄且較小列號，與六角形視覺交錯位置無關；題目已明確定義判斷方式。</li></ul>"
    }
  ]
};
