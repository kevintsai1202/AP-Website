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
  "sectionB": []
};
