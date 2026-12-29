import { s, type Page } from './types'

const TT = (rows: string[]) => rows.map((r) => r.split(' ').map((x) => s(x)))

export const A5: Page[] = [
  // ───── বিষয় ১১
  { id: '11-1', topic: 11, open: true, blocks: [
    { t: 'p', x: ['প্রমাণের সময় সব বিন্যাস সাজিয়ে ফল মিলিয়েছ। সেই ছকটিই সত্যক সারণি। এবার একে ভালো করে চেনা যাক।', 'In proofs you listed every combination and compared results. The chart you made is a truth table. Now let us look at it properly.'] },
    { t: 'def', x: ['কোনো বুলিয়ান রাশি বা লজিক বর্তনীর ইনপুটের সম্ভাব্য সব বিন্যাস এবং প্রতিটির জন্য আউটপুটের মান যে সারণিতে দেখানো হয়, তাকে **সত্যক সারণি (Truth Table)** বলে।', 'A **truth table (সত্যক সারণি)** lists every possible combination of inputs of a Boolean expression or logic circuit, together with the output for each.'] },
    { t: 'h', x: ['সারণির অংশ', 'Parts of the table'] },
    { t: 'ul', x: [
      ['**ইনপুট কলাম:** প্রতিটি চলকের জন্য একটি।', '**Input columns:** one for each variable.'],
      ['**সারি:** n টি চলকের জন্য 2ⁿ টি। ২ চলকে ৪, ৩ চলকে ৮।', '**Rows:** 2ⁿ for n variables: 4 for two, 8 for three.'],
      ['**আউটপুট কলাম:** প্রতিটি সারিতে একটিমাত্র মান, 0 অথবা 1।', '**Output column:** exactly one value per row, 0 or 1.'],
    ] },
    { t: 'h', x: ['কী কাজে লাগে', 'What it is used for'] },
    { t: 'ol', x: [
      ['সার্কিটের আউটপুট কেমন হবে তা ঠিক করা এবং সেখান থেকে বুলিয়ান রাশি বের করা।', 'Deciding what a circuit should output, and deriving its Boolean expression.'],
      ['বুলিয়ান উপপাদ্য প্রমাণ করা।', 'Proving Boolean theorems.'],
      ['সরলীকরণ ঠিক হয়েছে কি না পরীক্ষা করা।', 'Checking whether a simplification is right.'],
      ['গেট বা বর্তনীর কাজ এক নজরে বোঝা।', 'Seeing at a glance what a gate or circuit does.'],
    ] },
  ] },
  { id: '11-2', topic: 11, blocks: [
    { t: 'h', x: ['সমীকরণ থেকে সারণি', 'From equation to table'] },
    { t: 'w', w: 'e2t', cap: ['রাশি লেখো, সারি বেছে নাও, নিচে তার হিসাব দেখো', 'Type an expression, choose a row and read its working below'] },
  ] },
  { id: '11-3', topic: 11, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['সত্যক সারণি ইনপুটের সব বিন্যাস আর প্রতিটির আউটপুট দেখায়। n টি চলকে সারি 2ⁿ টি।', 'A truth table shows all input combinations and the output for each. n variables need 2ⁿ rows.'] },
    { t: 'mcq', x: [
      { q: ['৫টি ইনপুটের সত্যক সারণিতে কয়টি সারি থাকে?', 'How many rows does a truth table with 5 inputs have?'], o: [['১০', '10'], ['১৬', '16'], ['২৫', '25'], ['৩২', '32']], a: 3, w: ['2⁵ = 32। সূত্রটি 2ⁿ, ২ × n বা n² নয়।', '2⁵ = 32. The rule is 2ⁿ, not 2 × n or n².'] },
      { q: ['দুই চলকের কোনো রাশির আউটপুট কলাম 0, 1, 1, 1। রাশিটি কী?', 'A two-variable expression has the output column 0, 1, 1, 1. What is it?'], o: [s('$A.B$'), s('$A+B$'), s("$A'.B$"), s('$A⊕B$')], a: 1, w: ['কেবল 00 তে আউটপুট 0, তাই OR। $A.B$ হলে 0, 0, 0, 1 এবং $A⊕B$ হলে 0, 1, 1, 0 হতো।', 'The output is 0 only at 00, so it is OR. $A.B$ would give 0, 0, 0, 1 and $A⊕B$ would give 0, 1, 1, 0.'] },
      { q: ['দুটি রাশির সত্যক সারণি হুবহু এক। এর মানে কী?', 'Two expressions have identical truth tables. What does this mean?'], o: [['রাশি দুটি একই রকম দেখতে', 'They look the same'], ['রাশি দুটি সমতুল্য', 'They are equivalent'], ['একটি অন্যটির পূরক', 'One is the complement of the other'], ['একটি অন্যটির দ্বৈত', 'One is the dual of the other']], a: 1, w: ['সব ইনপুটে মান সমান মানেই সমতুল্য, দেখতে আলাদা হলেও। যেমন §A+A.B = A§।', 'Equal values for all inputs mean equivalent, even if they look different: for example §A+A.B = A§.'] },
    ] },
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['সারণির সারিগুলো বাইনারি ক্রমে লেখা হয় কেন?', 'Why are the rows written in binary order?'], a: ['তাতে কোনো বিন্যাস বাদ পড়ে না, দুবারও আসে না। অন্যের সারণির সঙ্গে মেলানোও সহজ হয়।', 'That way no combination is missed or repeated, and tables are easy to compare.'] },
    ] },
  ] },

  // ───── বিষয় ১২
  { id: '12-1', topic: 12, open: true, blocks: [
    { t: 'p', x: ['এবার নিজে হাতে সারণি বানাও। পাঁচটি ধাপ মেনে চলো।', 'Now build a table by hand. Follow these five steps.'] },
    { t: 'ol', x: [
      ['রাশিতে কয়টি আলাদা চলক আছে গোনো, ধরো n টি।', 'Count the different variables in the expression, say n.'],
      ['2ⁿ টি সারি নাও এবং ইনপুট কলামগুলো পূরণ করো।', 'Take 2ⁿ rows and fill in the input columns.'],
      ['রাশির ছোট অংশগুলোর জন্য আলাদা কলাম করো: আগে পূরক, তারপর গুণ, তারপর যোগ।', 'Make a column for each smaller part: complements, then products, then sums.'],
      ['প্রতিটি কলাম উপর থেকে নিচে পূরণ করো।', 'Fill in each column from top to bottom.'],
      ['শেষ কলামে পুরো রাশির মান লেখো।', 'Write the value of the whole expression in the last column.'],
    ] },
    { t: 'h', x: ['ইনপুট কলামের কৌশল', 'A trick for the input columns'] },
    { t: 'p', x: ['প্রথম কলামে অর্ধেক সারিতে 0, বাকি অর্ধেকে 1। পরের কলামে তার অর্ধেক করে, এভাবে শেষ কলামে 0 ও 1 একটি করে পালাক্রমে।', 'In the first column, half the rows are 0 and half are 1. The next column switches twice as often, and the last alternates 0 and 1.'] },
    { t: 'w', w: 'pattern', cap: ['একটি কলামের নামে চাপ দিয়ে নকশা দেখো', 'Press a column name to see its pattern'] },
  ] },
  { id: '12-2', topic: 12, blocks: [
    { t: 'h', x: ['উদাহরণ', 'Worked example'] },
    { t: 'p', x: ["$Y = A.B + C'$ এর সত্যক সারণি তৈরি করো।", "Build the truth table of $Y = A.B + C'$."] },
    { t: 'ol', x: [
      ['চলক তিনটি: $A$, $B$, $C$। সারি 2³ = 8 টি।', 'Three variables: $A$, $B$, $C$. So 2³ = 8 rows.'],
      ["মাঝের কলাম দুটি: $C'$ এবং $A.B$।", "Two middle columns: $C'$ and $A.B$."],
      ["শেষ কলাম: $A.B + C'$। মাঝের দুটির অন্তত একটি 1 হলে 1।", "Last column: $A.B + C'$, which is 1 if at least one middle column is 1."],
    ] },
    { t: 'tbl', mono: true, head: [s('A'), s('B'), s('C'), s("$C'$"), s('$A.B$'), s("$Y = A.B+C'$")], rows: TT(['0 0 0 1 0 1', '0 0 1 0 0 0', '0 1 0 1 0 1', '0 1 1 0 0 0', '1 0 0 1 0 1', '1 0 1 0 0 0', '1 1 0 1 1 1', '1 1 1 0 1 1']) },
    { t: 'exam', x: ['মাঝের কলামগুলো বাদ দেবে না। শেষ কলামে একটি ভুল হলেও মাঝের কলাম দেখে পরীক্ষক তোমার পদ্ধতি বুঝতে পারবেন।', 'Do not skip the middle columns. If the last column has a slip, they still show the examiner your method.'] },
  ] },
  { id: '12-3', topic: 12, blocks: [
    { t: 'h', x: ['এবার তুমি পূরণ করো', 'Now you fill it in'] },
    { t: 'p', x: ['একটি রাশি বেছে নাও। আগে খাতায় করো, তারপর এখানে বসিয়ে মিলিয়ে দেখো।', 'Choose an expression. Do it on paper first, then enter your answers here and check.'] },
    { t: 'w', w: 'fill', cap: ['ভুল ঘর লাল হয়ে যাবে', 'Wrong cells turn red'] },
  ] },
  { id: '12-4', topic: 12, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['চলক গোনো, 2ⁿ সারি নাও, মাঝের কলাম করো, তারপর আউটপুট। প্রথম কলামে অর্ধেক 0 অর্ধেক 1।', 'Count variables, take 2ⁿ rows, add middle columns, then the output. The first column is half 0s, half 1s.'] },
    { t: 'mcq', x: [
      { q: ['চার চলকের সারণিতে $B$ কলামে পরপর কয়টি 0 থাকে?', 'In a four-variable table, how many 0s come together in column $B$?'], o: [['১', '1'], ['২', '2'], ['৪', '4'], ['৮', '8']], a: 2, w: ['$A$ তে ৮টি করে, $B$ তে ৪টি করে, $C$ তে ২টি করে, $D$ তে ১টি করে।', '$A$ has runs of 8, $B$ of 4, $C$ of 2 and $D$ of 1.'] },
      { q: ["$Y = A.B'$ এর আউটপুট কলাম 00 থেকে 11 ক্রমে কোনটি?", "What is the output column of $Y = A.B'$ from 00 to 11?"], o: [s('0, 0, 1, 0'), s('0, 1, 0, 0'), s('1, 0, 0, 0'), s('0, 0, 0, 1')], a: 0, w: ["$A.B'$ কেবল $A = 1$, $B = 0$ তে 1, যা তৃতীয় সারি (10)।", "$A.B'$ is 1 only when $A = 1$ and $B = 0$, the third row (10)."] },
    ] },
    { t: 'h', x: ['সমস্যা সমাধান', 'Problem solving'] },
    { t: 'qa', x: [
      { q: ["$Y = A'.B + A.B'$ এর সারণি তৈরি করো।", "Build the table of $Y = A'.B + A.B'$."], a: ["কলাম: $A'$, $B'$, $A'.B$, $A.B'$, $Y$। 00, 01, 10, 11 সারিতে $A'.B$ = 0, 1, 0, 0 এবং $A.B'$ = 0, 0, 1, 0। তাই $Y$ = 0, 1, 1, 0।", "Columns: $A'$, $B'$, $A'.B$, $A.B'$, $Y$. For rows 00, 01, 10, 11, $A'.B$ is 0, 1, 0, 0 and $A.B'$ is 0, 0, 1, 0. So $Y$ is 0, 1, 1, 0."] },
      { q: ["সারণি দিয়ে দেখাও, $(A+B)'$ ও $A'+B'$ সমান নয়।", "Show by table that $(A+B)'$ and $A'+B'$ are not equal."], a: ["00, 01, 10, 11 সারিতে $(A+B)'$ = 1, 0, 0, 0 এবং $A'+B'$ = 1, 1, 1, 0। 01 ও 10 সারিতে মান আলাদা, তাই সমান নয়।", "For rows 00, 01, 10, 11, $(A+B)'$ is 1, 0, 0, 0 and $A'+B'$ is 1, 1, 1, 0. They differ at 01 and 10, so they are not equal."] },
    ] },
  ] },

  // ───── বিষয় ১৩
  { id: '13-1', topic: 13, open: true, blocks: [
    { t: 'p', x: ['এত দিন AND, OR, NOT ছিল খাতার হিসাব। বাস্তবে ছোট ছোট ইলেকট্রনিক সার্কিট এই হিসাব করে। সেই সার্কিটই লজিক গেট।', 'So far AND, OR and NOT were sums on paper. In real devices, small electronic circuits do this work. Those circuits are logic gates.'] },
    { t: 'def', x: ['যে ইলেকট্রনিক সার্কিট এক বা একাধিক ইনপুট নিয়ে বুলিয়ান নিয়মে একটিমাত্র আউটপুট দেয়, তাকে **লজিক গেট (Logic Gate)** বলে।', 'A **logic gate (লজিক গেট)** is an electronic circuit that takes one or more inputs and gives a single output according to a Boolean rule.'] },
    { t: 'p', x: ['প্রথম প্রজন্মের যন্ত্রে গেট তৈরি হতো রিলে দিয়ে। এখন অসংখ্য গেট একটি ছোট **আইসি (Integrated Circuit)** চিপে বসানো থাকে।', 'Early machines built gates from relays. Today a huge number of gates fit on one small **integrated circuit (IC)** chip.'] },
    { t: 'h', x: ['গেটের শ্রেণিবিভাগ', 'Types of gates'] },
    { t: 'tbl', head: [['শ্রেণি', 'Type'], ['গেট', 'Gates'], ['কীভাবে তৈরি', 'How they are made']], rows: [
      [['মৌলিক গেট (Basic Gate)', 'Basic gate (মৌলিক গেট)'], s('AND, OR, NOT'), ['নিজেরাই একটি মৌলিক অপারেশন করে', 'each performs one basic operation']],
      [['যৌগিক গেট (Compound Gate)', 'Compound gate (যৌগিক গেট)'], s('NAND, NOR, XOR, XNOR'), ['মৌলিক গেটের সমন্বয়ে', 'by combining basic gates']],
    ] },
    { t: 'p', x: ['যৌগিক গেটের মধ্যে NAND ও NOR কে **সর্বজনীন গেট**, আর XOR ও XNOR কে **বিশেষ গেট** বলা হয়। কারণগুলো পরের বিষয়গুলোতে আসছে।', 'Among compound gates, NAND and NOR are called **universal gates**, and XOR and XNOR **special gates**. The coming topics explain why.'] },
  ] },
  { id: '13-2', topic: 13, blocks: [
    { t: 'h', x: ['অর গেট (OR Gate)', 'OR gate (অর গেট)'] },
    { t: 'step', n: 1 },
    { t: 'def', x: ['দুই বা তার বেশি ইনপুটের যে গেটে **যেকোনো একটি ইনপুট 1 হলেই** আউটপুট 1 হয়, তাকে OR গেট বলে। যৌক্তিক যোগ করে: $Y = A+B$', 'An OR gate has two or more inputs and gives 1 when **any input is 1**. It performs logical addition: $Y = A+B$'] },
    { t: 'step', n: 2 },
    { t: 'w', w: 'sym-OR' },
    { t: 'step', n: 3 },
    { t: 'w', w: 'g3-OR', cap: ['ইনপুট তিনটি নিয়েও দেখো', 'Try it with three inputs too'] },
  ] },
  { id: '13-2b', topic: 13, blocks: [
    { t: 'h', x: ['অর গেট: সমীকরণ ও সুইচ', 'OR gate: equation and switches'] },
    { t: 'step', n: 4 },
    { t: 'eq', x: ['Y = A+B', 'Y = A+B+C'] },
    { t: 'p', x: ['এখানে + মানে যৌক্তিক যোগ। একটি পদ 1 হলেই ফল 1, তাই §1+0 = 1§ এবং §1+1 = 1§।', 'Here + is logical addition. One term equal to 1 makes the result 1, so §1+0 = 1§ and §1+1 = 1§.'] },
    { t: 'p', x: ['ইনপুট যত বাড়ুক, নিয়ম একই। কেবল একটি সারিতে আউটপুট 0, যেখানে সব ইনপুট 0।', 'The rule stays the same for any number of inputs. Only one row gives 0, the one where every input is 0.'] },
    { t: 'step', n: 5 },
    { t: 'w', w: 'swt-OR', cap: ['সমান্তরাল সুইচ: যেকোনো একটি অন হলেই বাতি জ্বলে', 'Parallel switches: turning on either one lights the lamp'] },
    { t: 'p', x: ['আইসির ভেতরে এই সুইচের কাজ করে **ট্রানজিস্টর (Transistor)**। আঙুলের বদলে ইনপুটের ভোল্টেজ তাকে অন ও অফ করে।', 'Inside an IC, **transistors** play the part of these switches. The input voltage turns them on and off instead of a finger.'] },
  ] },
  { id: '13-2c', topic: 13, blocks: [
    { t: 'h', x: ['অর গেট: ডিজিটাল সিগন্যাল', 'OR gate: digital signal'] },
    { t: 'step', n: 6 },
    { t: 'p', x: ['ডিজিটাল বর্তনীতে সংকেত চলে ডিসি ভোল্টেজে, আর থাকে কেবল দুটি স্তরে। 5 V মানে 1 (উঁচু, High), 0 V মানে 0 (নিচু, Low)। সময়ের সঙ্গে ভোল্টেজের ওঠানামা আঁকলে চারকোনা তরঙ্গ পাওয়া যায়।', 'A digital circuit uses DC voltage at two levels: 5 V is 1 (high) and 0 V is 0 (low). Drawn against time, it makes a square wave.'] },
    { t: 'w', w: 'sig-OR', cap: ['ইনপুটের ঘরে চাপ দিলে মান বদলায়, আউটপুটের তরঙ্গও বদলে যায়', 'Press an input slot to change its value and watch the output wave change'] },
    { t: 'h', x: ['ছবিটি পড়ার নিয়ম', 'How to read the picture'] },
    { t: 'ol', x: [['যেকোনো একটি সময়ের ঘর বেছে নাও।', 'Pick any one time slot.'], ['সেই ঘরে $A$ ও $B$ এর তরঙ্গ উপরে না নিচে, দেখে 1 বা 0 লেখো।', 'See whether the waves of $A$ and $B$ are up or down there, and write 1 or 0.'], ['মান দুটি সমীকরণে বসাও। ফল 1 হলে $Y$ এর তরঙ্গ উপরে, 0 হলে নিচে।', 'Put the two values into the equation. If the result is 1 the wave of $Y$ is up, if 0 it is down.']] },
    { t: 'p', x: ['OR গেটে যতক্ষণ কোনো একটি ইনপুট উঁচু, ততক্ষণ আউটপুটও উঁচু।', 'In an OR gate the output is high while any input is high.'] },
  ] },
  { id: '13-3', topic: 13, blocks: [
    { t: 'h', x: ['অ্যান্ড গেট (AND Gate)', 'AND gate (অ্যান্ড গেট)'] },
    { t: 'step', n: 1 },
    { t: 'def', x: ['দুই বা তার বেশি ইনপুটের যে গেটে **সব ইনপুট 1 হলেই কেবল** আউটপুট 1 হয়, তাকে AND গেট বলে। যৌক্তিক গুণ করে: $Y = A.B$', 'An AND gate has two or more inputs and gives 1 **only when every input is 1**. It performs logical multiplication: $Y = A.B$'] },
    { t: 'step', n: 2 },
    { t: 'w', w: 'sym-AND' },
    { t: 'step', n: 3 },
    { t: 'w', w: 'g3-AND', cap: ['কয়টি সারিতে আউটপুট 1, গুনে দেখো', 'Count the rows where the output is 1'] },
  ] },
  { id: '13-3b', topic: 13, blocks: [
    { t: 'h', x: ['অ্যান্ড গেট: সমীকরণ ও সুইচ', 'AND gate: equation and switches'] },
    { t: 'step', n: 4 },
    { t: 'eq', x: ['Y = A.B', 'Y = A.B.C'] },
    { t: 'p', x: ['একটি পদ 0 হলেই গুণফল 0, তাই §1.0 = 0§। কেবল §1.1 = 1§।', 'One term equal to 0 makes the product 0, so §1.0 = 0§. Only §1.1 = 1§.'] },
    { t: 'p', x: ['AND গেটের একটি ইনপুটকে "দরজা" ভাবা যায়। $B = 0$ রাখলে $A$ যা-ই হোক আউটপুট 0, দরজা বন্ধ। $B = 1$ রাখলে $A$ এর মান হুবহু বেরিয়ে আসে।', 'One input of an AND gate can act as a door. With $B = 0$ the output is 0 whatever $A$ is: the door is shut. With $B = 1$ the value of $A$ passes straight through.'] },
    { t: 'step', n: 5 },
    { t: 'w', w: 'swt-AND', cap: ['শ্রেণিবদ্ধ সুইচ: দুটি অন হলে তবেই পথ পূর্ণ হয়', 'Switches in series: the path is complete only when both are on'] },
  ] },
  { id: '13-3c', topic: 13, blocks: [
    { t: 'h', x: ['অ্যান্ড গেট: ডিজিটাল সিগন্যাল', 'AND gate: digital signal'] },
    { t: 'step', n: 6 },
    { t: 'w', w: 'sig-AND', cap: ['ইনপুটের ঘরে চাপ দিলে মান বদলায়, আউটপুটের তরঙ্গও বদলে যায়', 'Press an input slot to change its value and watch the output wave change'] },
    { t: 'p', x: ['আউটপুট উঁচু কেবল সেই সময়টুকুতে, যখন সব ইনপুট একসঙ্গে উঁচু।', 'The output is high only during the time when every input is high together.'] },
    { t: 'h', x: ['উদাহরণ: দুই চাবির লকার', 'Worked example: a locker with two keys'] },
    { t: 'p', x: ['ব্যাংকের লকার খোলে গ্রাহকের চাবি $A$ ও ব্যাংকের চাবি $B$ একসঙ্গে ঘোরালে। সমীকরণ $Y = A.B$। গ্রাহক একা চাবি ঘোরালে §1.0 = 0§, লকার খোলে না। দুজনে একসঙ্গে ঘোরালে §1.1 = 1§, লকার খোলে।', "A bank locker opens when the customer's key $A$ and the bank's key $B$ are turned together. The equation is $Y = A.B$. With the customer's key alone, §1.0 = 0§ and it stays shut. With both, §1.1 = 1§ and it opens."] },
  ] },
  { id: '13-4', topic: 13, blocks: [
    { t: 'h', x: ['নট গেট (NOT Gate)', 'NOT gate (নট গেট)'] },
    { t: 'step', n: 1 },
    { t: 'def', x: ["যে গেটে **একটি ইনপুট ও একটি আউটপুট** থাকে এবং আউটপুট হয় ইনপুটের উল্টো, তাকে NOT গেট বা **ইনভার্টার (Inverter)** বলে: $Y = A'$", "A NOT gate, or **inverter**, has **one input and one output**, and the output is the opposite of the input: $Y = A'$"] },
    { t: 'step', n: 2 },
    { t: 'w', w: 'sym-NOT' },
    { t: 'p', x: ['শুধু ত্রিভুজটি (বৃত্ত ছাড়া) হলো **বাফার (Buffer)**। তার আউটপুট ইনপুটের সমান, দুর্বল সংকেতকে জোরালো করতে কাজে লাগে।', 'The triangle without the circle is a **buffer**. Its output equals its input, and it is used to strengthen a weak signal.'] },
    { t: 'step', n: 3 },
    { t: 'w', w: 'g3-NOT', cap: ['মাথার ছোট বৃত্তটিই "উল্টানো" বোঝায়', 'The small circle at the tip means "inverted"'] },
  ] },
  { id: '13-4b', topic: 13, blocks: [
    { t: 'h', x: ['নট গেট: সমীকরণ ও সুইচ', 'NOT gate: equation and switches'] },
    { t: 'step', n: 4 },
    { t: 'eq', x: ["Y = A'"] },
    { t: 'p', x: ["মান দুটি বসিয়ে দেখো: §0' = 1§ এবং §1' = 0§। ইনপুট একটিই, তাই ২ বা ৩ ইনপুটের NOT গেট হয় না।", "Put in the two values: §0' = 1§ and §1' = 0§. There is only one input, so no 2-input or 3-input NOT gate exists."] },
    { t: 'step', n: 5 },
    { t: 'w', w: 'swt-NOT', cap: ['সুইচ অন করলে বিদ্যুৎ বাতি এড়িয়ে যায়', 'When the switch is on, current bypasses the lamp'] },
    { t: 'p', x: ['সুইচটি বাতির সমান্তরালে বসানো। সুইচ অফ থাকলে বিদ্যুতের একটিই পথ, বাতির ভেতর দিয়ে। সুইচ অন করলে সহজ পথ পেয়ে বিদ্যুৎ সেদিকে যায়, বাতি নেভে।', 'The switch is parallel to the lamp. While it is off, the only path is through the lamp. Turn it on and the current takes the easier path, so the lamp goes out.'] },
    { t: 'exam', x: ['প্রতীক আঁকার সময় AND এর পেছন সোজা, OR এর পেছন বাঁকা আর সামনে চোখা। NOT এর বৃত্ত বাদ দিলে তা বাফার হয়ে যায়।', 'When drawing symbols, AND has a flat back; OR has a curved back and a pointed front. Leave out the circle on NOT and it becomes a buffer.'] },
  ] },
  { id: '13-4c', topic: 13, blocks: [
    { t: 'h', x: ['নট গেট: ডিজিটাল সিগন্যাল', 'NOT gate: digital signal'] },
    { t: 'step', n: 6 },
    { t: 'w', w: 'sig-NOT', cap: ['ইনপুটের ঘরে চাপ দিলে মান বদলায়, আউটপুটের তরঙ্গও বদলে যায়', 'Press an input slot to change its value and watch the output wave change'] },
    { t: 'p', x: ['আউটপুটের তরঙ্গ ইনপুটের ঠিক উল্টো ছবি। ইনপুট নামলে আউটপুট ওঠে।', 'The output wave is the exact opposite of the input. When the input falls, the output rises.'] },
    { t: 'h', x: ['উদাহরণ: রাস্তার বাতি', 'Worked example: a street light'] },
    { t: 'p', x: ["আলোর সেন্সর $L$ দিনে 1 আর রাতে 0 দেয়। বাতি জ্বলবে রাতে, তাই সমীকরণ $Y = L'$। দিনে §1' = 0§, বাতি নেভা। রাতে §0' = 1§, বাতি জ্বলে। সুইচ টেপার কেউ লাগে না।", "A light sensor $L$ gives 1 by day and 0 at night. The lamp must be lit at night, so $Y = L'$. By day §1' = 0§, lamp off. At night §0' = 1§, lamp on. Nobody has to press a switch."] },
  ] },
  { id: '13-5', topic: 13, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'mcq', x: [
      { q: ['কোনটি মৌলিক গেট নয়?', 'Which is not a basic gate?'], o: [s('AND'), s('NAND'), s('OR'), s('NOT')], a: 1, w: ['NAND তৈরি হয় AND ও NOT মিলিয়ে, তাই যৌগিক।', 'NAND is made from AND and NOT, so it is a compound gate.'] },
      { q: ['তিন ইনপুটের AND গেটে কয়টি সারিতে আউটপুট 0?', 'In a three-input AND gate, how many rows give 0?'], o: [['১', '1'], ['৩', '3'], ['৭', '7'], ['৮', '8']], a: 2, w: ['কেবল 111 তে আউটপুট 1, বাকি ৭টি সারিতে 0।', 'Only 111 gives 1. The other 7 rows give 0.'] },
      { q: ['AND গেটের $B$ ইনপুটে সব সময় 1 দিলে আউটপুট কী?', 'If input $B$ of an AND gate is always 1, what is the output?'], o: [s('0'), s('1'), s('$A$'), s("$A'$")], a: 2, w: ['§A.1 = A§, পরিচিতি সূত্র।', '§A.1 = A§, the identity law.'] },
    ] },
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['NOT গেট ও বাফারের পার্থক্য কী?', 'How do a NOT gate and a buffer differ?'], a: ['NOT গেট মান উল্টে দেয়, বাফার মান ঠিক রাখে। প্রতীকে NOT এর মাথায় বৃত্ত থাকে, বাফারে থাকে না।', 'A NOT gate inverts the value; a buffer keeps it. The NOT symbol has a circle at the tip and the buffer does not.'] },
      { q: ['OR গেটকে যৌক্তিক যোগের গেট বলা হয় কেন?', 'Why is OR called the gate of logical addition?'], a: ['কারণ এর আউটপুট ইনপুটগুলোর বুলিয়ান যোগফল, $Y = A+B$।', 'Because its output is the Boolean sum of its inputs, $Y = A+B$.'] },
    ] },
  ] },
  { id: '13-6', topic: 13, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['লজিক গেট বুলিয়ান নিয়মে চলা ইলেকট্রনিক সার্কিট, আউটপুট একটি। মৌলিক গেট তিনটি: OR, AND, NOT।', 'A logic gate is an electronic circuit that follows a Boolean rule and has one output. The basic gates are OR, AND and NOT.'] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ['একটি ওয়াশিং মেশিন চলে যখন ঢাকনা বন্ধ ($L = 1$) এবং পানি পর্যাপ্ত ($W = 1$)। ঢাকনা খোলা থাকলে একটি লাল বাতি জ্বলে।', 'A washing machine runs when the lid is closed ($L = 1$) and there is enough water ($W = 1$). A red light shows when the lid is open.'], parts: [
      { q: ['ক. লজিক গেট কী?', 'a. What is a logic gate?'], a: ['যে ইলেকট্রনিক সার্কিট এক বা একাধিক ইনপুট নিয়ে বুলিয়ান নিয়মে একটিমাত্র আউটপুট দেয়, তাকে লজিক গেট বলে।', 'An electronic circuit that takes one or more inputs and gives a single output according to a Boolean rule.'] },
      { q: ['খ. NOT গেটের সারণিতে সারি দুটি কেন?', 'b. Why does the NOT table have two rows?'], a: ['ইনপুট একটি, তাই বিন্যাস 2¹ = 2 টি: 0 ও 1।', 'There is one input, so there are 2¹ = 2 combinations: 0 and 1.'] },
      { q: ['গ. মেশিন চালু ও লাল বাতির সমীকরণ লেখো এবং গেট দুটির নাম বলো।', 'c. Write equations for the machine and the red light, and name the gates.'], a: ["মেশিন $M = L.W$, একটি AND গেট। লাল বাতি $R = L'$, একটি NOT গেট।", "Machine $M = L.W$, an AND gate. Red light $R = L'$, a NOT gate."] },
      { q: ['ঘ. AND এর বদলে ভুলে OR গেট বসালে কী ঘটবে? সারণি দিয়ে বিশ্লেষণ করো।', 'd. What if an OR gate is fitted by mistake? Analyse with a table.'], a: ['$L,W$ = 00, 01, 10, 11 তে AND দেয় 0, 0, 0, 1 আর OR দেয় 0, 1, 1, 1। তাই 01 এ ঢাকনা খোলা থাকতেই মেশিন চলবে, যা বিপজ্জনক। 10 এ পানি ছাড়া চলে মোটর নষ্ট হতে পারে।', 'For $L,W$ = 00, 01, 10, 11, AND gives 0, 0, 0, 1 but OR gives 0, 1, 1, 1. At 01 the machine would run with the lid open, which is dangerous. At 10 it would run without water and could be damaged.'] },
    ] } },
  ] },

  // ───── বিষয় ১৪
  { id: '14-1', topic: 14, open: true, blocks: [
    { t: 'p', x: ['মৌলিক গেট একটির পর একটি জুড়লে নতুন গেট হয়। সবচেয়ে সহজ দুটি জোড়া: AND এর পরে NOT, আর OR এর পরে NOT।', 'Connect basic gates one after another and you get new ones. The two simplest pairs are AND followed by NOT, and OR followed by NOT.'] },
    { t: 'h', x: ['ন্যান্ড গেট (NAND Gate)', 'NAND gate (ন্যান্ড গেট)'] },
    { t: 'step', n: 1 },
    { t: 'def', x: ["AND গেটের আউটপুটকে NOT গেটের মধ্য দিয়ে পাঠালে যে গেটের কাজ হয়, তাকে **NAND গেট** বলে। $Y = (A.B)'$", "Passing the output of an AND gate through a NOT gate gives the action of a **NAND gate**. $Y = (A.B)'$"] },
    { t: 'w', w: 'eq-NAND', cap: ['দুই বর্তনীর আউটপুট সব সময় এক', 'Both circuits always give the same output'] },
  ] },
  { id: '14-1b', topic: 14, blocks: [
    { t: 'h', x: ['ন্যান্ড গেট: প্রতীক ও সার্কিট', 'NAND gate: symbol and circuit'] },
    { t: 'step', n: 2 },
    { t: 'w', w: 'sym-NAND' },
    { t: 'p', x: ['নামটিও এসেছে সেখান থেকে: NOT + AND = NAND। প্রতীকেও AND এর মাথায় NOT এর বৃত্তটি বসানো।', 'The name comes from this too: NOT + AND = NAND. The symbol is AND with the circle of NOT on its tip.'] },
    { t: 'step', n: 3 },
    { t: 'w', w: 'g3-NAND', cap: ['AND এর সারণির প্রতিটি আউটপুট উল্টে গেছে', 'Every output of the AND table is reversed'] },
    { t: 'p', x: ['মনে রাখো: **সব ইনপুট 1 হলে তবেই আউটপুট 0**, একটি 0 থাকলেও আউটপুট 1।', 'Remember: the output is 0 **only when every input is 1**. A single 0 makes it 1.'] },
  ] },
  { id: '14-1c', topic: 14, blocks: [
    { t: 'h', x: ['ন্যান্ড গেট: সমীকরণ ও সুইচ', 'NAND gate: equation and switches'] },
    { t: 'step', n: 4 },
    { t: 'eq', x: ["Y = (A.B)'", "Y = (A.B.C)'"] },
    { t: 'p', x: ["আগে গুণ, তারপর পুরোটা উল্টাও। ডি-মরগ্যানে একই সমীকরণ দাঁড়ায় §(A.B)' = A'+B'§।", "Multiply first, then invert the whole result. By De Morgan the same equation is §(A.B)' = A'+B'§."] },
    { t: 'step', n: 5 },
    { t: 'w', w: 'swt-NAND', cap: ['দুটি সুইচই অন হলে তবেই বিদ্যুৎ বাতি এড়িয়ে যায়', 'Current bypasses the lamp only when both switches are on'] },
    { t: 'p', x: ['সুইচ দুটি শ্রেণিতে, আর পুরো জোড়াটি বাতির পাশের পথে। একটিও অফ থাকলে পাশের পথ কাটা, তাই বিদ্যুৎ বাতির ভেতর দিয়েই যায়।', 'The two switches are in series, and the pair sits on the path beside the lamp. If either is off that path is broken, so current goes through the lamp.'] },
  ] },
  { id: '14-2', topic: 14, blocks: [
    { t: 'h', x: ['ন্যান্ড গেট: ডিজিটাল সিগন্যাল', 'NAND gate: digital signal'] },
    { t: 'step', n: 6 },
    { t: 'w', w: 'sig-NAND', cap: ['ইনপুটের ঘরে চাপ দিলে মান বদলায়, আউটপুটের তরঙ্গও বদলে যায়', 'Press an input slot to change its value and watch the output wave change'] },
    { t: 'p', x: ['সব ইনপুট একসঙ্গে উঁচু হলে তবেই আউটপুট নামে।', 'The output drops only when every input is high together.'] },
    { t: 'h', x: ['উদাহরণ: গাড়ির সতর্ক বাতি', 'Worked example: a car warning light'] },
    { t: 'p', x: ["চালকের বেল্ট বাঁধা $S$, দরজা বন্ধ $D$। দুটির একটিও ঠিক না থাকলে সতর্ক বাতি জ্বলবে। সব ঠিক থাকার শর্ত $S.D$, তাই বাতি $Y = (S.D)'$, একটিমাত্র NAND গেট। বেল্ট বাঁধা, দরজা খোলা হলে §(1.0)' = 1§, বাতি জ্বলে।", "Seat belt fastened $S$, door closed $D$. The light must warn if either is missing. \"All is well\" is $S.D$, so the light is $Y = (S.D)'$, a single NAND gate. Belt fastened but door open: §(1.0)' = 1§, light on."] },
  ] },
  { id: '14-3', topic: 14, blocks: [
    { t: 'h', x: ['নর গেট (NOR Gate)', 'NOR gate (নর গেট)'] },
    { t: 'step', n: 1 },
    { t: 'def', x: ["OR গেটের আউটপুটকে NOT গেটের মধ্য দিয়ে পাঠালে যে গেটের কাজ হয়, তাকে **NOR গেট** বলে। $Y = (A+B)'$", "Passing the output of an OR gate through a NOT gate gives the action of a **NOR gate**. $Y = (A+B)'$"] },
    { t: 'step', n: 2 },
    { t: 'w', w: 'sym-NOR' },
    { t: 'step', n: 3 },
    { t: 'w', w: 'g3-NOR', cap: ['কেবল সব ইনপুট 0 হলে আউটপুট 1', 'The output is 1 only when every input is 0'] },
  ] },
  { id: '14-3b', topic: 14, blocks: [
    { t: 'h', x: ['নর গেট: সমীকরণ', 'NOR gate: equation'] },
    { t: 'step', n: 4 },
    { t: 'eq', x: ["Y = (A+B)'", "Y = (A+B+C)'"] },
    { t: 'p', x: ["আগে যোগ, তারপর পুরোটা উল্টাও। ডি-মরগ্যানে §(A+B)' = A'.B'§, অর্থাৎ দুটিই 0 হতে হবে।", "Add first, then invert the whole result. By De Morgan §(A+B)' = A'.B'§, so both must be 0."] },
    { t: 'w', w: 'eq-NOR', cap: ['NOT + OR = NOR', 'NOT + OR = NOR'] },
    { t: 'h', x: ['উদাহরণ: দোকানের দুই দরজা', 'Worked example: two shop doors'] },
    { t: 'p', x: ["সামনের দরজা খোলা $A$, পেছনের দরজা খোলা $B$। দুটিই বন্ধ থাকলে সবুজ বাতি জ্বলবে। কোনো একটি খোলার শর্ত $A+B$, তাই বাতি $Y = (A+B)'$, একটি NOR গেট। দুটিই বন্ধ হলে §(0+0)' = 1§, বাতি জ্বলে। পেছনেরটি খুললে §(0+1)' = 0§, বাতি নেভে।", 'Front door open $A$, back door open $B$. A green light shows when both are shut. "Some door is open" is $A+B$, so the light is $Y = (A+B)\'$, a NOR gate. Both shut: §(0+0)\' = 1§, light on. Back door open: §(0+1)\' = 0§, light off.'] },
  ] },
  { id: '14-3c', topic: 14, blocks: [
    { t: 'h', x: ['নর গেট: সুইচ ও সিগন্যাল', 'NOR gate: switches and signal'] },
    { t: 'step', n: 5 },
    { t: 'w', w: 'swt-NOR', cap: ['যেকোনো একটি সুইচ অন হলেই বিদ্যুৎ বাতি এড়িয়ে যায়', 'Current bypasses the lamp as soon as either switch is on'] },
    { t: 'step', n: 6 },
    { t: 'w', w: 'sig-NOR' },
    { t: 'p', x: ['সব ইনপুট নিচু থাকলে তবেই আউটপুট ওঠে।', 'The output rises only while every input is low.'] },
  ] },
  { id: '14-4', topic: 14, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['NAND: সব 1 হলে 0, নইলে 1। NOR: সব 0 হলে 1, নইলে 0।', 'NAND gives 0 when all inputs are 1, otherwise 1. NOR gives 1 when all inputs are 0, otherwise 0.'] },
    { t: 'mcq', x: [
      { q: ['কোন গেটে সব ইনপুট 1 হলেই কেবল আউটপুট 0?', 'Which gate gives 0 only when every input is 1?'], o: [s('AND'), s('OR'), s('NAND'), s('NOR')], a: 2, w: ['সব 1 এ AND দেয় 1, তার উল্টো NAND দেয় 0। NOR একটি 1 পেলেই 0 দেয়।', 'With all 1s AND gives 1, so NAND gives 0. NOR gives 0 as soon as one input is 1.'] },
      { q: ["ডি-মরগ্যানের সূত্রে $(A+B)'$ গেটটির সমতুল্য কোনটি?", "By De Morgan, which is equivalent to the gate $(A+B)'$?"], o: [['ইনপুট উল্টে OR', 'OR with inverted inputs'], ['ইনপুট উল্টে AND', 'AND with inverted inputs'], ['ইনপুট উল্টে NOR', 'NOR with inverted inputs'], ['AND এর পরে NOT', 'AND followed by NOT']], a: 1, w: ["§(A+B)' = A'.B'§, অর্থাৎ আগে দুই ইনপুট উল্টে তারপর AND।", "§(A+B)' = A'.B'§: invert both inputs, then AND."] },
      { q: ['NAND গেটের দুই ইনপুটেই $A$ দিলে আউটপুট কী?', 'If both inputs of a NAND gate are $A$, what is the output?'], o: [s('$A$'), s("$A'$"), s('0'), s('1')], a: 1, w: ["§(A.A)' = A'§। একটি NAND গেট এভাবে NOT এর কাজ করে, যা সর্বজনীন গেটের মূল কথা।", "§(A.A)' = A'§. A NAND gate can act as NOT this way, the key idea behind universal gates."] },
    ] },
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['NAND কে যৌগিক গেট বলা হয় কেন?', 'Why is NAND called a compound gate?'], a: ['কারণ এর কাজ দুটি মৌলিক গেট, AND ও NOT, মিলিয়ে পাওয়া যায়।', 'Because its action is obtained by combining two basic gates, AND and NOT.'] },
      { q: ['NOR গেটের একটি বাস্তব ব্যবহার বলো।', 'Give a practical use of a NOR gate.'], a: ["দুই সেন্সরের কোনোটিই বিপদ না জানালে সবুজ বাতি জ্বালানো: $G = (S+H)'$।", "Turning on a green light when neither of two sensors reports danger: $G = (S+H)'$."] },
    ] },
  ] },

  // ───── বিষয় ১৫
  { id: '15-1', topic: 15, open: true, blocks: [
    { t: 'p', x: ['সিঁড়ির বাতিতে উপরে একটি, নিচে একটি সুইচ থাকে। যেকোনো একটির অবস্থা বদলালেই বাতির অবস্থা বদলায়। AND বা OR কোনোটিই এ কাজ পারে না। এর জন্য লাগে "আলাদা কি না" যাচাই করার গেট।', 'A staircase light has a switch upstairs and one downstairs. Changing either one changes the light. Neither AND nor OR can do this. We need a gate that checks whether two inputs are different.'] },
    { t: 'h', x: ['এক্স-অর গেট (XOR Gate)', 'XOR gate (এক্স-অর গেট)'] },
    { t: 'step', n: 1 },
    { t: 'def', x: ["যে গেটে **দুটি ইনপুট আলাদা হলে** আউটপুট 1 এবং সমান হলে 0 হয়, তাকে **XOR (Exclusive OR) গেট** বলে। §A⊕B = A'.B+A.B'§", "An **XOR (Exclusive OR) gate** gives 1 when its **two inputs differ** and 0 when they are equal. §A⊕B = A'.B+A.B'§"] },
    { t: 'step', n: 2 },
    { t: 'w', w: 'sym-XOR' },
    { t: 'p', x: ['⊕ চিহ্নটি XOR অপারেশন বোঝায়। কম্পিউটারের যোগ করার বর্তনীতে (অ্যাডার) এই গেট সবচেয়ে বেশি লাগে।', 'The sign ⊕ stands for the XOR operation. The adding circuits of a computer rely on this gate more than any other.'] },
    { t: 'p', x: ['OR এর সঙ্গে তফাত কেবল এক জায়গায়: দুটি ইনপুটই 1 হলে OR দেয় 1, কিন্তু XOR দেয় 0।', 'It differs from OR in just one case: when both inputs are 1, OR gives 1 but XOR gives 0.'] },
  ] },
  { id: '15-1b', topic: 15, blocks: [
    { t: 'h', x: ['এক্স-অর গেট: সার্কিট ও সমীকরণ', 'XOR gate: circuit and equation'] },
    { t: 'step', n: 3 },
    { t: 'w', w: 'g3-XOR', cap: ['তিন ইনপুটে নিয়ম: 1 এর সংখ্যা বিজোড় হলে আউটপুট 1', 'With three inputs the output is 1 when the number of 1s is odd'] },
    { t: 'step', n: 4 },
    { t: 'eq', x: ['Y = A⊕B', "Y = A'.B+A.B'", 'Y = A⊕B⊕C'] },
    { t: 'p', x: ["প্রথম পদ $A'.B$ ধরে 01 সারিটি, দ্বিতীয় পদ $A.B'$ ধরে 10 সারিটি। এই দুই সারিতেই ইনপুট আলাদা, তাই যোগ করলে পুরো XOR পাওয়া যায়।", "The first term $A'.B$ covers row 01 and the second, $A.B'$, covers row 10. These are the two rows where the inputs differ, so their sum is the whole of XOR."] },
  ] },
  { id: '15-2', topic: 15, blocks: [
    { t: 'h', x: ['মৌলিক গেট দিয়ে XOR', 'XOR from basic gates'] },
    { t: 'p', x: ["সমীকরণ $Y = A'.B + A.B'$ দেখে গেট বসাও:", "Read the gates off the equation $Y = A'.B + A.B'$:"] },
    { t: 'ol', x: [["দুটি NOT গেটে $A'$ ও $B'$", "two NOT gates for $A'$ and $B'$"], ["দুটি AND গেটে $A'.B$ ও $A.B'$", "two AND gates for $A'.B$ and $A.B'$"], ['একটি OR গেটে দুটির যোগ', 'one OR gate to add them']] },
    { t: 'w', w: 'eq-XOR', cap: ['ইনপুট বদলে দুই বর্তনীর আউটপুট মেলাও', 'Change the inputs and compare both circuits'] },
    { t: 'exam', x: ['মৌলিক গেট দিয়ে XOR আঁকতে লাগে ৫টি গেট: ২টি NOT, ২টি AND, ১টি OR। তারের সংযোগস্থলে বিন্দু দিতে ভুলো না।', 'XOR from basic gates needs 5 gates: 2 NOT, 2 AND and 1 OR. Do not forget the dots where wires join.'] },
  ] },
  { id: '15-2b', topic: 15, blocks: [
    { t: 'h', x: ['এক্স-অর গেট: সুইচ ও সিগন্যাল', 'XOR gate: switches and signal'] },
    { t: 'step', n: 5 },
    { t: 'w', w: 'swt-XOR', cap: ['সিঁড়ির বাতি: দুটি দ্বিমুখী সুইচ, মাঝের তার আড়াআড়ি', 'The staircase light: two two-way switches with crossed wires'] },
    { t: 'p', x: ['নিচের সুইচ $A$, উপরের সুইচ $B$, বাতি $Y = A⊕B$। দুটিই 0 থাকলে §0⊕0 = 0§, বাতি নেভা। নিচে $A = 1$ করলে §1⊕0 = 1§, বাতি জ্বলে। উপরে উঠে $B = 1$ করলে §1⊕1 = 0§, বাতি আবার নেভে।', 'Downstairs switch $A$, upstairs switch $B$, light $Y = A⊕B$. With both at 0, §0⊕0 = 0§ and the light is off. Set $A = 1$ downstairs: §1⊕0 = 1§, light on. Go up and set $B = 1$: §1⊕1 = 0§, light off again.'] },
    { t: 'step', n: 6 },
    { t: 'w', w: 'sig-XOR' },
  ] },
  { id: '15-3', topic: 15, blocks: [
    { t: 'h', x: ['এক্স-নর গেট (XNOR Gate)', 'XNOR gate (এক্স-নর গেট)'] },
    { t: 'step', n: 1 },
    { t: 'def', x: ["XOR গেটের আউটপুটকে NOT গেটে পাঠালে **XNOR গেট** হয়। **দুই ইনপুট সমান হলে** আউটপুট 1। §(A⊕B)' = A.B+A'.B'§", "Passing the output of XOR through NOT gives an **XNOR gate**. The output is 1 when the **two inputs are equal**. §(A⊕B)' = A.B+A'.B'§"] },
    { t: 'step', n: 2 },
    { t: 'w', w: 'sym-XNOR' },
    { t: 'step', n: 3 },
    { t: 'w', w: 'g3-XNOR', cap: ['দুই বিট সমান কি না, এক গেটেই জানা যায়', 'One gate tells you whether two bits are equal'] },
  ] },
  { id: '15-4', topic: 15, blocks: [
    { t: 'h', x: ['এক্স-নর গেট: সমীকরণ', 'XNOR gate: equation'] },
    { t: 'step', n: 4 },
    { t: 'eq', x: ["Y = (A⊕B)'", "Y = A.B+A'.B'", "Y = (A⊕B⊕C)'"] },
    { t: 'h', x: ['সমীকরণটি কোথা থেকে এলো', 'Where the equation comes from'] },
    { t: 'prf', x: [["(A'.B+A.B')'", ['XOR এর পূরক', 'complement of XOR']], ["(A'.B)'.(A.B')'", ['ডি-মরগ্যান', 'De Morgan']], ["(A+B').(A'+B)", ['ডি-মরগ্যান', 'De Morgan']], ["A.A'+A.B+A'.B'+B.B'", ['বিভাজন', 'distributive']], ["A.B+A'.B'", s("§A.A' = 0§")]] },
    { t: 'h', x: ['উদাহরণ: পিনের দুই বিট মেলানো', 'Worked example: matching two bits of a PIN'] },
    { t: 'p', x: ["সঠিক পিন $A_1 A_0$, টাইপ করা পিন $B_1 B_0$। প্রতিটি জোড়া সমান কি না দেখে একটি XNOR, আর দুটিই মিলেছে কি না দেখে একটি AND: $Y = (A_1⊕B_1)'.(A_0⊕B_0)'$। সঠিক 10, টাইপ 11 হলে §(1⊕1)'.(0⊕1)' = 0§, পিন মেলেনি।", "The correct PIN is $A_1 A_0$ and the typed one is $B_1 B_0$. One XNOR checks each pair and an AND checks that both match: $Y = (A_1⊕B_1)'.(A_0⊕B_0)'$. If the correct PIN is 10 and 11 is typed, §(1⊕1)'.(0⊕1)' = 0§: no match."] },
  ] },
  { id: '15-4a', topic: 15, blocks: [
    { t: 'h', x: ['XNOR এর তিন বর্তনী', 'Three circuits for XNOR'] },
    { t: 'w', w: 'eq-XNOR', cap: ['তিনটিরই আউটপুট সব সময় এক', 'All three always give the same output'] },
    { t: 'p', x: ['প্রথমটি একটিমাত্র গেট, দ্বিতীয়টি সংজ্ঞা থেকে, তৃতীয়টি মৌলিক গেট দিয়ে। পরীক্ষায় কোন রূপটি চেয়েছে, আগে দেখে নাও।', 'The first is a single gate, the second follows the definition, and the third uses basic gates. In an exam, check which form is asked for.'] },
  ] },
  { id: '15-4b', topic: 15, blocks: [
    { t: 'h', x: ['এক্স-নর গেট: সুইচ ও সিগন্যাল', 'XNOR gate: switches and signal'] },
    { t: 'step', n: 5 },
    { t: 'w', w: 'swt-XNOR', cap: ['একই দুটি দ্বিমুখী সুইচ, মাঝের তার এবার সোজা', 'The same two-way switches, now with straight wires'] },
    { t: 'p', x: ['দুই সুইচ একই দিকে থাকলে পথ পূর্ণ হয়। তাই $A$ ও $B$ দুটিই 0 থাকলেও বাতি জ্বলে।', 'The path is complete when both switches point the same way, so the lamp is lit even when $A$ and $B$ are both 0.'] },
    { t: 'step', n: 6 },
    { t: 'w', w: 'sig-XNOR' },
  ] },
  { id: '15-5', topic: 15, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['XOR: ইনপুট আলাদা হলে 1। XNOR: ইনপুট সমান হলে 1। একটি অন্যটির পূরক।', 'XOR gives 1 when the inputs differ, XNOR when they are equal. Each is the complement of the other.'] },
    { t: 'mcq', x: [
      { q: ['$A⊕A$ এর মান কত?', 'What is $A⊕A$?'], o: [s('$A$'), s("$A'$"), s('0'), s('1')], a: 2, w: ['দুই ইনপুট সব সময় সমান, তাই §A⊕A = 0§।', 'The two inputs are always equal, so §A⊕A = 0§.'] },
      { q: ['$A⊕1$ এর মান কত?', 'What is $A⊕1$?'], o: [s('$A$'), s("$A'$"), s('0'), s('1')], a: 1, w: ["$A = 0$ হলে 1, $A = 1$ হলে 0। তাই §A⊕1 = A'§, XOR গেট তখন NOT এর কাজ করে।", "It is 1 when $A = 0$ and 0 when $A = 1$. So §A⊕1 = A'§, and XOR acts as a NOT gate."] },
      { q: ['দুটি বিট সমান কি না জানতে কোন গেট লাগবে?', 'Which gate tells whether two bits are equal?'], o: [s('XOR'), s('XNOR'), s('NAND'), s('OR')], a: 1, w: ['সমান হলে 1 দেয় XNOR। XOR সমান হলে 0 দেয়।', 'XNOR gives 1 for equal inputs. XOR gives 0.'] },
    ] },
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['OR ও XOR গেটের পার্থক্য কোন ইনপুটে ধরা পড়ে?', 'For which input do OR and XOR differ?'], a: ['কেবল 11 তে। OR দেয় §1+1 = 1§, XOR দেয় §1⊕1 = 0§। XOR দুটি একসঙ্গে সত্য হওয়াকে বাদ দেয় (exclude), তাই নাম Exclusive OR।', 'Only for 11. OR gives §1+1 = 1§ and XOR gives §1⊕1 = 0§. XOR excludes the case where both are true, hence the name Exclusive OR.'] },
    ] },
  ] },
  { id: '15-6', topic: 15, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ['একটি লকারে একটি গোপন বিট $P$ রাখা আছে। ব্যবহারকারী বিট $Q$ দেয়। দুটি মিললে সবুজ বাতি, না মিললে লাল বাতি জ্বলে।', 'A locker stores a secret bit $P$. The user enters a bit $Q$. A green light shows if they match and a red light if they do not.'], parts: [
      { q: ['ক. XOR গেট কী?', 'a. What is an XOR gate?'], a: ['যে গেটে দুটি ইনপুট আলাদা হলে আউটপুট 1 এবং সমান হলে 0 হয়, তাকে XOR গেট বলে।', 'A gate whose output is 1 when its two inputs differ and 0 when they are equal.'] },
      { q: ['খ. "XNOR গেট সমতা যাচাই করে", ব্যাখ্যা করো।', 'b. "An XNOR gate checks equality." Explain.'], a: ["§(0⊕0)' = 1§ এবং §(1⊕1)' = 1§, কিন্তু ইনপুট আলাদা হলে আউটপুট 0। তাই আউটপুট 1 মানেই দুই ইনপুট সমান।", "§(0⊕0)' = 1§ and §(1⊕1)' = 1§, while different inputs give 0. So an output of 1 means the inputs are equal."] },
      { q: ['গ. দুই বাতির সমীকরণ লেখো।', 'c. Write the equations of both lights.'], a: ["লাল $R = P⊕Q$, আর সবুজ $G = (P⊕Q)'$, অর্থাৎ $G = P.Q+P'.Q'$।", "Red $R = P⊕Q$ and green $G = (P⊕Q)'$, that is, $G = P.Q+P'.Q'$."] },
      { q: ['ঘ. মাত্র দুটি গেট দিয়ে দুই বাতিই চালানো সম্ভব কি? যুক্তি দাও।', 'd. Can both lights be driven with only two gates? Give reasons.'], a: ['সম্ভব। একটি XOR গেটের আউটপুট সরাসরি লাল বাতিতে যাবে। সেই আউটপুট একটি NOT গেটে দিলে সবুজ বাতির সংকেত পাওয়া যায়। দুটি সংকেত পরস্পরের পূরক, তাই একসঙ্গে দুই বাতি কখনো জ্বলবে না।', 'Yes. The output of one XOR gate drives the red light directly. Passing it through a NOT gate gives the signal for the green light. The two signals are complements, so both lights are never on together.'] },
    ] } },
  ] },

  // ───── বিষয় ১৬
  { id: '16-1', topic: 16, open: true, blocks: [
    { t: 'p', x: ['সাতটি গেট আলাদা করে চিনেছ। এবার এক জায়গায় পাশাপাশি রেখে মিল ও অমিল দেখো।', 'You have met the seven gates one at a time. Now see them side by side and compare.'] },
    { t: 'sym' },
    { t: 'exam', x: ['প্রতীকের মাথায় বৃত্ত মানে আউটপুট উল্টানো। XOR এর পেছনে বাড়তি একটি বাঁকা রেখা থাকে, সেটি বাদ দিলে OR হয়ে যায়।', 'A circle on the tip means the output is inverted. XOR has an extra curved line at the back; without it the symbol is OR.'] },
  ] },
  { id: '16-2', topic: 16, blocks: [
    { t: 'h', x: ['একই ইনপুট, সাত আউটপুট', 'Same inputs, seven outputs'] },
    { t: 'w', w: 'wall', cap: ['চার বিন্যাসে কোন কোন গেট জ্বলে, লক্ষ করো', 'Watch which gates light up for each combination'] },
    { t: 'h', x: ['চেনার সহজ উপায়', 'Easy ways to tell them apart'] },
    { t: 'ul', x: [
      ['AND আর NAND, OR আর NOR, XOR আর XNOR: জোড়ার একটি জ্বললে অন্যটি কখনো জ্বলে না।', 'AND and NAND, OR and NOR, XOR and XNOR: when one of a pair is on, the other is always off.'],
      ['আউটপুট কলামে একটিমাত্র 1: AND অথবা NOR। একটিমাত্র 0: OR অথবা NAND।', 'Exactly one 1 in the output column: AND or NOR. Exactly one 0: OR or NAND.'],
      ['দুটি 1 ও দুটি 0: XOR অথবা XNOR।', 'Two 1s and two 0s: XOR or XNOR.'],
    ] },
  ] },
  { id: '16-3', topic: 16, blocks: [
    { t: 'h', x: ['লুকানো গেট চেনো', 'Name the hidden gate'] },
    { t: 'p', x: ['বাক্সের ভেতরে ছয়টি গেটের একটি লুকানো আছে। ইনপুট বদলে আউটপুট দেখো, তারপর নাম বলো।', 'One of six gates is hidden in the box. Change the inputs, watch the output, then name it.'] },
    { t: 'w', w: 'mystery', cap: ['চারটি সারিই না দেখে উত্তর দিয়ো না', 'Do not answer before you have seen all four rows'] },
  ] },
  { id: '16-4', topic: 16, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'mcq', x: [
      { q: ['আউটপুট কলাম 1, 0, 0, 1 কোন গেটের?', 'Which gate has the output column 1, 0, 0, 1?'], o: [s('XOR'), s('NAND'), s('XNOR'), s('NOR')], a: 2, w: ['00 ও 11 তে, অর্থাৎ ইনপুট সমান হলে 1, তাই XNOR।', 'It is 1 at 00 and 11, when the inputs are equal, so it is XNOR.'] },
      { q: ['কোন দুটি গেটের আউটপুট সব সময় পরস্পরের পূরক?', 'Which two gates always give complementary outputs?'], o: [['AND ও OR', 'AND and OR'], ['OR ও NOR', 'OR and NOR'], ['NAND ও NOR', 'NAND and NOR'], ['XOR ও OR', 'XOR and OR']], a: 1, w: ['NOR হলো OR এর পূরক। NAND ও NOR দুটিই 00 তে 1, তাই পূরক নয়।', 'NOR is the complement of OR. NAND and NOR are both 1 at 00, so they are not complements.'] },
      { q: ['ইনপুট 1 ও 0 হলে কোন গেটগুলোর আউটপুট 1?', 'With inputs 1 and 0, which gates give 1?'], o: [['AND, NOR', 'AND, NOR'], ['OR, NAND, XOR', 'OR, NAND, XOR'], ['OR, XNOR', 'OR, XNOR'], ['NAND, NOR', 'NAND, NOR']], a: 1, w: ["§1+0 = 1§, §(1.0)' = 1§, §1⊕0 = 1§। বাকিগুলো 0।", "§1+0 = 1§, §(1.0)' = 1§ and §1⊕0 = 1§. The rest give 0."] },
      { q: ["$(A.B)'.(A+B)$ কোন গেটের সমান?", "Which gate does $(A.B)'.(A+B)$ match?"], o: [s('XNOR'), s('NAND'), s('OR'), s('XOR')], a: 3, w: ["§(A.B)'.(A+B) = A'.B+A.B'§। অন্তত একটি 1, কিন্তু দুটি একসঙ্গে নয়, এটাই XOR।", "§(A.B)'.(A+B) = A'.B+A.B'§. At least one is 1 but not both: that is XOR."] },
    ] },
  ] },

  // ───── বিষয় ১১–১৬ এর পুনরালোচনা
  { id: 'rev-3', title: ['সূত্রপত্র: বিষয় ১১–১৬', 'Formula sheet: topics 11–16'], open: true, blocks: [
    { t: 'tbl', mono: true, head: [s('A'), s('B'), s('AND'), s('OR'), s('NAND'), s('NOR'), s('XOR'), s('XNOR')], rows: TT(['0 0 0 0 1 1 0 1', '0 1 0 1 1 0 1 0', '1 0 0 1 1 0 1 0', '1 1 1 1 0 0 0 1']) },
    { t: 'h', x: ['দ্রুত ঝালাই', 'Quick revision'] },
    { t: 'ul', x: [
      ['সারি 2ⁿ টি। প্রথম কলামে অর্ধেক 0, অর্ধেক 1।', '2ⁿ rows. The first column is half 0s, half 1s.'],
      ['মাঝের কলামের ক্রম: পূরক, গুণ, যোগ।', 'Order of middle columns: complements, products, sums.'],
      ['মৌলিক গেট: AND, OR, NOT। যৌগিক: NAND, NOR, XOR, XNOR।', 'Basic gates: AND, OR, NOT. Compound: NAND, NOR, XOR, XNOR.'],
      ['সর্বজনীন: NAND, NOR। বিশেষ: XOR, XNOR।', 'Universal: NAND, NOR. Special: XOR, XNOR.'],
    ] },
    { t: 'h', x: ['XOR এর দরকারি রূপ', 'Useful forms of XOR'] },
    { t: 'tbl', mono: true, head: [s('XOR'), s('XNOR')], rows: [[s("§A⊕B = A'.B+A.B'§"), s("§(A⊕B)' = A.B+A'.B'§")], [s('§A⊕0 = A§'), s("§A⊕1 = A'§")], [s('§A⊕A = 0§'), s("§A⊕A' = 1§")]] },
  ] },
  { id: 'test-5', title: ['অনুশীলন পরীক্ষা: বিষয় ১১–১৬', 'Practice test: topics 11–16'], open: true, blocks: [
    { t: 'mcq', x: [
      { q: ['একটি বর্তনীর সারণিতে সারি ৬৪টি। ইনপুট কয়টি?', 'A circuit has a table of 64 rows. How many inputs are there?'], o: [['৫', '5'], ['৬', '6'], ['৮', '8'], ['৩২', '32']], a: 1, w: ['2⁶ = 64, তাই ইনপুট ৬টি।', '2⁶ = 64, so there are 6 inputs.'] },
      { q: ["$Y = A+B'$ এর আউটপুট কলাম 00 থেকে 11 ক্রমে কোনটি?", "What is the output column of $Y = A+B'$ from 00 to 11?"], o: [s('1, 0, 1, 1'), s('1, 1, 0, 1'), s('0, 1, 1, 1'), s('1, 0, 0, 1')], a: 0, w: ["কেবল $A = 0$, $B = 1$ তে §0+1' = 0§। তাই দ্বিতীয় সারিতে 0।", "Only $A = 0$, $B = 1$ gives §0+1' = 0§, so the second row is 0."] },
      { q: ['তিন ইনপুটের XOR গেটে 1, 1, 1 দিলে আউটপুট কত?', 'What does a three-input XOR give for 1, 1, 1?'], o: [s('0'), s('1'), s('3'), ['নির্ণয় করা যায় না', 'cannot be found']], a: 1, w: ['§1⊕1⊕1 = 1§। 1 এর সংখ্যা তিনটি, বিজোড়, তাই আউটপুট 1।', '§1⊕1⊕1 = 1§. There are three 1s, an odd number, so the output is 1.'] },
      { q: ['প্রতীকে AND গেটের মাথায় একটি বৃত্ত থাকলে সেটি কোন গেট?', 'An AND symbol with a circle on its tip is which gate?'], o: [s('NOT'), s('NOR'), s('NAND'), s('XNOR')], a: 2, w: ['বৃত্ত মানে উল্টানো, তাই NOT + AND = NAND।', 'The circle means inversion, so NOT + AND = NAND.'] },
    ] },
  ] },
  { id: 'test-6', title: ['অনুশীলন পরীক্ষা: বিষয় ১১–১৬', 'Practice test: topics 11–16'], blocks: [
    { t: 'mcq', from: 5, x: [
      { q: ['মৌলিক গেট দিয়ে XNOR আঁকতে মোট কয়টি গেট লাগে?', 'How many basic gates are needed to draw XNOR?'], o: [['৩', '3'], ['৪', '4'], ['৫', '5'], ['৬', '6']], a: 2, w: ["$A.B+A'.B'$ এর জন্য ২টি NOT, ২টি AND ও ১টি OR, মোট ৫টি।", "$A.B+A'.B'$ needs 2 NOT, 2 AND and 1 OR, 5 in all."] },
      { q: ['কোন গেট কেবল সব ইনপুট 0 হলেই 1 দেয়?', 'Which gate gives 1 only when all inputs are 0?'], o: [s('NOR'), s('NAND'), s('XNOR'), s('OR')], a: 0, w: ["§(0+0)' = 1§, আর একটি 1 থাকলেই NOR এর আউটপুট 0। XNOR 11 তেও 1 দেয়।", "§(0+0)' = 1§, and a single 1 makes NOR give 0. XNOR also gives 1 at 11."] },
      { q: ["$(A⊕B)'$ এর সমান কোনটি?", "Which equals $(A⊕B)'$?"], o: [s("$A'⊕B'$"), s("$A.B+A'.B'$"), s("$A'.B+A.B'$"), s("$(A.B)'$")], a: 1, w: ["XNOR ইনপুট সমান হলে 1, তাই §(A⊕B)' = A.B+A'.B'§। $A'⊕B'$ আসলে $A⊕B$ এর সমান, কারণ দুটিই উল্টালে পার্থক্য থেকেই যায়।", "XNOR is 1 for equal inputs, so §(A⊕B)' = A.B+A'.B'§. $A'⊕B'$ equals $A⊕B$, because inverting both keeps them different."] },
      { q: ['OR গেটের একটি ইনপুটে সব সময় 1 দিলে আউটপুট কী?', 'If one input of an OR gate is always 1, what is the output?'], o: [['অন্য ইনপুটটি', 'the other input'], s('0'), s('1'), ['অন্য ইনপুটের পূরক', 'complement of the other input']], a: 2, w: ['§A+1 = 1§, কর্তৃত্ব সূত্র। অন্য ইনপুটের কোনো প্রভাব থাকে না।', '§A+1 = 1§, the null law. The other input has no effect.'] },
    ] },
    { t: 'p', x: ['দুই পৃষ্ঠায় ৮টির মধ্যে ৬টির কম ঠিক হলে "একই ইনপুট, সাত আউটপুট" চিত্রটি আরেকবার চালিয়ে দেখো।', 'If you got fewer than 6 of the 8 right, go back to "Same inputs, seven outputs" and work through it again.'] },
  ] },
]
