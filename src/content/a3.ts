import { s, type Page } from './types'

export const A3: Page[] = [
  // ───── বিষয় ৫
  { id: '5-1', topic: 5, open: true, blocks: [
    { t: 'p', x: ["$A + A'.B$ আর $A + B$ দেখতে আলাদা, কিন্তু সব মানে সমান। এমন জানা সমতাই উপপাদ্য, যা দিয়ে বড় রাশি ছোট করা যায়।", "$A + A'.B$ and $A + B$ look different but are always equal. Such known equalities are the theorems, and they shorten long expressions."] },
    { t: 'def', x: ['স্বতঃসিদ্ধ থেকে প্রমাণ করা যে সমীকরণগুলো চলকের সব মানের জন্য সত্য এবং যুক্তি রাশি সরল করতে ব্যবহৃত হয়, সেগুলোকে **বুলিয়ান উপপাদ্য (Boolean Theorems)** বলে।', '**Boolean theorems (বুলিয়ান উপপাদ্য)** are equations proved from the postulates that hold for every value of the variables and are used to simplify expressions.'] },
    { t: 'laws', g: ['basic'] },
    { t: 'p', x: ['মান বসাও। $A+1$ এ একটি ইনপুট সব সময় 1, তাই ফল 1। $A.0$ তে একটি ইনপুট সব সময় 0, তাই ফল 0।', 'Put in values. In $A+1$ one input is always 1, so the result is 1. In $A.0$ one input is always 0, so the result is 0.'] },
  ] },
  { id: '5-2', topic: 5, blocks: [
    { t: 'h', x: ['মান বসিয়ে যাচাই', 'Checking by substitution'] },
    { t: 'p', x: ['এক চলকের উপপাদ্য প্রমাণ করতে দুটি মানই যথেষ্ট: একবার $A = 0$, একবার $A = 1$। দুবারই দুই পক্ষ মিললে উপপাদ্যটি প্রমাণিত।', 'Two checks prove a one-variable theorem: once with $A = 0$ and once with $A = 1$. If both sides agree each time, it is proved.'] },
    { t: 'w', w: 'th', cap: ['একটি উপপাদ্য বেছে নিয়ে A এর দুই মানেই দেখো', 'Choose a theorem and try both values of A'] },
    { t: 'exam', x: ['লেখার সময় দুটি মানই দেখাতে হবে। শুধু $A = 0$ বসিয়ে মিলিয়ে দেখালে প্রমাণ অসম্পূর্ণ থাকে। যেমন $A+A$ ও $A.0$ দুটিই $A = 0$ তে 0, কিন্তু $A = 1$ এ আলাদা।', 'Show both values in your answer. Checking only $A = 0$ is not a proof: $A+A$ and $A.0$ are both 0 when $A = 0$ but differ when $A = 1$.'] },
  ] },
  { id: '5-3', topic: 5, blocks: [
    { t: 'laws', g: ['alg', 'special'] },
    { t: 'p', x: ['সাধারণ বীজগণিতে নেই এমন একটি সূত্র এখানে আছে: §A+B.C = (A+B).(A+C)§। যোগও গুণের উপর বণ্টিত হয়।', 'One of these does not exist in ordinary algebra: §A+B.C = (A+B).(A+C)§. Here addition also distributes over multiplication.'] },
    { t: 'h', x: ['বাস্তবে সহায়ক সূত্র', 'Absorption in daily life'] },
    { t: 'p', x: ['"আমি যাব যদি রিনা যায়, অথবা যদি রিনা ও মিনা দুজনই যায়।" মিনার কথা এখানে বাড়তি, কারণ রিনা গেলেই আমি যাচ্ছি। রিনা $A$, মিনা $B$ হলে এটাই §A+A.B = A§।', '"I will go if Rina goes, or if Rina and Mina both go." Mina does not matter, because Rina alone decides it. With Rina as $A$ and Mina as $B$ this is §A+A.B = A§.'] },
  ] },
  { id: '5-4', topic: 5, blocks: [
    { t: 'h', x: ['সূত্র দিয়ে প্রমাণ', 'Proof using laws'] },
    { t: 'p', x: ['**১.** §A+A.B = A§', '**1.** §A+A.B = A§'] },
    { t: 'prf', x: [['A+A.B', ['বাম পক্ষ', 'left side']], ['A.1+A.B', s('§A = A.1§')], ['A.(1+B)', ['বিভাজন', 'distributive']], ['A.1', s('§1+B = 1§')], ['A', ['পরিচিতি', 'identity']]] },
    { t: 'p', x: ["**২.** §A+A'.B = A+B§", "**2.** §A+A'.B = A+B§"] },
    { t: 'prf', x: [["A+A'.B", ['বাম পক্ষ', 'left side']], ["(A+A').(A+B)", ['বিভাজন, দ্বিতীয় রূপ', 'distributive, second form']], ['1.(A+B)', s("§A+A' = 1§")], ['A+B', ['পরিচিতি', 'identity']]] },
    { t: 'p', x: ['**৩.** §(A+B).(A+C) = A+B.C§', '**3.** §(A+B).(A+C) = A+B.C§'] },
    { t: 'prf', x: [['(A+B).(A+C)', ['বাম পক্ষ', 'left side']], ['A.A+A.C+A.B+B.C', ['বন্ধনী খুলে', 'multiply out']], ['A+A.C+A.B+B.C', s('§A.A = A§')], ['A.(1+C+B)+B.C', ['A সাধারণ', 'A is common']], ['A.1+B.C', s('§1+C+B = 1§')], ['A+B.C', ['পরিচিতি', 'identity']]] },
  ] },
  { id: '5-4b', topic: 5, blocks: [
    { t: 'h', x: ['মৌলিক উপপাদ্যের প্রমাণ', 'Proofs of the basic theorems'] },
    { t: 'p', x: ["মান বসিয়ে যা দেখেছ, তা সূত্র দিয়েও প্রমাণ করা যায়। এখানে শুধু পরিচিতি, পূরক ও বিভাজন সূত্র লাগবে।", "What you checked with values can also be proved with laws. Only the identity, complement and distributive laws are needed."] },
    { t: 'p', x: ['**৪.** অপরিবর্তনীয় সূত্র (Idempotent): §A+A = A§', '**4.** Idempotent law (অপরিবর্তনীয়): §A+A = A§'] },
    { t: 'prf', x: [['A+A'], ['(A+A).1', ['পরিচিতি', 'identity']], ["(A+A).(A+A')", s("§A+A' = 1§")], ["A+A.A'", ['বিভাজন', 'distributive']], ['A+0', s("§A.A' = 0§")], ['A', ['পরিচিতি', 'identity']]] },
    { t: 'p', x: ['**৫.** অপরিবর্তনীয় সূত্র, গুণের রূপ: §A.A = A§', '**5.** Idempotent law, product form: §A.A = A§'] },
    { t: 'prf', x: [['A.A'], ["A.A+A.A'", ['0 যোগ করে', 'add 0']], ["A.(A+A')", ['বিভাজন', 'distributive']], ['A.1', s("§A+A' = 1§")], ['A', ['পরিচিতি', 'identity']]] },
    { t: 'exam', x: ['গুণের রূপের প্রমাণ যোগের রূপের দ্বৈত। $+$ ও $.$ বদলাও, 0 ও 1 বদলাও, প্রতিটি ধাপ মিলে যাবে।', 'The product-form proof is the dual of the sum-form proof. Swap $+$ with $.$ and 0 with 1, and every step matches.'] },
  ] },
  { id: '5-4c', topic: 5, blocks: [
    { t: 'h', x: ['আরও কিছু প্রমাণ', 'More proofs'] },
    { t: 'p', x: ['**৬.** কর্তৃত্ব সূত্র (Null): §A+1 = 1§', '**6.** Null law (কর্তৃত্ব): §A+1 = 1§'] },
    { t: 'prf', x: [['A+1'], ["(A+1).(A+A')", ['1 দিয়ে গুণ', 'multiply by 1']], ["A+1.A'", ['বিভাজন', 'distributive']], ["A+A'", ['পরিচিতি', 'identity']], ['1', ['পূরক', 'complement']]] },
    { t: 'p', x: ['**৭.** কর্তৃত্ব সূত্র, গুণের রূপ: §A.0 = 0§', '**7.** Null law, product form: §A.0 = 0§'] },
    { t: 'prf', x: [['A.0'], ["A.0+A.A'", ['0 যোগ করে', 'add 0']], ["A.(0+A')", ['বিভাজন', 'distributive']], ["A.A'", ['পরিচিতি', 'identity']], ['0', ['পূরক', 'complement']]] },
    { t: 'p', x: ['**৮.** সহায়ক সূত্র, গুণের রূপ: §A.(A+B) = A§', '**8.** Absorption, product form: §A.(A+B) = A§'] },
    { t: 'prf', x: [['A.(A+B)'], ['A.A+A.B', ['বিভাজন', 'distributive']], ['A+A.B', s('§A.A = A§')], ['A', s('§A+A.B = A§')]] },
  ] },
  { id: '5-4d', topic: 5, blocks: [
    { t: 'h', x: ['সহায়ক ও মিশ্র সূত্রের প্রমাণ', 'Absorption and combined proofs'] },
    { t: 'p', x: ["**৯.** §A.(A'+B) = A.B§", "**9.** §A.(A'+B) = A.B§"] },
    { t: 'prf', x: [["A.(A'+B)"], ["A.A'+A.B", ['বিভাজন', 'distributive']], ['0+A.B', s("§A.A' = 0§")], ['A.B', ['পরিচিতি', 'identity']]] },
    { t: 'p', x: ["**১০.** §(A+B).(A+B') = A§", "**10.** §(A+B).(A+B') = A§"] },
    { t: 'prf', x: [["(A+B).(A+B')"], ["A+B.B'", ['বিভাজন, দ্বিতীয় রূপ', 'distributive, second form']], ['A+0', s("§B.B' = 0§")], ['A', ['পরিচিতি', 'identity']]] },
    { t: 'p', x: ["**১১.** বাড়তি পদ বাদ: §A.B+A'.C+B.C = A.B+A'.C§", "**11.** Dropping a redundant term: §A.B+A'.C+B.C = A.B+A'.C§"] },
    { t: 'prf', x: [["A.B+A'.C+B.C"], ["A.B+A'.C+B.C.(A+A')", ['1 দিয়ে গুণ', 'multiply by 1']], ["A.B+A'.C+A.B.C+A'.B.C", ['বিভাজন', 'distributive']], ["A.B.(1+C)+A'.C.(1+B)", ['সাধারণ অংশ', 'common parts']], ["A.B+A'.C", ['কর্তৃত্ব, পরিচিতি', 'null, identity']]] },
  ] },
  { id: '5-5', topic: 5, blocks: [
    { t: 'h', x: ['সারণি দিয়ে প্রমাণ', 'Proof by table'] },
    { t: 'p', x: ['দুই চলকের বিন্যাস চারটি। চারটিতেই দুই পক্ষ মিললে উপপাদ্য প্রমাণিত। কলামগুলো বাম থেকে ডানে পূরণ করো।', 'Two variables have four combinations. If both sides agree in all four, the theorem is proved. Fill the columns from left to right.'] },
    { t: 'w', w: 'pf-a', cap: ['একটি সূত্র বেছে নাও, তারপর কলাম পূরণ করো', 'Choose a theorem, then fill in the columns'] },
    { t: 'exam', x: ['সূত্র দিয়ে ও সারণি দিয়ে, দুইভাবেই অনুশীলন করো। প্রশ্নে "সত্যক সারণির সাহায্যে" বলা থাকলে সূত্র দিয়ে প্রমাণ চলবে না।', 'Practise both ways. If a question says "using a truth table", a proof by laws will not do.'] },
  ] },
  { id: '5-5b', topic: 5, blocks: [
    { t: 'h', x: ['তিন চলকের উপপাদ্য, সারণি দিয়ে', 'Three-variable theorems by table'] },
    { t: 'w', w: 'pf-a3', cap: ['আট সারির প্রতিটিতে দুই পক্ষ মিলিয়ে দেখো', 'Compare both sides in all eight rows'] },
  ] },
  { id: '5-6', topic: 5, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['উপপাদ্য হলো প্রমাণিত সমতা। প্রায় প্রতিটির একটি যোগের ও একটি গুণের রূপ আছে। প্রমাণ করা যায় মান বসিয়ে, সূত্র দিয়ে বা সারণি দিয়ে।', 'A theorem is a proved equality. Almost every one has a sum form and a product form. You can prove it by values, by laws or by a table.'] },
    { t: 'mcq', x: [
      { q: ['§A+1 = 1§ কোন সূত্র?', 'Which law is §A+1 = 1§?'], o: [['পরিচিতি', 'Identity'], ['কর্তৃত্ব', 'Null'], ['পূরক', 'Complement'], ['অপরিবর্তনীয়', 'Idempotent']], a: 1, w: ['যোগে 1 একাই ফল ঠিক করে দেয়, তাই কর্তৃত্ব সূত্র। পরিচিতি হলো §A+0 = A§, পূরক §A+A\' = 1§, অপরিবর্তনীয় §A+A = A§।', 'A 1 in a sum decides the result by itself: the null law. Identity is §A+0 = A§, complement §A+A\' = 1§, idempotent §A+A = A§.'] },
      { q: ["$A.(A'+B)$ এর সরল রূপ কোনটি?", "What does $A.(A'+B)$ simplify to?"], o: [s('$A$'), s('$B$'), s('$A.B$'), s('$A+B$')], a: 2, w: ["§A.(A'+B) = A.A'+A.B§, আর §A.A' = 0§। বাকি থাকে $A.B$।", "§A.(A'+B) = A.A'+A.B§ and §A.A' = 0§, which leaves $A.B$."] },
      { q: ['কোনটি সাধারণ বীজগণিতে সত্য **নয়**, কিন্তু বুলিয়ানে সত্য?', 'Which is true in Boolean algebra but **not** in ordinary algebra?'], o: [s('$A+B = B+A$'), s('$A.(B+C) = A.B+A.C$'), s('$A+B.C = (A+B).(A+C)$'), s('$A+0 = A$')], a: 2, w: ['সাধারণ সংখ্যায় A=1, B=2, C=3 বসালে বামে 7, ডানে 12। বাকি তিনটি দুই বীজগণিতেই সত্য।', 'With ordinary numbers A=1, B=2, C=3 the left is 7 and the right is 12. The other three hold in both algebras.'] },
    ] },
  ] },
  { id: '5-7', topic: 5, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['§A+A = A§ হয়, 2A নয় কেন?', 'Why is §A+A = A§ and not 2A?'], a: ['এখানে + মানে "অথবা"। "A অথবা A" আসলে একই কথা, A। মান বসালে §0+0 = 0§ ও §1+1 = 1§, দুবারই $A$ এর সমান।', 'Here + means "or". "A or A" says the same thing as A. By values, §0+0 = 0§ and §1+1 = 1§, equal to $A$ both times.'] },
      { q: ['পরিচিতি ও কর্তৃত্ব সূত্রের পার্থক্য কী?', 'How do the identity and null laws differ?'], a: ['পরিচিতি সূত্রে ধ্রুবকটি কিছু বদলায় না: §A+0 = A§, §A.1 = A§। কর্তৃত্ব সূত্রে ধ্রুবকটিই ফল হয়ে যায়: §A+1 = 1§, §A.0 = 0§।', 'In the identity law the constant changes nothing: §A+0 = A§, §A.1 = A§. In the null law the constant becomes the result: §A+1 = 1§, §A.0 = 0§.'] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ["শিক্ষক বোর্ডে লিখলেন: (i) $A + A'.B$ এবং (ii) $(A+B).(A+C)$।", "The teacher writes on the board: (i) $A + A'.B$ and (ii) $(A+B).(A+C)$."], parts: [
      { q: ['ক. বুলিয়ান উপপাদ্য কী?', 'a. What is a Boolean theorem?'], a: ['স্বতঃসিদ্ধ থেকে প্রমাণ করা যে সমীকরণ চলকের সব মানে সত্য, তাকে বুলিয়ান উপপাদ্য বলে।', 'An equation, proved from the postulates, that is true for every value of its variables.'] },
      { q: ['খ. "স্বতঃসিদ্ধ ও উপপাদ্য এক নয়", ব্যাখ্যা করো।', 'b. "A postulate is not a theorem." Explain.'], a: ['স্বতঃসিদ্ধ প্রমাণ ছাড়া মেনে নেওয়া হয়, যেমন §1+1 = 1§। উপপাদ্য সেগুলো ব্যবহার করে প্রমাণ করতে হয়, যেমন §A+1 = 1§।', 'A postulate is accepted without proof, such as §1+1 = 1§. A theorem has to be proved from the postulates, such as §A+1 = 1§.'] },
      { q: ['গ. (i) নং রাশিটি সূত্র দিয়ে সরল করো।', 'c. Simplify expression (i) using laws.'], a: ["§A+A'.B = (A+A').(A+B)§, আর §(A+A').(A+B) = 1.(A+B)§। তাই ফল $A+B$।", "§A+A'.B = (A+A').(A+B)§ and §(A+A').(A+B) = 1.(A+B)§. So the result is $A+B$."] },
      { q: ['ঘ. (ii) নং রাশি বাস্তবায়নে সরল রূপটি কেন ভালো? বিশ্লেষণ করো।', 'd. Why is the simplified form of (ii) better to build? Analyse.'], a: ['মূল রূপে দুটি OR ও একটি AND, মোট তিনটি গেট। §(A+B).(A+C) = A+B.C§ রূপে একটি AND ও একটি OR, মোট দুটি। গেট কমলে খরচ, বিদ্যুৎ ও সময় কমে, অথচ আট বিন্যাসেই আউটপুট একই।', 'The original needs two ORs and one AND, three gates. As §(A+B).(A+C) = A+B.C§ it needs one AND and one OR, two gates. Fewer gates cost less, use less power and work faster, while the output stays the same in all eight cases.'] },
    ] } },
  ] },

  // ───── বিষয় ৬
  { id: '6-1', topic: 6, open: true, blocks: [
    { t: 'p', x: ['উপপাদ্য হাতে আছে, এবার কাজে লাগানোর পালা। সরলীকরণ মানে মান না বদলে রাশিকে ছোট করা।', 'You have the theorems; now put them to work. To simplify is to shorten an expression without changing its value.'] },
    { t: 'def', x: ['বুলিয়ান উপপাদ্য প্রয়োগ করে কোনো রাশিকে কম পদ ও কম চলকের সমতুল্য রাশিতে প্রকাশ করাকে **সরলীকরণ (Simplification)** বলে।', '**Simplification (সরলীকরণ)** means using Boolean theorems to rewrite an expression as an equivalent one with fewer terms and variables.'] },
    { t: 'h', x: ['কোন সূত্র কখন', 'Which law, and when'] },
    { t: 'ol', x: [
      ['লম্বা দাগ থাকলে আগে ডি-মরগ্যানের সূত্রে ভাঙো (বিষয় ৮)।', 'If there is a long bar, break it with De Morgan first (topic 8).'],
      ['সহজ মিলগুলো খোঁজো: একই পদ দুবার, পদ ও তার পূরক, 0 বা 1।', 'Look for easy matches: a repeated term, a term with its complement, a 0 or a 1.'],
      ['একটি পদ অন্যটির ভেতরে থাকলে সহায়ক সূত্র: §A+A.B = A§।', 'If one term sits inside another, use absorption: §A+A.B = A§.'],
      ["দুই পদে সাধারণ অংশ থাকলে বাইরে নাও। ভেতরে $B+B'$ পেলে তা 1।", "If two terms share a part, take it out. If $B+B'$ is left inside, it is 1."],
      ['কিছুই না মিললে বন্ধনী খুলে গুণ করো, তারপর ২ থেকে আবার।', 'If nothing matches, multiply out the brackets and go back to step 2.'],
    ] },
    { t: 'h', x: ['উদাহরণ ১', 'Example 1'] },
    { t: 'prf', x: [['A.A+A.B'], ['A+A.B', s('§A.A = A§')], ['A.(1+B)', ['A সাধারণ', 'A is common']], ['A.1', s('§1+B = 1§')], ['A', s('§A.1 = A§')]] },
  ] },
  { id: '6-2', topic: 6, blocks: [
    { t: 'h', x: ['সরলীকরণ ল্যাব', 'Simplification lab'] },
    { t: 'p', x: ['একটি রাশি বেছে নাও বা নিজে লেখো। পরের ধাপ চাপার আগে ভাবো, কোন সূত্রটি লাগবে।', 'Choose an expression or type your own. Before pressing for the next step, guess which law comes next.'] },
    { t: 'w', w: 'simp', cap: ['প্রতি ধাপে একটি সূত্র, আর কোন অংশ কী হলো', 'One law per step, showing which part became what'] },
  ] },
  { id: '6-3', topic: 6, blocks: [
    { t: 'h', x: ['উদাহরণ ২', 'Example 2'] },
    { t: 'prf', x: [["A'.B+A'.B'+A.B"], ["A'.(B+B')+A.B", ["$A'$ সাধারণ", "$A'$ is common"]], ["A'.1+A.B", s("§B+B' = 1§")], ["A'+A.B", ['পরিচিতি', 'identity']], ["A'+B", ['সহায়ক, দ্বিতীয় রূপ', 'absorption, second form']]] },
    { t: 'h', x: ['উদাহরণ ৩', 'Example 3'] },
    { t: 'prf', x: [["A.B.C+A'.B.C+A.B'.C+A'.B'.C"], ["B.C.(A+A')+B'.C.(A+A')", ['জোড়ায় জোড়ায় সাধারণ', 'group in pairs']], ["B.C+B'.C", s("§A+A' = 1§")], ["C.(B+B')", ['C সাধারণ', 'C is common']], ['C', s("§B+B' = 1§")]] },
    { t: 'h', x: ['উদাহরণ ৪', 'Example 4'] },
    { t: 'prf', x: [["A.B.C'+A.B'.C'+A.B"], ["A.C'.(B+B')+A.B", ["$A.C'$ সাধারণ", "$A.C'$ is common"]], ["A.C'+A.B", s("§B+B' = 1§")]] },
    { t: 'exam', x: ['প্রতিটি ধাপের পাশে সূত্রটি লিখবে। ধাপ ঠিক থাকলে শেষ উত্তরে ভুল হলেও আংশিক নম্বর পাওয়ার সুযোগ থাকে।', 'Write the law beside each step. If the steps are right, you can still earn part marks even when the final answer slips.'] },
  ] },
  { id: '6-4', topic: 6, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['মান ঠিক রেখে রাশি ছোট করাই সরলীকরণ। আগে সহজ মিল, তারপর সাধারণ অংশ, শেষে গুণ করে খোলা।', 'Simplifying shortens an expression and keeps its value. Easy matches first, then common parts, then multiplying out.'] },
    { t: 'mcq', x: [
      { q: ["$A.B + A.B'$ এর সরল রূপ কোনটি?", "What does $A.B + A.B'$ simplify to?"], o: [s('$A$'), s('$B$'), s('1'), s('$A.B$')], a: 0, w: ["§A.B+A.B' = A.(B+B')§, আর §B+B' = 1§, তাই $A$।", "§A.B+A.B' = A.(B+B')§ and §B+B' = 1§, which leaves $A$."] },
      { q: ["$(A+B).(A+B')$ এর সরল রূপ কোনটি?", "What does $(A+B).(A+B')$ simplify to?"], o: [s('0'), s('$A+B$'), s('$A$'), s('1')], a: 2, w: ["§(A+B).(A+B') = A+B.B'§, আর §B.B' = 0§, তাই $A$।", "§(A+B).(A+B') = A+B.B'§ and §B.B' = 0§, which leaves $A$."] },
      { q: ['$A+B+1$ এর মান কত?', 'What is $A+B+1$?'], o: [s('$A+B$'), s('0'), s('$A$'), s('1')], a: 3, w: ['যোগে একটি 1 থাকলেই ফল 1, $A$ ও $B$ যা-ই হোক।', 'One 1 in a sum makes the result 1, whatever $A$ and $B$ are.'] },
    ] },
    { t: 'h', x: ['সমস্যা সমাধান', 'Problem solving'] },
    { t: 'qa', x: [
      { q: ["সরল করো: $A.B + A'.C + B.C$", "Simplify $A.B + A'.C + B.C$"], a: ["$B.C$ বাড়তি। §B.C = A.B.C+A'.B.C§। প্রথম ভাগ $A.B$ তে, দ্বিতীয় ভাগ $A'.C$ তে মিলিয়ে যায়। উত্তর $A.B+A'.C$।", "$B.C$ is redundant. §B.C = A.B.C+A'.B.C§. The first part is absorbed by $A.B$ and the second by $A'.C$. The answer is $A.B+A'.C$."] },
      { q: ["সরল করো: $X.Y + X'.Y + X'.Y'$", "Simplify $X.Y + X'.Y + X'.Y'$"], a: ["§X.Y+X'.Y = Y§। তারপর §Y+X'.Y' = Y+X'§। উত্তর $X'+Y$।", "§X.Y+X'.Y = Y§. Then §Y+X'.Y' = Y+X'§. The answer is $X'+Y$."] },
    ] },
  ] },

  // ───── বিষয় ৭
  { id: '7-1', topic: 7, open: true, blocks: [
    { t: 'p', x: ['উপপাদ্যের সারণিতে লক্ষ করেছ কি, যোগের রূপ আর গুণের রূপ সব সময় জোড়ায় আসে? এটি কাকতালীয় নয়, একটি নীতির ফল।', 'Did you notice that the sum form and product form of each theorem come in pairs? That is no accident. It follows from a principle.'] },
    { t: 'def', x: ['কোনো সত্য বুলিয়ান সমীকরণে AND ও OR পরস্পর বদলে এবং 0 ও 1 পরস্পর বদলে যে নতুন সমীকরণ পাওয়া যায়, সেটিও সত্য। একে **দ্বৈত নীতি (Principle of Duality)** বলে।', 'In any true Boolean equation, interchange AND with OR and 0 with 1. The new equation is also true. This is the **principle of duality (দ্বৈত নীতি)**.'] },
    { t: 'h', x: ['নিয়ম', 'Rules'] },
    { t: 'ul', x: [['$+$ এর জায়গায় $.$ আর $.$ এর জায়গায় $+$', '$+$ becomes $.$ and $.$ becomes $+$'], ['0 এর জায়গায় 1 আর 1 এর জায়গায় 0', '0 becomes 1 and 1 becomes 0'], ['চলক ও পূরকের দাগ **বদলাবে না**', 'variables and complement bars do **not** change'], ['কাজের ক্রম ঠিক রাখতে দরকারমতো বন্ধনী দাও', 'add brackets where needed to keep the order of operations']] },
    { t: 'tbl', mono: true, head: [['মূল', 'Original'], ['দ্বৈত রূপ', 'Dual']], rows: [[s('§1+1 = 1§'), s('§0.0 = 0§')], [s('§0+1 = 1§'), s('§1.0 = 0§')], [s('§A+0 = A§'), s('§A.1 = A§')], [s("§A+A' = 1§"), s("§A.A' = 0§")], [s('§A+A.B = A§'), s('§A.(A+B) = A§')], [s('§A.(B+C) = A.B+A.C§'), s('§A+B.C = (A+B).(A+C)§')]] },
  ] },
  { id: '7-2', topic: 7, blocks: [
    { t: 'h', x: ['দ্বৈত রূপ বানিয়ে দেখো', 'Make a dual yourself'] },
    { t: 'w', w: 'dual', cap: ['আগে খাতায় লেখো, তারপর মিলিয়ে দেখো', 'Write it on paper first, then compare'] },
    { t: 'h', x: ['উদাহরণ', 'Worked example'] },
    { t: 'p', x: ["$A.(B+0) = A.B$ এর দ্বৈত রূপ বের করো।", 'Find the dual of $A.(B+0) = A.B$.'] },
    { t: 'ol', x: [['বাইরের $.$ হবে $+$ এবং ভেতরের $+$ হবে $.$ আর 0 হবে 1: $A+(B.1)$', 'The outer $.$ becomes $+$, the inner $+$ becomes $.$, and 0 becomes 1: $A+(B.1)$'], ['ডান পক্ষ: $A.B$ হবে $A+B$', 'Right side: $A.B$ becomes $A+B$'], ['ফল: §A+B.1 = A+B§', 'Result: §A+B.1 = A+B§']] },
    { t: 'exam', x: ["দ্বৈত রূপ আর মূল রাশি **সমান নয়**। $A+B$ এর দ্বৈত $A.B$, কিন্তু দুটির মান এক নয়। নীতিটি বলে, একটি **সমীকরণ** সত্য হলে তার দ্বৈত সমীকরণও সত্য।", 'The dual is **not equal** to the original expression. The dual of $A+B$ is $A.B$, yet their values differ. The principle says that if an **equation** is true, its dual equation is also true.'] },
  ] },
  { id: '7-3', topic: 7, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['দ্বৈত রূপ: $+$ ও $.$ বদল, 0 ও 1 বদল, চলক অপরিবর্তিত। একটি উপপাদ্য প্রমাণ করলে তার দ্বৈতটিও প্রমাণ হয়ে যায়।', 'For a dual, swap $+$ with $.$ and 0 with 1, and leave variables alone. Proving a theorem also proves its dual.'] },
    { t: 'mcq', x: [
      { q: ['§A+1 = 1§ এর দ্বৈত রূপ কোনটি?', 'What is the dual of §A+1 = 1§?'], o: [s('$A.1 = A$'), s('$A.0 = 0$'), s("$A'.0 = 0$"), s('$A+0 = A$')], a: 1, w: ["$+$ হবে $.$, আর দুটি 1 ই হবে 0, তাই §A.0 = 0§। $A$ এর উপর দাগ বসবে না।", '$+$ becomes $.$ and both 1s become 0, giving §A.0 = 0§. No bar goes on $A$.'] },
      { q: ["$A'+B$ এর দ্বৈত রূপ কোনটি?", "What is the dual of $A'+B$?"], o: [s("$A.B'$"), s("$A'.B$"), s('$A.B$'), s("$A+B'$")], a: 1, w: ["শুধু $+$ বদলে $.$ হয়। দাগ যেখানে ছিল সেখানেই থাকে, তাই $A'.B$। $A.B'$ হলো পূরক, দ্বৈত নয়।", "Only $+$ changes to $.$ and the bar stays where it was, so $A'.B$. $A.B'$ is the complement, not the dual."] },
    ] },
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['দ্বৈত নীতির সুবিধা কী?', 'What is the use of the duality principle?'], a: ['অর্ধেক সূত্র মনে রাখলেই চলে, বাকি অর্ধেক বদলে পাওয়া যায়। একটি প্রমাণ করলে অপরটি আলাদা করে প্রমাণ করতে হয় না।', 'You need to remember only half of the theorems and can derive the rest. Once one is proved, its dual needs no separate proof.'] },
      { q: ['§A.(A+B) = A§ এর দ্বৈত রূপ লেখো ও যাচাই করো।', 'Write the dual of §A.(A+B) = A§ and check it.'], a: ['দ্বৈত রূপ §A+A.B = A§। $A = 0$ হলে $0+0.B = 0$, আর $A = 1$ হলে $1+1.B = 1$। দুবারই $A$ এর সমান।', 'The dual is §A+A.B = A§. For $A = 0$, $0+0.B = 0$; for $A = 1$, $1+1.B = 1$. Both equal $A$.'] },
      { q: ['একটি রাশির দ্বৈত রূপ ও পূরকের পার্থক্য কী?', 'How does the dual of an expression differ from its complement?'], a: ["পূরকে প্রতিটি চলকেরও পূরক নিতে হয়। $A+B$ এর দ্বৈত $A.B$, কিন্তু পূরক §(A+B)' = A'.B'§।", "For a complement, each variable is complemented as well. The dual of $A+B$ is $A.B$, but its complement is §(A+B)' = A'.B'§."] },
    ] },
  ] },
]
