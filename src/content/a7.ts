import { s, type Page } from './types'

const TT = (rows: string[]) => rows.map((r) => r.split(' ').map((x) => s(x.replaceAll('_', ''))))

export const A7: Page[] = [
  // ───── বিষয় ২২
  { id: '22-1', topic: 22, open: true, blocks: [
    { t: 'p', x: ['অনেক সময় সমীকরণ জানা থাকে না, জানা থাকে শুধু কোন ইনপুটে কী চাই। অর্থাৎ হাতে থাকে সত্যক সারণি। সেখান থেকে সমীকরণ বের করতে পারলেই বর্তনী বানানো যায়।', 'Often we do not know the equation, only what output we want for each input. In other words, we have a truth table. Once we find its equation, we can build the circuit.'] },
    { t: 'h', x: ['নিয়ম', 'The rule'] },
    { t: 'ol', x: [
      ['যেসব সারিতে **আউটপুট 1**, শুধু সেগুলো বেছে নাও।', 'Pick only the rows where the **output is 1**.'],
      ['প্রতিটি সারির জন্য একটি গুণ পদ লেখো: চলকের মান 1 হলে চলক, 0 হলে তার পূরক।', 'Write one product term per row: the variable if its value is 1, its complement if 0.'],
      ['সব পদ যোগ করো।', 'Add all the terms.'],
      ['সম্ভব হলে সরল করো।', 'Simplify if you can.'],
    ] },
    { t: 'h', x: ['উদাহরণ', 'Worked example'] },
    { t: 'tbl', mono: true, head: [s('A'), s('B'), s('Y'), ['গুণ পদ', 'Product term']], rows: [[s('0'), s('0'), s('0'), s('')], [s('0'), s('1'), s('1'), s("$A'.B$")], [s('1'), s('0'), s('1'), s("$A.B'$")], [s('1'), s('1'), s('0'), s('')]] },
    { t: 'p', x: ["আউটপুট 1 আছে দুটি সারিতে। তাই $Y = A'.B+A.B'$, অর্থাৎ $Y = A⊕B$।", "Two rows give 1, so $Y = A'.B+A.B'$, that is, $Y = A⊕B$."] },
    { t: 'p', x: ["কেন কাজ করে? $A'.B$ পদটি **কেবল** 01 সারিতেই 1 হয়, অন্য কোথাও নয়। প্রতিটি পদ নিজের সারির দায়িত্ব নেয়, যোগ করলে সব সারি ঠিক হয়ে যায়।", "Why does it work? The term $A'.B$ is 1 **only** in row 01 and nowhere else. Each term looks after its own row, and adding them gets every row right."] },
  ] },
  { id: '22-2', topic: 22, blocks: [
    { t: 'h', x: ['নিজের সারণি থেকে সমীকরণ', 'An equation from your own table'] },
    { t: 'w', w: 't2e', cap: ['Y কলাম বদলাও, সমীকরণ সঙ্গে সঙ্গে বদলে যাবে', 'Change column Y and the equation follows'] },
  ] },
  { id: '22-3', topic: 22, blocks: [
    { t: 'h', x: ['উদাহরণ: তিন বিচারক', 'Worked example: three judges'] },
    { t: 'p', x: ['তিনজন বিচারকের অন্তত দুজন রাজি হলে প্রতিযোগী পাস। সারণিতে $Y = 1$ হয় 011, 101, 110 ও 111 সারিতে।', 'A contestant passes if at least two of three judges agree. The table has $Y = 1$ in rows 011, 101, 110 and 111.'] },
    { t: 'prf', x: [["A'.B.C+A.B'.C+A.B.C'+A.B.C", ['চার সারির চার পদ', 'four rows, four terms']], ["(A'+A).B.C+A.B'.C+A.B.C'", ['প্রথম ও শেষ পদ মিলিয়ে', 'join the first and last']], ["B.C+A.B'.C+A.B.C'", s("§A'+A = 1§")], ["C.(B+A.B')+A.B.C'", ['C সাধারণ', 'C is common']], ["C.(B+A)+A.B.C'", ['সহায়ক সূত্র', 'absorption']], ["B.C+A.C+A.B.C'", ['বিভাজন', 'distributive']], ["B.C+A.(C+B.C')", ['A সাধারণ', 'A is common']], ['B.C+A.C+A.B', ['সহায়ক সূত্র', 'absorption']]] },
    { t: 'p', x: ['সমীকরণটি পড়লেই অর্থ বোঝা যায়: B ও C, অথবা A ও C, অথবা A ও B রাজি।', 'The equation reads just like the rule: B and C agree, or A and C, or A and B.'] },
    { t: 'exam', x: ['প্রশ্নে শুধু "সমীকরণ নির্ণয় করো" থাকলে প্রথম ধাপেই উত্তর হয়ে যায়। "সরলীকৃত সমীকরণ" চাইলে পুরোটা করবে।', 'If the question only says "find the equation", the first step is already an answer. Do the rest when it asks for the simplified equation.'] },
  ] },
  { id: '22-4', topic: 22, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['আউটপুট 1 এর সারি, প্রতি সারিতে একটি গুণ পদ, তারপর যোগ, শেষে সরলীকরণ।', 'Rows with output 1, one product term each, add them, then simplify.'] },
    { t: 'mcq', x: [
      { q: ['$A,B,C$ = 1, 0, 1 সারির গুণ পদ কোনটি?', 'What is the product term for the row $A,B,C$ = 1, 0, 1?'], o: [s('$A.B.C$'), s("$A.B'.C$"), s("$A'.B.C'$"), s("$A+B'+C$")], a: 1, w: ["1 হলে চলক, 0 হলে পূরক: $A.B'.C$। $A'.B.C'$ হলো 010 সারির পদ।", "The variable for 1, its complement for 0: $A.B'.C$. $A'.B.C'$ belongs to row 010."] },
      { q: ['দুই চলকের সারণিতে $Y = 1$ কেবল 00 সারিতে। সমীকরণ কী?', 'In a two-variable table $Y = 1$ only in row 00. What is the equation?'], o: [s('$A.B$'), s("$A'.B'$"), s('$A+B$'), s("$A'+B'$")], a: 1, w: ["দুটিই 0, তাই দুটিরই পূরক: $A'.B'$, যা §A'.B' = (A+B)'§, NOR গেট।", "Both are 0, so both are complemented: $A'.B'$, and §A'.B' = (A+B)'§, a NOR gate."] },
    ] },
    { t: 'h', x: ['সমস্যা সমাধান', 'Problem solving'] },
    { t: 'qa', x: [
      { q: ['দুই চলকের সারণিতে 00, 01, 11 সারিতে $Y = 1$। সরল সমীকরণ বের করো।', 'In a two-variable table $Y = 1$ in rows 00, 01 and 11. Find the simplified equation.'], a: ["$Y = A'.B'+A'.B+A.B$। প্রথম দুটি থেকে $A'$। তারপর §A'+A.B = A'+B§। উত্তর $Y = A'+B$।", "$Y = A'.B'+A'.B+A.B$. The first two give $A'$. Then §A'+A.B = A'+B§. The answer is $Y = A'+B$."] },
      { q: ['আউটপুট কলামে 1 বেশি, 0 মাত্র একটি। সহজ উপায় কী?', 'The output column has many 1s and a single 0. What is the easy way?'], a: ["0 এর সারির গুণ পদ লিখে পুরোটার পূরক নাও। যেমন কেবল 10 সারিতে 0 হলে $Y = (A.B')'$, অর্থাৎ $A'+B$।", "Write the product term of the 0 row and complement it. If only row 10 is 0, $Y = (A.B')'$, that is, $A'+B$."] },
    ] },
  ] },

  // ───── বিষয় ২৩
  { id: '23-1', topic: 23, open: true, blocks: [
    { t: 'p', x: ['এবার উল্টো পথ। মাঝের কলাম বানিয়ে সারণি করা তুমি ১২ নম্বর বিষয়ে শিখেছ। গুণের যোগ আকারের সমীকরণে আরও দ্রুত একটি উপায় আছে।', 'Now the other way round. In topic 12 you built tables with middle columns. For a sum of products there is a faster way.'] },
    { t: 'ol', x: [
      ['প্রতিটি গুণ পদ কোন সারিতে 1 হয় বের করো।', 'Find the rows where each product term is 1.'],
      ['পদে যে চলক নেই, তার দুই মানই নাও।', 'If a variable is missing from the term, take both of its values.'],
      ['সেই সারিগুলোতে $Y = 1$ বসাও, বাকিগুলোতে 0।', 'Put $Y = 1$ in those rows and 0 in the rest.'],
    ] },
    { t: 'w', w: 'cover', cap: ['একটি পদ বেছে দেখো কোন সারিগুলো রঙিন হয়', 'Choose a term and see which rows light up'] },
  ] },
  { id: '23-2', topic: 23, blocks: [
    { t: 'h', x: ['উদাহরণ', 'Worked example'] },
    { t: 'p', x: ["$Y = A.B+C'$ এর সারণি বানাও, মাঝের কলাম ছাড়াই।", "Build the table of $Y = A.B+C'$ without middle columns."] },
    { t: 'ol', x: [
      ['$A.B$ পদে $C$ নেই। তাই $A = 1$, $B = 1$, আর $C$ 0 বা 1: সারি 110 ও 111।', '$A.B$ has no $C$. So $A = 1$, $B = 1$ and $C$ is 0 or 1: rows 110 and 111.'],
      ["$C'$ পদে $A$ ও $B$ নেই। তাই $C = 0$ এর সব সারি: 000, 010, 100, 110।", "$C'$ has no $A$ or $B$. So every row with $C = 0$: 000, 010, 100, 110."],
      ['দুটি মিলিয়ে 000, 010, 100, 110, 111 তে $Y = 1$। বাকি তিনটিতে 0।', 'Together, $Y = 1$ in 000, 010, 100, 110 and 111. The other three are 0.'],
    ] },
    { t: 'p', x: ['110 সারিটি দুই পদেই পড়েছে। তাতে সমস্যা নেই, কারণ §1+1 = 1§।', 'Row 110 comes from both terms. That is fine, because §1+1 = 1§.'] },
    { t: 'h', x: ['সমীকরণ গুণের যোগ আকারে না থাকলে', 'If it is not a sum of products'] },
    { t: 'p', x: ["আগে সেই আকারে আনো। যেমন §(A+B).C' = A.C'+B.C'§। এবার $A.C'$ দেয় 100, 110 আর $B.C'$ দেয় 010, 110।", "Convert it first. For example §(A+B).C' = A.C'+B.C'§. Now $A.C'$ gives 100, 110 and $B.C'$ gives 010, 110."] },
    { t: 'exam', x: ['খাতায় মাঝের কলামসহ সারণি দেওয়াই নিরাপদ। এই দ্রুত উপায়টি নিজের উত্তর মিলিয়ে দেখতে আর MCQ তে কাজে লাগাও।', 'In a written answer, a table with middle columns is safer. Use this quick way to check yourself and for MCQs.'] },
  ] },
  { id: '23-3', topic: 23, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'mcq', x: [
      { q: ["তিন চলকের সারণিতে $A.B'$ পদটি কয়টি সারিতে 1 বসায়?", "In a three-variable table, in how many rows does the term $A.B'$ put 1?"], o: [['১', '1'], ['২', '2'], ['৪', '4'], ['৮', '8']], a: 1, w: ['$C$ নেই, তাই $C$ এর দুই মানে দুটি সারি: 100 ও 101।', '$C$ is missing, so its two values give two rows: 100 and 101.'] },
      { q: ["$Y = A'+B.C$ এ কয়টি সারিতে $Y = 1$?", "In how many rows is $Y = 1$ for $Y = A'+B.C$?"], o: [['২', '2'], ['৪', '4'], ['৫', '5'], ['৬', '6']], a: 2, w: ["$A'$ দেয় ৪টি (000 থেকে 011), $B.C$ দেয় 011 ও 111। 011 দুবার এসেছে, তাই মোট ৫টি।", "$A'$ gives 4 (000 to 011) and $B.C$ gives 011 and 111. Row 011 appears twice, so the total is 5."] },
    ] },
    { t: 'h', x: ['সমস্যা সমাধান', 'Problem solving'] },
    { t: 'qa', x: [
      { q: ["$Y = A'.B+B.C'$ এ কোন সারিগুলোতে 1?", "In which rows is $Y = A'.B+B.C'$ equal to 1?"], a: ["$A'.B$: 010, 011। $B.C'$: 010, 110। মিলিয়ে 010, 011, 110।", "$A'.B$: 010, 011. $B.C'$: 010, 110. Together 010, 011, 110."] },
      { q: ['সমীকরণ থেকে সারণি, আবার সারণি থেকে সমীকরণ বের করলে কি আগের সমীকরণই পাওয়া যায়?', 'If you go from equation to table and back to an equation, do you get the same one?'], a: ['সমতুল্য সমীকরণ পাওয়া যায়, তবে দেখতে আলাদা হতে পারে। একটি সারণির অনেক সমতুল্য সমীকরণ আছে, কিন্তু একটি সমীকরণের সারণি একটিই।', 'You get an equivalent equation, though it may look different. One table has many equivalent equations, but one equation has only one table.'] },
    ] },
    { t: 'sum', x: ['প্রতিটি গুণ পদের সারি খুঁজে 1 বসাও। না থাকা চলকের দুই মানই ধরো।', 'Find the rows of each product term and put 1. Take both values of any missing variable.'] },
  ] },

  // ───── বিষয় ২৪
  { id: '24-1', topic: 24, open: true, blocks: [
    { t: 'p', x: ['২২ নম্বর বিষয়ে যে আকারের সমীকরণ পেয়েছ, তার একটি নাম আছে। আর একই সারণি থেকে আরেক আকারেও সমীকরণ লেখা যায়।', 'The kind of equation you found in topic 22 has a name. The same table can also give an equation in another form.'] },
    { t: 'def', x: ["**SOP (Sum of Products)** বা গুণের যোগ: কয়েকটি গুণ পদের যোগফল আকারে লেখা রাশি। যেমন $A.B+A'.C$", "**SOP (sum of products, গুণের যোগ)**: an expression written as a sum of product terms, such as $A.B+A'.C$"] },
    { t: 'def', x: ["**POS (Product of Sums)** বা যোগের গুণ: কয়েকটি যোগ পদের গুণফল আকারে লেখা রাশি। যেমন $(A+B).(A'+C)$", "**POS (product of sums, যোগের গুণ)**: an expression written as a product of sum terms, such as $(A+B).(A'+C)$"] },
    { t: 'h', x: ['মিনটার্ম ও ম্যাক্সটার্ম', 'Minterms and maxterms'] },
    { t: 'p', x: ['যে গুণ পদে সব চলক আছে, তা **মিনটার্ম (Minterm)**। যে যোগ পদে সব চলক আছে, তা **ম্যাক্সটার্ম (Maxterm)**। n চলকের জন্য দুটিই 2ⁿ টি করে।', 'A product term with every variable is a **minterm (মিনটার্ম)**. A sum term with every variable is a **maxterm (ম্যাক্সটার্ম)**. For n variables there are 2ⁿ of each.'] },
    { t: 'tbl', mono: true, head: [s('A'), s('B'), ['মিনটার্ম', 'Minterm'], ['ম্যাক্সটার্ম', 'Maxterm']], rows: [[s('0'), s('0'), s("$A'.B'$"), s('$A+B$')], [s('0'), s('1'), s("$A'.B$"), s("$A+B'$")], [s('1'), s('0'), s("$A.B'$"), s("$A'+B$")], [s('1'), s('1'), s('$A.B$'), s("$A'+B'$")]] },
    { t: 'p', x: ["একই সারির দুটি পরস্পরের পূরক: §(A'.B)' = A+B'§।", "In each row the two are complements: §(A'.B)' = A+B'§."] },
  ] },
  { id: '24-2', topic: 24, blocks: [
    { t: 'h', x: ['সারণি থেকে দুই আকার', 'Both forms from a table'] },
    { t: 'tbl', head: [['ধাপ', 'Step'], s('SOP'), s('POS')], rows: [
      [['কোন সারি', 'Which rows'], ['আউটপুট **1**', 'output **1**'], ['আউটপুট **0**', 'output **0**']],
      [['মান 1 হলে', 'If the value is 1'], ['চলক', 'the variable'], ['পূরক', 'its complement']],
      [['মান 0 হলে', 'If the value is 0'], ['পূরক', 'its complement'], ['চলক', 'the variable']],
      [['সারির ভেতরে', 'Within a row'], ['গুণ', 'multiply'], ['যোগ', 'add']],
      [['সারিগুলোর মধ্যে', 'Between rows'], ['যোগ', 'add'], ['গুণ', 'multiply']],
    ] },
    { t: 'h', x: ['উদাহরণ: XOR এর POS', 'Worked example: POS of XOR'] },
    { t: 'p', x: ["XOR এ আউটপুট 0 হয় 00 ও 11 সারিতে। 00 দেয় $A+B$, আর 11 দেয় $A'+B'$।", "XOR gives 0 in rows 00 and 11. Row 00 gives $A+B$ and row 11 gives $A'+B'$."] },
    { t: 'prf', x: [["(A+B).(A'+B')", ['POS আকার', 'POS form']], ["A.A'+A.B'+B.A'+B.B'", ['বিভাজন', 'distributive']], ["A.B'+A'.B", s("§A.A' = 0§")]] },
    { t: 'p', x: ['দুই আকার আলাদা দেখতে, মান একই।', 'The two forms look different but have the same value.'] },
    { t: 'exam', x: ['POS এ নিয়ম উল্টো: মান 0 হলে চলক, 1 হলে পূরক। এখানেই সবচেয়ে বেশি ভুল হয়।', 'POS reverses the rule: the variable for 0, its complement for 1. This is where most mistakes happen.'] },
  ] },
  { id: '24-3', topic: 24, blocks: [
    { t: 'h', x: ['একই সারণি, দুই আকার', 'Same table, two forms'] },
    { t: 'w', w: 'forms', cap: ['SOP ও POS এর মধ্যে বদলে তুলনা করো', 'Switch between SOP and POS and compare'] },
  ] },
  { id: '24-4', topic: 24, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['SOP: 1 এর সারি থেকে মিনটার্ম, তারপর যোগ। POS: 0 এর সারি থেকে ম্যাক্সটার্ম, তারপর গুণ।', 'SOP: minterms from the 1 rows, added. POS: maxterms from the 0 rows, multiplied.'] },
    { t: 'mcq', x: [
      { q: ['কোনটি POS আকারে আছে?', 'Which is in POS form?'], o: [s("$A.B+C'$"), s("$(A+B').(B+C)$"), s("$A'.B+A.C$"), s('$A.B.C$')], a: 1, w: ['দুটি যোগ পদের গুণফল, তাই POS। প্রথম ও তৃতীয়টি SOP।', 'It is a product of two sum terms, so POS. The first and third are SOP.'] },
      { q: ['$A,B$ = 1, 0 সারির ম্যাক্সটার্ম কোনটি?', 'What is the maxterm for the row $A,B$ = 1, 0?'], o: [s("$A.B'$"), s("$A+B'$"), s("$A'+B$"), s("$A'+B'$")], a: 2, w: ["ম্যাক্সটার্মে 1 হলে পূরক, 0 হলে চলক: $A'+B$। $A.B'$ এই সারির মিনটার্ম।", "In a maxterm, 1 gives the complement and 0 the variable: $A'+B$. $A.B'$ is the minterm of this row."] },
      { q: ['তিন চলকের সারণিতে $Y = 1$ আছে ৩টি সারিতে। POS এ কয়টি ম্যাক্সটার্ম থাকবে?', 'A three-variable table has $Y = 1$ in 3 rows. How many maxterms will the POS have?'], o: [['৩', '3'], ['৪', '4'], ['৫', '5'], ['৮', '8']], a: 2, w: ['মোট ৮ সারির মধ্যে 0 আছে ৫টিতে, তাই ৫টি ম্যাক্সটার্ম।', 'Of 8 rows, 5 are 0, so there are 5 maxterms.'] },
    ] },
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['কখন POS সুবিধাজনক?', 'When is POS convenient?'], a: ['আউটপুট কলামে 0 কম থাকলে, কারণ তখন পদ কম হয়। আবার শুধু NOR দিয়ে বর্তনী বানাতেও POS সুবিধাজনক।', 'When the output column has few 0s, because there are fewer terms. POS also suits circuits built with NOR only.'] },
    ] },
  ] },

  // ───── বিষয় ২৫
  { id: '25-1', topic: 25, open: true, blocks: [
    { t: 'p', x: ['সমীকরণ হাতে এলে বর্তনী আঁকা সহজ: প্রতিটি অপারেশনের জন্য একটি গেট। শুধু ক্রমটি ঠিক রাখতে হয়।', 'With the equation in hand, drawing the circuit is easy: one gate for each operation. You only need the right order.'] },
    { t: 'ol', x: [
      ['বাম দিকে ইনপুটগুলো উপর থেকে নিচে লেখো।', 'Write the inputs on the left, from top to bottom.'],
      ['যেসব চলকের পূরক লাগবে, সেখানে **NOT** গেট বসাও।', 'Place **NOT** gates for the variables that need complements.'],
      ['বন্ধনীর ভেতরের কাজ আগে। তারপর গুণের জন্য **AND**, যোগের জন্য **OR**।', 'Do brackets first. Then **AND** for products and **OR** for sums.'],
      ['একটি অংশের উপর লম্বা দাগ থাকলে সেই গেটটি **NAND** বা **NOR**।', 'If a part has a long bar over it, that gate is a **NAND** or **NOR**.'],
      ['সবার শেষে যে অপারেশন, তার গেট ডান দিকে। তার আউটপুটই $Y$।', 'The last operation goes on the right. Its output is $Y$.'],
    ] },
    { t: 'h', x: ['একটির বেশি জায়গায় একই ইনপুট', 'The same input in several places'] },
    { t: 'p', x: ['$A$ দুই জায়গায় লাগলে ইনপুট দুবার লেখার দরকার নেই। একটি তার থেকে শাখা বের করো, আর শাখার জায়গায় বিন্দু দাও।', 'If $A$ is needed twice, do not write the input twice. Branch the wire and put a dot where it branches.'] },
    { t: 'exam', x: ['প্রতিটি গেটের আউটপুটের পাশে তার রাশি লিখে দাও। পরীক্ষক এক নজরে মিলিয়ে নিতে পারবেন, তুমিও ভুল ধরতে পারবে।', 'Write the expression beside the output of every gate. The examiner can check it at a glance, and you can spot your own slips.'] },
  ] },
  { id: '25-2', topic: 25, blocks: [
    { t: 'h', x: ['গেট ধরে ধরে আঁকা', 'Drawing gate by gate'] },
    { t: 'w', w: 'stepb', cap: ['বাটন চেপে একটি একটি করে গেট বসাও', 'Press the button to place one gate at a time'] },
  ] },
  { id: '25-3', topic: 25, blocks: [
    { t: 'h', x: ['এবার নিজে বানাও', 'Now build your own'] },
    { t: 'w', w: 'builder' },
  ] },
  { id: '25-4', topic: 25, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['ইনপুট বামে। তারপর NOT, বন্ধনী, AND, OR।', 'Inputs on the left, then NOT, brackets, AND, OR.'] },
    { t: 'mcq', x: [
      { q: ["$Y = A'.B+C$ আঁকতে কোন কোন গেট লাগে?", "Which gates are needed to draw $Y = A'.B+C$?"], o: [['২টি NOT, ১টি AND', '2 NOT, 1 AND'], ['১টি NOT, ১টি AND, ১টি OR', '1 NOT, 1 AND, 1 OR'], ['১টি NAND, ১টি OR', '1 NAND, 1 OR'], ['১টি NOT, ২টি OR', '1 NOT, 2 OR']], a: 1, w: ["$A'$ এর জন্য NOT, গুণের জন্য AND, যোগের জন্য OR।", "NOT for $A'$, AND for the product and OR for the sum."] },
      { q: ['$Y = (A+B).C$ এর বর্তনীতে $Y$ কোন গেটের আউটপুট?', 'In the circuit for $Y = (A+B).C$, which gate gives $Y$?'], o: [s('OR'), s('NOT'), s('AND'), s('NOR')], a: 2, w: ['বন্ধনীর OR আগে, শেষে গুণ। তাই শেষ গেটটি AND।', 'The OR in brackets comes first and the product last, so the final gate is AND.'] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ["একটি অফিসে এসি চলে যদি কেউ ভেতরে থাকে ($P = 1$) এবং জানালা বন্ধ থাকে, অথবা রক্ষণাবেক্ষণের চাবি ($K = 1$) দেওয়া হয়। জানালা খোলা থাকলে $W = 1$।", 'An office AC runs if someone is inside ($P = 1$) and the window is closed, or if the maintenance key ($K = 1$) is on. An open window gives $W = 1$.'], parts: [
      { q: ['ক. SOP কী?', 'a. What is SOP?'], a: ['কয়েকটি গুণ পদের যোগফল আকারে লেখা বুলিয়ান রাশিকে SOP বা গুণের যোগ বলে।', 'A Boolean expression written as a sum of product terms.'] },
      { q: ['খ. বর্তনী আঁকার আগে সমীকরণ সরল করা উচিত কেন?', 'b. Why simplify the equation before drawing the circuit?'], a: ['প্রতিটি অপারেশনের জন্য একটি গেট লাগে। রাশি ছোট হলে গেট কমে, তাই খরচ ও বিদ্যুৎ কম লাগে।', 'Each operation needs a gate, so a shorter expression costs less and uses less power.'] },
      { q: ['গ. এসি চালুর সমীকরণ লেখো এবং বর্তনীর গেটগুলো বর্ণনা করো।', 'c. Write the equation for the AC and describe the gates in the circuit.'], a: ["$Y = P.W'+K$। $W$ যায় NOT গেটে, তার আউটপুট ও $P$ যায় AND গেটে, AND এর আউটপুট ও $K$ যায় OR গেটে। মোট ৩টি গেট।", "$Y = P.W'+K$. $W$ goes to a NOT gate; its output and $P$ go to an AND gate; the AND output and $K$ go to an OR gate. That is 3 gates."] },
      { q: ['ঘ. বর্তনীটি শুধু NAND দিয়ে বানালে কয়টি গেট লাগবে? দেখাও।', 'd. How many gates if it is built with NAND only? Show it.'], a: ["§P.W'+K = ((P.W')'.K')'§। গেট: $W'$, $(P.W')'$, $K'$ এবং শেষেরটি, মোট ৪টি NAND।", "§P.W'+K = ((P.W')'.K')'§. The gates are $W'$, $(P.W')'$, $K'$ and the last one: 4 NANDs."] },
    ] } },
  ] },

  // ───── বিষয় ২৬
  { id: '26-1', topic: 26, open: true, blocks: [
    { t: 'p', x: ['কেউ একটি বর্তনী এঁকে দিল, তুমি বলবে সেটি কী হিসাব করে। বাম থেকে ডানে একটি একটি করে গেট পার হলেই উত্তর বেরিয়ে আসে।', 'Someone hands you a circuit and you must say what it computes. Go from left to right, one gate at a time, and the answer appears.'] },
    { t: 'ol', x: [
      ['প্রতিটি গেটে একটি নম্বর দাও।', 'Number every gate.'],
      ['ইনপুটের সবচেয়ে কাছের গেট থেকে শুরু করে আউটপুটের রাশি লেখো।', 'Start with the gates nearest the inputs and write the expression of each output.'],
      ['পরের গেটে সেই রাশিগুলো ইনপুট হিসেবে বসাও। AND এ ঢোকা যোগের চারপাশে বন্ধনী দিতে ভুলো না।', 'Use those expressions as inputs to the next gate. Put brackets around any sum that enters an AND.'],
      ['গেটের মাথায় বৃত্ত থাকলে পুরো রাশির উপর দাগ দাও।', 'If a gate has a circle on its tip, put a bar over the whole expression.'],
      ['শেষ গেটের রাশিই উত্তর। সম্ভব হলে সরল করো।', 'The expression of the last gate is the answer. Simplify it if you can.'],
    ] },
    { t: 'h', x: ['সাধারণ ভুল', 'Common mistakes'] },
    { t: 'ul', x: [
      ['$A+B$ ও $C$ যদি AND এ ঢোকে, উত্তর $(A+B).C$, $A+B.C$ নয়।', 'If $A+B$ and $C$ enter an AND, the answer is $(A+B).C$, not $A+B.C$.'],
      ["NOR এর আউটপুট $(A+B)'$, $A'+B'$ নয়।", "The output of a NOR is $(A+B)'$, not $A'+B'$."],
      ['তার কেটে গেছে কিন্তু বিন্দু নেই: সেখানে কোনো সংযোগ নেই।', 'Wires that cross without a dot are not connected.'],
    ] },
  ] },
  { id: '26-2', topic: 26, blocks: [
    { t: 'h', x: ['গেট ধরে ধরে পড়া', 'Reading gate by gate'] },
    { t: 'w', w: 'stept', cap: ['বাটন চাপার আগে নিজে রাশিটি বলার চেষ্টা করো', 'Try to say each expression before you press the button'] },
  ] },
  { id: '26-3', topic: 26, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['নম্বর দাও, বাম থেকে ডানে রাশি লেখো, বন্ধনী ও দাগ ঠিক রাখো, শেষে সরল করো।', 'Number the gates, write expressions from left to right, keep brackets and bars right, then simplify.'] },
    { t: 'mcq', x: [
      { q: ['$A$ ও $B$ একটি NOR এ, তার আউটপুট ও $C$ একটি AND এ ঢোকে। আউটপুট কী?', '$A$ and $B$ enter a NOR; its output and $C$ enter an AND. What is the output?'], o: [s("$(A+B)'.C$"), s("$A'+B'.C$"), s("$(A.B)'.C$"), s("$(A+B.C)'$")], a: 0, w: ["NOR এর আউটপুট $(A+B)'$, সেটি $C$ এর সঙ্গে গুণ হয়।", "The NOR gives $(A+B)'$, which is multiplied by $C$."] },
      { q: ["$A'$ ও $B'$ একটি NAND এ ঢোকে। আউটপুট কোনটির সমান?", "$A'$ and $B'$ enter a NAND. What does the output equal?"], o: [s('$A.B$'), s('$A+B$'), s("$(A+B)'$"), s("$A'+B'$")], a: 1, w: ["§(A'.B')' = A+B§, ডি-মরগ্যানের সূত্রে।", "§(A'.B')' = A+B§ by De Morgan."] },
    ] },
    { t: 'h', x: ['সমস্যা সমাধান', 'Problem solving'] },
    { t: 'qa', x: [
      { q: ['$A,B$ যায় NOR এ, $B,C$ যায় আরেকটি NOR এ। দুটির আউটপুট যায় NAND এ। $F$ বের করে সরল করো।', '$A,B$ enter a NOR and $B,C$ enter another NOR. Both outputs enter a NAND. Find and simplify $F$.'], a: ["$F = ((A+B)'.(B+C)')'$। দাগ ভাঙলে §((A+B)'.(B+C)')' = (A+B)+(B+C)§, অর্থাৎ $A+B+C$। একটি তিন ইনপুটের OR গেটেই কাজ হয়।", "$F = ((A+B)'.(B+C)')'$. Breaking the bar, §((A+B)'.(B+C)')' = (A+B)+(B+C)§, that is, $A+B+C$. A single three-input OR gate does the job."] },
      { q: ["$A$ ও $B$ যায় একটি NAND এ, $A'$ ও $B'$ আরেকটি NAND এ, দুটির আউটপুট NOR এ। $F$ কত?", "$A$ and $B$ enter a NAND, $A'$ and $B'$ enter another NAND, and both outputs enter a NOR. What is $F$?"], a: ["$F = ((A.B)'+(A'.B')')'$। দাগ ভাঙলে $(A.B).(A'.B')$, আর §(A.B).(A'.B') = 0§। বর্তনীটি যে ইনপুটই পাক, আউটপুট সব সময় 0।", "$F = ((A.B)'+(A'.B')')'$. Breaking the bar gives $(A.B).(A'.B')$, and §(A.B).(A'.B') = 0§. Whatever the inputs, the output is always 0."] },
    ] },
  ] },

  // ───── বিষয় ২৭
  { id: '27-1', topic: 27, open: true, blocks: [
    { t: 'p', x: ['বড় বর্তনীতে আউটপুট একাধিক হতে পারে, আর এক গেটের আউটপুট কয়েক জায়গায় যেতে পারে। ভয়ের কিছু নেই, নিয়ম সেই একই: ভাগ করে নাও, একেক অংশ আলাদা করে সমাধান করো।', 'Larger circuits can have several outputs, and one gate can feed many others. The method is still the same: split it up and solve one part at a time.'] },
    { t: 'h', x: ['উদাহরণ: দুই আউটপুট P ও Q', 'Worked example: two outputs, P and Q'] },
    { t: 'w', w: 'multi', cap: ['P ও Q কে একটি AND গেটে দিলে Y', 'P and Q enter an AND gate to give Y'] },
    { t: 'p', x: ['ইনপুট বদলে দেখো P ও Q কখন 1 হয়। এরপর পরের পৃষ্ঠার হিসাবের সঙ্গে মেলাও।', 'Change the inputs and see when P and Q are 1. Then compare with the working on the next page.'] },
  ] },
  { id: '27-1b', topic: 27, blocks: [
    { t: 'h', x: ['ভাগ করে সমাধান', 'Solving it in parts'] },
    { t: 'p', x: ['**P:** তিনটি AND গেট গিয়েছে একটি OR গেটে।', '**P:** three AND gates enter one OR gate.'] },
    { t: 'prf', x: [["A.B+A'.B+A.B'", s('$P$')], ["B+A.B'", s("§A+A' = 1§")], ['A+B', ['সহায়ক সূত্র', 'absorption']]] },
    { t: 'p', x: ["**Q:** $A'$ ও $B$ গিয়েছে একটি XOR গেটে।", "**Q:** $A'$ and $B$ enter an XOR gate."] },
    { t: 'prf', x: [["A'⊕B", s('$Q$')], ["A.B+A'.B'", ['XOR এর সংজ্ঞা', 'definition of XOR']]] },
    { t: 'p', x: ['**Y:** সরল করা P ও Q গুণ করো।', '**Y:** multiply the simplified P and Q.'] },
    { t: 'prf', x: [["(A+B).(A.B+A'.B')", s('$Y = P.Q$')], ["A.B+0+A.B+0", ['গুণ করে', 'multiply out']], ['A.B', s('§X+X = X§')]] },
    { t: 'p', x: ['আট গেটের বর্তনীর $Y$ আসলে একটিমাত্র AND গেটের সমান!', 'The $Y$ of this eight-gate circuit equals a single AND gate!'] },
  ] },
  { id: '27-2', topic: 27, blocks: [
    { t: 'h', x: ['কোন গেট বদলাতে হবে', 'Which gate must change'] },
    { t: 'p', x: ['পরীক্ষায় প্রায়ই আসে: "কোন গেট বদলালে আউটপুট অমুক হবে?" আগে এখনকার আউটপুট বের করো, চাওয়া আউটপুটের সঙ্গে মেলাও, তারপর পেছন থেকে গেট ধরে এগোও।', 'A common exam question: "Which gate must be replaced to get this output?" Find the present output, compare it with the wanted one, then work backwards from the last gate.'] },
    { t: 'w', w: 'swap', cap: ['গেট বেছে নিয়ে বদলে দেখো', 'Select a gate and replace it'] },
  ] },
  { id: '27-3', topic: 27, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'mcq', x: [
      { q: ["$(A.B')'$ ও $(A'.B)'$ একটি গেটে ঢোকে। কোন গেট বসালে XOR হবে?", "$(A.B')'$ and $(A'.B)'$ enter one gate. Which gate gives XOR?"], o: [s('NOR'), s('AND'), s('NAND'), s('OR')], a: 2, w: ["§((A.B')'.(A'.B)')' = A.B'+A'.B§, তাই NAND।", "§((A.B')'.(A'.B)')' = A.B'+A'.B§, so NAND."] },
      { q: ["$P = A+B$ ও $Q = A.B$ হলে $P.Q'$ কোন গেটের সমান?", "If $P = A+B$ and $Q = A.B$, which gate does $P.Q'$ match?"], o: [s('AND'), s('XNOR'), s('NOR'), s('XOR')], a: 3, w: ["§(A+B).(A.B)' = A⊕B§: অন্তত একটি 1, কিন্তু দুটি একসঙ্গে নয়।", "§(A+B).(A.B)' = A⊕B§: at least one is 1, but not both."] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ["একটি বর্তনীতে $A$ এর একটি তার সরাসরি একটি AND গেটে (G2) যায়। $A$ ও $B'$ আরেকটি AND গেটে (G1) গিয়ে তার আউটপুটও G2 তে ঢোকে। G2 এর আউটপুট $F$।", "In a circuit, one wire from $A$ goes straight to an AND gate (G2). $A$ and $B'$ enter another AND gate (G1), whose output also enters G2. The output of G2 is $F$."], parts: [
      { q: ['ক. লজিক বর্তনী কী?', 'a. What is a logic circuit?'], a: ['একাধিক লজিক গেট জুড়ে তৈরি যে বর্তনী কোনো বুলিয়ান ফাংশনের হিসাব করে, তাকে লজিক বর্তনী বলে।', 'A circuit made by connecting logic gates to compute a Boolean function.'] },
      { q: ['খ. একটি গেটের আউটপুট কি একাধিক গেটে দেওয়া যায়?', 'b. Can the output of one gate feed several gates?'], a: ['যায়। তারে শাখা করে একই মান কয়েক জায়গায় পাঠানো যায়। তবে দুটি গেটের আউটপুট একসঙ্গে জোড়া যায় না, কারণ একটি 0 ও অন্যটি 1 হলে মান নির্দিষ্ট থাকে না।', 'Yes. The wire can branch and carry the same value to several places. But two gate outputs must not be joined, because if one is 0 and the other 1 the value is undefined.'] },
      { q: ['গ. $F$ নির্ণয় করে সরল করো।', 'c. Find and simplify $F$.'], a: ["G1 দেয় $A.B'$। তাই $F = A.(A.B')$, আর §A.(A.B') = A.B'§।", "G1 gives $A.B'$. So $F = A.(A.B')$, and §A.(A.B') = A.B'§."] },
      { q: ["ঘ. $F = A+A.B'$ পেতে কী বদলাতে হবে? নতুন বর্তনীটি কি আরও ছোট করা যায়?", "d. What must change to get $F = A+A.B'$? Can the new circuit be made smaller?"], a: ["G2 এর জায়গায় OR গেট বসালে $F = A+A.B'$। কিন্তু সহায়ক সূত্রে §A+A.B' = A§, অর্থাৎ আউটপুট সরাসরি $A$। কোনো গেটই লাগে না, একটি তারই যথেষ্ট।", "Replace G2 with an OR gate to get $F = A+A.B'$. But by absorption §A+A.B' = A§, so the output is simply $A$. No gate is needed at all, just a wire."] },
    ] } },
  ] },

  // ───── বিষয় ২৮
  { id: '28-1', topic: 28, open: true, blocks: [
    { t: 'p', x: ['দুই প্রকৌশলী একই কাজের জন্য দুটি আলাদা বর্তনী আঁকলেন। কোনটি ঠিক? হতে পারে দুটিই।', 'Two engineers draw two different circuits for the same job. Which is right? Perhaps both.'] },
    { t: 'def', x: ['একই ইনপুটের জন্য যে বর্তনীগুলোর আউটপুট সব বিন্যাসে সমান, সেগুলোকে **সমতুল্য বর্তনী (Equivalent Circuits)** বলে।', '**Equivalent circuits (সমতুল্য বর্তনী)** give the same output for every combination of the same inputs.'] },
    { t: 'h', x: ['কীভাবে জানব', 'How to tell'] },
    { t: 'ul', x: [
      ['**সারণি দিয়ে:** দুটির আউটপুট কলাম হুবহু এক হলে সমতুল্য।', '**By table:** if the output columns are identical, they are equivalent.'],
      ['**সূত্র দিয়ে:** একটির রাশি সরল করে অন্যটি পাওয়া গেলে সমতুল্য।', '**By laws:** if one expression simplifies to the other, they are equivalent.'],
      ['একটিমাত্র বিন্যাসে আউটপুট আলাদা হলেই সমতুল্য **নয়**।', 'A difference in a single combination means they are **not** equivalent.'],
    ] },
    { t: 'h', x: ['বর্তনী ছোট করার ধাপ', 'Steps to shrink a circuit'] },
    { t: 'ol', x: [
      ['বর্তনী থেকে সমীকরণ বের করো।', 'Find the equation from the circuit.'],
      ['সূত্র দিয়ে সরল করো।', 'Simplify it with the laws.'],
      ['সরল সমীকরণ থেকে নতুন বর্তনী আঁকো।', 'Draw a new circuit from the simplified equation.'],
      ['একটি-দুটি বিন্যাসে মান বসিয়ে মিলিয়ে নাও।', 'Check one or two combinations by putting in values.'],
    ] },
  ] },
  { id: '28-2', topic: 28, blocks: [
    { t: 'h', x: ['দুই বর্তনী মিলিয়ে দেখো', 'Compare two circuits'] },
    { t: 'w', w: 'equal', cap: ['শেষ জোড়াটি একটি পরিচিত ভুল', 'The last pair is a well-known mistake'] },
  ] },
  { id: '28-3', topic: 28, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['সব বিন্যাসে আউটপুট এক হলে বর্তনী সমতুল্য। বর্তনী থেকে সমীকরণ, সরলীকরণ, তারপর নতুন বর্তনী।', 'Circuits are equivalent if their outputs agree in every combination. Go from circuit to equation, simplify, then draw again.'] },
    { t: 'mcq', x: [
      { q: ["$A.B+A.B'$ এর সমতুল্য সবচেয়ে ছোট বর্তনীতে কয়টি গেট লাগে?", "How many gates does the smallest circuit equivalent to $A.B+A.B'$ need?"], o: [['০', '0'], ['১', '1'], ['২', '2'], ['৪', '4']], a: 0, w: ["§A.B+A.B' = A§, তাই শুধু একটি তার, কোনো গেট নয়।", "§A.B+A.B' = A§, so a plain wire is enough."] },
      { q: ['তিন ইনপুটের দুটি বর্তনী ৭টি বিন্যাসে মিলেছে, ১টিতে মেলেনি। বর্তনী দুটি কেমন?', 'Two three-input circuits agree in 7 combinations and differ in 1. What are they?'], o: [['সমতুল্য', 'equivalent'], ['প্রায় সমতুল্য, চলবে', 'nearly equivalent, good enough'], ['সমতুল্য নয়', 'not equivalent'], ['দ্বৈত', 'duals']], a: 2, w: ['একটিতেও না মিললে সমতুল্য নয়। সেই একটি বিন্যাসেই যন্ত্র ভুল করবে।', 'One mismatch is enough. The device would fail in exactly that case.'] },
    ] },
    { t: 'h', x: ['সমস্যা সমাধান', 'Problem solving'] },
    { t: 'qa', x: [
      { q: ["$F = (A.B)'.(A+B)$ এর বর্তনীতে ৩টি গেট। একটিমাত্র গেটে কি সম্ভব?", "The circuit for $F = (A.B)'.(A+B)$ has 3 gates. Can one gate do it?"], a: ["§(A.B)'.(A+B) = (A'+B').(A+B)§, গুণ করলে $A'.B+A.B'$, যা $A⊕B$। তাই একটি XOR গেটেই হয়।", "§(A.B)'.(A+B) = (A'+B').(A+B)§; multiplying out gives $A'.B+A.B'$, which is $A⊕B$. So one XOR gate is enough."] },
      { q: ['সূত্র ছাড়া দ্রুত কীভাবে দেখাবে যে দুটি বর্তনী সমতুল্য নয়?', 'Without laws, how can you quickly show that two circuits are not equivalent?'], a: ['এমন একটি বিন্যাস দেখাও যেখানে আউটপুট আলাদা। একটি উদাহরণই যথেষ্ট, পুরো সারণি লাগে না।', 'Show one combination where the outputs differ. One example is enough; you do not need the whole table.'] },
    ] },
  ] },

  // ───── গ অংশের পুনরালোচনা
  { id: 'rev-5', title: ['সূত্রপত্র: গ অংশ', 'Formula sheet: Part C'], open: true, blocks: [
    { t: 'tbl', head: [['কোথা থেকে', 'From'], ['কোথায়', 'To'], ['মূল কথা', 'Key idea']], rows: [
      [['সারণি', 'Table'], s('SOP'), ['1 এর সারি, মিনটার্ম, যোগ', 'rows with 1, minterms, add']],
      [['সারণি', 'Table'], s('POS'), ['0 এর সারি, ম্যাক্সটার্ম, গুণ', 'rows with 0, maxterms, multiply']],
      [['সমীকরণ', 'Equation'], ['সারণি', 'Table'], ['প্রতিটি পদের সারিতে 1', '1 in the rows of each term']],
      [['সমীকরণ', 'Equation'], ['বর্তনী', 'Circuit'], ['NOT, বন্ধনী, AND, OR ক্রমে গেট', 'gates in the order NOT, brackets, AND, OR']],
      [['বর্তনী', 'Circuit'], ['সমীকরণ', 'Equation'], ['বাম থেকে ডানে প্রতিটি গেটের রাশি', 'each gate\'s expression, left to right']],
    ] },
    { t: 'h', x: ['মিনটার্ম ও ম্যাক্সটার্ম', 'Minterm and maxterm'] },
    { t: 'tbl', mono: true, head: [['সারি', 'Row'], ['মিনটার্ম', 'Minterm'], ['ম্যাক্সটার্ম', 'Maxterm']], rows: [[s('000'), s("$A'.B'.C'$"), s('$A+B+C$')], [s('011'), s("$A'.B.C$"), s("$A+B'+C'$")], [s('101'), s("$A.B'.C$"), s("$A'+B+C'$")], [s('111'), s('$A.B.C$'), s("$A'+B'+C'$")]] },
    { t: 'h', x: ['দ্রুত ঝালাই', 'Quick revision'] },
    { t: 'ul', x: [
      ['SOP মানায় NAND এ, POS মানায় NOR এ।', 'SOP suits NAND; POS suits NOR.'],
      ['তারের শাখায় বিন্দু, কাটাকাটিতে বিন্দু নয়।', 'A dot where wires branch, none where they merely cross.'],
      ['একটি বিন্যাসে অমিল মানেই সমতুল্য নয়।', 'One mismatch means not equivalent.'],
    ] },
  ] },
  { id: 'test-9', title: ['অনুশীলন পরীক্ষা: গ অংশ', 'Practice test: Part C'], open: true, blocks: [
    { t: 'mcq', x: [
      { q: ['দুই চলকের সারণিতে $Y$ = 1, 0, 1, 1 (00 থেকে 11)। সরল সমীকরণ কোনটি?', 'A two-variable table has $Y$ = 1, 0, 1, 1 (00 to 11). What is the simplified equation?'], o: [s("$A'+B$"), s("$A+B'$"), s('$A+B$'), s("$A.B'$")], a: 1, w: ["কেবল 01 সারিতে 0, তার ম্যাক্সটার্ম $A+B'$, সেটিই উত্তর।", "Only row 01 is 0, and its maxterm $A+B'$ is the answer."] },
      { q: ["$A'.B.C'$ কোন সারির মিনটার্ম?", "Which row has the minterm $A'.B.C'$?"], o: [s('101'), s('010'), s('011'), s('110')], a: 1, w: ["$A = 0$, $B = 1$, $C = 0$, তাই 010।", "$A = 0$, $B = 1$, $C = 0$, so 010."] },
      { q: ["$(A+B).(A'+C)$ কোন আকারে আছে?", "What form is $(A+B).(A'+C)$ in?"], o: [s('SOP'), s('POS'), ['দ্বৈত', 'dual'], ['মিনটার্ম', 'minterm']], a: 1, w: ['যোগ পদের গুণফল, তাই POS।', 'It is a product of sum terms, so POS.'] },
      { q: ["$Y = (A+B)'+C$ আঁকতে সবচেয়ে কম কোন গেট লাগে?", "What are the fewest gates for $Y = (A+B)'+C$?"], o: [['১টি NOR, ১টি OR', '1 NOR, 1 OR'], ['২টি NOR', '2 NOR'], ['১টি NAND, ১টি OR', '1 NAND, 1 OR'], ['২টি OR', '2 OR']], a: 0, w: ["$(A+B)'$ একটি NOR, তারপর $C$ এর সঙ্গে OR।", "$(A+B)'$ is a NOR, then OR with $C$."] },
    ] },
  ] },
  { id: 'test-10', title: ['অনুশীলন পরীক্ষা: গ অংশ', 'Practice test: Part C'], blocks: [
    { t: 'mcq', from: 5, x: [
      { q: ["$A$ ও $B$ একটি NAND এ, তার আউটপুট ও $B$ আরেকটি NAND এ ঢোকে। আউটপুট কোনটির সমান?", "$A$ and $B$ enter a NAND; its output and $B$ enter another NAND. What does the output equal?"], o: [s("$A+B'$"), s("$A'+B$"), s('$A.B$'), s("$A'.B$")], a: 0, w: ["§((A.B)'.B)' = A.B+B'§, আর §A.B+B' = A+B'§।", "§((A.B)'.B)' = A.B+B'§, and §A.B+B' = A+B'§."] },
      { q: ['তিন চলকের একটি ফাংশনে SOP এর মিনটার্ম ৬টি। POS এর ম্যাক্সটার্ম কয়টি?', 'A three-variable function has 6 minterms in its SOP. How many maxterms are in its POS?'], o: [['২', '2'], ['৩', '3'], ['৬', '6'], ['৮', '8']], a: 0, w: ['৮ সারির ৬টিতে 1, বাকি ২টিতে 0।', 'Of 8 rows, 6 are 1 and the other 2 are 0.'] },
      { q: ["কোন জোড়াটি সমতুল্য **নয়**?", 'Which pair is **not** equivalent?'], o: [s("$(A.B)'$ , $A'+B'$"), s('$A+A.B$ , $A$'), s("$(A+B)'$ , $A'+B'$"), s("$A.B+A.B'$ , $A$")], a: 2, w: ["§(A+B)' = A'.B'§, $A'+B'$ নয়। $A = 1$, $B = 0$ বসালে 0 ও 1 আসে।", "§(A+B)' = A'.B'§, not $A'+B'$. With $A = 1$, $B = 0$ they give 0 and 1."] },
      { q: ['বর্তনীতে তার কেটে গেছে, কিন্তু বিন্দু নেই। এর মানে কী?', 'Two wires cross without a dot. What does it mean?'], o: [['তার দুটি যুক্ত', 'they are connected'], ['তার দুটি যুক্ত নয়', 'they are not connected'], ['আউটপুট 0', 'the output is 0'], ['গেট বাদ পড়েছে', 'a gate is missing']], a: 1, w: ['বিন্দু থাকলে তবেই সংযোগ।', 'Only a dot marks a connection.'] },
    ] },
    { t: 'p', x: ['দুই পৃষ্ঠায় ৮টির মধ্যে ৬টির কম ঠিক হলে ক্যানভাসের চ্যালেঞ্জগুলো করে নাও।', 'Fewer than 6 of 8 right? Work through the challenges on the canvas.'] },
  ] },
  { id: 'next', title: ['এরপর', 'What comes next'], open: true, blocks: [
    { t: 'p', x: ['ক, খ ও গ অংশ শেষ। শেষ অংশে এই সব জ্ঞান দিয়ে সত্যিকারের ডিজিটাল ডিভাইস বানাবে: এনকোডার, ডিকোডার, ফ্লিপ-ফ্লপ, অ্যাডার, রেজিস্টার ও কাউন্টার।', 'Parts A, B and C are complete. The last part uses it all to build real digital devices: encoders, decoders, flip-flops, adders, registers and counters.'] },
    { t: 'h', x: ['তার আগে একটি ধাঁধা', 'A puzzle before then'] },
    { t: 'p', x: ['দুটি বিট যোগ করলে ফল হতে পারে 0, 1 অথবা দশমিকের 2। বাইনারিতে 2 লিখতে দুই অঙ্ক লাগে, 10। তাই আউটপুট দরকার দুটি: ডানের অঙ্ক $S$ আর হাতের অঙ্ক $C$। ভেবে দেখো, $S$ এর সারণি কোন গেটের, আর $C$ এর কোনটির?', 'Adding two bits gives 0, 1 or decimal 2. In binary, 2 needs two digits, 10. So we need two outputs: the right-hand digit $S$ and the carry $C$. Which gate has the table of $S$, and which has that of $C$?'] },
    { t: 'tbl', mono: true, head: [s('A'), s('B'), s('C'), s('S')], rows: TT(['0 0 0 0', '0 1 0 1', '1 0 0 1', '1 1 1 0']) },
    { t: 'qa', x: [{ q: ['উত্তর দেখো', 'See the answer'], a: ['$S$ এ ইনপুট আলাদা হলে 1, তাই XOR: $S = A⊕B$। $C$ এ দুটিই 1 হলে 1, তাই AND: $C = A.B$। এই দুই গেট মিলে তৈরি হয় হাফ অ্যাডার।', '$S$ is 1 when the inputs differ: XOR, $S = A⊕B$. $C$ is 1 when both are 1: AND, $C = A.B$. Together these two gates make a half adder.'] }] },
  ] },
]
