import { s, type Page } from './types'

export const A4: Page[] = [
  // ───── বিষয় ৮
  { id: '8-1', topic: 8, open: true, blocks: [
    { t: 'p', x: ['মা বললেন, "ভাত আর ডাল দুটিই শেষ, কথাটা ঠিক নয়।" মানে দাঁড়ায়, ভাত আছে **অথবা** ডাল আছে। "এবং" এর উপর "নয়" বসালে তা "অথবা" হয়ে যায়। ডি-মরগ্যানের সূত্র ঠিক এই কথাটিই বলে।', 'Suppose someone says, "It is not true that the rice and the lentils are both finished." Then there is rice left **or** there are lentils left. Putting "not" over "and" turns it into "or". De Morgan\'s theorems say exactly this.'] },
    { t: 'p', x: ['ইংরেজ গণিতবিদ অগাস্টাস ডি-মরগ্যান (Augustus De Morgan, ১৮০৬–১৮৭১) সূত্র দুটি দেন।', 'The English mathematician Augustus De Morgan (1806–1871) gave the two theorems.'] },
    { t: 'def', x: ["**প্রথম সূত্র:** যোগফলের পূরক, পূরকগুলোর গুণফলের সমান। §(A+B)' = A'.B'§", "**First theorem:** the complement of a sum equals the product of the complements. §(A+B)' = A'.B'§"] },
    { t: 'def', x: ["**দ্বিতীয় সূত্র:** গুণফলের পূরক, পূরকগুলোর যোগফলের সমান। §(A.B)' = A'+B'§", "**Second theorem:** the complement of a product equals the sum of the complements. §(A.B)' = A'+B'§"] },
    { t: 'h', x: ['কেন প্রয়োজন', 'Why we need them'] },
    { t: 'ul', x: [
      ['একাধিক পদের উপর লম্বা দাগ থাকলে সরল করা যায় না। এই সূত্র দাগটি ভেঙে দেয়।', 'A long bar over several terms blocks simplification. These theorems break it.'],
      ['AND কে OR এ এবং OR কে AND এ বদলানো যায়। পরে শুধু NAND বা শুধু NOR দিয়ে বর্তনী বানাতে এটিই মূল চাবি।', 'They turn AND into OR and OR into AND. Later this is the key to building circuits with NAND alone or NOR alone.'],
    ] },
    { t: 'exam', x: ['দুটি সূত্র একে অপরের দ্বৈত রূপ। একটি মনে থাকলে অন্যটি দ্বৈত নীতিতে পাওয়া যায়।', 'The two theorems are duals. If you remember one, duality gives the other.'] },
  ] },
  { id: '8-2', topic: 8, blocks: [
    { t: 'h', x: ['দুই বর্তনী, এক আউটপুট', 'Two circuits, one output'] },
    { t: 'p', x: ['প্রতিটি সূত্রের দুই পক্ষ দুটি আলাদা বর্তনী। একই ইনপুটে দুটির আউটপুট সব সময় এক। নিজে মিলিয়ে দেখো।', 'The two sides of each theorem are two different circuits. With the same inputs, their outputs always agree. See for yourself.'] },
    { t: 'w', w: 'dm', cap: ['গেটের মাথায় ছোট বৃত্ত মানে পূরক', 'The small circle on a gate means complement'] },
    { t: 'p', x: ['প্রথম সূত্রের বাম দিকে OR এর পরে পূরক, ডান দিকে আগে পূরক, তারপর AND। দ্বিতীয় সূত্রে AND ও OR এর জায়গা বদলে যায়।', 'In the first theorem the left side takes the OR and then the complement. The right side complements first and then takes the AND. In the second theorem AND and OR change places.'] },
  ] },
  { id: '8-3', topic: 8, blocks: [
    { t: 'h', x: ['দাগ ভাঙো, চিহ্ন বদলাও', 'Break the bar, change the sign'] },
    { t: 'p', x: ['প্রয়োগের সহজ কৌশল: দাগটি যেখানে ভাঙবে, ঠিক সেখানকার চিহ্ন বদলাবে। $+$ হবে $.$ আর $.$ হবে $+$', 'An easy way to apply them: wherever the bar breaks, the sign under the break changes. $+$ becomes $.$ and $.$ becomes $+$.'] },
    { t: 'w', w: 'bar', cap: ['একটি রাশি বেছে ধাপে ধাপে দাগ ভাঙো', 'Choose an expression and break its bars step by step'] },
    { t: 'h', x: ['উদাহরণ', 'Worked example'] },
    { t: 'prf', x: [["(A+B'.C)'"], ["A'.(B'.C)'", ['বাইরের দাগ, $+$ থেকে $.$', 'outer bar, $+$ to $.$']], ["A'.((B')'+C')", ['ভেতরের দাগ, $.$ থেকে $+$', 'inner bar, $.$ to $+$']], ["A'.(B+C')", s("§(B')' = B§")]] },
    { t: 'exam', x: ["সবচেয়ে সাধারণ ভুল: $(A+B)'$ কে $A'+B'$ লেখা। দাগ ভাঙলে চিহ্নও বদলাতে হবে।", "The most common mistake is writing $A'+B'$ for $(A+B)'$. When the bar breaks, the sign must change too."] },
  ] },
  { id: '8-4', topic: 8, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ["§(A+B)' = A'.B'§ এবং §(A.B)' = A'+B'§। দাগ ভাঙলে চিহ্ন বদলায়।", "§(A+B)' = A'.B'§ and §(A.B)' = A'+B'§. When the bar breaks, the sign changes."] },
    { t: 'mcq', x: [
      { q: ["$(A.B.C)'$ এর সমান কোনটি?", "Which equals $(A.B.C)'$?"], o: [s("$A'.B'.C'$"), s("$A'+B'+C'$"), s('$A+B+C$'), s("$(A+B+C)'$")], a: 1, w: ["গুণের দাগ ভাঙলে যোগ হয়: §(A.B.C)' = A'+B'+C'§। $A'.B'.C'$ হলো $(A+B+C)'$ এর সমান।", "Breaking the bar over a product gives a sum: §(A.B.C)' = A'+B'+C'§. $A'.B'.C'$ equals $(A+B+C)'$ instead."] },
      { q: ["$(A'+B')'$ এর সরল রূপ কোনটি?", "What does $(A'+B')'$ simplify to?"], o: [s('$A+B$'), s('$A.B$'), s("$A'.B'$"), s('0')], a: 1, w: ["§(A'+B')' = (A')'.(B')'§, আর দুটি দাগ কেটে গেলে $A.B$।", "§(A'+B')' = (A')'.(B')'§, and the double bars cancel to give $A.B$."] },
      { q: ["$(A.B')'$ এর সমান কোনটি?", "Which equals $(A.B')'$?"], o: [s("$A'.B$"), s("$A'+B$"), s("$A+B'$"), s("$A'+B'$")], a: 1, w: ["§(A.B')' = A'+(B')'§, আর §(B')' = B§। তাই $A'+B$।", "§(A.B')' = A'+(B')'§ and §(B')' = B§, so $A'+B$."] },
    ] },
    { t: 'h', x: ['সমস্যা সমাধান', 'Problem solving'] },
    { t: 'qa', x: [
      { q: ["দাগ ভেঙে লেখো: $(A.B + C')'$", "Break the bar: $(A.B + C')'$"], a: ["§(A.B+C')' = (A.B)'.C§, আর §(A.B)' = A'+B'§। উত্তর $(A'+B').C$।", "§(A.B+C')' = (A.B)'.C§ and §(A.B)' = A'+B'§. The answer is $(A'+B').C$."] },
      { q: ['"বৃষ্টি বা ঝড় কোনোটিই হয়নি", কথাটি সমীকরণে দুইভাবে লেখো।', 'Write "there was neither rain nor storm" as an equation in two ways.'], a: ["বৃষ্টি $R$, ঝড় $S$ হলে $(R+S)'$ অথবা $R'.S'$। প্রথম সূত্র অনুসারে §(R+S)' = R'.S'§।", "With rain $R$ and storm $S$: $(R+S)'$ or $R'.S'$. By the first theorem §(R+S)' = R'.S'§."] },
    ] },
  ] },

  // ───── বিষয় ৯
  { id: '9-1', topic: 9, open: true, blocks: [
    { t: 'p', x: ['বর্তনীতে মিলতে দেখেছ। এবার খাতায় লেখার মতো করে সারণি দিয়ে প্রমাণ করো।', 'You have seen the circuits agree. Now prove it by table.'] },
    { t: 'h', x: ['দুই চলকের প্রমাণ', 'Proof for two variables'] },
    { t: 'ol', x: [
      ['$A$, $B$ এর চারটি বিন্যাস লেখো: 00, 01, 10, 11।', 'List the four combinations: 00, 01, 10, 11.'],
      ['বাম পক্ষ ধাপে ধাপে: আগে $A+B$, তারপর তার পূরক।', 'Left side in steps: first $A+B$, then its complement.'],
      ["ডান পক্ষ: $A'$ ও $B'$ বের করে গুণ।", "Right side: find $A'$ and $B'$, then multiply."],
      ['শেষ দুই কলাম মিলিয়ে সিদ্ধান্ত লেখো।', 'Compare the last two columns and write the conclusion.'],
    ] },
    { t: 'w', w: 'pf-d2', cap: ['বাটন চেপে একেকটি কলাম পূরণ করো', 'Press the button to fill in one column at a time'] },
    { t: 'exam', x: ['শেষে সিদ্ধান্তটি লিখতে ভুলো না: "চলকের সকল মানে দুই পক্ষ সমান, অতএব প্রমাণিত।"', 'End with a conclusion: "Both sides agree for all values, hence proved."'] },
  ] },
  { id: '9-2', topic: 9, blocks: [
    { t: 'h', x: ['তিন চলকের প্রমাণ', 'Proof for three variables'] },
    { t: 'p', x: ["তিন চলকের সূত্র: §(A+B+C)' = A'.B'.C'§ এবং §(A.B.C)' = A'+B'+C'§। বিন্যাস এবার ৮টি।", "For three variables: §(A+B+C)' = A'.B'.C'§ and §(A.B.C)' = A'+B'+C'§. There are now 8 combinations."] },
    { t: 'w', w: 'pf-d3', cap: ['আট সারির প্রতিটিতে দুই পক্ষ মিলিয়ে দেখো', 'Compare both sides in all eight rows'] },
  ] },
  { id: '9-3', topic: 9, blocks: [
    { t: 'h', x: ['দুই চলক থেকে তিন চলক', 'From two variables to three'] },
    { t: 'p', x: ['দুই চলকের সূত্র জানা থাকলে তিন চলকেরটি সূত্র দিয়েও প্রমাণ করা যায়। কৌশল হলো $A+B$ কে একটি পদ ধরা।', 'Once the two-variable theorem is known, the three-variable one can be proved with laws. The trick is to treat $A+B$ as a single term.'] },
    { t: 'prf', x: [["(A+B+C)'"], ["((A+B)+C)'", ['অনুষঙ্গ', 'associative']], ["(A+B)'.C'", ['প্রথম সূত্র', 'first theorem']], ["A'.B'.C'", ['আবার প্রথম সূত্র', 'first theorem again']]] },
    { t: 'p', x: ['একইভাবে দ্বিতীয় সূত্র:', 'The second theorem works the same way:'] },
    { t: 'prf', x: [["(A.B.C)'"], ["((A.B).C)'", ['অনুষঙ্গ', 'associative']], ["(A.B)'+C'", ['দ্বিতীয় সূত্র', 'second theorem']], ["A'+B'+C'", ['আবার দ্বিতীয় সূত্র', 'second theorem again']]] },
    { t: 'h', x: ['n টি চলকের জন্য', 'For n variables'] },
    { t: 'p', x: ['এভাবে যত চলকই থাকুক, নিয়ম একই থাকে।', 'The same reasoning works for any number of variables.'] },
    { t: 'tbl', mono: true, head: [['প্রথম সূত্র', 'First theorem'], ['দ্বিতীয় সূত্র', 'Second theorem']], rows: [[s("$(A_1+A_2+A_3+A_n)' = A_1'.A_2'.A_3'.A_n'$"), s("$(A_1.A_2.A_3.A_n)' = A_1'+A_2'+A_3'+A_n'$")]] },
    { t: 'p', x: ['এখানে মাঝের পদগুলো সংক্ষেপে লেখা হয়েছে। খাতায় $A_3$ এর পরে তিনটি ডট দিয়ে $A_n$ লিখবে।', 'The middle terms are shortened here. On paper, write three dots between $A_3$ and $A_n$.'] },
  ] },
  { id: '9-3b', topic: 9, blocks: [
    { t: 'h', x: ['সারণি ছাড়া প্রমাণ', 'A proof without a table'] },
    { t: 'p', x: ['দুটি রাশি $X$ ও $Z$ একে অপরের পূরক হয়, যদি §X+X\' = 1§ আর §X.X\' = 0§ এর মতো তাদের যোগফল 1 ও গুণফল 0 হয়। প্রথম সূত্রে দেখাতে হবে, $A+B$ আর $A\'.B\'$ পরস্পরের পূরক।', 'Two expressions are complements of each other if, as in §X+X\' = 1§ and §X.X\' = 0§, their sum is 1 and their product is 0. For the first theorem we show that $A+B$ and $A\'.B\'$ are complements.'] },
    { t: 'p', x: ['**যোগফল 1:**', '**The sum is 1:**'] },
    { t: 'prf', x: [["(A+B)+A'.B'"], ["(A+B+A').(A+B+B')", ['বিভাজন', 'distributive']], ["((A+A')+B).(A+(B+B'))", ['বিনিময়, অনুষঙ্গ', 'commutative, associative']], ['(1+B).(A+1)', ['পূরক', 'complement']], ['1.1', ['কর্তৃত্ব', 'null']], ['1']] },
  ] },
  { id: '9-3c', topic: 9, blocks: [
    { t: 'p', x: ['**গুণফল 0:**', '**The product is 0:**'] },
    { t: 'prf', x: [["(A+B).A'.B'"], ["A.A'.B'+B.A'.B'", ['বিভাজন', 'distributive']], ["(A.A').B'+A'.(B.B')", ['বিনিময়, অনুষঙ্গ', 'commutative, associative']], ["0.B'+A'.0", ['পূরক', 'complement']], ['0', ['কর্তৃত্ব', 'null']]] },
    { t: 'p', x: ["দুই শর্তই মিলল, তাই §(A+B)' = A'.B'§ প্রমাণিত।", "Both conditions hold, so §(A+B)' = A'.B'§ is proved."] },
    { t: 'h', x: ['প্রথমটি থেকে দ্বিতীয়টি', 'The second theorem from the first'] },
    { t: 'p', x: ["প্রথম সূত্র জানা থাকলে দ্বিতীয়টি পেতে $A$ ও $B$ এর জায়গায় $A'$ ও $B'$ বসালেই হয়।", "Once the first theorem is known, put $A'$ and $B'$ in place of $A$ and $B$ to get the second."] },
    { t: 'prf', x: [["A'+B'"], ["((A'+B')')'", ['দ্বৈত পরিপূরক', 'involution']], ["((A')'.(B')')'", ['প্রথম সূত্র', 'first theorem']], ["(A.B)'", ['দ্বৈত পরিপূরক', 'involution']]] },
    { t: 'exam', x: ['HSC পরীক্ষায় সাধারণত সারণি দিয়ে প্রমাণ চাওয়া হয়। প্রশ্নে নিয়ম বলা না থাকলে সারণিই নিরাপদ।', 'A table is the usual method in HSC answers. If the question does not name a method, a table is the safe choice.'] },
  ] },
  { id: '9-4', topic: 9, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'mcq', x: [
      { q: ['চার চলকের ডি-মরগ্যানের সূত্র প্রমাণে সারণিতে কয়টি সারি লাগবে?', 'How many rows does a table need to prove De Morgan for four variables?'], o: [['৪', '4'], ['৮', '8'], ['১৬', '16'], ['৩২', '32']], a: 2, w: ['2⁴ = 16। প্রতিটি বিন্যাসে মিল দেখাতে হয়, একটিও বাদ দেওয়া যায় না।', '2⁴ = 16. Every combination must be checked; none may be skipped.'] },
      { q: ["$A = 1$, $B = 0$ হলে $(A+B)'$ ও $A'+B'$ এর মান যথাক্রমে কত?", "With $A = 1$, $B = 0$, what are $(A+B)'$ and $A'+B'$?"], o: [['0, 0', '0, 0'], ['0, 1', '0, 1'], ['1, 0', '1, 0'], ['1, 1', '1, 1']], a: 1, w: ["§(1+0)' = 0§, আর §1'+0' = 1§। মান আলাদা, তাই $(A+B)'$ কে $A'+B'$ লেখা ভুল।", "§(1+0)' = 0§ but §1'+0' = 1§. The values differ, so writing $A'+B'$ for $(A+B)'$ is wrong."] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ["একটি গুদামে ধোঁয়া সেন্সর $S$ ও তাপ সেন্সর $H$ আছে। দুটির কোনোটিই 1 না পাঠালে সবুজ বাতি জ্বলে: $G = (S+H)'$", "A warehouse has a smoke sensor $S$ and a heat sensor $H$. A green light shows when neither sends 1: $G = (S+H)'$"], parts: [
      { q: ['ক. ডি-মরগ্যানের দ্বিতীয় সূত্রটি লেখো।', "a. State De Morgan's second theorem."], a: ["গুণফলের পূরক, পূরকগুলোর যোগফলের সমান: §(A.B)' = A'+B'§", "The complement of a product equals the sum of the complements: §(A.B)' = A'+B'§"] },
      { q: ['খ. সূত্র প্রমাণে সব বিন্যাস দেখাতে হয় কেন?', 'b. Why must a proof cover every combination?'], a: ['উপপাদ্য সব মানের জন্য সত্য হতে হয়। একটি বিন্যাসেও না মিললে সেটি আর উপপাদ্য নয়।', 'A theorem must hold for all values. If even one combination fails, it is not a theorem.'] },
      { q: ['গ. $G$ কে লম্বা দাগ ছাড়া লেখো এবং সারণিতে প্রমাণ করো।', 'c. Write $G$ without the long bar and prove it by table.'], a: ["§(S+H)' = S'.H'§। $S,H$ এর মান 00, 01, 10, 11 এর জন্য বাম পক্ষ 1, 0, 0, 0 এবং ডান পক্ষও 1, 0, 0, 0। অতএব প্রমাণিত।", "§(S+H)' = S'.H'§. For $S,H$ = 00, 01, 10, 11 the left side is 1, 0, 0, 0 and so is the right side. Hence proved."] },
      { q: ["ঘ. ভুল করে $G = (S.H)'$ লেখা হলে কী বিপদ হতো? বিশ্লেষণ করো।", "d. What danger would $G = (S.H)'$ cause by mistake? Analyse."], a: ["§(S.H)' = S'+H'§। শুধু ধোঁয়া থাকলে ($S = 1$, $H = 0$) §1'+0' = 1§, অর্থাৎ ধোঁয়া থাকা সত্ত্বেও সবুজ বাতি জ্বলত। কেবল দুটি বিপদ একসঙ্গে হলে নিভত।", "§(S.H)' = S'+H'§. With smoke only ($S = 1$, $H = 0$), §1'+0' = 1§: the green light would stay on despite the smoke, and go off only when both dangers occur together."] },
    ] } },
  ] },

  // ───── বিষয় ১০
  { id: '10-1', topic: 10, open: true, blocks: [
    { t: 'p', x: ['উপপাদ্য, দ্বৈত নীতি আর ডি-মরগ্যান একসঙ্গে লাগিয়ে এবার পুরো একটি ফাংশন ছোট করবে। রাশির প্রতিটি অপারেশন মানে বাস্তবে একটি গেট। গেট কমলে খরচ, বিদ্যুৎ ও জায়গা কমে, বর্তনী দ্রুত হয়।', 'Now use theorems, duality and De Morgan together to reduce a whole function. Every operation is a real gate. Fewer gates cost less, use less power and space, and work faster.'] },
    { t: 'def', x: ['ইনপুট চলকগুলোর উপর আউটপুট কীভাবে নির্ভর করে, তা যে বুলিয়ান রাশিতে লেখা হয় তাকে **লজিক ফাংশন (Logic Function)** বলে। যেমন $F = (A+B).(A+C)$', 'A Boolean expression that states how an output depends on the input variables is a **logic function (লজিক ফাংশন)**, for example $F = (A+B).(A+C)$'] },
    { t: 'h', x: ['কাজের নিয়ম', 'Working rules'] },
    { t: 'ol', x: [['বাম থেকে ডানে এগোও, প্রথম বন্ধনীর ভেতরের কাজ আগে।', 'Work from left to right, brackets first.'], ['পূরক (NOT) থাকলে তা আগে সারো, লম্বা দাগ হলে ডি-মরগ্যান।', 'Then complements (NOT), using De Morgan for long bars.'], ['তারপর AND, শেষে OR।', 'Then AND, and OR last.']] },
    { t: 'h', x: ['উদাহরণ ১', 'Example 1'] },
    { t: 'prf', x: [["(A+B+C')'.B'.C", s('$F$')], ["A'.B'.(C')'.B'.C", ['ডি-মরগ্যান', 'De Morgan']], ["A'.B'.C.B'.C", s("§(C')' = C§")], ["A'.(B'.B').(C.C)", ['বিনিময়, অনুষঙ্গ', 'commutative, associative']], ["A'.B'.C", s('§C.C = C§')]] },
  ] },
  { id: '10-2', topic: 10, blocks: [
    { t: 'h', x: ['উদাহরণ ২: দুই স্তরের দাগ', 'Example 2: nested bars'] },
    { t: 'prf', x: [["(X+Y'.(Z+X'))'", s('$V$')], ["X'.(Y'.(Z+X'))'", ['ডি-মরগ্যান', 'De Morgan']], ["X'.((Y')'+(Z+X')')", ['ডি-মরগ্যান', 'De Morgan']], ["X'.(Y+Z'.X)", ['ডি-মরগ্যান, দ্বৈত পরিপূরক', 'De Morgan, involution']], ["X'.Y+X'.Z'.X", ['বিভাজন', 'distributive']], ["X'.Y+Z'.0", s("§X.X' = 0§")], ["X'.Y", ['কর্তৃত্ব, পরিচিতি', 'null, identity']]] },
    { t: 'p', x: ['শুরুতে তিন চলক ছিল, শেষে দুটি। $Z$ এর মান আউটপুটে কোনো প্রভাবই ফেলে না।', 'It began with three variables and ended with two. The value of $Z$ has no effect on the output at all.'] },
    { t: 'h', x: ['উত্তর যাচাই করার উপায়', 'How to check your answer'] },
    { t: 'p', x: ['মূল ও সরল রূপে একই মান বসাও। একটি বিন্যাসেও না মিললে কোথাও ভুল আছে। যেমন $X = 0$, $Y = 1$, $Z = 0$:', 'Put the same values into the original and the simplified form. If any combination disagrees, there is a mistake. Take $X = 0$, $Y = 1$, $Z = 0$:'] },
    { t: 'eq', x: ["(0+1'.(0+0'))' = (0+0.1)'", "(0+0.1)' = 1", "0'.1 = 1"] },
    { t: 'exam', x: ['প্রশ্নে "সরল করো" থাকলে সূত্রসহ ধাপ দেখাতে হবে। "সত্যতা যাচাই করো" থাকলে সারণি বা দুই পক্ষ আলাদা করে সরল করা, দুটিই চলে।', '"Simplify" asks for steps with laws. "Verify" can be answered with a table or by simplifying both sides separately.'] },
  ] },
  { id: '10-3', topic: 10, blocks: [
    { t: 'h', x: ['ফাংশন সরল করো, গেট গোনো', 'Simplify a function, count the gates'] },
    { t: 'w', w: 'simp2', cap: ['শেষে দেখো কতটি গেট বাঁচল', 'See at the end how many gates were saved'] },
  ] },
  { id: '10-4', topic: 10, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['লজিক ফাংশন হলো আউটপুটের সমীকরণ। বন্ধনী, NOT, AND, OR ক্রমে সরল করো, লম্বা দাগে ডি-মরগ্যান লাগাও, শেষে মান বসিয়ে মিলিয়ে নাও।', 'A logic function is the equation of an output. Simplify in the order brackets, NOT, AND, OR, use De Morgan on long bars, and check with values.'] },
    { t: 'mcq', x: [
      { q: ["$F = (A'.B)'.A$ এর সরল রূপ কোনটি?", "What does $F = (A'.B)'.A$ simplify to?"], o: [s('$A$'), s("$A.B'$"), s('$A.B$'), s('0')], a: 0, w: ["§(A'.B)' = A+B'§। তারপর §(A+B').A = A§, সহায়ক সূত্রে।", "§(A'.B)' = A+B'§. Then §(A+B').A = A§ by absorption."] },
      { q: ["$F = ((A+B)'+(A+B')')'$ এর সরল রূপ কোনটি?", "What does $F = ((A+B)'+(A+B')')'$ simplify to?"], o: [s('$B$'), s("$A'$"), s('$A$'), s('1')], a: 2, w: ["বাইরের দাগ ভাঙলে §((A+B)'+(A+B')')' = (A+B).(A+B')§, আর §(A+B).(A+B') = A§।", "Breaking the outer bar, §((A+B)'+(A+B')')' = (A+B).(A+B')§, and §(A+B).(A+B') = A§."] },
    ] },
    { t: 'h', x: ['সমস্যা সমাধান', 'Problem solving'] },
    { t: 'qa', x: [
      { q: ["সরল করো: $F = A.(A'+B) + B.(B+C) + B$", "Simplify $F = A.(A'+B) + B.(B+C) + B$"], a: ["§A.(A'+B) = A.B§, §B.(B+C) = B§। তাই $A.B+B+B$, আর §A.B+B = B§। উত্তর $B$।", "§A.(A'+B) = A.B§ and §B.(B+C) = B§. That gives $A.B+B+B$, and §A.B+B = B§. The answer is $B$."] },
      { q: ["প্রমাণ করো: $(A+B).(A'+C) = A.C + A'.B$", "Prove $(A+B).(A'+C) = A.C + A'.B$"], a: ["গুণ করলে $A.A'+A.C+A'.B+B.C$। প্রথম পদ 0। শেষ পদ §B.C = A.B.C+A'.B.C§, যা $A.C$ ও $A'.B$ তে মিলিয়ে যায়। তাই §(A+B).(A'+C) = A.C+A'.B§।", "Multiplying out gives $A.A'+A.C+A'.B+B.C$. The first term is 0. The last, §B.C = A.B.C+A'.B.C§, is absorbed by $A.C$ and $A'.B$. So §(A+B).(A'+C) = A.C+A'.B§."] },
    ] },
  ] },
  { id: '10-5', topic: 10, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ["একটি কারখানার নকশায় মেশিন চালুর ফাংশন দেওয়া আছে: $F = A.B.C + A.B.C' + A.B'.C$। প্রকৌশলী বললেন, নকশাটি আরও কম গেটে সম্ভব।", "A factory design gives the function that starts a machine: $F = A.B.C + A.B.C' + A.B'.C$. The engineer says it can be built with fewer gates."], parts: [
      { q: ['ক. লজিক ফাংশন কী?', 'a. What is a logic function?'], a: ['ইনপুটের উপর আউটপুটের নির্ভরতা যে বুলিয়ান রাশিতে প্রকাশ করা হয়, তাকে লজিক ফাংশন বলে।', 'A Boolean expression that states how an output depends on its inputs.'] },
      { q: ['খ. সরলীকরণে আউটপুট বদলায় না কেন?', 'b. Why does simplification not change the output?'], a: ['প্রতিটি ধাপে যে উপপাদ্য লাগে তা চলকের সব মানে সত্য। তাই আগের ও পরের রাশির মান প্রতিটি বিন্যাসে সমান থাকে।', 'Each step uses a theorem that holds for all values. So the expressions before and after agree in every combination.'] },
      { q: ['গ. ফাংশনটি সরল করো।', 'c. Simplify the function.'], a: ["§A.B.C+A.B.C' = A.B§। এখন §A.B+A.B'.C = A.(B+B'.C)§, আর §B+B'.C = B+C§। উত্তর $F = A.(B+C)$।", "§A.B.C+A.B.C' = A.B§. Now §A.B+A.B'.C = A.(B+B'.C)§ and §B+B'.C = B+C§. The answer is $F = A.(B+C)$."] },
      { q: ['ঘ. প্রকৌশলীর কথাটি কি ঠিক? গেট গুনে মতামত দাও।', 'd. Is the engineer right? Count the gates and give your view.'], a: ["মূল রূপে দুই ইনপুটের AND লাগে ৬টি, OR ২টি, NOT ২টি, মোট ১০টি। $A.(B+C)$ তে একটি OR ও একটি AND, মোট ২টি। তাই কথাটি ঠিক।", "The original needs 6 two-input ANDs, 2 ORs and 2 NOTs, 10 in all. $A.(B+C)$ needs one OR and one AND, 2 in all. So the engineer is right."] },
    ] } },
  ] },

  // ───── বিষয় ৫–১০ এর পুনরালোচনা
  { id: 'rev-2', title: ['স্বতঃসিদ্ধ ও উপপাদ্য', 'Postulates and theorems'], open: true, blocks: [
    { t: 'p', x: ['OR, AND ও NOT এর মূল নিয়মগুলো স্বতঃসিদ্ধ। সব উপপাদ্য এদের উপর দাঁড়িয়ে আছে।', 'The basic rules of OR, AND and NOT are the postulates. All theorems rest on them.'] },
    { t: 'laws', g: ['post', 'basic'] },
  ] },
  { id: 'rev-2b', title: ['স্বতঃসিদ্ধ ও উপপাদ্য', 'Postulates and theorems'], blocks: [
    { t: 'laws', g: ['alg', 'special'] },
    { t: 'h', x: ['দ্রুত ঝালাই', 'Quick revision'] },
    { t: 'ul', x: [
      ['দ্বৈত রূপ: $+$ ও $.$ বদল, 0 ও 1 বদল, চলক একই।', 'Dual: swap $+$ with $.$ and 0 with 1; variables stay.'],
      ['ডি-মরগ্যান: দাগ ভাঙলে চিহ্ন বদলায়।', 'De Morgan: break the bar, change the sign.'],
      ['প্রমাণের তিন উপায়: মান বসানো, সূত্র, সারণি।', 'Three ways to prove: values, laws, table.'],
    ] },
  ] },
  { id: 'test-3', title: ['অনুশীলন পরীক্ষা: ক অংশ', 'Practice test: Part A'], open: true, blocks: [
    { t: 'mcq', x: [
      { q: ["$X + X'.Y + X.Y$ এর সরল রূপ কোনটি?", "What does $X + X'.Y + X.Y$ simplify to?"], o: [s('$X$'), s('$Y$'), s('$X+Y$'), s('$X.Y$')], a: 2, w: ["§X+X'.Y = X+Y§, আর $X.Y$ আগে থেকেই $X$ এর ভেতরে। তাই §X+X'.Y+X.Y = X+Y§।", "§X+X'.Y = X+Y§, and $X.Y$ is already absorbed by $X$. So §X+X'.Y+X.Y = X+Y§."] },
      { q: ["§A+A' = 1§ এর দ্বৈত রূপ কোনটি?", "What is the dual of §A+A' = 1§?"], o: [s("$A'+A = 0$"), s("$A.A' = 0$"), s("$A.A' = 1$"), s('$A.A = 0$')], a: 1, w: ["$+$ হবে $.$ আর 1 হবে 0, দাগ থাকবে একই জায়গায়: §A.A' = 0§।", "$+$ becomes $.$ and 1 becomes 0 and the bar stays: §A.A' = 0§."] },
      { q: ["$(A'.B')'$ এর সমান কোনটি?", "Which equals $(A'.B')'$?"], o: [s('$A.B$'), s("$A'+B'$"), s('$A+B$'), s("$(A+B)'$")], a: 2, w: ["§(A'.B')' = (A')'+(B')'§, অর্থাৎ $A+B$। শুধু NAND দিয়ে OR বানাতে এই ফলটিই লাগবে।", "§(A'.B')' = (A')'+(B')'§, that is, $A+B$. You will use this to build OR from NAND alone."] },
      { q: ['$A.B.C + A.B$ এর সরল রূপ কোন সূত্রে এক ধাপে পাওয়া যায়?', 'Which law simplifies $A.B.C + A.B$ in one step?'], o: [['ডি-মরগ্যান', 'De Morgan'], ['সহায়ক', 'Absorption'], ['পূরক', 'Complement'], ['বিনিময়', 'Commutative']], a: 1, w: ['$A.B$ কে একটি পদ $X$ ধরলে রাশিটি $X.C+X$, আর §X+X.C = X§। তাই উত্তর $A.B$।', 'Treat $A.B$ as one term $X$: the expression is $X.C+X$, and §X+X.C = X§. The answer is $A.B$.'] },
    ] },
  ] },
  { id: 'test-4', title: ['অনুশীলন পরীক্ষা: ক অংশ', 'Practice test: Part A'], blocks: [
    { t: 'mcq', from: 5, x: [
      { q: ["$F = (A+B)'+(A'+B)'$ এর সরল রূপ কোনটি?", "What does $F = (A+B)'+(A'+B)'$ simplify to?"], o: [s('$B$'), s("$B'$"), s('$A$'), s("$A'.B$")], a: 1, w: ["§(A+B)' = A'.B'§ ও §(A'+B)' = A.B'§। যোগ করলে §A'.B'+A.B' = B'§।", "§(A+B)' = A'.B'§ and §(A'+B)' = A.B'§. Adding, §A'.B'+A.B' = B'§."] },
      { q: ['কোনটি ভুল?', 'Which one is wrong?'], o: [s('$A.(A+B) = A$'), s("$(A+B)' = A'+B'$"), s('$A+B.C = (A+B).(A+C)$'), s("$A.(A'+B) = A.B$")], a: 1, w: ["দাগ ভাঙলে $+$ বদলে $.$ হয়: §(A+B)' = A'.B'§। বাকি তিনটি সব মানে সত্য।", "Breaking the bar turns $+$ into $.$ so §(A+B)' = A'.B'§. The other three hold for every value."] },
      { q: ["$A.B' + A.B$ থেকে $A$ পেতে কোন দুটি সূত্র লাগে, পরিচিতি ছাড়া?", "Besides identity, which two laws take $A.B' + A.B$ to $A$?"], o: [['বিভাজন ও পূরক', 'distributive and complement'], ['ডি-মরগ্যান ও পূরক', 'De Morgan and complement'], ['বিনিময় ও অনুষঙ্গ', 'commutative and associative'], ['কর্তৃত্ব ও দ্বৈত পরিপূরক', 'null and involution']], a: 0, w: ["আগে বিভাজন: §A.B'+A.B = A.(B'+B)§, তারপর পূরক: §B'+B = 1§। শেষে §A.1 = A§।", "First distributive: §A.B'+A.B = A.(B'+B)§. Then complement: §B'+B = 1§. Finally §A.1 = A§."] },
      { q: ["$(A.B)'.(A'+B)$ এর সরল রূপ কোনটি?", "What does $(A.B)'.(A'+B)$ simplify to?"], o: [s('$A$'), s("$A'$"), s('$B$'), s("$A'.B'$")], a: 1, w: ["§(A.B)' = A'+B'§। তারপর §(A'+B').(A'+B) = A'+B'.B§, আর §B'.B = 0§। উত্তর $A'$।", "§(A.B)' = A'+B'§. Then §(A'+B').(A'+B) = A'+B'.B§ and §B'.B = 0§. The answer is $A'$."] },
    ] },
    { t: 'p', x: ['দুই পৃষ্ঠায় ৮টির মধ্যে ৬টির কম ঠিক হলে সরলীকরণ ল্যাবে আরও কয়েকটি রাশি করে নাও।', 'If you got fewer than 6 of the 8 right across both pages, work a few more expressions in the simplification lab.'] },
  ] },
]
