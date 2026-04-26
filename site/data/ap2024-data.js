window.QUIZ_DATA = {
  "sectionA": [
    {
      "type": "multiple-choice",
      "number": 1,
      "label": "AP 2024 · Section I 第 1 題",
      "promptHtml": "<p>考慮下列方法。</p>\n<pre><code class=\"language-java\">public static int mystery(int[] arr)\n{\n    int x = 0;\n    for (int k = 0; k &lt; arr.length; k = k + 2)\n        x = x + arr[k];\n    return x;\n}</code></pre>\n<p>假設陣列 <code>nums</code> 宣告並初始化如下。</p>\n<pre><code class=\"language-java\">int[] nums = {3, 6, 1, 0, 1, 4, 2};</code></pre>\n<p>呼叫 <code>mystery(nums)</code> 會回傳什麼值？</p>",
      "options": [
        {
          "key": "A",
          "html": "5"
        },
        {
          "key": "B",
          "html": "6"
        },
        {
          "key": "C",
          "html": "7"
        },
        {
          "key": "D",
          "html": "10"
        },
        {
          "key": "E",
          "html": "17"
        }
      ],
      "answer": "C",
      "topic": [
        "一維陣列走訪"
      ],
      "explanationHtml": "<p>迴圈索引為 <code>0, 2, 4, 6</code>，因此加總 <code>nums[0] + nums[2] + nums[4] + nums[6] = 3 + 1 + 1 + 2 = 7</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 2,
      "label": "AP 2024 · Section I 第 2 題",
      "promptHtml": "<p>題目 2 到 3 參考以下部分類別宣告。</p>\n<pre><code class=\"language-java\">public class SomeClass\n{\n    private int myA;\n    private int myB;\n    private int myC;\n\n    // 建構子未顯示\n    public int getA()\n    {\n        return myA;\n    }\n\n    public void setB(int value)\n    {\n        myB = value;\n    }\n}</code></pre>\n<p>下列宣告出現在另一個類別中。</p>\n<pre><code class=\"language-java\">SomeClass obj = new SomeClass();</code></pre>\n<p>下列哪一個程式片段可以成功編譯？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>int x = obj.getA();</code>"
        },
        {
          "key": "B",
          "html": "<code>int x; obj.getA(x);</code>"
        },
        {
          "key": "C",
          "html": "<code>int x = obj.myA;</code>"
        },
        {
          "key": "D",
          "html": "<code>int x = SomeClass.getA();</code>"
        },
        {
          "key": "E",
          "html": "<code>int x = getA(obj);</code>"
        }
      ],
      "answer": "A",
      "topic": [
        "方法呼叫與封裝"
      ],
      "explanationHtml": "<p><code>getA()</code> 是公開實例方法且回傳 <code>int</code>，所以 <code>obj.getA()</code> 可以指定給 <code>int</code>。其他選項不是傳入錯誤參數、直接存取 <code>private</code> 欄位，就是把實例方法當成靜態方法呼叫。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 3,
      "label": "AP 2024 · Section I 第 3 題",
      "promptHtml": "<p>下列哪一個對 <code>SomeClass</code> 的修改，能讓其他類別讀取但不能修改 <code>myC</code> 的值？</p>",
      "options": [
        {
          "key": "A",
          "html": "將 <code>myC</code> 改成 <code>public</code>。"
        },
        {
          "key": "B",
          "html": "加入方法：<code>public int getC() { return myC; }</code>"
        },
        {
          "key": "C",
          "html": "加入方法：<code>private int getC() { return myC; }</code>"
        },
        {
          "key": "D",
          "html": "加入方法：<code>public void getC(int x) { x = myC; }</code>"
        },
        {
          "key": "E",
          "html": "加入方法：<code>private void getC(int x) { x = myC; }</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "封裝與 accessor 方法"
      ],
      "explanationHtml": "<p>若要讓其他類別讀取但不能修改 <code>myC</code>，應保留欄位 <code>private</code>，並提供公開 getter。<code>public int getC()</code> 可回傳值；<code>private</code> 方法外部不能呼叫，<code>void</code> 方法也不會回傳 <code>myC</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 4,
      "label": "AP 2024 · Section I 第 4 題",
      "promptHtml": "<p>考慮下列程式片段。</p>\n<pre><code class=\"language-java\">int x = 7;\nint y = 3;\n\nif ((x &lt; 10) &amp;&amp; (y &lt; 0))\n    System.out.println(\"Value is: \" + x * y);\nelse\n    System.out.println(\"Value is: \" + x / y);</code></pre>\n<p>執行後會印出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>Value is: 21</code>"
        },
        {
          "key": "B",
          "html": "<code>Value is: 2.3333333</code>"
        },
        {
          "key": "C",
          "html": "<code>Value is: 2</code>"
        },
        {
          "key": "D",
          "html": "<code>Value is: 0</code>"
        },
        {
          "key": "E",
          "html": "<code>Value is: 1</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "布林條件與整數除法"
      ],
      "explanationHtml": "<p><code>x &lt; 10</code> 為 <code>true</code>，但 <code>y &lt; 0</code> 為 <code>false</code>，因此 <code>&amp;&amp;</code> 條件整體為 <code>false</code>，執行 <code>else</code>。<code>7 / 3</code> 是整數除法，結果為 <code>2</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 5,
      "label": "AP 2024 · Section I 第 5 題",
      "promptHtml": "<p>考慮下列方法。</p>\n<pre><code class=\"language-java\">public ArrayList&lt;Integer&gt; mystery(int n)\n{\n    ArrayList&lt;Integer&gt; seq = new ArrayList&lt;Integer&gt;();\n    for (int k = 1; k &lt;= n; k++)\n        seq.add(new Integer(k * k + 3));\n    return seq;\n}</code></pre>\n<p>執行下列敘述會印出什麼？</p>\n<pre><code class=\"language-java\">System.out.println(mystery(6));</code></pre>",
      "options": [
        {
          "key": "A",
          "html": "<code>[3, 4, 7, 12, 19, 28]</code>"
        },
        {
          "key": "B",
          "html": "<code>[3, 4, 7, 12, 19, 28, 39]</code>"
        },
        {
          "key": "C",
          "html": "<code>[4, 7, 12, 19, 28, 39]</code>"
        },
        {
          "key": "D",
          "html": "<code>[39, 28, 19, 12, 7, 4]</code>"
        },
        {
          "key": "E",
          "html": "<code>[39, 28, 19, 12, 7, 4, 3]</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "ArrayList 與迴圈產生序列"
      ],
      "explanationHtml": "<p><code>k</code> 從 <code>1</code> 到 <code>6</code>，依序加入 <code>k * k + 3</code>，得到 <code>4, 7, 12, 19, 28, 39</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 6,
      "label": "AP 2024 · Section I 第 6 題",
      "promptHtml": "<p>考慮下列方法，目的是判斷兩個 <code>double</code> 值 <code>d1</code> 與 <code>d2</code> 是否足夠接近而可視為相等。例如容許誤差為 <code>0.001</code> 時，<code>54.32271</code> 與 <code>54.32294</code> 可視為相等。</p>\n<pre><code class=\"language-java\">/**\n * @return true if d1 and d2 are within the specified tolerance,\n *         false otherwise\n */\npublic boolean almostEqual(double d1, double d2, double tolerance)\n{\n    /* missing code */\n}</code></pre>\n<p>哪一個敘述可取代 <code>/* missing code */</code>，使 <code>almostEqual</code> 正常運作？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>return (d1 - d2) &lt;= tolerance;</code>"
        },
        {
          "key": "B",
          "html": "<code>return ((d1 + d2) / 2) &lt;= tolerance;</code>"
        },
        {
          "key": "C",
          "html": "<code>return (d1 - d2) &gt;= tolerance;</code>"
        },
        {
          "key": "D",
          "html": "<code>return ((d1 + d2) / 2) &gt;= tolerance;</code>"
        },
        {
          "key": "E",
          "html": "<code>return Math.abs(d1 - d2) &lt;= tolerance;</code>"
        }
      ],
      "answer": "E",
      "topic": [
        "浮點數比較與絕對值"
      ],
      "explanationHtml": "<p>兩個數是否在容許誤差內，應比較差值的絕對值。<code>Math.abs(d1 - d2) &lt;= tolerance</code> 同時處理 <code>d1</code> 大於或小於 <code>d2</code> 的情況。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 7,
      "label": "AP 2024 · Section I 第 7 題",
      "promptHtml": "<p>考慮下列類別宣告。</p>\n<pre><code class=\"language-java\">public class Person\n{\n    private String myName;\n    private int myYearOfBirth;\n\n    public Person(String name, int yearOfBirth)\n    {\n        myName = name;\n        myYearOfBirth = yearOfBirth;\n    }\n\n    public String getName()\n    {\n        return myName;\n    }\n\n    public void setName(String name)\n    {\n        myName = name;\n    }\n\n    // 可能還有未顯示的實例變數、建構子與方法。\n}</code></pre>\n<p>假設已有下列宣告。</p>\n<pre><code class=\"language-java\">Person student = new Person(\"Thomas\", 1995);</code></pre>\n<p>若要把 <code>student</code> 的名字從 <code>\"Thomas\"</code> 改成 <code>\"Tom\"</code>，最適合使用下列哪一個敘述？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>student = new Person(\"Tom\", 1995);</code>"
        },
        {
          "key": "B",
          "html": "<code>student.myName = \"Tom\";</code>"
        },
        {
          "key": "C",
          "html": "<code>student.getName(\"Tom\");</code>"
        },
        {
          "key": "D",
          "html": "<code>student.setName(\"Tom\");</code>"
        },
        {
          "key": "E",
          "html": "<code>Person.setName(\"Tom\");</code>"
        }
      ],
      "answer": "D",
      "topic": [
        "封裝與 mutator 方法"
      ],
      "explanationHtml": "<p><code>myName</code> 是 <code>private</code>，不能直接改；<code>setName</code> 是設計來修改姓名的公開實例方法，因此應呼叫 <code>student.setName(\"Tom\")</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 8,
      "label": "AP 2024 · Section I 第 8 題",
      "promptHtml": "<p>考慮下列類別宣告。</p>\n<pre><code class=\"language-java\">public class Student\n{\n    private String myName;\n    private int myAge;\n\n    public Student()\n    {\n        /* implementation not shown */\n    }\n\n    public Student(String name, int age)\n    {\n        /* implementation not shown */\n    }\n\n    // 沒有其他建構子\n}</code></pre>\n<p>下列哪些宣告可以成功編譯？</p>\n<p>I. <code>Student a = new Student();</code></p>\n<p>II. <code>Student b = new Student(\"Juan\", 15);</code></p>\n<p>III. <code>Student c = new Student(\"Juan\", \"15\");</code></p>",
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
          "html": "只有 I 和 II"
        },
        {
          "key": "D",
          "html": "只有 I 和 III"
        },
        {
          "key": "E",
          "html": "I、II、III"
        }
      ],
      "answer": "C",
      "topic": [
        "建構子參數匹配"
      ],
      "explanationHtml": "<p>類別提供無參數建構子與 <code>(String, int)</code> 建構子，所以 I、II 合法。III 的第二個參數是字串 <code>\"15\"</code>，無法匹配 <code>int age</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 9,
      "label": "AP 2024 · Section I 第 9 題",
      "promptHtml": "<p>考慮下列方法，目的是回傳陣列 <code>key</code> 中所有元素的總和。</p>\n<pre><code class=\"language-java\">public static int sumArray(int[] key)\n{\n    int sum = 0;\n    for (int i = 1; i &lt;= key.length; i++)\n    {\n        /* missing code */\n    }\n    return sum;\n}</code></pre>\n<p>哪一個敘述可取代 <code>/* missing code */</code>，使 <code>sumArray</code> 正常運作？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>sum = key[i];</code>"
        },
        {
          "key": "B",
          "html": "<code>sum += key[i - 1];</code>"
        },
        {
          "key": "C",
          "html": "<code>sum += key[i];</code>"
        },
        {
          "key": "D",
          "html": "<code>sum += sum + key[i - 1];</code>"
        },
        {
          "key": "E",
          "html": "<code>sum += sum + key[i];</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "陣列索引與迴圈邊界"
      ],
      "explanationHtml": "<p>迴圈變數 <code>i</code> 從 <code>1</code> 到 <code>key.length</code>，因此要用 <code>key[i - 1]</code> 才會依序存取合法索引 <code>0</code> 到 <code>key.length - 1</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 10,
      "label": "AP 2024 · Section I 第 10 題",
      "promptHtml": "<p>題目 10 到 11 參考以下實例變數與方法。可假設 <code>data</code> 已初始化且長度大於 <code>0</code>。這些方法的目的是回傳等於 <code>target</code> 的陣列元素索引；若不存在則回傳 <code>-1</code>。</p>\n<pre><code class=\"language-java\">private int[] data;\n\npublic int seqSearchRec(int target)\n{\n    return seqSearchRecHelper(target, data.length - 1);\n}\n\nprivate int seqSearchRecHelper(int target, int last)\n{\n    // Line 1\n    if (data[last] == target)\n        return last;\n    else\n        return seqSearchRecHelper(target, last - 1);\n}</code></pre>\n<p>對下列哪些測試案例，呼叫 <code>seqSearchRec(5)</code> 一定會造成錯誤？</p>\n<p>I. <code>data</code> 只包含一個元素。</p>\n<p>II. <code>data</code> 不包含值 <code>5</code>。</p>\n<p>III. <code>data</code> 包含多個值 <code>5</code>。</p>",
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
          "html": "I、II、III"
        }
      ],
      "answer": "B",
      "topic": [
        "遞迴搜尋與 base case"
      ],
      "explanationHtml": "<p>原方法沒有處理 <code>last &lt; 0</code> 的基底情況。若 <code>data</code> 不含 <code>5</code>，遞迴會一路呼叫到負索引並出錯；只有一個元素或有多個 <code>5</code> 不一定會錯，因為只要找到就會回傳。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 11,
      "label": "AP 2024 · Section I 第 11 題",
      "promptHtml": "<p>哪一個敘述可取代 <code>seqSearchRecHelper</code> 中的 <code>// Line 1</code>，使 <code>seqSearchRec</code> 正常運作？</p>",
      "options": [
        {
          "key": "A",
          "html": "<pre><code class=\"language-java\">  if (last &lt;= 0)\n      return -1;</code></pre>"
        },
        {
          "key": "B",
          "html": "<pre><code class=\"language-java\">  if (last &lt; 0)\n      return -1;</code></pre>"
        },
        {
          "key": "C",
          "html": "<pre><code class=\"language-java\">  if (last &lt; data.length)\n      return -1;</code></pre>"
        },
        {
          "key": "D",
          "html": "<code>while (last &lt; data.length)</code>"
        },
        {
          "key": "E",
          "html": "<code>while (last &gt;= 0)</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "遞迴基底條件"
      ],
      "explanationHtml": "<p>搜尋到索引 <code>0</code> 後仍沒找到時，下一次會以 <code>last = -1</code> 呼叫 helper。應在存取 <code>data[last]</code> 前檢查 <code>last &lt; 0</code> 並回傳 <code>-1</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 12,
      "label": "AP 2024 · Section I 第 12 題",
      "promptHtml": "<p>考慮下列方法。</p>\n<pre><code class=\"language-java\">public String mystery(String input)\n{\n    String output = \"\";\n    for (int k = 1; k &lt; input.length(); k = k + 2)\n    {\n        output += input.substring(k, k + 1);\n    }\n    return output;\n}</code></pre>\n<p>呼叫 <code>mystery(\"computer\")</code> 會回傳什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>\"computer\"</code>"
        },
        {
          "key": "B",
          "html": "<code>\"cmue\"</code>"
        },
        {
          "key": "C",
          "html": "<code>\"optr\"</code>"
        },
        {
          "key": "D",
          "html": "<code>\"ompute\"</code>"
        },
        {
          "key": "E",
          "html": "不會回傳值，因為會拋出 <code>IndexOutOfBoundsException</code>。"
        }
      ],
      "answer": "C",
      "topic": [
        "String substring 與索引追蹤"
      ],
      "explanationHtml": "<p><code>k</code> 取 <code>1, 3, 5, 7</code>，分別取 <code>\"computer\"</code> 的 <code>o, p, t, r</code>，因此回傳 <code>\"optr\"</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 13,
      "label": "AP 2024 · Section I 第 13 題",
      "promptHtml": "<p>考慮下列程式片段。</p>\n<pre><code class=\"language-java\">int[] arr = {7, 2, 5, 3, 0, 10};\n\nfor (int k = 0; k &lt; arr.length - 1; k++)\n{\n    if (arr[k] &gt; arr[k + 1])\n        System.out.print(k + \" \" + arr[k] + \" \");\n}</code></pre>\n<p>執行後會印出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>0 2 2 3 3 0</code>"
        },
        {
          "key": "B",
          "html": "<code>0 7 2 5 3 3</code>"
        },
        {
          "key": "C",
          "html": "<code>0 7 2 5 5 10</code>"
        },
        {
          "key": "D",
          "html": "<code>1 7 3 5 4 3</code>"
        },
        {
          "key": "E",
          "html": "<code>7 2 5 3 3 0</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "陣列相鄰元素比較"
      ],
      "explanationHtml": "<p>符合 <code>arr[k] &gt; arr[k + 1]</code> 的位置為 <code>k = 0, 2, 3</code>，依序印出 <code>0 7</code>、<code>2 5</code>、<code>3 3</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 14,
      "label": "AP 2024 · Section I 第 14 題",
      "promptHtml": "<p>考慮下列介面與類別宣告。</p>\n<pre><code class=\"language-java\">public interface Vehicle\n{\n    /** @return the mileage traveled by this Vehicle */\n    double getMileage();\n}\n\npublic class Fleet\n{\n    private ArrayList&lt;Vehicle&gt; myVehicles;\n\n    /** @return the mileage traveled by all vehicles in this Fleet */\n    public double getTotalMileage()\n    {\n        double sum = 0.0;\n        for (Vehicle v : myVehicles)\n        {\n            sum += /* expression */;\n        }\n        return sum;\n    }\n\n    // 可能還有未顯示的實例變數、建構子與方法。\n}</code></pre>\n<p>哪一個運算式可以取代 <code>/* expression */</code>，使 <code>getTotalMileage</code> 回傳車隊所有車輛的總里程？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>getMileage(v)</code>"
        },
        {
          "key": "B",
          "html": "<code>myVehicles[v].getMileage()</code>"
        },
        {
          "key": "C",
          "html": "<code>Vehicle.get(v).getMileage()</code>"
        },
        {
          "key": "D",
          "html": "<code>myVehicles.get(v).getMileage()</code>"
        },
        {
          "key": "E",
          "html": "<code>v.getMileage()</code>"
        }
      ],
      "answer": "E",
      "topic": [
        "介面與多型"
      ],
      "explanationHtml": "<p>增強型 <code>for</code> 迴圈中 <code>v</code> 的型別是 <code>Vehicle</code>，介面保證可呼叫 <code>getMileage()</code>，因此應使用 <code>v.getMileage()</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 15,
      "label": "AP 2024 · Section I 第 15 題",
      "promptHtml": "<p>考慮下列方法 <code>isSorted</code>，目的是在整數陣列以非遞減順序排序時回傳 <code>true</code>，否則回傳 <code>false</code>。</p>\n<pre><code class=\"language-java\">/**\n * @param data an array of integers\n * @return true if the values in the array appear in sorted (nondecreasing) order\n */\npublic static boolean isSorted(int[] data)\n{\n    /* missing code */\n}</code></pre>\n<p>下列哪些程式片段可取代 <code>/* missing code */</code>，使 <code>isSorted</code> 正常運作？</p>\n<p>I.</p>\n<pre><code class=\"language-java\">for (int k = 1; k &lt; data.length; k++)\n{\n    if (data[k - 1] &gt; data[k])\n        return false;\n}\nreturn true;</code></pre>\n<p>II.</p>\n<pre><code class=\"language-java\">for (int k = 0; k &lt; data.length; k++)\n{\n    if (data[k] &gt; data[k + 1])\n        return false;\n}\nreturn true;</code></pre>\n<p>III.</p>\n<pre><code class=\"language-java\">for (int k = 0; k &lt; data.length - 1; k++)\n{\n    if (data[k] &gt; data[k + 1])\n        return false;\n    else\n        return true;\n}\nreturn true;</code></pre>",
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
      "answer": "A",
      "topic": [
        "排序檢查與迴圈控制"
      ],
      "explanationHtml": "<p>I 檢查每一對相鄰元素，只要前者大於後者就回傳 <code>false</code>，全部檢查完才回傳 <code>true</code>。II 會在最後一次存取 <code>data[k + 1]</code> 越界；III 在第一對相鄰元素符合排序時就過早回傳 <code>true</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 16,
      "label": "AP 2024 · Section I 第 16 題",
      "promptHtml": "<p>考慮下列未完成的方法。此方法的目的是回傳一個陣列，內容是第一個陣列參數後接第二個陣列參數。</p>\n<pre><code class=\"language-java\">public static int[] append(int[] a1, int[] a2)\n{\n    int[] result = new int[a1.length + a2.length];\n\n    for (int j = 0; j &lt; a1.length; j++)\n        result[j] = a1[j];\n\n    for (int k = 0; k &lt; a2.length; k++)\n        result[ /* index */ ] = a2[k];\n\n    return result;\n}</code></pre>\n<p>哪一個運算式可取代 <code>/* index */</code>，使 <code>append</code> 正常運作？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>j</code>"
        },
        {
          "key": "B",
          "html": "<code>k</code>"
        },
        {
          "key": "C",
          "html": "<code>k + a1.length - 1</code>"
        },
        {
          "key": "D",
          "html": "<code>k + a1.length</code>"
        },
        {
          "key": "E",
          "html": "<code>k + a1.length + 1</code>"
        }
      ],
      "answer": "D",
      "topic": [
        "陣列合併與索引位移"
      ],
      "explanationHtml": "<p><code>a2[0]</code> 應放在 <code>result[a1.length]</code>，<code>a2[k]</code> 應放在 <code>result[k + a1.length]</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 17,
      "label": "AP 2024 · Section I 第 17 題",
      "promptHtml": "<p>考慮下列程式片段。</p>\n<pre><code class=\"language-java\">int[] arr = {1, 2, 3, 4, 5, 6, 7};\n\nfor (int k = 3; k &lt; arr.length - 1; k++)\n    arr[k] = arr[k + 1];</code></pre>\n<p>執行後，<code>arr</code> 的內容為何？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>{1, 2, 3, 4, 5, 6, 7}</code>"
        },
        {
          "key": "B",
          "html": "<code>{1, 2, 3, 5, 6, 7}</code>"
        },
        {
          "key": "C",
          "html": "<code>{1, 2, 3, 5, 6, 7, 7}</code>"
        },
        {
          "key": "D",
          "html": "<code>{1, 2, 3, 5, 6, 7, 8}</code>"
        },
        {
          "key": "E",
          "html": "<code>{2, 3, 4, 5, 6, 7, 7}</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "陣列元素覆寫"
      ],
      "explanationHtml": "<p>從索引 <code>3</code> 開始，每格被右側元素覆蓋，索引 <code>3,4,5</code> 依序變成 <code>5,6,7</code>，最後一格仍是原本的 <code>7</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 18,
      "label": "AP 2024 · Section I 第 18 題",
      "promptHtml": "<p>假設 <code>myList</code> 是一個已正確建立並放入物件的 <code>ArrayList</code>。下列哪一個運算式會產生 <code>myList</code> 的有效隨機索引？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>(int)(Math.random() * myList.size()) - 1</code>"
        },
        {
          "key": "B",
          "html": "<code>(int)(Math.random() * myList.size())</code>"
        },
        {
          "key": "C",
          "html": "<code>(int)(Math.random() * myList.size()) + 1</code>"
        },
        {
          "key": "D",
          "html": "<code>(int)(Math.random() * (myList.size() + 1))</code>"
        },
        {
          "key": "E",
          "html": "<code>Math.random(myList.size())</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "亂數索引範圍"
      ],
      "explanationHtml": "<p><code>Math.random()</code> 產生 <code>[0, 1)</code>，乘上 <code>myList.size()</code> 後轉為 <code>int</code>，會得到 <code>0</code> 到 <code>size - 1</code> 的合法索引。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 19,
      "label": "AP 2024 · Section I 第 19 題",
      "promptHtml": "<p>假設 <code>a</code> 與 <code>b</code> 已定義並初始化為 <code>int</code> 值。下列運算式：</p>\n<pre><code class=\"language-java\">!(!(a != b) &amp;&amp; (b &gt; 7))</code></pre>\n<p>等價於哪一個運算式？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>(a != b) || (b &lt; 7)</code>"
        },
        {
          "key": "B",
          "html": "<code>(a != b) || (b &lt;= 7)</code>"
        },
        {
          "key": "C",
          "html": "<code>(a == b) || (b &lt;= 7)</code>"
        },
        {
          "key": "D",
          "html": "<code>(a != b) &amp;&amp; (b &lt;= 7)</code>"
        },
        {
          "key": "E",
          "html": "<code>(a == b) &amp;&amp; (b &gt; 7)</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "布林代數與 De Morgan 定律"
      ],
      "explanationHtml": "<p>令 <code>P</code> 為 <code>a != b</code>、<code>Q</code> 為 <code>b &gt; 7</code>，原式是 <code>!(!P &amp;&amp; Q)</code>，依 De Morgan 定律等於 <code>P || !Q</code>，也就是 <code>(a != b) || (b &lt;= 7)</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 20,
      "label": "AP 2024 · Section I 第 20 題",
      "promptHtml": "<p>考慮下列方法。</p>\n<pre><code class=\"language-java\">public static void arrayMethod(int nums[])\n{\n    int j = 0;\n    int k = nums.length - 1;\n\n    while (j &lt; k)\n    {\n        int x = nums[j];\n        nums[j] = nums[k];\n        nums[k] = x;\n        j++;\n        k--;\n    }\n}</code></pre>\n<p>下列哪一項描述 <code>arrayMethod()</code> 對陣列 <code>nums</code> 的效果？</p>",
      "options": [
        {
          "key": "A",
          "html": "陣列 <code>nums</code> 不變。"
        },
        {
          "key": "B",
          "html": "<code>nums</code> 中第一個值被複製到陣列所有位置。"
        },
        {
          "key": "C",
          "html": "<code>nums</code> 中最後一個值被複製到陣列所有位置。"
        },
        {
          "key": "D",
          "html": "方法會產生 <code>ArrayIndexOutOfBoundsException</code>。"
        },
        {
          "key": "E",
          "html": "陣列 <code>nums</code> 的內容會被反轉。"
        }
      ],
      "answer": "E",
      "topic": [
        "陣列雙指標交換"
      ],
      "explanationHtml": "<p><code>j</code> 從前往後、<code>k</code> 從後往前，每次交換 <code>nums[j]</code> 與 <code>nums[k]</code>，直到兩指標交會，因此陣列內容會反轉。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 21,
      "label": "AP 2024 · Section I 第 21 題",
      "promptHtml": "<p>考慮下列方法，目的是回傳二維陣列中最接近指定數值 <code>val</code> 的元素。</p>\n<pre><code class=\"language-java\">/** @return the element of 2-dimensional array mat whose value is closest to val */\npublic double findClosest(double[][] mat, double val)\n{\n    double answer = mat[0][0];\n    double minDiff = Math.abs(answer - val);\n\n    for (double[] row : mat)\n    {\n        for (double num : row)\n        {\n            if ( /* missing code */ )\n            {\n                answer = num;\n                minDiff = Math.abs(num - val);\n            }\n        }\n    }\n\n    return answer;\n}</code></pre>\n<p>哪一個條件可取代 <code>/* missing code */</code>，使 <code>findClosest</code> 正常運作？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>val - row[num] &lt; minDiff</code>"
        },
        {
          "key": "B",
          "html": "<code>Math.abs(num - minDiff) &lt; minDiff</code>"
        },
        {
          "key": "C",
          "html": "<code>val - num &lt; 0.0</code>"
        },
        {
          "key": "D",
          "html": "<code>Math.abs(num - val) &lt; minDiff</code>"
        },
        {
          "key": "E",
          "html": "<code>Math.abs(row[num] - val) &lt; minDiff</code>"
        }
      ],
      "answer": "D",
      "topic": [
        "二維陣列走訪與最小差值"
      ],
      "explanationHtml": "<p>要更新最接近的元素，應比較目前元素與目標值的絕對差是否小於 <code>minDiff</code>。正確條件是 <code>Math.abs(num - val) &lt; minDiff</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 22,
      "label": "AP 2024 · Section I 第 22 題",
      "promptHtml": "<p>考慮下列 <code>Book</code> 與 <code>AudioBook</code> 類別。</p>\n<pre><code class=\"language-java\">public class Book\n{\n    private int numPages;\n    private String bookTitle;\n\n    public Book(int pages, String title)\n    {\n        numPages = pages;\n        bookTitle = title;\n    }\n\n    public String toString()\n    {\n        return bookTitle + \" \" + numPages;\n    }\n\n    public int length()\n    {\n        return numPages;\n    }\n}\n\npublic class AudioBook extends Book\n{\n    private int numMinutes;\n\n    public AudioBook(int minutes, int pages, String title)\n    {\n        super(pages, title);\n        numMinutes = minutes;\n    }\n\n    public int length()\n    {\n        return numMinutes;\n    }\n\n    public double pagesPerMinute()\n    {\n        return ((double) super.length()) / numMinutes;\n    }\n}</code></pre>\n<p>以下程式片段出現在 <code>Book</code> 或 <code>AudioBook</code> 以外的類別。</p>\n<pre><code class=\"language-java\">Line 1: Book[] books = new Book[2];\nLine 2: books[0] = new AudioBook(100, 300, \"The Jungle\");\nLine 3: books[1] = new Book(400, \"Captains Courageous\");\nLine 4: System.out.println(books[0].pagesPerMinute());\nLine 5: System.out.println(books[0].toString());\nLine 6: System.out.println(books[0].length());\nLine 7: System.out.println(books[1].toString());</code></pre>\n<p>下列哪一項最能解釋此程式片段無法編譯的原因？</p>",
      "options": [
        {
          "key": "A",
          "html": "第 2 行無法編譯，因為 <code>Book</code> 型別變數不能參考 <code>AudioBook</code> 型別物件。"
        },
        {
          "key": "B",
          "html": "第 4 行無法編譯，因為 <code>Book</code> 型別變數只能呼叫 <code>Book</code> 類別中定義的方法。"
        },
        {
          "key": "C",
          "html": "第 5 行無法編譯，因為 <code>AudioBook</code> 類別沒有宣告或實作 <code>toString</code> 方法。"
        },
        {
          "key": "D",
          "html": "第 6 行無法編譯，因為敘述有歧義，編譯器無法判斷要呼叫哪個 <code>length</code> 方法。"
        },
        {
          "key": "E",
          "html": "第 7 行無法編譯，因為 <code>books</code> 陣列索引 1 的元素可能尚未初始化。"
        }
      ],
      "answer": "B",
      "topic": [
        "繼承、多型與編譯期型別"
      ],
      "explanationHtml": "<p><code>books[0]</code> 的編譯期型別是 <code>Book</code>，即使實際物件是 <code>AudioBook</code>，也只能直接呼叫 <code>Book</code> 類別已知的方法。<code>pagesPerMinute()</code> 只在 <code>AudioBook</code> 中宣告，所以第 4 行無法編譯。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 23,
      "label": "AP 2024 · Section I 第 23 題",
      "promptHtml": "<p>考慮下列實例變數與方法。</p>\n<pre><code class=\"language-java\">private List&lt;String&gt; animals;\n\npublic void manipulate()\n{\n    for (int k = animals.size() - 1; k &gt; 0; k--)\n    {\n        if (animals.get(k).substring(0, 1).equals(\"b\"))\n        {\n            animals.add(animals.size() - k, animals.remove(k));\n        }\n    }\n}</code></pre>\n<p>假設 <code>animals</code> 已建立並初始化為以下內容。</p>\n<pre><code class=\"language-text\">[\"bear\", \"zebra\", \"bass\", \"cat\", \"koala\", \"baboon\"]</code></pre>\n<p>呼叫 <code>manipulate</code> 後，<code>animals</code> 的內容會是什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>[\"baboon\", \"zebra\", \"bass\", \"cat\", \"bear\", \"koala\"]</code>"
        },
        {
          "key": "B",
          "html": "<code>[\"bear\", \"zebra\", \"bass\", \"cat\", \"koala\", \"baboon\"]</code>"
        },
        {
          "key": "C",
          "html": "<code>[\"baboon\", \"bear\", \"zebra\", \"bass\", \"cat\", \"koala\"]</code>"
        },
        {
          "key": "D",
          "html": "<code>[\"bear\", \"baboon\", \"zebra\", \"bass\", \"cat\", \"koala\"]</code>"
        },
        {
          "key": "E",
          "html": "<code>[\"zebra\", \"cat\", \"koala\", \"baboon\", \"bass\", \"bear\"]</code>"
        }
      ],
      "answer": "B",
      "topic": [
        "List 移除、插入與求值順序"
      ],
      "explanationHtml": "<p>Java 會先計算 <code>animals.size() - k</code>，再執行 <code>animals.remove(k)</code>。依序處理從尾端往前的 <code>\"baboon\"</code>、<code>\"bass\"</code>、<code>\"baboon\"</code> 時，最後串列回到原本順序 <code>[\"bear\", \"zebra\", \"bass\", \"cat\", \"koala\", \"baboon\"]</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 24,
      "label": "AP 2024 · Section I 第 24 題",
      "promptHtml": "<p>考慮下列程式片段。</p>\n<pre><code class=\"language-java\">int[] oldArray = {1, 2, 3, 4, 5, 6, 7, 8, 9};\nint[][] newArray = new int[3][3];\nint row = 0;\nint col = 0;\n\nfor (int value : oldArray)\n{\n    newArray[row][col] = value;\n    row++;\n    if ((row % 3) == 0)\n    {\n        col++;\n        row = 0;\n    }\n}\n\nSystem.out.println(newArray[0][2]);</code></pre>\n<p>執行後會印出什麼？</p>",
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
          "html": "7"
        },
        {
          "key": "E",
          "html": "8"
        }
      ],
      "answer": "D",
      "topic": [
        "二維陣列填值順序"
      ],
      "explanationHtml": "<p>程式先沿著列索引往下填，滿三列後才換下一欄，因此第 7 個值會放在 <code>newArray[0][2]</code>，印出 <code>7</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 25,
      "label": "AP 2024 · Section I 第 25 題",
      "promptHtml": "<p>當且僅當較小長方體的高度、寬度、深度都分別小於較大長方體對應值時，較小長方體可以放入較大長方體。考慮下列三個介面宣告，目的是表示長方體所需資訊。</p>\n<p>I.</p>\n<pre><code class=\"language-java\">public interface RBox\n{\n    /** @return the height of this RBox */\n    double getHeight();\n\n    /** @return the width of this RBox */\n    double getWidth();\n\n    /** @return the depth of this RBox */\n    double getDepth();\n}</code></pre>\n<p>II.</p>\n<pre><code class=\"language-java\">public interface RBox\n{\n    /** @return true if the height of this RBox is less than the height of other; false otherwise */\n    boolean smallerHeight(RBox other);\n\n    /** @return true if the width of this RBox is less than the width of other; false otherwise */\n    boolean smallerWidth(RBox other);\n\n    /** @return true if the depth of this RBox is less than the depth of other; false otherwise */\n    boolean smallerDepth(RBox other);\n}</code></pre>\n<p>III.</p>\n<pre><code class=\"language-java\">public interface RBox\n{\n    /** @return the surface area of this RBox */\n    double getSurfaceArea();\n\n    /** @return the volume of this RBox */\n    double getVolume();\n}</code></pre>\n<p>如果 <code>Box</code> 類別正確實作這些介面，下列哪些介面提供的功能足以讓 <code>Box</code> 類別的使用者判斷一個 <code>Box</code> 是否能放入另一個 <code>Box</code>？</p>",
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
          "html": "I、II、III"
        }
      ],
      "answer": "D",
      "topic": [
        "介面設計與抽象"
      ],
      "explanationHtml": "<p>I 提供高度、寬度、深度，使用者可自行比較三個維度；II 直接提供三個維度的相對比較方法。III 只有表面積與體積，無法保證各維度都能放入，因此不足。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 26,
      "label": "AP 2024 · Section I 第 26 題",
      "promptHtml": "<p>假設陣列 <code>arr</code> 已宣告並初始化如下。</p>\n<pre><code class=\"language-java\">int[] arr = /* initial values for the array */;</code></pre>\n<p>下列哪一段程式能正確印出 <code>arr</code> 中所有奇數，而且不印出任何偶數？</p>",
      "options": [
        {
          "key": "A",
          "html": "<pre><code class=\"language-java\">  for (int x : arr)\n      if (x % 2 != 0)\n          System.out.println(x);</code></pre>"
        },
        {
          "key": "B",
          "html": "<pre><code class=\"language-java\">  for (int k = 1; k &lt; arr.length; k++)\n      if (arr[k] % 2 != 0)\n          System.out.println(arr[k]);</code></pre>"
        },
        {
          "key": "C",
          "html": "<pre><code class=\"language-java\">  for (int x : arr)\n      if (x % 2 != 0)\n          System.out.println(arr[x]);</code></pre>"
        },
        {
          "key": "D",
          "html": "<pre><code class=\"language-java\">  for (int k = 0; k &lt; arr.length; k++)\n      if (arr[k] % 2 != 0)\n          System.out.println(k);</code></pre>"
        },
        {
          "key": "E",
          "html": "<pre><code class=\"language-java\">  for (int x : arr)\n      if (arr[x] % 2 != 0)\n          System.out.println(arr[x]);</code></pre>"
        }
      ],
      "answer": "A",
      "topic": [
        "增強型 for 迴圈與陣列元素"
      ],
      "explanationHtml": "<p>A 直接逐一取得陣列元素 <code>x</code>，判斷奇偶後印出元素值。B 跳過索引 <code>0</code>；C、E 把元素值當索引用；D 印出的是索引不是奇數元素。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 27,
      "label": "AP 2024 · Section I 第 27 題",
      "promptHtml": "<p>題目 27 到 28 參考以下方法。</p>\n<pre><code class=\"language-java\">public static int mystery(int n)\n{\n    int x = 1;\n    int y = 1;\n\n    // Point A\n    while (n &gt; 2)\n    {\n        x = x + y;\n        // Point B\n        y = x - y;\n        n--;\n    }\n\n    // Point C\n    return x;\n}</code></pre>\n<p>呼叫 <code>mystery(6)</code> 會回傳什麼值？</p>",
      "options": [
        {
          "key": "A",
          "html": "1"
        },
        {
          "key": "B",
          "html": "5"
        },
        {
          "key": "C",
          "html": "6"
        },
        {
          "key": "D",
          "html": "8"
        },
        {
          "key": "E",
          "html": "13"
        }
      ],
      "answer": "D",
      "topic": [
        "迴圈追蹤"
      ],
      "explanationHtml": "<p><code>n = 6</code> 時，<code>x, y</code> 依序變成 <code>(2,1)</code>、<code>(3,2)</code>、<code>(5,3)</code>、<code>(8,5)</code>，接著 <code>n</code> 變為 <code>2</code> 停止，回傳 <code>8</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 28,
      "label": "AP 2024 · Section I 第 28 題",
      "promptHtml": "<p>下列哪一項關於方法 <code>mystery</code> 的敘述為真？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>x</code> 在 <code>// Point B</code> 有時會是 <code>1</code>。"
        },
        {
          "key": "B",
          "html": "<code>x</code> 在 <code>// Point C</code> 永遠不會是 <code>1</code>。"
        },
        {
          "key": "C",
          "html": "<code>n</code> 在 <code>// Point A</code> 永遠不會大於 <code>2</code>。"
        },
        {
          "key": "D",
          "html": "<code>n</code> 在 <code>// Point C</code> 有時會大於 <code>2</code>。"
        },
        {
          "key": "E",
          "html": "<code>n</code> 在 <code>// Point B</code> 一定會大於 <code>2</code>。"
        }
      ],
      "answer": "E",
      "topic": [
        "迴圈狀態與程式點位分析"
      ],
      "explanationHtml": "<p>只有進入 <code>while (n &gt; 2)</code> 時才會到達 <code>Point B</code>，而 <code>n--</code> 發生在 <code>Point B</code> 之後，所以在 <code>Point B</code> 時 <code>n</code> 一定大於 <code>2</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 29,
      "label": "AP 2024 · Section I 第 29 題",
      "promptHtml": "<p>考慮下列程式片段。</p>\n<pre><code class=\"language-java\">for (int k = 1; k &lt;= 100; k++)\n    if ((k % 4) == 0)\n        System.out.println(k);</code></pre>\n<p>下列哪一段程式會產生相同輸出？</p>",
      "options": [
        {
          "key": "A",
          "html": "<pre><code class=\"language-java\">  for (int k = 1; k &lt;= 25; k++)\n      System.out.println(k);</code></pre>"
        },
        {
          "key": "B",
          "html": "<pre><code class=\"language-java\">  for (int k = 1; k &lt;= 100; k = k + 4)\n      System.out.println(k);</code></pre>"
        },
        {
          "key": "C",
          "html": "<pre><code class=\"language-java\">  for (int k = 1; k &lt;= 100; k++)\n      System.out.println(k % 4);</code></pre>"
        },
        {
          "key": "D",
          "html": "<pre><code class=\"language-java\">  for (int k = 4; k &lt;= 25; k = 4 * k)\n      System.out.println(k);</code></pre>"
        },
        {
          "key": "E",
          "html": "<pre><code class=\"language-java\">  for (int k = 4; k &lt;= 100; k = k + 4)\n      System.out.println(k);</code></pre>"
        }
      ],
      "answer": "E",
      "topic": [
        "for 迴圈與等價輸出"
      ],
      "explanationHtml": "<p>原程式印出 <code>4, 8, 12, ... , 100</code>。選項 E 直接從 <code>4</code> 開始，每次加 <code>4</code> 到 <code>100</code>，輸出完全相同。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 30,
      "label": "AP 2024 · Section I 第 30 題",
      "promptHtml": "<p>考慮下列方法。</p>\n<pre><code class=\"language-java\">public static String scramble(String word, int howFar)\n{\n    return word.substring(howFar + 1, word.length()) +\n           word.substring(0, howFar);\n}</code></pre>\n<p>呼叫 <code>scramble(\"compiler\", 3)</code> 會回傳什麼值？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>\"compiler\"</code>"
        },
        {
          "key": "B",
          "html": "<code>\"pilercom\"</code>"
        },
        {
          "key": "C",
          "html": "<code>\"ilercom\"</code>"
        },
        {
          "key": "D",
          "html": "<code>\"ilercomp\"</code>"
        },
        {
          "key": "E",
          "html": "不會回傳值，因為會拋出 <code>IndexOutOfBoundsException</code>。"
        }
      ],
      "answer": "C",
      "topic": [
        "String substring 邊界"
      ],
      "explanationHtml": "<p><code>howFar</code> 為 <code>3</code>，第一段是 <code>word.substring(4, 8)</code> 得到 <code>\"iler\"</code>，第二段是 <code>word.substring(0, 3)</code> 得到 <code>\"com\"</code>，合併為 <code>\"ilercom\"</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 31,
      "label": "AP 2024 · Section I 第 31 題",
      "promptHtml": "<p>考慮下列方法。</p>\n<pre><code class=\"language-java\">public void mystery(int[] data)\n{\n    for (int k = 0; k &lt; data.length - 1; k++)\n        data[k + 1] = data[k] + data[k + 1];\n}</code></pre>\n<p>以下程式片段出現在同一類別中的另一個方法。</p>\n<pre><code class=\"language-java\">int[] values = {5, 2, 1, 3, 8};\nmystery(values);\n\nfor (int v : values)\n    System.out.print(v + \" \");\n\nSystem.out.println();</code></pre>\n<p>執行後會印出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>5 2 1 3 8</code>"
        },
        {
          "key": "B",
          "html": "<code>5 7 3 4 11</code>"
        },
        {
          "key": "C",
          "html": "<code>5 7 8 11 19</code>"
        },
        {
          "key": "D",
          "html": "<code>7 3 4 11 8</code>"
        },
        {
          "key": "E",
          "html": "方法 <code>mystery</code> 執行時會拋出 <code>ArrayIndexOutOfBoundsException</code>，因此不會印出任何內容。"
        }
      ],
      "answer": "C",
      "topic": [
        "陣列原地更新"
      ],
      "explanationHtml": "<p>方法會使用已更新的前一格繼續計算。陣列依序變成 <code>{5,7,1,3,8}</code>、<code>{5,7,8,3,8}</code>、<code>{5,7,8,11,8}</code>、<code>{5,7,8,11,19}</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 32,
      "label": "AP 2024 · Section I 第 32 題",
      "promptHtml": "<p>考慮下列方法。</p>\n<pre><code class=\"language-java\">public int compute(int n, int k)\n{\n    int answer = 1;\n    for (int i = 1; i &lt;= k; i++)\n        answer *= n;\n    return answer;\n}</code></pre>\n<p>呼叫 <code>compute(n, k)</code> 回傳值可表示為下列哪一個？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>n * k</code>"
        },
        {
          "key": "B",
          "html": "<code>n!</code>"
        },
        {
          "key": "C",
          "html": "<code>n^k</code>"
        },
        {
          "key": "D",
          "html": "<code>2^k</code>"
        },
        {
          "key": "E",
          "html": "<code>k^n</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "迴圈乘法與冪次"
      ],
      "explanationHtml": "<p><code>answer</code> 從 <code>1</code> 開始，迴圈執行 <code>k</code> 次，每次乘上 <code>n</code>，因此結果是 <code>n</code> 的 <code>k</code> 次方。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 33,
      "label": "AP 2024 · Section I 第 33 題",
      "promptHtml": "<p>考慮下列程式片段。</p>\n<pre><code class=\"language-java\">int sum = 0;\nint k = 1;\n\nwhile (sum &lt; 12 || k &lt; 4)\n    sum += k;\n\nSystem.out.println(sum);</code></pre>\n<p>執行後會印出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "6"
        },
        {
          "key": "B",
          "html": "10"
        },
        {
          "key": "C",
          "html": "12"
        },
        {
          "key": "D",
          "html": "15"
        },
        {
          "key": "E",
          "html": "因為無限迴圈，所以不會印出任何內容。"
        }
      ],
      "answer": "E",
      "topic": [
        "while 條件與無限迴圈"
      ],
      "explanationHtml": "<p><code>k</code> 初始化為 <code>1</code> 且之後從未改變，因此 <code>k &lt; 4</code> 永遠為 <code>true</code>。<code>while (sum &lt; 12 || k &lt; 4)</code> 永遠成立，程式無限迴圈，不會印出結果。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 34,
      "label": "AP 2024 · Section I 第 34 題",
      "promptHtml": "<p>考慮下列類別宣告。</p>\n<pre><code class=\"language-java\">public class Point\n{\n    private double x; // x-coordinate\n    private double y; // y-coordinate\n\n    public Point()\n    {\n        x = 0;\n        y = 0;\n    }\n\n    public Point(double a, double b)\n    {\n        x = a;\n        y = b;\n    }\n\n    // 可能還有未顯示的實例變數、建構子與方法。\n}\n\npublic class Circle\n{\n    private Point center;\n    private double radius;\n\n    /** Constructs a circle where (a, b) is the center and r is the radius. */\n    public Circle(double a, double b, double r)\n    {\n        /* missing code */\n    }\n}</code></pre>\n<p>下列哪些程式片段可取代 <code>/* missing code */</code>，正確實作 <code>Circle</code> 建構子？</p>\n<p>I.</p>\n<pre><code class=\"language-java\">center = new Point();\nradius = r;</code></pre>\n<p>II.</p>\n<pre><code class=\"language-java\">center = new Point(a, b);\nradius = r;</code></pre>\n<p>III.</p>\n<pre><code class=\"language-java\">center = new Point();\ncenter.x = a;\ncenter.y = b;\nradius = r;</code></pre>",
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
          "html": "只有 II 和 III"
        },
        {
          "key": "E",
          "html": "I、II、III"
        }
      ],
      "answer": "B",
      "topic": [
        "物件組合與 private 欄位"
      ],
      "explanationHtml": "<p>建構 <code>Circle</code> 時應用 <code>new Point(a, b)</code> 建立中心點並設定半徑。I 會把中心設為 <code>(0,0)</code>，不符合 <code>(a,b)</code>；III 嘗試從 <code>Circle</code> 直接存取 <code>Point</code> 的 <code>private</code> 欄位，無法編譯。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 35,
      "label": "AP 2024 · Section I 第 35 題",
      "promptHtml": "<p>考慮下列程式片段。</p>\n<pre><code class=\"language-java\">int num = 2574;\nint result = 0;\n\nwhile (num &gt; 0)\n{\n    result = result * 10 + num % 10;\n    num /= 10;\n}\n\nSystem.out.println(result);</code></pre>\n<p>執行後會印出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "2"
        },
        {
          "key": "B",
          "html": "4"
        },
        {
          "key": "C",
          "html": "18"
        },
        {
          "key": "D",
          "html": "2574"
        },
        {
          "key": "E",
          "html": "4752"
        }
      ],
      "answer": "E",
      "topic": [
        "整數除法與位數反轉"
      ],
      "explanationHtml": "<p>每次取 <code>num % 10</code> 加到 <code>result</code> 末端，再用 <code>num /= 10</code> 去掉最後一位，會把 <code>2574</code> 反轉成 <code>4752</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 36,
      "label": "AP 2024 · Section I 第 36 題",
      "promptHtml": "<p>考慮下列方法。</p>\n<pre><code class=\"language-java\">public void test(int x)\n{\n    int y;\n\n    if (x % 2 == 0)\n        y = 3;\n    else if (x &gt; 9)\n        y = 5;\n    else\n        y = 1;\n\n    System.out.println(\"y = \" + y);\n}</code></pre>\n<p>下列哪一組測試資料可測到此方法所有可能輸出？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>8, 9, 12</code>"
        },
        {
          "key": "B",
          "html": "<code>7, 9, 11</code>"
        },
        {
          "key": "C",
          "html": "<code>8, 9, 11</code>"
        },
        {
          "key": "D",
          "html": "<code>8, 11, 13</code>"
        },
        {
          "key": "E",
          "html": "<code>7, 9, 10</code>"
        }
      ],
      "answer": "C",
      "topic": [
        "條件分支測試資料"
      ],
      "explanationHtml": "<p>此方法可能輸出 <code>y = 3</code>（偶數）、<code>y = 5</code>（奇數且大於 9）、<code>y = 1</code>（奇數且不大於 9）。<code>8, 9, 11</code> 分別涵蓋三種輸出。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 37,
      "label": "AP 2024 · Section I 第 37 題",
      "promptHtml": "<p>考慮下列程式片段。</p>\n<pre><code class=\"language-java\">int x = 1;\n\nwhile ( /* missing code */ )\n{\n    System.out.print(x + \" \");\n    x = x + 2;\n}</code></pre>\n<p>考慮下列可能取代 <code>/* missing code */</code> 的條件。</p>\n<p>I. <code>x &lt; 6</code></p>\n<p>II. <code>x != 6</code></p>\n<p>III. <code>x &lt; 7</code></p>\n<p>哪些取代條件會讓程式片段只印出 <code>1 3 5</code>？</p>",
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
          "html": "只有 I 和 II"
        },
        {
          "key": "D",
          "html": "只有 I 和 III"
        },
        {
          "key": "E",
          "html": "I、II、III"
        }
      ],
      "answer": "D",
      "topic": [
        "while 條件與輸出序列"
      ],
      "explanationHtml": "<p><code>x</code> 依序為 <code>1, 3, 5, 7, ...</code>。條件 I <code>x &lt; 6</code> 與 III <code>x &lt; 7</code> 都會印出 <code>1 3 5</code> 後停止；II <code>x != 6</code> 因為 <code>x</code> 永遠是奇數，不會等於 <code>6</code>，會無限迴圈。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 38,
      "label": "AP 2024 · Section I 第 38 題",
      "promptHtml": "<p>假設 <code>x</code> 與 <code>y</code> 已宣告並初始化為 <code>int</code> 值。考慮下列 Java 運算式。</p>\n<pre><code class=\"language-java\">(y &gt; 10000) || (x &gt; 1000 &amp;&amp; x &lt; 1500)</code></pre>\n<p>下列哪一個運算式與上式等價？</p>",
      "options": [
        {
          "key": "A",
          "html": "<code>(y &gt; 10000 || x &gt; 1000) &amp;&amp; (y &gt; 10000 || x &lt; 1500)</code>"
        },
        {
          "key": "B",
          "html": "<code>(y &gt; 10000 || x &gt; 1000) || (y &gt; 10000 || x &lt; 1500)</code>"
        },
        {
          "key": "C",
          "html": "<code>(y &gt; 10000) &amp;&amp; (x &gt; 1000 || x &lt; 1500)</code>"
        },
        {
          "key": "D",
          "html": "<code>(y &gt; 10000 &amp;&amp; x &gt; 1000) || (y &gt; 10000 &amp;&amp; x &lt; 1500)</code>"
        },
        {
          "key": "E",
          "html": "<code>(y &gt; 10000 &amp;&amp; x &gt; 1000) &amp;&amp; (y &gt; 10000 &amp;&amp; x &lt; 1500)</code>"
        }
      ],
      "answer": "A",
      "topic": [
        "布林代數與分配律"
      ],
      "explanationHtml": "<p>令 <code>P</code> 為 <code>y &gt; 10000</code>，<code>Q</code> 為 <code>x &gt; 1000</code>，<code>R</code> 為 <code>x &lt; 1500</code>。原式 <code>P || (Q &amp;&amp; R)</code> 依分配律等價於 <code>(P || Q) &amp;&amp; (P || R)</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 39,
      "label": "AP 2024 · Section I 第 39 題",
      "promptHtml": "<p>考慮下列遞迴方法。</p>\n<pre><code class=\"language-java\">public int recur(int n)\n{\n    if (n &lt;= 10)\n        return n * 2;\n    else\n        return recur(recur(n / 3));\n}</code></pre>\n<p>呼叫 <code>recur(27)</code> 會回傳什麼值？</p>",
      "options": [
        {
          "key": "A",
          "html": "8"
        },
        {
          "key": "B",
          "html": "9"
        },
        {
          "key": "C",
          "html": "12"
        },
        {
          "key": "D",
          "html": "16"
        },
        {
          "key": "E",
          "html": "18"
        }
      ],
      "answer": "D",
      "topic": [
        "遞迴與巢狀呼叫"
      ],
      "explanationHtml": "<p><code>recur(27) = recur(recur(9)) = recur(18)</code>；<code>recur(18) = recur(recur(6)) = recur(12)</code>；<code>recur(12) = recur(recur(4)) = recur(8)</code>；<code>recur(8)</code> 因為 <code>8 &lt;= 10</code>，回傳 <code>16</code>。</p>"
    },
    {
      "type": "multiple-choice",
      "number": 40,
      "label": "AP 2024 · Section I 第 40 題",
      "promptHtml": "<p>考慮下列遞迴方法。</p>\n<pre><code class=\"language-java\">public static void whatsItDo(String str)\n{\n    int len = str.length();\n    if (len &gt; 1)\n    {\n        String temp = str.substring(0, len - 1);\n        whatsItDo(temp);\n        System.out.println(temp);\n    }\n}</code></pre>\n<p>呼叫 <code>whatsItDo(\"WATCH\")</code> 後會印出什麼？</p>",
      "options": [
        {
          "key": "A",
          "html": "<pre><code class=\"language-text\">  WATC\n  WAT\n  WA\n  W</code></pre>"
        },
        {
          "key": "B",
          "html": "<pre><code class=\"language-text\">  WATCH\n  WATC\n  WAT\n  WA</code></pre>"
        },
        {
          "key": "C",
          "html": "<pre><code class=\"language-text\">  W\n  WA\n  WAT\n  WATC</code></pre>"
        },
        {
          "key": "D",
          "html": "<pre><code class=\"language-text\">  W\n  WA\n  WAT\n  WATC\n  WATCH</code></pre>"
        },
        {
          "key": "E",
          "html": "<pre><code class=\"language-text\">  WATCH\n  WATC\n  WAT\n  WA\n  W\n  WA\n  WAT\n  WATC\n  WATCH</code></pre>"
        }
      ],
      "answer": "C",
      "topic": [
        "遞迴呼叫順序與字串縮短"
      ],
      "explanationHtml": "<p>方法先遞迴處理較短的字串，再印出目前的 <code>temp</code>。因此從最短可印出的 <code>\"W\"</code> 開始，依序印出 <code>\"W\"</code>、<code>\"WA\"</code>、<code>\"WAT\"</code>、<code>\"WATC\"</code>。</p>"
    }
  ],
  "sectionB": [
    {
      "type": "free-response",
      "number": 1,
      "label": "AP 2024 · Section II 第 1 題",
      "promptHtml": "<p>本題模擬鳥，或可能出現的熊，在餵鳥器進食。以下 <code>Feeder</code> 類別包含目前餵鳥器中的食物量，並模擬被吃掉的食物量。你將撰寫 <code>Feeder</code> 類別中的兩個方法。</p>\n<pre><code class=\"language-java\">public class Feeder\n{\n    /**\n     * 目前餵鳥器中的食物量，單位為公克；由建構子初始化，\n     * 且永遠大於或等於 0。\n     */\n    private int currentFood;\n\n    /**\n     * 依照 part (a) 的描述，模擬一天中 numBirds 隻鳥或可能有熊\n     * 來到餵鳥器。\n     * 前置條件：numBirds &gt; 0\n     */\n    public void simulateOneDay(int numBirds)\n    {\n        /* 在 part (a) 實作 */\n    }\n\n    /**\n     * 依照 part (b) 的描述，回傳在這次模擬中鳥或熊找到食物可吃的天數。\n     * 前置條件：numBirds &gt; 0, numDays &gt; 0\n     */\n    public int simulateManyDays(int numBirds, int numDays)\n    {\n        /* 在 part (b) 實作 */\n    }\n\n    // 可能還有未顯示的實例變數、建構子或方法。\n}</code></pre>\n<h4>(a) <code>simulateOneDay</code></h4>\n<p>撰寫 <code>simulateOneDay</code> 方法，模擬 <code>numBirds</code> 隻鳥，或可能出現的熊，在餵鳥器停留一天。此方法會決定當天從餵鳥器取走的食物量，並更新實例變數 <code>currentFood</code>。模擬需包含正常狀況與異常狀況：正常狀況發生機率為 95%，異常狀況發生機率為 5%。</p>\n<p>在正常狀況下，假設某一天只有鳥會造訪餵鳥器，且每隻鳥吃掉相同量的食物。每隻鳥吃掉的標準量介於 10 到 50 公克，含 10 與 50，且以 1 公克為單位。也就是說，某一天每隻鳥可能吃 10、11、...、49 或 50 公克。每隻鳥當天吃掉的量需隨機產生，且 10 到 50 的每個整數被選到的機率相同。</p>\n<p>例如，某次模擬可能預測在正常狀況下某一天每隻鳥吃 11 公克。如果那天有 10 隻鳥來到餵鳥器，總共會消耗 110 公克。</p>\n<p>如果模擬出的總食物消耗量大於餵鳥器目前的食物量，鳥會把餵鳥器清空，當天結束時餵鳥器食物量為 0。</p>\n<p>在異常狀況下，熊會把餵鳥器清空，當天結束時餵鳥器食物量為 0。</p>\n<p>可能結果範例：</p>\n<ul><li>範例 1：如果餵鳥器一開始有 500 公克食物，呼叫 <code>simulateOneDay(12)</code> 可能得到 12 隻鳥各吃 20 公克，最後餵鳥器剩下 260 公克。</li><li>範例 2：如果餵鳥器一開始有 1,000 公克食物，呼叫 <code>simulateOneDay(22)</code> 可能得到熊吃掉所有食物，最後餵鳥器剩下 0 公克。</li><li>範例 3：如果餵鳥器一開始有 100 公克食物，呼叫 <code>simulateOneDay(5)</code> 可能得到 5 隻鳥各嘗試吃 30 公克。因為餵鳥器一開始少於 150 公克，所以會被清空，最後剩下 0 公克。</li></ul>\n<p>完成 <code>simulateOneDay</code> 方法。</p>\n<pre><code class=\"language-java\">/**\n * 依照 part (a) 的描述，模擬一天中 numBirds 隻鳥或可能有熊\n * 來到餵鳥器。\n * 前置條件：numBirds &gt; 0\n */\npublic void simulateOneDay(int numBirds)</code></pre>\n<h4>(b) <code>simulateManyDays</code></h4>\n<p>撰寫 <code>simulateManyDays</code> 方法。此方法使用 <code>simulateOneDay</code> 模擬 <code>numBirds</code> 隻鳥或熊在最多 <code>numDays</code> 個連續天數中來到餵鳥器。模擬會回傳鳥或熊在餵鳥器找到食物的天數。</p>\n<p>範例：</p>\n<table><thead><tr><th><code>currentFood</code> 與方法呼叫</th><th>可能結果與回傳值</th></tr></thead><tbody><tr><td><code>currentFood: 2400</code>，<code>simulateManyDays(10, 4)</code></td><td>第 1 天剩 2100 公克；第 2 天剩 1650 公克；第 3 天剩 1500 公克；第 4 天剩 1260 公克。因為 4 天都有食物可吃，回傳 <code>4</code>，且 <code>currentFood</code> 為 <code>1260</code>。</td></tr><tr><td><code>currentFood: 250</code>，<code>simulateManyDays(10, 5)</code></td><td>第 1 天剩 150 公克；第 2 天剩 0 公克。因為 5 天模擬中只有 2 天有食物可吃，回傳 <code>2</code>，且 <code>currentFood</code> 為 <code>0</code>。</td></tr><tr><td><code>currentFood: 0</code>，<code>simulateManyDays(5, 10)</code></td><td>因為任何一天都沒有食物可吃，回傳 <code>0</code>，且 <code>currentFood</code> 為 <code>0</code>。</td></tr></tbody></table>\n<p>完成 <code>simulateManyDays</code> 方法。假設 <code>simulateOneDay</code> 已依規格正常運作，無論你在 part (a) 寫了什麼。為了取得完整分數，必須適當使用 <code>simulateOneDay</code>。</p>\n<pre><code class=\"language-java\">/**\n * 依照 part (b) 的描述，回傳在這次模擬中鳥或熊找到食物可吃的天數。\n * 前置條件：numBirds &gt; 0, numDays &gt; 0\n */\npublic int simulateManyDays(int numBirds, int numDays)</code></pre>",
      "topic": [
        "物件狀態與實例變數更新",
        "`Math.random()` 亂數範圍",
        "迴圈與模擬"
      ],
      "explanationHtml": "<h4>解題核心</h4><p>本題的關鍵是把「一天」與「多天」分開。<code>simulateOneDay</code> 只負責依機率更新 <code>currentFood</code>，而 <code>simulateManyDays</code> 必須在每天開始時確認餵鳥器還有食物，並呼叫 <code>simulateOneDay</code> 進行模擬。</p><h4>步驟說明</h4><ol><li>在 <code>simulateOneDay</code> 中先用 <code>Math.random()</code> 判斷是否發生 5% 的異常狀況。</li><li>若發生異常狀況，熊會清空餵鳥器，因此直接把 <code>currentFood</code> 設為 <code>0</code>。</li><li>若是正常狀況，產生 10 到 50 之間的整數，作為每隻鳥吃掉的食物量。</li><li>將每隻鳥食量乘上 <code>numBirds</code> 得到總消耗量。</li><li>如果總消耗量大於或等於目前食物量，最後剩下 <code>0</code>；否則扣掉總消耗量。</li><li>在 <code>simulateManyDays</code> 中，只要尚未超過 <code>numDays</code> 且 <code>currentFood &gt; 0</code>，就模擬一天並累計天數。</li></ol>",
      "code": "/**\n * 模擬一天中鳥或熊對餵鳥器食物量的影響。\n * 前置條件：numBirds > 0\n */\npublic void simulateOneDay(int numBirds)\n{\n    // abnormalChance 用來表示是否發生 5% 的熊清空餵鳥器事件。\n    double abnormalChance = Math.random();\n\n    if (abnormalChance < 0.05)\n    {\n        currentFood = 0;\n    }\n    else\n    {\n        // foodPerBird 是 10 到 50 之間、含端點且等機率的整數。\n        int foodPerBird = (int) (Math.random() * 41) + 10;\n        int totalFood = foodPerBird * numBirds;\n\n        if (totalFood > currentFood)\n        {\n            currentFood = 0;\n        }\n        else\n        {\n            currentFood -= totalFood;\n        }\n    }\n}\n\n/**\n * 模擬最多 numDays 天，並回傳有食物可吃的天數。\n * 前置條件：numBirds > 0, numDays > 0\n */\npublic int simulateManyDays(int numBirds, int numDays)\n{\n    // daysFoundFood 計算每天開始時仍有食物，因此鳥或熊能找到食物的天數。\n    int daysFoundFood = 0;\n\n    while (daysFoundFood < numDays && currentFood > 0)\n    {\n        simulateOneDay(numBirds);\n        daysFoundFood++;\n    }\n\n    return daysFoundFood;\n}",
      "programNoteHtml": "<p><code>(int) (Math.random() * 41) + 10</code> 會產生 <code>10</code> 到 <code>50</code> 的整數，因為 <code>Math.random() * 41</code> 截斷後是 <code>0</code> 到 <code>40</code>。<code>simulateManyDays</code> 的迴圈條件把「還有可模擬天數」與「當天開始時有食物」同時納入，因此若 <code>currentFood</code> 一開始就是 <code>0</code>，會直接回傳 <code>0</code>。</p>"
    },
    {
      "type": "free-response",
      "number": 2,
      "label": "AP 2024 · Section II 第 2 題",
      "promptHtml": "<p>本題處理一場比賽的計分板。比賽由兩隊進行，兩隊輪流行動，因此任何時刻都有一隊是目前行動隊伍，另一隊是不行動隊伍。輪到某隊時，該隊會進行一次或多次 play。每次 play 可能得到一分或多分，且該隊繼續行動；也可能失敗，失敗時不得分且該隊回合結束。</p>\n<p>你將撰寫 <code>Scoreboard</code> 類別，用來追蹤比賽分數。<code>Scoreboard</code> 類別包含一個建構子與兩個方法。</p>\n<ul><li>建構子有兩個參數。第一個參數是 team 1 的隊名，第二個參數是 team 2 的隊名。比賽一律由 team 1 作為目前行動隊伍開始。</li><li><code>recordPlay</code> 方法有一個非負整數參數，代表某次 play 得到的分數；若該次 play 失敗，參數為 <code>0</code>。如果該次 play 得到一分或多分，更新目前行動隊伍的分數，且該隊繼續行動。如果參數為 <code>0</code>，目前行動隊伍的回合結束，另一隊成為目前行動隊伍。<code>recordPlay</code> 沒有回傳值。</li><li><code>getScore</code> 方法沒有參數。此方法回傳一個 <code>String</code>，內容表示目前比賽狀態。回傳字串的格式為 team 1 分數、連字號、team 2 分數、連字號、目前行動隊伍名稱，例如 <code>\"0-0-Red\"</code>。</li></ul>\n<p>範例執行序列：</p>\n<table><thead><tr><th>敘述</th><th>回傳值</th><th>說明</th></tr></thead><tbody><tr><td><code>String info;</code></td><td></td><td></td></tr><tr><td><code>Scoreboard game = new Scoreboard(\"Red\", \"Blue\");</code></td><td></td><td><code>game</code> 是一個新計分板，team 1 為 <code>\"Red\"</code>，team 2 為 <code>\"Blue\"</code>，目前行動隊伍為 team 1。</td></tr><tr><td><code>info = game.getScore();</code></td><td><code>\"0-0-Red\"</code></td><td></td></tr><tr><td><code>game.recordPlay(1);</code></td><td></td><td>team 1 得 1 分，因為比賽一開始 team 1 行動。</td></tr><tr><td><code>info = game.getScore();</code></td><td><code>\"1-0-Red\"</code></td><td></td></tr><tr><td><code>game.recordPlay(0);</code></td><td></td><td>team 1 play 失敗，所以 team 2 變成目前行動隊伍。</td></tr><tr><td><code>info = game.getScore();</code></td><td><code>\"1-0-Blue\"</code></td><td></td></tr><tr><td><code>info = game.getScore();</code></td><td><code>\"1-0-Blue\"</code></td><td>分數與狀態沒有因連續呼叫 <code>getScore</code> 而改變。</td></tr><tr><td><code>game.recordPlay(3);</code></td><td></td><td>team 2 得 3 分。</td></tr><tr><td><code>info = game.getScore();</code></td><td><code>\"1-3-Blue\"</code></td><td></td></tr><tr><td><code>game.recordPlay(1);</code></td><td></td><td>team 2 得 1 分。</td></tr><tr><td><code>game.recordPlay(0);</code></td><td></td><td>team 2 play 失敗，所以 team 1 變成目前行動隊伍。</td></tr><tr><td><code>info = game.getScore();</code></td><td><code>\"1-4-Red\"</code></td><td></td></tr><tr><td><code>game.recordPlay(0);</code></td><td></td><td>team 1 play 失敗，所以 team 2 變成目前行動隊伍。</td></tr><tr><td><code>game.recordPlay(4);</code></td><td></td><td>team 2 得 4 分。</td></tr><tr><td><code>game.recordPlay(0);</code></td><td></td><td>team 2 play 失敗，所以 team 1 變成目前行動隊伍。</td></tr><tr><td><code>info = game.getScore();</code></td><td><code>\"1-8-Red\"</code></td><td></td></tr><tr><td><code>Scoreboard match = new Scoreboard(\"Lions\", \"Tigers\");</code></td><td></td><td><code>match</code> 是新的獨立 <code>Scoreboard</code> 物件。</td></tr><tr><td><code>info = match.getScore();</code></td><td><code>\"0-0-Lions\"</code></td><td></td></tr><tr><td><code>info = game.getScore();</code></td><td><code>\"1-8-Red\"</code></td><td></td></tr></tbody></table>\n<p>撰寫完整的 <code>Scoreboard</code> 類別。你的實作必須符合所有規格與上表範例。</p>",
      "topic": [
        "類別設計",
        "建構子與實例變數",
        "條件判斷與物件狀態維護"
      ],
      "explanationHtml": "<h4>解題核心</h4><p><code>Scoreboard</code> 需要保存兩隊名稱、兩隊分數，以及目前行動隊伍。得分時只更新目前行動隊伍的分數；失敗時不加分，只切換目前行動隊伍。</p><h4>步驟說明</h4><ol><li>宣告兩隊名稱、兩隊分數與目前行動隊伍狀態。</li><li>建構子接收兩隊名稱，分數初始化為 <code>0</code>，目前行動隊伍設為 team 1。</li><li><code>recordPlay</code> 若收到正分數，依目前行動隊伍加到對應分數。</li><li><code>recordPlay</code> 若收到 <code>0</code>，切換目前行動隊伍。</li><li><code>getScore</code> 依照 <code>team1Score-team2Score-activeTeamName</code> 格式回傳字串。</li></ol>",
      "code": "public class Scoreboard\n{\n    // team1Name 與 team2Name 保存兩隊名稱，分數欄位保存目前比分。\n    private String team1Name;\n    private String team2Name;\n    private int team1Score;\n    private int team2Score;\n\n    // team1Active 為 true 表示目前由 team 1 行動，false 表示由 team 2 行動。\n    private boolean team1Active;\n\n    /**\n     * 建立一個新計分板，並讓 team 1 成為起始行動隊伍。\n     */\n    public Scoreboard(String name1, String name2)\n    {\n        team1Name = name1;\n        team2Name = name2;\n        team1Score = 0;\n        team2Score = 0;\n        team1Active = true;\n    }\n\n    /**\n     * 記錄一次 play 的結果；正分數加到目前隊伍，0 則切換隊伍。\n     */\n    public void recordPlay(int points)\n    {\n        if (points == 0)\n        {\n            team1Active = !team1Active;\n        }\n        else if (team1Active)\n        {\n            team1Score += points;\n        }\n        else\n        {\n            team2Score += points;\n        }\n    }\n\n    /**\n     * 回傳目前比分與行動隊伍，格式為 team1Score-team2Score-activeTeam。\n     */\n    public String getScore()\n    {\n        String activeTeam = team1Active ? team1Name : team2Name;\n        return team1Score + \"-\" + team2Score + \"-\" + activeTeam;\n    }\n}",
      "programNoteHtml": "<p>本題不需要陣列或集合，只要保存兩隊狀態即可。<code>getScore</code> 不能改變物件狀態，因此連續呼叫會得到相同結果。每個 <code>Scoreboard</code> 物件都有自己的實例變數，所以 <code>game</code> 與 <code>match</code> 互不影響。</p>"
    },
    {
      "type": "free-response",
      "number": 3,
      "label": "AP 2024 · Section II 第 3 題",
      "promptHtml": "<p>本題處理字串串列的分析與操作。以下 <code>WordChecker</code> 類別包含一個要分析的 <code>ArrayList&lt;String&gt;</code>，以及用於分析的數個方法。你將撰寫 <code>WordChecker</code> 類別中的兩個方法。</p>\n<pre><code class=\"language-java\">public class WordChecker\n{\n    /** 由建構子初始化，且不包含 null 元素 */\n    private ArrayList&lt;String&gt; wordList;\n\n    /**\n     * 如果 wordList 中每個元素（第一個除外）都包含前一個元素作為子字串，\n     * 回傳 true；否則回傳 false。詳見 part (a)。\n     * 前置條件：wordList 至少包含兩個元素。\n     * 後置條件：wordList 不變。\n     */\n    public boolean isWordChain()\n    {\n        /* 在 part (a) 實作 */\n    }\n\n    /**\n     * 依照 part (b) 的描述，根據 wordList 中以 target 開頭的字串，\n     * 回傳一個 ArrayList&lt;String&gt;。回傳串列中的每個元素都已移除開頭的 target。\n     * 後置條件：wordList 不變。\n     * 回傳串列中的項目順序與它們在 wordList 中的順序相同。\n     */\n    public ArrayList&lt;String&gt; createList(String target)\n    {\n        /* 在 part (b) 實作 */\n    }\n\n    // 可能還有未顯示的實例變數、建構子或方法。\n}</code></pre>\n<h4>(a) <code>isWordChain</code></h4>\n<p>撰寫 <code>isWordChain</code> 方法，判斷 <code>wordList</code> 中每個元素（第一個除外）是否都包含前一個元素作為子字串。</p>\n<table><thead><tr><th><code>wordList</code></th><th><code>isWordChain</code> 回傳值</th><th>說明</th></tr></thead><tbody><tr><td><code>[\"an\", \"band\", \"band\", \"abandon\"]</code></td><td><code>true</code></td><td>每個元素都包含前一個元素作為子字串。</td></tr><tr><td><code>[\"to\", \"too\", \"stool\", \"tools\"]</code></td><td><code>false</code></td><td><code>\"tools\"</code> 不包含子字串 <code>\"stool\"</code>。</td></tr></tbody></table>\n<p>完成 <code>isWordChain</code> 方法。</p>\n<pre><code class=\"language-java\">/**\n * 如果 wordList 中每個元素（第一個除外）都包含前一個元素作為子字串，\n * 回傳 true；否則回傳 false。詳見 part (a)。\n * 前置條件：wordList 至少包含兩個元素。\n * 後置條件：wordList 不變。\n */\npublic boolean isWordChain()</code></pre>\n<h4>(b) <code>createList</code></h4>\n<p>撰寫 <code>createList</code> 方法，建立並回傳一個 <code>ArrayList&lt;String&gt;</code>。此方法會找出 <code>wordList</code> 中以 <code>target</code> 開頭的字串，並在回傳的新 <code>ArrayList</code> 中放入每個符合字串移除開頭 <code>target</code> 後的結果。元素必須以它們在 <code>wordList</code> 中的原順序出現。</p>\n<p>假設 <code>wordList</code> 包含：</p>\n<pre><code class=\"language-text\">[\"catch\", \"bobcat\", \"catchacat\", \"cat\", \"at\"]</code></pre>\n<p><code>createList</code> 的回傳範例：</p>\n<table><thead><tr><th>方法呼叫</th><th>回傳的 <code>ArrayList</code></th><th>說明</th></tr></thead><tbody><tr><td><code>createList(\"cat\")</code></td><td><code>[\"ch\", \"chacat\", \"\"]</code></td><td>只有 <code>\"catch\"</code>、<code>\"catchacat\"</code> 與 <code>\"cat\"</code> 以 <code>\"cat\"</code> 開頭。</td></tr><tr><td><code>createList(\"catch\")</code></td><td><code>[\"\", \"acat\"]</code></td><td>只有 <code>\"catch\"</code> 與 <code>\"catchacat\"</code> 以 <code>\"catch\"</code> 開頭。</td></tr><tr><td><code>createList(\"dog\")</code></td><td><code>[]</code></td><td><code>wordList</code> 中沒有任何字串以 <code>\"dog\"</code> 開頭。</td></tr></tbody></table>\n<p>完成 <code>createList</code> 方法。</p>\n<pre><code class=\"language-java\">/**\n * 依照 part (b) 的描述，根據 wordList 中以 target 開頭的字串，\n * 回傳一個 ArrayList&lt;String&gt;。回傳串列中的每個元素都已移除開頭的 target。\n * 後置條件：wordList 不變。\n * 回傳串列中的項目順序與它們在 wordList 中的順序相同。\n */\npublic ArrayList&lt;String&gt; createList(String target)</code></pre>",
      "topic": [
        "`ArrayList` 走訪",
        "字串子字串搜尋",
        "建立新集合且保持原集合不變"
      ],
      "explanationHtml": "<h4>解題核心</h4><p><code>isWordChain</code> 要逐一比較相鄰字串，確認目前字串是否包含前一個字串。<code>createList</code> 要建立新的 <code>ArrayList</code>，只加入以 <code>target</code> 開頭的字串去掉前綴後的結果，不能修改 <code>wordList</code>。</p><h4>步驟說明</h4><ol><li><code>isWordChain</code> 從索引 <code>1</code> 開始走訪，取出前一個字串與目前字串。</li><li>若目前字串 <code>indexOf(previous)</code> 為 <code>-1</code>，表示不包含前一個字串，直接回傳 <code>false</code>。</li><li>走訪完成仍沒有失敗，就回傳 <code>true</code>。</li><li><code>createList</code> 建立新的 <code>ArrayList&lt;String&gt;</code>。</li><li>對 <code>wordList</code> 中每個字串檢查 <code>indexOf(target) == 0</code>，代表以 <code>target</code> 開頭。</li><li>將符合字串的 <code>substring(target.length())</code> 加入結果串列。</li></ol>",
      "code": "/**\n * 判斷 wordList 是否形成每個字串包含前一個字串的鏈。\n * 前置條件：wordList 至少包含兩個元素。\n */\npublic boolean isWordChain()\n{\n    for (int i = 1; i < wordList.size(); i++)\n    {\n        // previousWord 是目前元素前一個必須被包含的字串。\n        String previousWord = wordList.get(i - 1);\n        String currentWord = wordList.get(i);\n\n        if (currentWord.indexOf(previousWord) == -1)\n        {\n            return false;\n        }\n    }\n\n    return true;\n}\n\n/**\n * 回傳所有以 target 開頭的字串移除 target 後形成的新串列。\n */\npublic ArrayList<String> createList(String target)\n{\n    // result 是新建立的回傳串列，不會修改原本的 wordList。\n    ArrayList<String> result = new ArrayList<String>();\n\n    for (String word : wordList)\n    {\n        if (word.indexOf(target) == 0)\n        {\n            result.add(word.substring(target.length()));\n        }\n    }\n\n    return result;\n}",
      "programNoteHtml": "<p><code>indexOf</code> 找不到子字串時回傳 <code>-1</code>。在 <code>createList</code> 中使用 <code>indexOf(target) == 0</code> 可判斷字串是否以 <code>target</code> 開頭，接著用 <code>substring(target.length())</code> 去掉開頭的 <code>target</code>。若字串剛好等於 <code>target</code>，回傳的剩餘字串會是 <code>\"\"</code>，符合題目範例。</p>"
    },
    {
      "type": "free-response",
      "number": 4,
      "label": "AP 2024 · Section II 第 4 題",
      "promptHtml": "<p>本題處理一條穿過整數二維陣列的路徑，路徑根據陣列元素的值決定。存取二維陣列元素時，第一個索引用來指定列，第二個索引用來指定欄。</p>\n<p>以下 <code>Location</code> 類別表示二維陣列中的列與欄位置。</p>\n<pre><code class=\"language-java\">public class Location\n{\n    private int theRow;\n    private int theCol;\n\n    public Location(int r, int c)\n    {\n        theRow = r;\n        theCol = c;\n    }\n\n    public int getRow()\n    {\n        return theRow;\n    }\n\n    public int getCol()\n    {\n        return theCol;\n    }\n}</code></pre>\n<p>以下 <code>GridPath</code> 類別包含二維陣列與用來決定路徑的方法。你將撰寫 <code>GridPath</code> 類別中的兩個方法。</p>\n<pre><code class=\"language-java\">public class GridPath\n{\n    /** 由建構子初始化，包含彼此相異且不會改變的值 */\n    private int[][] grid;\n\n    /**\n     * 依照 part (a) 的描述，回傳表示 grid[row][col] 鄰近元素的 Location。\n     * 前置條件：row 是 grid 的有效列索引，col 是 grid 的有效欄索引。\n     * row 與 col 不會指定 grid 最後一列且最後一欄的元素。\n     */\n    public Location getNextLoc(int row, int col)\n    {\n        /* 在 part (a) 實作 */\n    }\n\n    /**\n     * 依照 part (b) 的描述，計算並回傳穿過 grid 的路徑上所有值的總和。\n     * 前置條件：row 是 grid 的有效列索引，col 是 grid 的有效欄索引。\n     * row 與 col 不會指定 grid 最後一列且最後一欄的元素。\n     */\n    public int sumPath(int row, int col)\n    {\n        /* 在 part (b) 實作 */\n    }\n\n    // 可能還有未顯示的實例變數、建構子或方法。\n}</code></pre>\n<h4>(a) <code>getNextLoc</code></h4>\n<p>撰寫 <code>getNextLoc</code> 方法。此方法依下列規則，回傳代表 <code>grid[row][col]</code> 鄰近元素的 <code>Location</code> 物件。</p>\n<ul><li>只考慮給定元素下方與右方的元素，如果它們存在。</li><li>如果兩個鄰近元素都存在，回傳值較小者的 <code>Location</code>。兩個鄰近元素的值一律不同。</li><li>如果只有一個鄰近元素存在，回傳該元素的 <code>Location</code>。</li></ul>\n<p>例如，假設 <code>grid</code> 包含以下值：</p>\n<table><thead><tr><th>row \\\\ col</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><td>0</td><td>12</td><td>3</td><td>4</td><td>13</td><td>5</td></tr><tr><td>1</td><td>11</td><td>21</td><td>2</td><td>14</td><td>16</td></tr><tr><td>2</td><td>7</td><td>8</td><td>9</td><td>15</td><td>0</td></tr><tr><td>3</td><td>10</td><td>17</td><td>20</td><td>19</td><td>1</td></tr><tr><td>4</td><td>18</td><td>22</td><td>30</td><td>25</td><td>6</td></tr></tbody></table>\n<p><code>getNextLoc</code> 的範例呼叫：</p>\n<table><thead><tr><th>方法呼叫</th><th>說明</th></tr></thead><tbody><tr><td><code>getNextLoc(0, 0)</code></td><td>回傳右方鄰居，也就是 row 0、column 1 的元素，因為 <code>3 &lt; 11</code>。</td></tr><tr><td><code>getNextLoc(1, 3)</code></td><td>回傳下方鄰居，也就是 row 2、column 3 的元素，因為 <code>15 &lt; 16</code>。</td></tr><tr><td><code>getNextLoc(2, 4)</code></td><td>回傳下方鄰居，也就是 row 3、column 4 的元素，因為指定元素沒有右方鄰居。</td></tr><tr><td><code>getNextLoc(4, 3)</code></td><td>回傳右方鄰居，也就是 row 4、column 4 的元素，因為指定元素沒有下方鄰居。</td></tr></tbody></table>\n<p>在此範例中，不會呼叫 <code>getNextLoc(4, 4)</code>，因為這會違反方法的前置條件。</p>\n<p>完成 <code>getNextLoc</code> 方法。</p>\n<pre><code class=\"language-java\">/**\n * 依照 part (a) 的描述，回傳表示 grid[row][col] 鄰近元素的 Location。\n * 前置條件：row 是 grid 的有效列索引，col 是 grid 的有效欄索引。\n * row 與 col 不會指定 grid 最後一列且最後一欄的元素。\n */\npublic Location getNextLoc(int row, int col)</code></pre>\n<h4>(b) <code>sumPath</code></h4>\n<p>撰寫 <code>sumPath</code> 方法，回傳 <code>grid</code> 中一條路徑上所有值的總和。路徑從 <code>row</code> 與 <code>col</code> 指定的元素開始，接著由連續呼叫 <code>getNextLoc</code> 決定。當路徑抵達 <code>grid</code> 最後一列且最後一欄的元素時結束。</p>\n<p>例如，考慮以下 <code>grid</code>。呼叫 <code>sumPath(1, 1)</code> 時，路徑上的值為 <code>3, 2, 9, 4, 0, 1</code>，因此方法回傳 <code>19</code>。</p>\n<table><thead><tr><th>row \\\\ col</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><td>0</td><td>12</td><td>30</td><td>40</td><td>25</td><td>5</td></tr><tr><td>1</td><td>11</td><td>3</td><td>22</td><td>15</td><td>43</td></tr><tr><td>2</td><td>7</td><td>2</td><td>9</td><td>4</td><td>0</td></tr><tr><td>3</td><td>8</td><td>33</td><td>18</td><td>6</td><td>1</td></tr></tbody></table>\n<p>撰寫 <code>sumPath</code> 方法。假設 <code>getNextLoc</code> 已依規格正常運作，無論你在 part (a) 寫了什麼。為了取得完整分數，必須適當使用 <code>getNextLoc</code>。</p>\n<pre><code class=\"language-java\">/**\n * 依照 part (b) 的描述，計算並回傳穿過 grid 的路徑上所有值的總和。\n * 前置條件：row 是 grid 的有效列索引，col 是 grid 的有效欄索引。\n * row 與 col 不會指定 grid 最後一列且最後一欄的元素。\n */\npublic int sumPath(int row, int col)</code></pre>",
      "topic": [
        "二維陣列索引",
        "物件回傳值",
        "使用輔助方法追蹤路徑"
      ],
      "explanationHtml": "<h4>解題核心</h4><p><code>getNextLoc</code> 只需要在右方與下方兩個可能鄰居中決定下一步。<code>sumPath</code> 則必須從起點開始累加，每次呼叫 <code>getNextLoc</code> 取得下一個位置，直到抵達右下角。</p><h4>步驟說明</h4><ol><li>在 <code>getNextLoc</code> 中先計算最後一列與最後一欄索引。</li><li>若目前在最後一列，沒有下方鄰居，只能往右。</li><li>若目前在最後一欄，沒有右方鄰居，只能往下。</li><li>若右方與下方都存在，比較 <code>grid[row][col + 1]</code> 與 <code>grid[row + 1][col]</code>，回傳較小值的位置。</li><li>在 <code>sumPath</code> 中先把起點值加入總和。</li><li>只要目前位置不是右下角，就呼叫 <code>getNextLoc</code>，更新列欄位置並累加新位置的值。</li></ol>",
      "code": "/**\n * 回傳目前位置右方或下方較小值的 Location。\n */\npublic Location getNextLoc(int row, int col)\n{\n    // lastRow 與 lastCol 是 grid 的邊界索引，用來判斷是否只能單方向移動。\n    int lastRow = grid.length - 1;\n    int lastCol = grid[0].length - 1;\n\n    if (row == lastRow)\n    {\n        return new Location(row, col + 1);\n    }\n\n    if (col == lastCol)\n    {\n        return new Location(row + 1, col);\n    }\n\n    if (grid[row + 1][col] < grid[row][col + 1])\n    {\n        return new Location(row + 1, col);\n    }\n\n    return new Location(row, col + 1);\n}\n\n/**\n * 從指定起點開始，沿 getNextLoc 決定的路徑累加所有格子的值。\n */\npublic int sumPath(int row, int col)\n{\n    // sum 保存目前已經走過的路徑總和，起點必須先被計入。\n    int sum = grid[row][col];\n    int lastRow = grid.length - 1;\n    int lastCol = grid[0].length - 1;\n\n    while (row != lastRow || col != lastCol)\n    {\n        Location next = getNextLoc(row, col);\n        row = next.getRow();\n        col = next.getCol();\n        sum += grid[row][col];\n    }\n\n    return sum;\n}",
      "programNoteHtml": "<p>題目保證不會在 <code>getNextLoc</code> 中傳入右下角，因此方法可以依邊界情況直接決定往右或往下。<code>sumPath</code> 必須使用 <code>getNextLoc</code>，因此不應在 <code>sumPath</code> 中重新實作比較規則。迴圈條件使用 <code>row != lastRow || col != lastCol</code>，表示只要尚未同時到達最後一列與最後一欄，就繼續沿路徑前進。</p>"
    }
  ]
};
