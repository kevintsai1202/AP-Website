window.QUIZ_DATA = {
  "sectionA": [
    {
      "type": "multiple-choice",
      "number": 1,
      "label": "Section I · 第 1 題",
      "promptHtml": "<p>下列程式碼會輸出什麼？</p>\n<pre><code class=\"language-java\">System.out.println(\"\\\"This is\\n very strange\\\\\\\"\");</code></pre>",
      "options": [
        {
          "key": "A",
          "html": "<code>\\This is\\n very strange\\</code>"
        },
        {
          "key": "B",
          "html": "<code>\"This is very strange\"</code>"
        },
        {
          "key": "C",
          "html": "<code>This is</code><br><code>very strange</code>"
        },
        {
          "key": "D",
          "html": "<code>\"This is</code><br><code>very strange\\\"</code>"
        },
        {
          "key": "E",
          "html": "<code>\"This is</code><br><code>very strange\"</code>"
        }
      ],
      "answer": "D",
      "topic": [
        "Java 字串常值與跳脫字元"
      ],
      "explanationHtml": "<p>本題考的是字串常值中 <code>\\\"</code>、<code>\\\\</code>、<code>\\n</code> 的實際輸出效果。開頭的 <code>\\\"</code> 會輸出一個雙引號，<code>\\n</code> 會換行，而結尾的 <code>\\\\\\\"</code> 代表先輸出反斜線，再輸出雙引號，所以最後畫面應該是兩行字：第一行是 <code>\"This is</code>，第二行是 <code>very strange\\\"</code>。這次已依實際輸出結果校準選項文字，因此答案應選 <code>D</code>，而不是依原始勾選結果猜測。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 2,
      "label": "Section I · 第 2 題",
      "promptHtml": "<p>某個類別 <code>SomeClass</code> 已有下列方法表頭：</p>\n<pre><code class=\"language-java\">public int getValue(int n)</code></pre>\n<p>現在再加入以下表頭：</p>\n<pre><code class=\"language-java\">I.   public int getValue()\nII.  public double getValue(int n)\nIII. public int getValue(double n)</code></pre>\n<p>上述哪一些會造成錯誤？</p>",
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
          "html": "只有 I 和 II"
        },
        {
          "key": "E",
          "html": "只有 I 和 III"
        }
      ],
      "answer": "B",
      "topic": [
        "方法多載（Method Overloading）"
      ],
      "explanationHtml": "<p>Java 判斷方法是否可以多載，只看方法名稱與參數列，不看回傳型別。<code>I</code> 沒有參數，<code>III</code> 的參數型別改成 <code>double</code>，都屬於合法多載；只有 <code>II</code> 與原方法同名且參數列完全相同，只改了回傳型別，因此會造成編譯錯誤。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 3,
      "label": "Section I · 第 3 題",
      "promptHtml": "<p>考慮下列敘述：</p>\n<pre><code class=\"language-java\">int num = /* expression */;</code></pre>\n<p>以下哪個 <code>/* expression */</code> 能讓 <code>num</code> 取得 2 到 50 之間的隨機整數，且包含 2 與 50？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>(int) (Math.random() * 50) - 2</code>"
        },
        {
          "key": "B",
          "html": "<code>(int) (Math.random() * 49) - 2</code>"
        },
        {
          "key": "C",
          "html": "<code>(int) (Math.random() * 49) + 2</code>"
        },
        {
          "key": "D",
          "html": "<code>(int) (Math.random() * 50) + 2</code>"
        },
        {
          "key": "E",
          "html": "<code>(int) (Math.random() * 48) + 2</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "亂數範圍推導與型別轉換"
      ],
      "explanationHtml": "<p><code>Math.random()</code> 會產生介於 <code>0.0</code> 到小於 <code>1.0</code> 的 <code>double</code>。乘上 <code>49</code> 後，整數截斷結果會是 <code>0</code> 到 <code>48</code>；最後再加 <code>2</code>，就能得到 <code>2</code> 到 <code>50</code> 的整數範圍，且上下界都包含在內。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 4,
      "label": "Section I · 第 4 題",
      "promptHtml": "<p>考慮下列程式片段：</p>\n<pre><code class=\"language-java\">int num = 0, score = 10;\nif (num != 0 &amp;&amp; score / num &gt; SOME_CONSTANT)\n    statement1;\nelse\n    statement2;</code></pre>\n<p>執行結果為何？</p>",
      "options": [
        {
          "key": "A",
          "html": "會拋出 <code>ArithmeticException</code>"
        },
        {
          "key": "B",
          "html": "會發生語法錯誤"
        },
        {
          "key": "C",
          "html": "只會執行 <code>statement1</code>"
        },
        {
          "key": "D",
          "html": "只會執行 <code>statement2</code>"
        },
        {
          "key": "E",
          "html": "<code>statement1</code> 與 <code>statement2</code> 都不會執行"
        }
      ],
      "answer": "D",
      "topic": [
        "布林運算與短路求值（Short-Circuit Evaluation）"
      ],
      "explanationHtml": "<p>條件左側 <code>num != 0</code> 在 <code>num = 0</code> 時為 <code>false</code>。由於 <code>&amp;&amp;</code> 具有短路特性，右側的 <code>score / num &gt; SOME_CONSTANT</code> 不會被執行，因此不會發生除以零錯誤。整個條件式為假，所以只會執行 <code>else</code> 中的 <code>statement2</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 5,
      "label": "Section I · 第 5 題",
      "promptHtml": "<p>下列演算法用來打亂整數陣列 <code>nums</code>：</p>\n<pre><code class=\"language-java\">public void shuffle()\n{\n    for (int k = nums.length - 1; k &gt; 0; k--)\n    {\n        int randPos = (int) (Math.random() * (k + 1));\n        int temp = nums[k];\n        nums[k] = nums[randPos];\n        nums[randPos] = temp;\n    }\n}</code></pre>\n<p>若一開始 <code>nums</code> 為 <code>8, 7, 6, 5, 4</code>，且 <code>randPos</code> 依序產生 <code>3, 2, 0, 0</code>，則執行後 <code>nums[2]</code> 會是什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "8"
        },
        {
          "key": "B",
          "html": "7"
        },
        {
          "key": "C",
          "html": "6"
        },
        {
          "key": "D",
          "html": "5"
        },
        {
          "key": "E",
          "html": "4"
        }
      ],
      "answer": "A",
      "topic": [
        "陣列操作與追蹤（Array Tracing）"
      ],
      "explanationHtml": "<p>本題要求依照給定的 <code>randPos</code> 逐步模擬交換。原陣列 <code>[8, 7, 6, 5, 4]</code> 會依序變成 <code>[8, 7, 6, 4, 5]</code>、<code>[8, 7, 4, 6, 5]</code>、<code>[4, 7, 8, 6, 5]</code>、<code>[7, 4, 8, 6, 5]</code>。因此最後 <code>nums[2]</code> 為 <code>8</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 6,
      "label": "Section I · 第 6 題",
      "promptHtml": "<p>考慮同一個類別中的實例變數與方法：</p>\n<pre><code class=\"language-java\">private int numRows;\nprivate int numCols;\nprivate int[][] mat;\n\n/** arr has numCols elements */\nprivate void assignValues(int[] arr, int value)\n{\n    for (int k = 0; k &lt; arr.length; k++)\n        arr[k] = value;\n}</code></pre>\n<p>以下哪些程式片段能正確將 <code>mat</code> 的每個位置都設成 <code>100</code>？</p>\n<pre><code class=\"language-java\">I.   for (int row = 0; row &lt; numRows; row++)\n         assignValues(mat[row], 100);\n\nII.  for (int col = 0; col &lt; numCols; col++)\n         assignValues(mat[col], 100);\n\nIII. for (int[] row : mat)\n         for (int num : row)\n             num = 100;</code></pre>",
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
          "html": "I 和 III"
        }
      ],
      "answer": "A",
      "topic": [
        "二維陣列與增強型 for 迴圈"
      ],
      "explanationHtml": "<p><code>I</code> 會逐列把 <code>mat[row]</code> 傳進 <code>assignValues</code>，確實能修改原本二維陣列中的每一列。<code>II</code> 使用 <code>numCols</code> 當外層索引，但 <code>mat[col]</code> 的索引應該對應列數，可能越界；<code>III</code> 中的 <code>num</code> 只是增強型 <code>for</code> 的區域變數，改它不會回寫到陣列元素。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 7,
      "label": "Section I · 第 7 題",
      "promptHtml": "<p>考慮下列繼承關係：<code>Cereal</code> 為父類別，<code>WheatCereal</code> 與 <code>RiceCereal</code> 為子類別。</p>\n<p>以下哪些宣告不會產生錯誤？假設每個類別都有無參數建構子。</p>\n<pre><code class=\"language-java\">I.   WheatCereal w = new Cereal();\nII.  Cereal c1 = new Cereal();\nIII. Cereal c2 = new RiceCereal();</code></pre>",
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
          "html": "I、II、III"
        }
      ],
      "answer": "D",
      "topic": [
        "繼承與參考型別相容性"
      ],
      "explanationHtml": "<p>子類別物件可以用父類別參考來存放，這是向上轉型，所以 <code>II</code> 與 <code>III</code> 合法。相反地，父類別物件不能直接指定給子類別參考，因此 <code>I</code> 非法。這是 Java 繼承型別檢查的基本規則。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 8,
      "label": "Section I · 第 8 題",
      "promptHtml": "<p>題目 8 與 9 參考以下類別：</p>\n<pre><code class=\"language-java\">public class Class1\n{\n    public void method1()\n    { /* implementation not shown */ }\n}\n\npublic class Class2 extends Class1\n{\n    public void method2()\n    { /* implementation not shown */ }\n}\n\npublic class Class3 extends Class2\n{\n    public void method3(Class3 other)\n    { /* implementation not shown */ }\n}</code></pre>\n<p>假設三個類別都有無參數建構子，以下哪些宣告在 client class 中是合法的？</p>\n<pre><code class=\"language-java\">I.   Class1 c1 = new Class2();\nII.  Class2 c2 = new Class3();\nIII. Class1 c3 = new Class3();</code></pre>",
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
          "html": "I、II、III"
        }
      ],
      "answer": "E",
      "topic": [
        "繼承鏈與向上轉型"
      ],
      "explanationHtml": "<p><code>Class2 extends Class1</code>，<code>Class3 extends Class2</code>，因此 <code>Class3</code> 同時也是 <code>Class2</code> 與 <code>Class1</code>。三個敘述都只是把子類別物件指派給父類別參考，皆屬合法的向上轉型，不需要額外轉型語法。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 9,
      "label": "Section I · 第 9 題",
      "promptHtml": "<p>考慮下列宣告：</p>\n<pre><code class=\"language-java\">Class3 ob3 = new Class3();\nClass2 ob2 = new Class2();</code></pre>\n<p>以下哪些方法呼叫是合法的？</p>\n<pre><code class=\"language-java\">I.   ob3.method1();\nII.  ob2.method3(ob3);\nIII. ob3.method3(ob2);</code></pre>",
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
          "html": "I、II、III"
        }
      ],
      "answer": "A",
      "topic": [
        "方法可見性、繼承與參數型別檢查"
      ],
      "explanationHtml": "<p><code>ob3</code> 是 <code>Class3</code> 物件，沿著繼承鏈可以呼叫 <code>method1()</code>，所以 <code>I</code> 合法。<code>ob2</code> 的編譯期型別是 <code>Class2</code>，看不到 <code>method3</code>，因此 <code>II</code> 非法；<code>III</code> 也不行，因為 <code>method3</code> 的參數必須是 <code>Class3</code>，不能傳入 <code>Class2</code> 物件。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 10,
      "label": "Section I · 第 10 題",
      "promptHtml": "<p>參考以下程式片段：</p>\n<pre><code class=\"language-java\">for (int n = 50; n &gt; 0; n = n / 2)\n    System.out.println(n);</code></pre>\n<p>這段程式會輸出幾行？</p>",
      "options": [
        {
          "key": "A",
          "html": "30"
        },
        {
          "key": "B",
          "html": "49"
        },
        {
          "key": "C",
          "html": "7"
        },
        {
          "key": "D",
          "html": "6"
        },
        {
          "key": "E",
          "html": "1"
        }
      ],
      "answer": "D",
      "topic": [
        "整數除法與迴圈追蹤"
      ],
      "explanationHtml": "<p><code>for</code> 迴圈每次都把 <code>n</code> 整數除以 <code>2</code>，所以值依序為 <code>50, 25, 12, 6, 3, 1</code>。當 <code>1 / 2</code> 變成 <code>0</code> 時，下一次檢查 <code>n &gt; 0</code> 不成立，迴圈結束，因此總共輸出 6 行。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 11,
      "label": "Section I · 第 11 題",
      "promptHtml": "<p>令 <code>list</code> 為 <code>ArrayList&lt;String&gt;</code>，內容為：</p>\n<pre><code class=\"language-java\">\"John\", \"Mary\", \"Harry\", \"Luis\"</code></pre>\n<p>以下哪個敘述會造成錯誤？</p>\n<pre><code class=\"language-java\">I.   list.set(2, \"6\");\nII.  list.add(4, \"Pat\");\nIII. String s = list.get(4);</code></pre>",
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
          "html": "I、II、III"
        }
      ],
      "answer": "C",
      "topic": [
        "ArrayList 索引規則"
      ],
      "explanationHtml": "<p>串列原始大小是 <code>4</code>，合法索引範圍為 <code>0</code> 到 <code>3</code>。<code>set(2, \"6\")</code> 會取代索引 <code>2</code> 的元素，<code>add(4, \"Pat\")</code> 則會在尾端插入新值，兩者都合法；只有 <code>get(4)</code> 在原始串列大小下超出索引範圍。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 12,
      "label": "Section I · 第 12 題",
      "promptHtml": "<p>考慮下列靜態方法：</p>\n<pre><code class=\"language-java\">public static int compute(int n)\n{\n    for (int i = 1; i &lt; 4; i++)\n        n *= n;\n    return n;\n}</code></pre>\n<p>以下哪個方法本體可取代原本內容，且對所有 <code>n</code> 產生相同結果？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>return 4 * n;</code>"
        },
        {
          "key": "B",
          "html": "<code>return 8 * n;</code>"
        },
        {
          "key": "C",
          "html": "<code>return 64 * n;</code>"
        },
        {
          "key": "D",
          "html": "<code>return (int) Math.pow(n, 4);</code>"
        },
        {
          "key": "E",
          "html": "<code>return (int) Math.pow(n, 8);</code>"
        }
      ],
      "answer": "E",
      "topic": [
        "迴圈效果分析與冪次推導"
      ],
      "explanationHtml": "<p>每一輪都執行 <code>n *= n</code>，等於把 <code>n</code> 平方。第一次之後是 <code>n^2</code>，第二次是 <code>n^4</code>，第三次是 <code>n^8</code>，所以方法最後回傳的是 <code>n^8</code>。本題重點不是背公式，而是能追蹤迴圈對變數的累積影響。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 13,
      "label": "Section I · 第 13 題",
      "promptHtml": "<p>考慮下列實例變數與方法：</p>\n<pre><code class=\"language-java\">private int[] nums;\n\n/** Precondition: nums contains int values in no particular order. */\npublic int getValue()\n{\n    for (int k = 0; k &lt; nums.length; k++)\n    {\n        if (nums[k] % 2 != 0)\n            return k;\n    }\n    return -1;\n}</code></pre>\n<p>若執行：</p>\n<pre><code class=\"language-java\">int j = getValue();</code></pre>\n<p>且回傳值 <code>j</code> 是正整數，下列何者最能描述 <code>nums</code> 的內容？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>nums</code> 中唯一的奇數在位置 <code>j</code>"
        },
        {
          "key": "B",
          "html": "位置 <code>0</code> 到 <code>j - 1</code> 全都是奇數"
        },
        {
          "key": "C",
          "html": "位置 <code>0</code> 到 <code>j - 1</code> 全都是偶數"
        },
        {
          "key": "D",
          "html": "位置 <code>nums.length - 1</code> 到 <code>j + 1</code> 全都是奇數"
        },
        {
          "key": "E",
          "html": "位置 <code>nums.length - 1</code> 到 <code>j + 1</code> 全都是偶數"
        }
      ],
      "answer": "C",
      "topic": [
        "一維陣列搜尋"
      ],
      "explanationHtml": "<p>方法從索引 <code>0</code> 開始找第一個奇數，找到就立即回傳該索引。若回傳的是正整數 <code>j</code>，表示位置 <code>0</code> 到 <code>j - 1</code> 都沒有出現奇數，因此那些位置的值都必須是偶數。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 14,
      "label": "Section I · 第 14 題",
      "promptHtml": "<p>考慮下列方法：</p>\n<pre><code class=\"language-java\">public int mystery(int n)\n{\n    if (n == 0)\n        return 0;\n    else if (n % 2 == 1)\n        return n;\n    else\n        return n + mystery(n - 1);\n}</code></pre>\n<p>呼叫 <code>mystery(6)</code> 會回傳什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "6"
        },
        {
          "key": "B",
          "html": "11"
        },
        {
          "key": "C",
          "html": "12"
        },
        {
          "key": "D",
          "html": "27"
        },
        {
          "key": "E",
          "html": "30"
        }
      ],
      "answer": "B",
      "topic": [
        "遞迴方法追蹤"
      ],
      "explanationHtml": "<p><code>mystery(6)</code> 因為 6 是偶數，所以會回傳 <code>6 + mystery(5)</code>。而 <code>5</code> 是奇數，會直接回傳 <code>5</code>，因此總和是 <code>11</code>。本題答案是根據遞迴實際計算結果校準後得到，故正確值是 <code>11</code>，對應選項 <code>B</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 15,
      "label": "Section I · 第 15 題",
      "promptHtml": "<p>考慮下列程式片段：</p>\n<pre><code class=\"language-java\">int num1 = value1, num2 = value2, num3 = value3;\nwhile (num1 &gt; num2 || num1 &gt; num3)\n{\n    /* body of loop */\n}</code></pre>\n<p>假設 <code>value1</code>、<code>value2</code>、<code>value3</code> 都是 <code>int</code>。以下哪一項足以保證 <code>/* body of loop */</code> 永遠不會被執行？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>/* body of loop */</code> 中沒有能導致終止的敘述"
        },
        {
          "key": "B",
          "html": "<code>num1 &lt; num2</code>"
        },
        {
          "key": "C",
          "html": "<code>num1 &lt; num3</code>"
        },
        {
          "key": "D",
          "html": "<code>num1 &gt; num2 &amp;&amp; num1 &gt; num3</code>"
        },
        {
          "key": "E",
          "html": "<code>num1 &lt; num2 &amp;&amp; num1 &lt; num3</code>"
        }
      ],
      "answer": "E",
      "topic": [
        "布林邏輯與迴圈條件"
      ],
      "explanationHtml": "<p><code>while (num1 &gt; num2 || num1 &gt; num3)</code> 要想完全不執行，初始條件就必須為假。也就是 <code>num1</code> 既不能大於 <code>num2</code>，也不能大於 <code>num3</code>；換句話說，<code>num1</code> 必須同時小於兩者。<code>E</code> 正是足以保證這點的條件。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 16,
      "label": "Section I · 第 16 題",
      "promptHtml": "<p>考慮下列類別：</p>\n<pre><code class=\"language-java\">public class Performer\n{\n    public void act()\n    {\n        System.out.print(\" bow\");\n        perform();\n    }\n\n    public void perform()\n    {\n        System.out.print(\" act\");\n    }\n}\n\npublic class Singer extends Performer\n{\n    public void act()\n    {\n        System.out.print(\" rise\");\n        super.act();\n        System.out.print(\" encore\");\n    }\n\n    public void perform()\n    {\n        System.out.print(\" aria\");\n    }\n}</code></pre>\n<p>若有：</p>\n<pre><code class=\"language-java\">Performer p = new Singer();</code></pre>\n<p>執行 <code>p.act();</code> 會印出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>rise bow aria encore</code>"
        },
        {
          "key": "B",
          "html": "<code>rise bow act encore</code>"
        },
        {
          "key": "C",
          "html": "<code>rise bow act</code>"
        },
        {
          "key": "D",
          "html": "<code>bow act aria</code>"
        },
        {
          "key": "E",
          "html": "<code>bow aria encore</code>"
        }
      ],
      "answer": "A",
      "topic": [
        "繼承、多型與動態繫結"
      ],
      "explanationHtml": "<p><code>p</code> 的宣告型別是 <code>Performer</code>，但實際物件是 <code>Singer</code>，所以呼叫 <code>p.act()</code> 時會執行 <code>Singer.act()</code>。其中 <code>super.act()</code> 會印出 <code>bow</code>，而 <code>super.act()</code> 內部呼叫 <code>perform()</code> 時仍使用動態繫結，因此實際執行的是 <code>Singer.perform()</code>，印出 <code>aria</code>，最後再印 <code>encore</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 17,
      "label": "Section I · 第 17 題",
      "promptHtml": "<p>汽車經銷商要寫一個管理車輛庫存的程式。車種包含 <code>Sedan</code>、<code>StationWagon</code>、<code>ElectricCar</code>、<code>SUV</code>。每台車都需要記錄車型、年份、顏色、價格，以及不同車種的額外資訊。系統必須能：</p>\n<ul><li>新增車輛</li><li>移除車輛</li><li>更正資料</li><li>顯示任一車輛資訊</li></ul>\n<p>程式設計師決定建立 <code>Car</code>、<code>Inventory</code>、<code>Sedan</code>、<code>SUV</code>、<code>ElectricCar</code>、<code>StationWagon</code> 等類別。以下哪項敘述正確？</p>\n<pre><code class=\"language-text\">I.   這些類別之間沒有繼承關係。\nII.  Inventory 類別持有一個 Car 物件清單。\nIII. Sedan、SUV、ElectricCar、StationWagon 彼此互相獨立。</code></pre>",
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
          "html": "II 和 III"
        }
      ],
      "answer": "B",
      "topic": [
        "物件導向設計與類別責任"
      ],
      "explanationHtml": "<p>車輛庫存系統中，<code>Inventory</code> 最合理的職責是管理多台 <code>Car</code>，所以它應持有 <code>Car</code> 物件清單。不同車種如 <code>Sedan</code>、<code>SUV</code>、<code>ElectricCar</code> 通常應該是 <code>Car</code> 的子類別，而不是完全獨立、彼此無關的類別，因此只有描述庫存持有清單的選項正確。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 18,
      "label": "Section I · 第 18 題",
      "promptHtml": "<p>承上題，假設程式中有 <code>Car</code> 類別與 <code>Inventory</code> 類別，<code>Inventory</code> 維護車場中所有車輛清單。部分方法如下：</p>\n<pre><code class=\"language-text\">addCar         // 新增一輛車\nremoveCar      // 移除一輛車\ndisplayCar     // 顯示某輛車所有資訊\nsetColor       // 設定某輛車的顏色\ngetPrice       // 取得某輛車價格\ndisplayAllCars // 顯示場上所有車的資訊</code></pre>\n<p>以下「類別 / 方法」的配對，哪個最不適合？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>Car, setColor</code>"
        },
        {
          "key": "B",
          "html": "<code>Car, removeCar</code>"
        },
        {
          "key": "C",
          "html": "<code>Car, getPrice</code>"
        },
        {
          "key": "D",
          "html": "<code>Car, displayCar</code>"
        },
        {
          "key": "E",
          "html": "<code>Inventory, displayAllCars</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "物件導向設計與責任分配"
      ],
      "explanationHtml": "<p>移除車輛屬於「管理整體庫存」的行為，不是單一車輛物件本身的責任。若把這種操作放在 <code>Car</code> 類別，會讓單一物件去管理整個集合，違反合理的職責切分，所以應由 <code>Inventory</code> 來負責。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 19,
      "label": "Section I · 第 19 題",
      "promptHtml": "<p>假設 <code>Car</code> 是父類別，而 <code>Sedan</code>、<code>StationWagon</code>、<code>ElectricCar</code>、<code>SUV</code> 是子類別。下列哪個 <code>Car</code> 類別的方法最可能被至少一個子類別覆寫？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>setColor(newColor)</code>"
        },
        {
          "key": "B",
          "html": "<code>getModel()</code>"
        },
        {
          "key": "C",
          "html": "<code>displayCar()</code>"
        },
        {
          "key": "D",
          "html": "<code>setPrice(newPrice)</code>"
        },
        {
          "key": "E",
          "html": "<code>getYear()</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "方法覆寫（Method Overriding）"
      ],
      "explanationHtml": "<p>不同車種最可能差異化的是「如何顯示完整車輛資訊」，例如電動車需要額外顯示電池相關資料。像 <code>getYear()</code>、<code>getModel()</code>、<code>setColor()</code> 這類基本欄位操作通常可以由父類別直接提供，不需要每個子類別覆寫。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 20,
      "label": "Section I · 第 20 題",
      "promptHtml": "<p>考慮下列程式碼：</p>\n<pre><code class=\"language-java\">String word = \"conflagration\";\nint x = word.indexOf(\"flag\");\nString s = word.substring(0, x);</code></pre>\n<p>執行後 <code>s</code> 會是什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "會發生語法錯誤"
        },
        {
          "key": "B",
          "html": "<code>s</code> 會是空字串"
        },
        {
          "key": "C",
          "html": "<code>s</code> 會是 <code>\"flag\"</code>"
        },
        {
          "key": "D",
          "html": "<code>s</code> 會是 <code>\"conf\"</code>"
        },
        {
          "key": "E",
          "html": "<code>s</code> 會是 <code>\"con\"</code>"
        }
      ],
      "answer": "E",
      "topic": [
        "String 方法 `indexOf` 與 `substring`"
      ],
      "explanationHtml": "<p><code>\"flag\"</code> 在 <code>\"conflagration\"</code> 中第一次出現的起始索引是 <code>3</code>。<code>substring(0, 3)</code> 會取出索引 <code>0</code>、<code>1</code>、<code>2</code> 的字元，不含索引 <code>3</code>，所以結果是 <code>\"con\"</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 21,
      "label": "Section I · 第 21 題",
      "promptHtml": "<p>已知二維陣列 <code>mat</code> 至少有一列，並以 row-major（逐列、由左到右）方式走訪。最後一個被存取的元素是哪一個？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>mat[mat.length][mat[0].length]</code>"
        },
        {
          "key": "B",
          "html": "<code>mat[mat[0].length][mat.length]</code>"
        },
        {
          "key": "C",
          "html": "<code>mat[mat.length - 1][mat[0].length - 1]</code>"
        },
        {
          "key": "D",
          "html": "<code>mat[mat[0].length - 1][mat.length - 1]</code>"
        },
        {
          "key": "E",
          "html": "<code>mat[mat.length - 1][mat.length - 1]</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "二維陣列與 row-major 順序"
      ],
      "explanationHtml": "<p>row-major 是一列一列地走，先走完第 0 列，再走第 1 列。最後一個元素一定落在最後一列的最後一欄，所以正確位置是 <code>mat[mat.length - 1][mat[0].length - 1]</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 22,
      "label": "Section I · 第 22 題",
      "promptHtml": "<p>某班 30 位學生用 1 到 10 分評價資訊老師。<code>responses</code> 是 30 個元素的整數陣列；<code>freq</code> 是 11 個元素的整數陣列，用來計算每個分數出現的次數，其中 <code>freq[0]</code> 不使用。</p>\n<pre><code class=\"language-java\">public class StudentEvaluations\n{\n    public static void main(String args[])\n    {\n        int[] responses = {6,6,7,8,10,1,5,4,6,7,\n                           5,4,3,4,4,9,8,6,7,10,\n                           6,7,8,8,9,6,7,8,9,2};\n        int[] freq = new int[11];\n\n        for (int i = 0; i &lt; responses.length; i++)\n            freq[responses[i]]++;\n\n        System.out.print(\"rating  frequency\\n\");\n        for (int rating = 1; rating &lt; freq.length; rating++)\n            System.out.print(rating + \" \" + freq[rating] + \"\\n\");\n    }\n}</code></pre>\n<p>若 <code>responses</code> 初始化串列最後一個值誤植成 <code>12</code> 而不是 <code>2</code>，執行結果為何？</p>",
      "options": [
        {
          "key": "A",
          "html": "輸出表中會列出評分 12、次數 1"
        },
        {
          "key": "B",
          "html": "輸出表中會列出評分 1、次數 12"
        },
        {
          "key": "C",
          "html": "會拋出 <code>ArrayIndexOutOfBoundsException</code>"
        },
        {
          "key": "D",
          "html": "會拋出 <code>StringIndexOutOfBoundsException</code>"
        },
        {
          "key": "E",
          "html": "會拋出 <code>NullPointerException</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "陣列索引與執行期例外"
      ],
      "explanationHtml": "<p><code>freq</code> 陣列長度為 <code>11</code>，合法索引只有 <code>0</code> 到 <code>10</code>。如果回應值出現 <code>12</code>，程式就會做 <code>freq[12]++</code>，這會超出陣列界線並丟出 <code>ArrayIndexOutOfBoundsException</code>。這題考的是「值的範圍」和「索引的範圍」是否一致。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 23,
      "label": "Section I · 第 23 題",
      "promptHtml": "<p>題目 23 到 25 參考以下類別：</p>\n<pre><code class=\"language-java\">public class Employee\n{\n    private String name;\n    private int employeeNum;\n    private double salary, taxWithheld;\n\n    public Employee(String aName, int empNum, double aSalary, double aTax)\n    { /* implementation not shown */ }\n\n    /** return pre-tax salary */\n    public double getSalary()\n    { return salary; }\n\n    public String getName()\n    { return name; }\n\n    public int getEmployeeNum()\n    { return employeeNum; }\n\n    public double getTax()\n    { return taxWithheld; }\n\n    public double computePay()\n    { return salary - taxWithheld; }\n}\n\npublic class PartTimeEmployee extends Employee\n{\n    private double payFraction;\n\n    public PartTimeEmployee(String aName, int empNum, double aSalary,\n                            double aTax, double aPayFraction)\n    { /* implementation not shown */ }\n\n    public double getPayFraction()\n    { return payFraction; }\n\n    public double computePay()\n    { return getSalary() * payFraction - getTax(); }\n}\n\npublic class Consultant extends Employee\n{\n    private static final double BONUS = 5000;\n\n    public Consultant(String aName, int empNum, double aSalary, double aTax)\n    { /* implementation not shown */ }\n\n    public double computePay()\n    { /* implementation code */ }\n}</code></pre>\n<p><code>Consultant</code> 類別中的 <code>computePay</code> 需要在扣稅後再加上獎金。以下哪些可作為正確實作？</p>\n<pre><code class=\"language-java\">I.   return super.computePay() + BONUS;\nII.  super.computePay();\n     return getSalary() + BONUS;\nIII. return getSalary() - getTax() + BONUS;</code></pre>",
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
          "html": "I 和 II"
        }
      ],
      "answer": "D",
      "topic": [
        "繼承下的方法覆寫與重用父類別邏輯"
      ],
      "explanationHtml": "<p>若獎金員工的淨薪資應該是「原本薪資扣稅後，再加上 bonus」，那麼 <code>I</code> 正確地使用父類別方法結果再加獎金。<code>III</code> 直接寫成 <code>salary - tax + bonus</code> 也等價；<code>II</code> 若只在總薪資上操作卻忽略原本的扣稅規則，就不符合題目要求。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 24,
      "label": "Section I · 第 24 題",
      "promptHtml": "<p>考慮下列合法宣告：</p>\n<pre><code class=\"language-java\">Employee e = new Employee(\"Noreen Rizvi\", 304, 65000, 10000);\nEmployee p = new PartTimeEmployee(\"Rafael Frongillo\", 287, 40000, 7000, 0.8);\nEmployee c = new Consultant(\"Dan Lepage\", 694, 55000, 8500);</code></pre>\n<p>以下哪個方法呼叫會造成錯誤？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>double x = e.computePay();</code>"
        },
        {
          "key": "B",
          "html": "<code>double y = p.computePay();</code>"
        },
        {
          "key": "C",
          "html": "<code>String n = c.getName();</code>"
        },
        {
          "key": "D",
          "html": "<code>int num = p.getEmployeeNum();</code>"
        },
        {
          "key": "E",
          "html": "<code>double g = p.getPayFraction();</code>"
        }
      ],
      "answer": "E",
      "topic": [
        "參考變數型別與可呼叫方法"
      ],
      "explanationHtml": "<p>編譯器判斷能不能呼叫某方法，看的是參考變數的編譯期型別，不是執行期的實際物件。若 <code>p</code> 宣告成 <code>Employee</code>，那麼只能直接呼叫 <code>Employee</code> 已知的方法；<code>getPayFraction()</code> 是 <code>PartTimeEmployee</code> 才有的方法，因此無法直接使用。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 25,
      "label": "Section I · 第 25 題",
      "promptHtml": "<p>考慮下列方法：</p>\n<pre><code class=\"language-java\">/** Writes Employee name and pay on one line. */\npublic static void writePayInfo(Employee e)\n{\n    System.out.println(e.getName() + \" \" + e.computePay());\n}</code></pre>\n<p>執行以下程式：</p>\n<pre><code class=\"language-java\">Employee[] empList = new Employee[3];\n\nempList[0] = new Employee(\"Lila Fontes\", 1, 10000, 850);\nempList[1] = new Consultant(\"Momo Liu\", 2, 50000, 8000);\nempList[2] = new PartTimeEmployee(\"Moses Wilks\", 3, 25000, 3750, 0.6);\n\nfor (Employee e : empList)\n    writePayInfo(e);</code></pre>\n<p>會發生什麼事？</p>",
      "options": [
        {
          "key": "A",
          "html": "會拋出 <code>NullPointerException</code>"
        },
        {
          "key": "B",
          "html": "會拋出 <code>ArrayIndexOutOfBoundsException</code>"
        },
        {
          "key": "C",
          "html": "編譯時錯誤：<code>Consultant</code> 類別沒有 <code>getName</code>"
        },
        {
          "key": "D",
          "html": "編譯時錯誤：不能建立 <code>Employee</code> 物件"
        },
        {
          "key": "E",
          "html": "會印出員工姓名與對應薪資"
        }
      ],
      "answer": "E",
      "topic": [
        "多型陣列與動態方法派發"
      ],
      "explanationHtml": "<p><code>Employee[]</code> 陣列可以同時存放 <code>Employee</code> 及其子類別物件。當程式逐一呼叫 <code>computePay()</code> 時，Java 會根據每個元素的實際型別選擇正確版本的方法，所以所有敘述都能正常運作。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 26,
      "label": "Section I · 第 26 題",
      "promptHtml": "<p>已知整數陣列 <code>arr</code> 已初始化。下列程式片段用 <code>count</code> 紀錄 <code>arr</code> 中正數的個數：</p>\n<pre><code class=\"language-java\">int count = 0, index = 0;\nwhile (index &lt; arr.length)\n{\n    if (arr[index] &gt; 0)\n        count++;\n    index++;\n}</code></pre>\n<p>以下哪個寫法與上面等價？</p>\n<pre><code class=\"language-java\">I.   int count = 0;\n     for (int num : arr)\n     {\n         if (arr[num] &gt; 0)\n             count++;\n     }\n\nII.  int count = 0;\n     for (int num : arr)\n     {\n         if (num &gt; 0)\n             count++;\n     }\n\nIII. int count = 0;\n     for (int i = 0; i &lt; arr.length; i++)\n     {\n         if (arr[i] &gt; 0)\n             count++;\n     }</code></pre>",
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
          "html": "I 和 III"
        }
      ],
      "answer": "D",
      "topic": [
        "陣列走訪與等價程式重寫"
      ],
      "explanationHtml": "<p><code>II</code> 直接對每個元素值進行判斷，語意與原程式相同。<code>III</code> 用索引版 <code>for</code> 逐項檢查也等價；只有 <code>I</code> 錯把元素值當成索引使用，這會改變邏輯甚至可能造成例外。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 27,
      "label": "Section I · 第 27 題",
      "promptHtml": "<p>方陣宣告如下：</p>\n<pre><code class=\"language-java\">int[][] mat = new int[SIZE][SIZE];</code></pre>\n<p>考慮方法：</p>\n<pre><code class=\"language-java\">public static void mystery(int[][] mat, int value, int top, int left,\n                           int bottom, int right)\n{\n    for (int i = left; i &lt;= right; i++)\n    {\n        mat[top][i] = value;\n        mat[bottom][i] = value;\n    }\n    for (int i = top + 1; i &lt;= bottom - 1; i++)\n    {\n        mat[i][left] = value;\n        mat[i][right] = value;\n    }\n}</code></pre>\n<p>在不考慮索引越界的前提下，<code>mystery</code> 最符合下列哪一種描述？</p>",
      "options": [
        {
          "key": "A",
          "html": "把 <code>value</code> 放在矩形四角"
        },
        {
          "key": "B",
          "html": "把 <code>value</code> 放在正方形兩條對角線"
        },
        {
          "key": "C",
          "html": "把 <code>value</code> 放進整個矩形所有元素"
        },
        {
          "key": "D",
          "html": "把 <code>value</code> 放在矩形邊框所有元素"
        },
        {
          "key": "E",
          "html": "只把 <code>value</code> 放在矩形最上列與最下列"
        }
      ],
      "answer": "D",
      "topic": [
        "二維陣列邊界處理"
      ],
      "explanationHtml": "<p>第一個迴圈會將上邊和下邊全部設值，第二個迴圈則處理左邊和右邊。中間區域不會被填入，因此最後形成的是一個矩形邊框，而不是整個填滿的矩形。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 28,
      "label": "Section I · 第 28 題",
      "promptHtml": "<p>考慮下列宣告：</p>\n<pre><code class=\"language-java\">ArrayList&lt;Integer&gt; list = new ArrayList&lt;Integer&gt;();</code></pre>\n<p>以下哪些程式片段可以把 1 到 10 的整數（順序不限）放入空的 <code>list</code>？</p>\n<pre><code class=\"language-java\">I.   for (int i = 0; i &lt; 10; i++)\n         list.add(i + 1);\n\nII.  for (int i = 0; i &lt; 10; i++)\n         list.add(i, i + 1);\n\nIII. for (int i = 9; i &gt;= 0; i--)\n         list.add(i, i + 1);</code></pre>",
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
          "html": "I、II、III"
        }
      ],
      "answer": "D",
      "topic": [
        "ArrayList 插入規則"
      ],
      "explanationHtml": "<p><code>I</code> 使用 <code>add(value)</code> 依序把元素加到尾端，自然合法。<code>II</code> 在每一步都把新元素插到目前長度允許的位置 <code>i</code>，也合法；<code>III</code> 卻一開始就在空串列呼叫 <code>add(9, 10)</code>，索引 <code>9</code> 根本不存在，因此會出錯。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 29,
      "label": "Section I · 第 29 題",
      "promptHtml": "<p>假設 <code>Book</code> 類別有 <code>compareTo</code> 方法；若 <code>b1.compareTo(b2)</code> 為負數，表示 <code>b1 &lt; b2</code>；為正數表示 <code>b1 &gt; b2</code>；為 0 表示相等。</p>\n<pre><code class=\"language-java\">/** Precondition:\n *  - books is initialized with Book objects.\n *  - books.length &gt; 0.\n */\npublic static int findMin(Book[] books)\n{\n    int minPos = 0;\n    for (int index = 1; index &lt; books.length; index++)\n    {\n        if ( /* condition */ )\n        {\n            minPos = index;\n        }\n    }\n    return minPos;\n}</code></pre>\n<p>以下哪個條件能讓 <code>findMin</code> 正常回傳「最小」書籍的索引？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>books[index] &lt; books[minPos]</code>"
        },
        {
          "key": "B",
          "html": "<code>books[index] &gt; books[minPos]</code>"
        },
        {
          "key": "C",
          "html": "<code>books[index].compareTo(books[minPos]) &gt; 0</code>"
        },
        {
          "key": "D",
          "html": "<code>books[index].compareTo(books[minPos]) &gt;= 0</code>"
        },
        {
          "key": "E",
          "html": "<code>books[index].compareTo(books[minPos]) &lt; 0</code>"
        }
      ],
      "answer": "E",
      "topic": [
        "`compareTo` 與線性搜尋最小值"
      ],
      "explanationHtml": "<p>要更新最小值的位置，條件必須是「目前檢查的書比暫存最小值更小」。依題目提供的 <code>compareTo</code> 定義，這表示 <code>books[index].compareTo(books[minPos]) &lt; 0</code>，所以選 <code>E</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 30,
      "label": "Section I · 第 30 題",
      "promptHtml": "<p>考慮靜態方法 <code>removeNegs</code>：</p>\n<pre><code class=\"language-java\">/** Precondition: list is an ArrayList&lt;Integer&gt;.\n *  Postcondition: All negative values have been removed from list.\n */\npublic static void removeNegs(ArrayList&lt;Integer&gt; list)\n{\n    int index = 0;\n    while (index &lt; list.size())\n    {\n        if (list.get(index).intValue() &lt; 0)\n        {\n            list.remove(index);\n        }\n        index++;\n    }\n}</code></pre>\n<p>對下列哪一個串列，這個方法不會如預期運作？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>6 -1 -2 5</code>"
        },
        {
          "key": "B",
          "html": "<code>-1 2 -3 4</code>"
        },
        {
          "key": "C",
          "html": "<code>2 4 6 8</code>"
        },
        {
          "key": "D",
          "html": "<code>-3</code>"
        },
        {
          "key": "E",
          "html": "<code>1 2 3 -8</code>"
        }
      ],
      "answer": "A",
      "topic": [
        "ArrayList 移除元素與索引位移"
      ],
      "explanationHtml": "<p>從前往後刪除元素時，後面的元素會自動左移，但索引變數仍繼續遞增，可能跳過緊接在後的一個元素。串列 <code>6, -1, -2, 5</code> 中，刪掉 <code>-1</code> 後 <code>-2</code> 會移到前一格，接著索引加一，就直接跳過它，因此方法失敗。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 31,
      "label": "Section I · 第 31 題",
      "promptHtml": "<p>有一個排好序的 120 個整數清單，要搜尋是否包含值 <code>100</code>。若使用最有效率的搜尋演算法，最多需要檢查幾個元素？</p>",
      "options": [
        {
          "key": "A",
          "html": "7"
        },
        {
          "key": "B",
          "html": "8"
        },
        {
          "key": "C",
          "html": "20"
        },
        {
          "key": "D",
          "html": "100"
        },
        {
          "key": "E",
          "html": "120"
        }
      ],
      "answer": "A",
      "topic": [
        "二分搜尋（Binary Search）"
      ],
      "explanationHtml": "<p>已排序的 120 個元素，用最有效率的搜尋方式就是二分搜尋。二分搜尋每次把範圍減半，只要找到最小的 <code>k</code> 使得 <code>2^k &gt;= 120</code> 即可；因為 <code>2^7 = 128</code>，所以最壞情況只需要 7 次比較。答案為 <strong>A（7）</strong>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 32,
      "label": "Section I · 第 32 題",
      "promptHtml": "<p>考慮一個已排序陣列 <code>arr</code>，有 <code>n</code> 個元素，其中 <code>n</code> 很大且為偶數。在哪些情況下，循序搜尋會比二分搜尋快？</p>\n<pre><code class=\"language-text\">I.   目標值不在清單中\nII.  目標值位於清單第一個位置\nIII. 目標值位於 arr[1 + n/2]</code></pre>",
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
          "html": "I 和 II"
        }
      ],
      "answer": "B",
      "topic": [
        "搜尋法效率比較"
      ],
      "explanationHtml": "<p>循序搜尋只有在目標非常靠前時才可能優於二分搜尋。若目標在第一個位置，循序搜尋一次就結束；若目標不存在或位於靠中間位置，二分搜尋通常會更快，因此只有 <code>II</code> 成立。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 33,
      "label": "Section I · 第 33 題",
      "promptHtml": "<p>考慮下列資料欄位與方法：</p>\n<pre><code class=\"language-java\">private int[] arr;\n\n/** Precondition: arr.length &gt; 0 and index &lt; arr.length. */\npublic void remove(int index)\n{\n    int[] b = new int[arr.length - 1];\n    int count = 0;\n    for (int i = 0; i &lt; arr.length; i++)\n    {\n        if (i != index)\n        {\n            b[count] = arr[i];\n            count++;\n        }\n    }\n    /* assertion */\n    arr = b;\n}</code></pre>\n<p>執行到 <code>/* assertion */</code> 時，以下哪個敘述為真？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>b[k] == arr[k]</code>，對所有 <code>0 &lt;= k &lt; arr.length</code>"
        },
        {
          "key": "B",
          "html": "<code>b[k] == arr[k + 1]</code>，對所有 <code>0 &lt;= k &lt; arr.length</code>"
        },
        {
          "key": "C",
          "html": "<code>b[k] == arr[k]</code>，對所有 <code>0 &lt;= k &lt;= index</code>；且 <code>b[k] == arr[k + 1]</code>，對所有 <code>index &lt; k &lt; arr.length - 1</code>"
        },
        {
          "key": "D",
          "html": "<code>b[k] == arr[k]</code>，對所有 <code>0 &lt;= k &lt; index</code>；且 <code>b[k] == arr[k + 1]</code>，對所有 <code>index &lt;= k &lt; arr.length - 1</code>"
        },
        {
          "key": "E",
          "html": "<code>b[k] == arr[k]</code>，對所有 <code>0 &lt;= k &lt; index</code>；且 <code>b[k] == arr[k + 1]</code>，對所有 <code>index &lt;= k &lt; arr.length</code>"
        }
      ],
      "answer": "D",
      "topic": [
        "陣列刪除與索引映射"
      ],
      "explanationHtml": "<p>建立新陣列 <code>b</code> 後，刪除位置前面的元素索引不變，會原樣複製過去。從被刪除位置開始，<code>b</code> 的每個元素都來自原本 <code>arr</code> 的下一格，也就是 <code>arr[k + 1]</code>，因此答案為 <code>D</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 34,
      "label": "Section I · 第 34 題",
      "promptHtml": "<p>考慮下列程式片段：</p>\n<pre><code class=\"language-java\">for (int n = 25; n &gt;= 0; n /= 2)\n    System.out.println(n);</code></pre>\n<p>當這段程式執行時，<code>for</code> 迴圈會跑幾次？</p>",
      "options": [
        {
          "key": "A",
          "html": "少於 5 次"
        },
        {
          "key": "B",
          "html": "介於 5 到 12 次（含）"
        },
        {
          "key": "C",
          "html": "介於 13 到 25 次（含）"
        },
        {
          "key": "D",
          "html": "介於 26 到 100 次（含）"
        },
        {
          "key": "E",
          "html": "超過 100 次"
        }
      ],
      "answer": "E",
      "topic": [
        "迴圈終止條件與無限迴圈"
      ],
      "explanationHtml": "<p><code>n</code> 會依序變成 <code>25, 12, 6, 3, 1, 0</code>。當 <code>n</code> 變成 <code>0</code> 後，條件 <code>n &gt;= 0</code> 仍然成立，而且 <code>0 / 2</code> 還是 <code>0</code>，所以變數不再改變，迴圈永遠不會結束。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 35,
      "label": "Section I · 第 35 題",
      "promptHtml": "<p>題目 35 到 37 參考以下類別：</p>\n<pre><code class=\"language-java\">public class TennisPlayer\n{\n    private String name;\n    public TennisPlayer(String aName)\n    { name = aName; }\n    public boolean serve()\n    { /* implementation not shown */ }\n}\n\npublic class GoodPlayer extends TennisPlayer\n{\n    public GoodPlayer(String aName)\n    { /* implementation not shown */ }\n    public boolean serve()\n    { /* implementation not shown */ }\n}\n\npublic class WeakPlayer extends TennisPlayer\n{\n    public WeakPlayer(String aName)\n    { /* implementation not shown */ }\n\n    /** Returns true if serve is in (45% probability),\n     * false if serve is out (55% probability).\n     */\n    public boolean serve()\n    { /* implementation not shown */ }\n}</code></pre>\n<p>以下哪個宣告會造成錯誤？假設建構子皆正確實作。</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>WeakPlayer t = new TennisPlayer(\"Smith\");</code>"
        },
        {
          "key": "B",
          "html": "<code>TennisPlayer g = new GoodPlayer(\"Jones\");</code>"
        },
        {
          "key": "C",
          "html": "<code>TennisPlayer w = new WeakPlayer(\"Henry\");</code>"
        },
        {
          "key": "D",
          "html": "<code>TennisPlayer p = null;</code>"
        },
        {
          "key": "E",
          "html": "<code>WeakPlayer q = new WeakPlayer(\"Grady\");</code>"
        }
      ],
      "answer": "A",
      "topic": [
        "繼承型別相容性"
      ],
      "explanationHtml": "<p>父類別參考可以存子類別物件，但子類別參考不能直接接父類別物件。<code>WeakPlayer t = new TennisPlayer(\"Smith\");</code> 正是這種不合法的方向，因此會造成編譯錯誤；其餘選項都合法。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 36,
      "label": "Section I · 第 36 題",
      "promptHtml": "<p>參考 <code>WeakPlayer</code> 的 <code>serve</code> 方法：</p>\n<pre><code class=\"language-java\">/** Returns true if serve is in (45% probability),\n * false if serve is out (55% probability).\n */\npublic boolean serve()\n{ /* implementation */ }</code></pre>\n<p>以下哪些實作符合後置條件？</p>\n<pre><code class=\"language-java\">I.   double value = Math.random();\n     return value &gt;= 0 || value &lt; 0.45;\n\nII.  double value = Math.random();\n     return value &lt; 0.45;\n\nIII. int val = (int) (Math.random() * 100);\n     return val &lt; 45;</code></pre>",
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
          "html": "I、II、III"
        }
      ],
      "answer": "D",
      "topic": [
        "亂數機率模擬"
      ],
      "explanationHtml": "<p><code>Math.random()</code> 的結果範圍是 <code>[0, 1)</code>，所以 <code>value &lt; 0.45</code> 會有 45% 的機率成立。把 <code>Math.random() * 100</code> 轉成整數後，會得到 <code>0</code> 到 <code>99</code>，其中 <code>0</code> 到 <code>44</code> 一共 45 個值，因此 <code>val &lt; 45</code> 也正確；反而 <code>I</code> 因為 <code>value &gt;= 0</code> 永遠為真，所以會 100% 回傳 <code>true</code>。因此正確敘述組合是 <code>II</code> 和 <code>III</code>，校準後對應選項 <code>D</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 37,
      "label": "Section I · 第 37 題",
      "promptHtml": "<p>考慮下列類別：</p>\n<pre><code class=\"language-java\">public class Beginner extends WeakPlayer\n{\n    private double costOfLessons;\n    // methods of Beginner class\n}</code></pre>\n<p>另有以下宣告與方法：</p>\n<pre><code class=\"language-java\">TennisPlayer w = new WeakPlayer(\"Harry\");\nTennisPlayer b = new Beginner(\"Dick\");\nBeginner bp = new Beginner(\"Ted\");\n\npublic void giveEncouragement(WeakPlayer t)\n{ /* implementation not shown */ }</code></pre>\n<p>以下哪個方法呼叫會造成錯誤？</p>\n<pre><code class=\"language-java\">I.   giveEncouragement(w);\nII.  giveEncouragement(b);\nIII. giveEncouragement(bp);</code></pre>",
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
          "html": "I、II、III"
        }
      ],
      "answer": "D",
      "topic": [
        "多型、參考型別與方法參數相容性"
      ],
      "explanationHtml": "<p>方法 <code>giveEncouragement</code> 的參數型別是 <code>WeakPlayer</code>，編譯器只看呼叫時變數的宣告型別。<code>w</code> 和 <code>b</code> 雖然可能參考到 <code>WeakPlayer</code> 或其子類別物件，但它們的變數型別都是 <code>TennisPlayer</code>，因此不能直接傳入；<code>bp</code> 的宣告型別是 <code>Beginner</code>，而 <code>Beginner</code> 繼承自 <code>WeakPlayer</code>，所以可以。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 38,
      "label": "Section I · 第 38 題",
      "promptHtml": "<p>某個矩陣類別有如下宣告：</p>\n<pre><code class=\"language-java\">private int[][] mat = new int[numRows][numCols];</code></pre>\n<p>考慮下列方法：</p>\n<pre><code class=\"language-java\">public void doSomething()\n{\n    int width = mat[0].length;\n    int numRows = mat.length;\n    for (int row = 0; row &lt; numRows; row++)\n        for (int col = 0; col &lt; width / 2; col++)\n            mat[row][col] = mat[row][width - 1 - col];\n}</code></pre>\n<p>若 <code>mat</code> 目前值為：</p>\n<pre><code class=\"language-text\"> 1   2   3   4   5   6\n 1   3   5   7   9  11</code></pre>\n<p>呼叫 <code>doSomething()</code> 後，<code>mat</code> 會變成哪一個？</p>",
      "options": [
        {
          "key": "A",
          "html": "<pre><code class=\"language-text\"> 1   2   3   3   2   1\n 1   3   5   5   3   1</code></pre>"
        },
        {
          "key": "B",
          "html": "<pre><code class=\"language-text\"> 6   5   4   4   5   6\n11   9   7   7   9  11</code></pre>"
        },
        {
          "key": "C",
          "html": "<pre><code class=\"language-text\"> 6   5   4   3   2   1\n11   9   7   5   3   1</code></pre>"
        },
        {
          "key": "D",
          "html": "<pre><code class=\"language-text\"> 1   2   3   4   5   6\n 1   3   5   7   9  11</code></pre>"
        },
        {
          "key": "E",
          "html": "<pre><code class=\"language-text\"> 1   3   5   7   9  11\n 1   3   5   7   9  11</code></pre>"
        }
      ],
      "answer": "B",
      "topic": [
        "二維陣列內容更新與鏡像複製"
      ],
      "explanationHtml": "<p>內層迴圈將左半邊每個位置改成右半邊對應位置的值，所以不是交換，而是「覆蓋」。第一列 <code>123456</code> 會變成 <code>654456</code>；第二列 <code>1 3 5 7 9 11</code> 會變成 <code>11 9 7 7 9 11</code>，因此符合選項 <code>B</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 39,
      "label": "Section I · 第 39 題",
      "promptHtml": "<p>題目 39 與 40 參考以下資訊：</p>\n<p>已知整數陣列 <code>arr</code> 已按照遞增順序排序。<code>findMost</code> 方法要找出出現次數最多的值；如果所有值都只出現一次，回傳 <code>-1</code>。若有多個值並列最多，回傳其中任一個即可。</p>\n<p>例如：</p>\n<ul><li><code>arr = [1,5,7,7,10]</code>，應回傳 <code>7</code></li><li><code>arr = [2,2,2,7,8,8,9,9,9]</code>，可回傳 <code>2</code> 或 <code>9</code></li><li><code>arr = [1,2,7,8]</code>，應回傳 <code>-1</code></li></ul>\n<pre><code class=\"language-java\">/** Precondition: arr sorted in increasing order. */\npublic static int findMost(int[] arr)\n{\n    int index = 0;\n    int count = 1;\n    int maxCountSoFar = 1;\n    int mostSoFar = arr[0];\n\n    while (index &lt; arr.length - 1)\n    {\n        while (index &lt; arr.length - 1 &amp;&amp;\n               arr[index] == arr[index + 1])\n        {\n            count++;\n            index++;\n        }\n\n        if (count &gt; maxCountSoFar)\n        {\n            maxCountSoFar = count;\n            mostSoFar = arr[index];\n        }\n\n        index++;\n    }\n\n    if (maxCountSoFar == 1)\n        return -1;\n    else\n        return mostSoFar;\n}</code></pre>\n<p><code>findMost</code> 並不總是能正確運作。若 <code>arr</code> 為下列哪一組值時，會回傳錯誤結果？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>[1,2,3,4,5]</code>"
        },
        {
          "key": "B",
          "html": "<code>[6,6,6,6]</code>"
        },
        {
          "key": "C",
          "html": "<code>[1,2,2,3,4,5]</code>"
        },
        {
          "key": "D",
          "html": "<code>[1,1,3,4,5,5,5,7]</code>"
        },
        {
          "key": "E",
          "html": "<code>[2,2,2,4,5,5]</code>"
        }
      ],
      "answer": "E",
      "topic": [
        "排序陣列中的次數統計"
      ],
      "explanationHtml": "<p><code>count</code> 用來記錄目前這一段連續相同值的出現次數，但程式在處理完一段後沒有把它重設回 <code>1</code>。因此在 <code>[2,2,2,4,5,5]</code> 中，計數會錯誤延續到後面的 <code>5</code>，使方法誤判出現次數最多的值。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 40,
      "label": "Section I · 第 40 題",
      "promptHtml": "<p>延續上一題，應做哪個修改，才能讓 <code>findMost</code> 正常運作？</p>",
      "options": [
        {
          "key": "A",
          "html": "在第 20 與 21 行之間加入 <code>count = 1;</code>"
        },
        {
          "key": "B",
          "html": "在第 21 與 22 行之間加入 <code>count = 1;</code>"
        },
        {
          "key": "C",
          "html": "在第 16 與 17 行之間加入 <code>count = 1;</code>"
        },
        {
          "key": "D",
          "html": "在第 23 與 24 行之間加入 <code>count = 0;</code>"
        },
        {
          "key": "E",
          "html": "在第 23 與 24 行之間加入 <code>count = 1;</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "除錯與迴圈狀態重設"
      ],
      "explanationHtml": "<p>程式每處理完一個「連續相同值區塊」後，下一輪應該重新從 <code>1</code> 開始計算新的值。若不重設 <code>count</code>，後面區塊的計數會接續前一段的結果，造成錯誤，因此必須在第 21 與第 22 行之間加入 <code>count = 1;</code>。</p>"
    }
  ],
  "sectionB": [
    {
      "type": "free-response",
      "number": 1,
      "label": "Section II · 第 1 題",
      "promptHtml": "<p><code>WordSet</code> 類別的部分實作如下。它用來儲存一組 <code>String</code> 物件，集合中的單字沒有特定順序，且不會有重複值。每個單字只包含大寫英文字母。</p>\n<pre><code class=\"language-java\">public class WordSet\n{\n    /** Constructor initializes set to empty. */\n    public WordSet()\n    { /* implementation not shown */ }\n\n    /** Returns the number of words in set. */\n    public int size()\n    { /* implementation not shown */ }\n\n    /** Adds word to set. */\n    public void insert(String word)\n    { /* implementation not shown */ }\n\n    /** Removes word from set if present, else does nothing. */\n    public void remove(String word)\n    { /* implementation not shown */ }\n\n    /** Returns kth word in alphabetical order, where 1 &lt;= k &lt;= size(). */\n    public String findKth(int k)\n    { /* implementation not shown */ }\n\n    /** Returns true if set contains word, false otherwise. */\n    public boolean contains(String word)\n    { /* implementation not shown */ }\n\n    // Other instance variables, constructors, and methods are not shown.\n}</code></pre>\n<p><code>findKth</code> 會回傳集合中字典序第 <code>k</code> 個單字，即使 <code>WordSet</code> 內部的儲存結構本身未排序也一樣。<code>k</code> 的範圍從 <code>1</code> 到 <code>N</code>，其中 <code>N</code> 是集合中的單字數量。例如，若 <code>WordSet s</code> 儲存的單字為 <code>{\"GRAPE\", \"PEAR\", \"FIG\", \"APPLE\"}</code>，則：</p>\n<table><thead><tr><th><code>k</code></th><th><code>s.findKth(k)</code> 的值</th></tr></thead><tbody><tr><td>1</td><td><code>APPLE</code></td></tr><tr><td>2</td><td><code>FIG</code></td></tr><tr><td>3</td><td><code>GRAPE</code></td></tr><tr><td>4</td><td><code>PEAR</code></td></tr></tbody></table>\n<h4>類別資訊</h4>\n<pre><code class=\"language-java\">public class WordSet\n\npublic WordSet()\npublic int size()\npublic void insert(String word)\npublic void remove(String word)\npublic String findKth(int k)\npublic boolean contains(String word)</code></pre>\n<h4>(a)</h4>\n<p>撰寫一個用戶端方法 <code>countA</code>，回傳 <code>WordSet s</code> 中以字母 <code>\"A\"</code> 開頭的單字數量。撰寫時可以呼叫 <code>WordSet</code> 類別中的任何方法，並假設其行為皆符合規格。</p>\n<p>完成方法 <code>countA</code>。</p>\n<pre><code class=\"language-java\">/** Returns the number of words in s that begin with \"A\". */\npublic static int countA(WordSet s)</code></pre>\n<h4>(b)</h4>\n<p>撰寫一個用戶端方法 <code>removeA</code>，將非 <code>null</code> 的 <code>WordSet</code> 中所有以 <code>\"A\"</code> 開頭的單字移除。如果 <code>s</code> 中沒有這類單字，<code>removeA</code> 不做任何事。撰寫時可以呼叫第 (a) 小題指定的 <code>countA</code>，並假設 <code>countA</code> 的行為正確，無論你在第 (a) 小題寫了什麼。</p>\n<p>完成方法 <code>removeA</code>。</p>\n<pre><code class=\"language-java\">/**\n * Removes from WordSet s all words that begin with the letter \"A\".\n * Precondition: WordSet s is not null.\n * Postcondition: WordSet s contains no words that begin with \"A\",\n * but is otherwise unchanged.\n */\npublic static void removeA(WordSet s)</code></pre>",
      "topic": [
        "AP Computer Science A / Java：`ArrayList` 與抽象資料型別操作",
        "AP Computer Science A / Java：client code 設計與既有 API 的正確重用"
      ],
      "explanationHtml": "<h4>解題核心</h4><ul><li><code>countA</code> 不需要知道 <code>WordSet</code> 的內部儲存方式，只要用題目提供的 <code>size()</code> 與 <code>findKth()</code> 逐一檢查即可。</li><li><code>removeA</code> 的關鍵是避免一邊走訪、一邊因刪除造成排序位置改變而漏刪；因為所有以 <code>A</code> 開頭的單字在字典序中會排在最前面，所以每次刪掉 <code>findKth(1)</code> 就能安全處理。</li></ul><h4>步驟說明</h4><ol><li>在 <code>countA</code> 中，令計數器從 <code>0</code> 開始。</li><li>用 <code>k = 1</code> 走到 <code>s.size()</code>，每次取出 <code>s.findKth(k)</code>。</li><li>若該單字第一個字母是 <code>\"A\"</code>，就把計數器加一。</li><li>在 <code>removeA</code> 中，先呼叫 <code>countA(s)</code> 得到需要刪除的單字數量。</li><li>重複執行固定次數，每次都取目前字典序第一個單字 <code>findKth(1)</code> 並移除。</li></ol>",
      "code": "public class WordSetClient\n{\n    /** 回傳集合中以字母 A 開頭的單字數量。 */\n    public static int countA(WordSet s)\n    {\n        // count 用來累計符合條件的單字數量。\n        int count = 0;\n\n        for (int k = 1; k <= s.size(); k++)\n        {\n            String word = s.findKth(k);\n\n            if (word.substring(0, 1).equals(\"A\"))\n            {\n                count++;\n            }\n        }\n\n        return count;\n    }\n\n    /**\n     * 移除集合中所有以字母 A 開頭的單字。\n     * 前置條件：s 不為 null。\n     */\n    public static void removeA(WordSet s)\n    {\n        // numToRemove 用來記錄一開始有多少個 A 開頭單字。\n        int numToRemove = countA(s);\n\n        for (int i = 0; i < numToRemove; i++)\n        {\n            String firstWord = s.findKth(1);\n            s.remove(firstWord);\n        }\n    }\n}",
      "programNoteHtml": "<ul><li>這題不是在考你自己實作集合，而是在考「如何正確使用既有方法」。</li><li><code>countA</code> 的時間複雜度來自 <code>findKth</code> 的呼叫次數，但在 AP CSA 題目中只要邏輯正確即可。</li><li><code>removeA</code> 若嘗試用 <code>for (k = 1; k &lt;= s.size(); k++)</code> 邊掃邊刪，會因刪除後排名改變而容易漏掉元素；先算數量再反覆刪最前面的 <code>A</code> 單字是更穩定的 client-code 寫法。</li></ul>"
    },
    {
      "type": "free-response",
      "number": 2,
      "label": "Section II · 第 2 題",
      "promptHtml": "<p>某服飾店販售鞋子、褲子與上衣。商店也允許顧客購買「穿搭組合（outfit）」，一組包含三件商品：一雙鞋、一件褲子與一件上衣。</p>\n<p>每件服飾商品都有描述文字與價格。四種服飾項目由 <code>Shoes</code>、<code>Pants</code>、<code>Top</code> 與 <code>Outfit</code> 四個類別表示，而這四個類別都繼承自 <code>ClothingItem</code> 類別，如下所示。</p>\n<pre><code class=\"language-java\">public class ClothingItem\n{\n    private String description;\n    private double price;\n\n    public ClothingItem()\n    {\n        description = \"\";\n        price = 0;\n    }\n\n    public ClothingItem(String descr, double aPrice)\n    {\n        description = descr;\n        price = aPrice;\n    }\n\n    public String getDescription()\n    { return description; }\n\n    public double getPrice()\n    { return price; }\n}</code></pre>\n<p><code>ClothingItem</code> 與 <code>Shoes</code>、<code>Pants</code>、<code>Top</code>、<code>Outfit</code> 之間的關係為：這四個子類別都繼承自 <code>ClothingItem</code>。</p>\n<p>商店允許顧客建立 <code>Outfit</code> 物件，每個 <code>Outfit</code> 由一雙鞋、一件褲子與一件上衣組成。<code>Outfit</code> 的描述字串由鞋子、褲子、上衣的描述依序組成，中間以 <code>\"/\"</code> 分隔，最後再接一個空格與 <code>\"outfit\"</code>。</p>\n<p><code>Outfit</code> 的價格規則如下：</p>\n<ul><li>若任兩件商品的價格總和大於或等於 <code>$100</code>，則三件商品總價打 75 折。</li><li>否則三件商品總價打 9 折。</li></ul>\n<p>例如：</p>\n<ul><li><code>sneakers ($40)</code>、<code>blue jeans ($50)</code>、<code>T-shirt ($10)</code> 的穿搭組合，其描述為 <code>\"sneakers/blue jeans/T-shirt outfit\"</code>，價格為 <code>0.90 * (40 + 50 + 10) = $90.00</code>。</li><li><code>loafers ($50)</code>、<code>cutoffs ($20)</code>、<code>dress-shirt ($60)</code> 的穿搭組合，其描述為 <code>\"loafers/cutoffs/dress-shirt outfit\"</code>，價格為 <code>0.75 * (50 + 20 + 60) = $97.50</code>。</li></ul>\n<p>請撰寫 <code>Outfit</code> 子類別，且你的實作只能有一個建構子，此建構子依序接收一雙鞋、一件褲子與一件上衣三個參數。</p>\n<p>使用 <code>Outfit</code> 類別的用戶端程式必須能夠建立 <code>Outfit</code>、取得其描述、並取得其價格。你的實作需使下列程式碼表現如下：</p>\n<pre><code class=\"language-java\">Shoes shoes;\nPants pants;\nTop top;\n\n/* Code to initialize shoes, pants, and top */\n\nClothingItem outfit = new Outfit(shoes, pants, top); // 可正常編譯\nClothingItem outfit = new Outfit(pants, shoes, top); // 編譯期錯誤\nClothingItem outfit = new Outfit(shoes, top, pants); // 編譯期錯誤</code></pre>",
      "topic": [
        "AP Computer Science A / Java：繼承與子類別建構子",
        "AP Computer Science A / Java：`super(...)` 呼叫與物件導向建模"
      ],
      "explanationHtml": "<h4>解題核心</h4><ul><li><code>Outfit</code> 是一種 <code>ClothingItem</code>，所以應該繼承 <code>ClothingItem</code>。</li><li>題目要求只有一個建構子，因此描述與價格都必須在這個建構子建立時一次算好，再透過 <code>super(...)</code> 交給父類別。</li><li>價格判斷不是看總價是否超過 <code>100</code>，而是看任兩件商品的價格總和是否大於等於 <code>100</code>。</li></ul><h4>步驟說明</h4><ol><li>宣告 <code>Outfit extends ClothingItem</code>。</li><li>建構子參數型別固定為 <code>Shoes shoes, Pants pants, Top top</code>，這樣才符合題目要求，也能讓錯誤順序在編譯期被擋掉。</li><li>描述字串依序串接鞋子、褲子、上衣描述，最後補上 <code>\" outfit\"</code>。</li><li>分別取出三件商品價格，先算總價。</li><li>檢查三種兩兩組合，只要任一組價格和大於等於 <code>100</code>，就用 <code>0.75</code>；否則用 <code>0.90</code>。</li></ol>",
      "code": "public class Outfit extends ClothingItem\n{\n    /** 建立一套由鞋子、褲子與上衣組成的穿搭。 */\n    public Outfit(Shoes shoes, Pants pants, Top top)\n    {\n        super(buildDescription(shoes, pants, top), buildPrice(shoes, pants, top));\n    }\n\n    /** 組合穿搭描述文字。 */\n    private static String buildDescription(Shoes shoes, Pants pants, Top top)\n    {\n        return shoes.getDescription() + \"/\" + pants.getDescription() + \"/\"\n                + top.getDescription() + \" outfit\";\n    }\n\n    /** 依題目規則計算穿搭價格。 */\n    private static double buildPrice(Shoes shoes, Pants pants, Top top)\n    {\n        // shoePrice、pantsPrice、topPrice 用來記錄三件商品價格。\n        double shoePrice = shoes.getPrice();\n        double pantsPrice = pants.getPrice();\n        double topPrice = top.getPrice();\n        double total = shoePrice + pantsPrice + topPrice;\n\n        if (shoePrice + pantsPrice >= 100\n                || shoePrice + topPrice >= 100\n                || pantsPrice + topPrice >= 100)\n        {\n            return total * 0.75;\n        }\n\n        return total * 0.90;\n    }\n}",
      "programNoteHtml": "<ul><li>這題考的是「用繼承表達 is-a 關係」以及「在子類別建構子中彙整資料」。</li><li>使用固定型別的建構子參數，也是在利用 Java 的型別系統保證不合法順序無法編譯。</li><li>把描述與價格拆成輔助方法，能讓建構子只保留建立物件所需的主流程，邏輯更清楚。</li></ul>"
    },
    {
      "type": "free-response",
      "number": 3,
      "label": "Section II · 第 3 題",
      "promptHtml": "<p>考慮一個 <code>NoteKeeper</code> 物件，它被設計用來儲存並操作一串簡短的備忘錄。以下是一些典型的備忘錄內容：</p>\n<pre><code class=\"language-text\">pick up drycleaning\nspecial dog chow\ncar registration\ndentist Monday\ndog license</code></pre>\n<p>一則備忘錄由以下 <code>Note</code> 類別表示：</p>\n<pre><code class=\"language-java\">public class Note\n{\n    /** Returns a one-line note. */\n    public String getNote()\n    { /* implementation not shown */ }\n\n    // There may be instance variables, constructors, and methods\n    // that are not shown.\n}</code></pre>\n<p><code>NoteKeeper</code> 由下列類別表示：</p>\n<pre><code class=\"language-java\">public class NoteKeeper\n{\n    /** The list of notes */\n    private ArrayList&lt;Note&gt; noteList;\n\n    /** Prints all notes in noteList, as described in part (a). */\n    public void printNotes()\n    { /* to be implemented in part (a) */ }\n\n    /**\n     * Removes all notes with specified string from noteList,\n     * as described in part (b).\n     * If none of the notes in noteList contains the given string,\n     * the list remains unchanged.\n     */\n    public void removeNotes(String str)\n    { /* to be implemented in part (b) */ }\n\n    // There may be instance variables, constructors, and methods\n    // that are not shown.\n}</code></pre>\n<h4>(a)</h4>\n<p>撰寫 <code>NoteKeeper</code> 方法 <code>printNotes</code>。此方法需將 <code>noteList</code> 中所有備忘錄逐行列印，並為每則備忘錄加上編號，編號從 <code>1</code> 開始。輸出格式應如下所示：</p>\n<pre><code class=\"language-text\">1. pick up drycleaning\n2. special dog chow\n3. car registration\n4. dentist Monday\n5. dog license</code></pre>\n<p>完成方法 <code>printNotes</code>。</p>\n<pre><code class=\"language-java\">/** Prints all notes in noteList, as described in part (a). */\npublic void printNotes()</code></pre>\n<h4>(b)</h4>\n<p>撰寫 <code>NoteKeeper</code> 方法 <code>removeNotes</code>。<code>removeNotes</code> 需將 <code>noteList</code> 中所有包含參數字串的備忘錄移除，且保留其餘備忘錄原本的相對順序。</p>\n<p>例如，若 <code>NoteKeeper notes</code> 的 <code>noteList</code> 內容如下：</p>\n<pre><code class=\"language-text\">[pick up drycleaning, special dog chow, car registration,\n dentist Monday, dog license]</code></pre>\n<p>方法呼叫 <code>notes.removeNotes(\"dog\")</code> 後，<code>notes</code> 的 <code>noteList</code> 應變成：</p>\n<pre><code class=\"language-text\">[pick up drycleaning, car registration, dentist Monday]</code></pre>\n<p>若呼叫 <code>notes.removeNotes(\"cow\")</code>，則列表應維持不變。</p>\n<p>另一個例子，若 <code>noteList</code> 為：</p>\n<pre><code class=\"language-text\">[pick up car, buy carrots, dog license, carpet cleaning]</code></pre>\n<p>則呼叫 <code>notes.removeNotes(\"car\")</code> 後，<code>noteList</code> 應變成：</p>\n<pre><code class=\"language-text\">[dog license]</code></pre>\n<p>完成方法 <code>removeNotes</code>。</p>\n<pre><code class=\"language-java\">/**\n * Removes all notes with specified string from noteList,\n * as described in part (b).\n * If none of the notes in noteList contains the given string,\n * the list remains unchanged.\n */\npublic void removeNotes(String str)</code></pre>",
      "topic": [
        "AP Computer Science A / Java：`ArrayList` 走訪與刪除",
        "AP Computer Science A / Java：字串搜尋與類別方法設計"
      ],
      "explanationHtml": "<h4>解題核心</h4><ul><li><code>printNotes</code> 屬於標準的依索引走訪輸出。</li><li><code>removeNotes</code> 的陷阱在於刪除元素後後面索引會左移，因此從前往後刪容易漏掉下一個元素；由後往前刪最安全。</li></ul><h4>步驟說明</h4><ol><li>在 <code>printNotes</code> 中，從索引 <code>0</code> 走到 <code>noteList.size() - 1</code>。</li><li>每列輸出時用 <code>(i + 1)</code> 作為人類可讀編號，再接上備忘錄文字。</li><li>在 <code>removeNotes</code> 中，從最後一個索引往前掃描。</li><li>每次取出備忘錄內容，利用 <code>indexOf(str) &gt;= 0</code> 判斷是否包含指定字串。</li><li>若包含就刪除該索引；因為是倒著走，所以不會影響尚未檢查的元素。</li></ol>",
      "code": "public class NoteKeeper\n{\n    /** 備忘錄清單。 */\n    private ArrayList<Note> noteList;\n\n    /** 依題目格式逐行列印所有備忘錄。 */\n    public void printNotes()\n    {\n        for (int i = 0; i < noteList.size(); i++)\n        {\n            Note currentNote = noteList.get(i);\n            System.out.println((i + 1) + \". \" + currentNote.getNote());\n        }\n    }\n\n    /**\n     * 移除所有包含指定字串的備忘錄。\n     * 若沒有任何備忘錄符合條件，清單保持不變。\n     */\n    public void removeNotes(String str)\n    {\n        for (int i = noteList.size() - 1; i >= 0; i--)\n        {\n            Note currentNote = noteList.get(i);\n\n            if (currentNote.getNote().indexOf(str) >= 0)\n            {\n                noteList.remove(i);\n            }\n        }\n    }\n}",
      "programNoteHtml": "<ul><li>這題在 AP CSA 很典型，重點是理解 <code>ArrayList</code> 刪除會造成索引改變。</li><li><code>printNotes</code> 沒有任何演算法陷阱，但它測的是你能否把資料結構內容按指定格式輸出。</li><li><code>removeNotes</code> 用倒序刪除的技巧，之後在許多 <code>ArrayList</code> 題型都會重複出現，屬於高頻考點。</li></ul>"
    },
    {
      "type": "free-response",
      "number": 4,
      "label": "Section II · 第 4 題",
      "promptHtml": "<p>考慮劇院座位管理問題。劇院座位可用一個二維整數陣列表示，其中：</p>\n<ul><li>值為 <code>0</code> 代表該座位可用</li><li>值為 <code>1</code> 代表該座位已被占用</li></ul>\n<p>例如，下列陣列表示一場演出的目前座位狀態：</p>\n<pre><code class=\"language-text\">    [0] [1] [2] [3] [4] [5]\n[0]  1   0   1   1   0   1\n[1]  0   1   1   1   0   1\n[2]  1   0   0   0   0   0</code></pre>\n<p>座位 <code>[1][3]</code> 已被占用，而座位 <code>[0][4]</code> 仍可使用。</p>\n<p>一場演出可由以下 <code>Show</code> 類別表示：</p>\n<pre><code class=\"language-java\">public class Show\n{\n    /** The seats for this show */\n    private int[][] seats;\n\n    private final int SEATS_PER_ROW = &lt;some integer value&gt;;\n    private final int NUM_ROWS = &lt;some integer value&gt;;\n\n    /**\n     * Reserve two adjacent seats and return true if this was\n     * successfully done, false otherwise, as described in part (a).\n     */\n    public boolean twoTogether()\n    { /* to be implemented in part (a) */ }\n\n    /**\n     * Return the lowest seat number in the specified row for a\n     * block of seatsNeeded empty adjacent seats, as described in part (b).\n     */\n    public int findAdjacent(int row, int seatsNeeded)\n    { /* to be implemented in part (b) */ }\n\n    // There may be instance variables, constructors, and methods\n    // that are not shown.\n}</code></pre>\n<h4>(a)</h4>\n<p>撰寫 <code>Show</code> 方法 <code>twoTogether</code>，嘗試保留兩個相鄰座位；若成功則回傳 <code>true</code>。若找不到兩個相鄰且皆未被占用的座位，則不得改變原本 <code>Show</code> 的狀態，並回傳 <code>false</code>。</p>\n<p>例如，假設某場演出的狀態如下：</p>\n<pre><code class=\"language-text\">    [0] [1] [2] [3] [4] [5]\n[0]  0   0   1   1   0   1\n[1]  0   1   0   1   0   1\n[2]  1   0   0   0   1   1</code></pre>\n<p>呼叫 <code>twoTogether()</code> 應回傳 <code>true</code>，且最終座位狀態可以是以下三種任一種：</p>\n<pre><code class=\"language-text\">    [0] [1] [2] [3] [4] [5]\n[0]  1   1   1   1   0   1\n[1]  0   1   0   1   0   1\n[2]  1   0   0   0   1   1</code></pre>\n<p>或</p>\n<pre><code class=\"language-text\">    [0] [1] [2] [3] [4] [5]\n[0]  0   0   1   1   0   1\n[1]  0   1   0   1   0   1\n[2]  1   1   1   0   1   1</code></pre>\n<p>或</p>\n<pre><code class=\"language-text\">    [0] [1] [2] [3] [4] [5]\n[0]  0   0   1   1   0   1\n[1]  0   1   0   1   0   1\n[2]  1   0   1   1   1   1</code></pre>\n<p>若演出狀態如下：</p>\n<pre><code class=\"language-text\">    [0] [1] [2] [3] [4] [5]\n[0]  0   1   0   1   1   0\n[1]  1   1   0   1   0   1\n[2]  0   1   1   1   1   1</code></pre>\n<p>則呼叫 <code>twoTogether()</code> 應回傳 <code>false</code>，且二維陣列應維持不變。</p>\n<h4>類別資訊</h4>\n<pre><code class=\"language-java\">public class Show\n\nprivate int[][] seats\nprivate final int SEATS_PER_ROW\nprivate final int NUM_ROWS\npublic boolean twoTogether()\npublic int findAdjacent(int row, int seatsNeeded)</code></pre>\n<p>完成方法 <code>twoTogether</code>。</p>\n<pre><code class=\"language-java\">/**\n * Reserve two adjacent seats and return true if this was\n * successfully done, false otherwise, as described in part (a).\n */\npublic boolean twoTogether()</code></pre>\n<h4>(b)</h4>\n<p>撰寫 <code>Show</code> 方法 <code>findAdjacent</code>，在指定列中找出一段長度為 <code>seatsNeeded</code> 的連續空位區塊，並回傳其最小座位編號。若不存在符合條件的連續空位區塊，則回傳 <code>-1</code>。無論回傳值為何，都不得改變 <code>Show</code> 的狀態。</p>\n<p>例如，若座位狀態如下：</p>\n<pre><code class=\"language-text\">    [0] [1] [2] [3] [4] [5]\n[0]  0   1   1   0   0   0\n[1]  0   0   0   1   0   0\n[2]  1   0   0   1   0   0</code></pre>\n<p>則下表為部分 <code>findAdjacent</code> 呼叫範例：</p>\n<table><thead><tr><th>方法呼叫</th><th>回傳值</th></tr></thead><tbody><tr><td><code>show.findAdjacent(0, 3)</code></td><td><code>3</code></td></tr><tr><td><code>show.findAdjacent(1, 3)</code></td><td><code>0</code> 或 <code>1</code></td></tr><tr><td><code>show.findAdjacent(2, 2)</code></td><td><code>1</code> 或 <code>4</code></td></tr><tr><td><code>show.findAdjacent(1, 5)</code></td><td><code>-1</code></td></tr></tbody></table>\n<p>完成方法 <code>findAdjacent</code>。</p>\n<pre><code class=\"language-java\">/**\n * Return the lowest seat number in the specified row for a\n * block of seatsNeeded empty adjacent seats, as described in part (b).\n */\npublic int findAdjacent(int row, int seatsNeeded)</code></pre>\n<p>---</p>\n<p>STOP END OF EXAM</p>",
      "topic": [
        "AP Computer Science A / Java：二維陣列走訪",
        "AP Computer Science A / Java：方法分工與搜尋演算法"
      ],
      "explanationHtml": "<h4>解題核心</h4><ul><li><code>twoTogether</code> 的責任是「找一列並保留兩格」，<code>findAdjacent</code> 的責任是「在單列中找出符合條件的起點」。</li><li>這題最重要的是方法分工：不要在 <code>twoTogether</code> 裡重新寫一大段搜尋邏輯，而是重用 <code>findAdjacent</code>。</li><li><code>findAdjacent</code> 必須只做查找，不得改變座位狀態。</li></ul><h4>步驟說明</h4><ol><li>在 <code>twoTogether</code> 中，逐列檢查是否有兩個相鄰空位。</li><li>每一列呼叫 <code>findAdjacent(row, 2)</code>，若回傳不是 <code>-1</code>，表示找到起始座位。</li><li>找到後把該列兩個位置設成 <code>1</code>，並立刻回傳 <code>true</code>。</li><li>在 <code>findAdjacent</code> 中，枚舉每個可能的起點 <code>start</code>。</li><li>對每個起點再檢查長度為 <code>seatsNeeded</code> 的區段是否全部為 <code>0</code>；若是，回傳該起點，否則繼續找。</li></ol>",
      "code": "public class Show\n{\n    /** 這場演出的座位狀態。 */\n    private int[][] seats;\n\n    private final int SEATS_PER_ROW = 0;\n    private final int NUM_ROWS = 0;\n\n    /**\n     * 嘗試保留兩個相鄰空位。\n     * 成功時標記座位並回傳 true，否則回傳 false。\n     */\n    public boolean twoTogether()\n    {\n        for (int row = 0; row < NUM_ROWS; row++)\n        {\n            // startSeat 表示找到的連續空位起始座號。\n            int startSeat = findAdjacent(row, 2);\n\n            if (startSeat != -1)\n            {\n                seats[row][startSeat] = 1;\n                seats[row][startSeat + 1] = 1;\n                return true;\n            }\n        }\n\n        return false;\n    }\n\n    /**\n     * 在指定列中找出長度為 seatsNeeded 的最左側連續空位。\n     * 若找不到則回傳 -1。\n     */\n    public int findAdjacent(int row, int seatsNeeded)\n    {\n        for (int start = 0; start <= SEATS_PER_ROW - seatsNeeded; start++)\n        {\n            // allEmpty 用來記錄目前候選區段是否全部空著。\n            boolean allEmpty = true;\n\n            for (int offset = 0; offset < seatsNeeded; offset++)\n            {\n                if (seats[row][start + offset] != 0)\n                {\n                    allEmpty = false;\n                }\n            }\n\n            if (allEmpty)\n            {\n                return start;\n            }\n        }\n\n        return -1;\n    }\n}",
      "programNoteHtml": "<ul><li><code>twoTogether</code> 與 <code>findAdjacent</code> 分別對應「修改狀態」與「查找位置」兩種工作，這正是物件導向設計中常見的單一職責思維。</li><li><code>findAdjacent</code> 每次都檢查固定長度區段是否全為空位，這是標準的巢狀迴圈搜尋。</li><li>題目允許找到任一合法位置後就停止，因此一旦成功保留就可以直接 <code>return true</code>，不需要繼續找其他答案。</li></ul>"
    }
  ]
};
