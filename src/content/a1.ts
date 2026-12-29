import { s, type Page } from './types'

export const A1: Page[] = [
  { id: 'how', title: ['বইটি যেভাবে পড়বে', 'How to use this book'], open: true, blocks: [
    { t: 'p', x: ['এই বইয়ের চিত্রগুলো শুধু দেখার জন্য নয়। সুইচ টিপে, স্লাইডার টেনে আর রাশি লিখে নিজে ফল যাচাই করো।', 'The figures in this book are not only for looking at. Flip the switches, drag the sliders and type expressions to check results yourself.'] },
    { t: 'ul', x: [
      ['**পৃষ্ঠা উল্টাতে** নিচের বাটন বা কিবোর্ডের ← → ব্যবহার করো। মাউসে পৃষ্ঠার বাইরের কিনারা ধরে টানো, মোবাইলে আঙুল দিয়ে সোয়াইপ করো।', '**To turn a page**, use the buttons below or the ← → keys. With a mouse, drag the outer edge of the page. On a phone, swipe.'],
      ['**ভাষা বদলাতে** উপরের বাংলা / English বাটন চাপো। তুমি যে পৃষ্ঠায় আছ সেখানেই থাকবে।', '**To change language**, press বাংলা / English at the top. You stay on the same page.'],
      ['**পরীক্ষাগার** বাটনে সব সিমুলেটর এক জায়গায় পাবে।', '**The Laboratory** button gathers every simulator in one place.'],
    ] },
    { t: 'h', x: ['সংকেতের রং', 'Signal colours'] },
    { t: 'p', x: ['পুরো বইয়ে তারের রং দেখে সংকেত চেনা যাবে। সোনালি তারে মান 1, আর ধূসর তারে মান 0। নিচে A বদলে দেখো।', 'Throughout the book the colour of a wire tells you its signal. A golden wire carries 1 and a grey wire carries 0. Change A below and watch.'] },
    { t: 'w', w: 'gate-NOT', cap: ['সুইচ টিপলে সংকেত তার বেয়ে এগোয়', 'Flip the switch and the signal travels along the wire'] },
  ] },
  { id: 'intro', title: ['অধ্যায় পরিচিতি', 'Chapter introduction'], open: true, blocks: [
    { t: 'p', x: ['মোবাইল, ক্যালকুলেটর, কম্পিউটার, ডিজিটাল ঘড়ি: এদের সবার ভেতরে কাজ চলে মাত্র দুটি অঙ্ক দিয়ে, 0 আর 1। প্রথম অংশে তোমরা বাইনারি সংখ্যা শিখেছ। এই অংশে দেখবে সেই 0 আর 1 দিয়ে যন্ত্র কীভাবে সিদ্ধান্ত নেয়, যোগ করে এবং মনে রাখে।', 'Phones, calculators, computers and digital clocks all work inside with just two digits, 0 and 1. In the first part you learned binary numbers. In this part you will see how a machine uses those digits to decide, to add and to remember.'] },
    { t: 'p', x: ['যন্ত্রের ভেতরে 0 আর 1 আসলে দুটি **ভোল্টেজ সীমা**। 0 থেকে 0.8 ভোল্টকে ধরা হয় 0, আর 2 থেকে 5 ভোল্টকে ধরা হয় 1।', 'Inside a device, 0 and 1 are really two **voltage ranges**. A voltage from 0 to 0.8 V counts as 0, and one from 2 to 5 V counts as 1.'] },
    { t: 'w', w: 'volt', cap: ['স্লাইডার টেনে দেখো কোন ভোল্টেজে সার্কিট কী পড়ে', 'Drag the slider to see what the circuit reads'] },
    { t: 'h', x: ['এই অংশের পথ', 'The road ahead'] },
    { t: 'p', x: ['প্রথমে শিখবে 0 ও 1 এর বীজগণিত। তারপর সেই নিয়ম দিয়ে তৈরি লজিক গেট, গেট জুড়ে বর্তনী, আর বর্তনী দিয়ে অ্যাডার, রেজিস্টার ও কাউন্টার।', 'First comes the algebra of 0 and 1. Then logic gates built on those rules, circuits built from gates, and finally adders, registers and counters built from circuits.'] },
  ] },

  // ───── বিষয় ১
  { id: '1-1', topic: 1, open: true, blocks: [
    { t: 'p', x: ['ধরো তুমি বললে, "বৃষ্টি হচ্ছে।" কথাটি হয় সত্য, নয় মিথ্যা, মাঝামাঝি কিছু নেই। এমন সত্য-মিথ্যার যুক্তিকে গণিতের নিয়মে হিসাব করার পদ্ধতিই বুলিয়ান বীজগণিত।', 'Suppose you say, "It is raining." The statement is either true or false, with nothing in between. Boolean algebra is the method of calculating with such true-or-false logic by the rules of mathematics.'] },
    { t: 'def', x: ['যে বীজগণিতে চলকের মান কেবল সত্য (1) অথবা মিথ্যা (0) হতে পারে এবং সেই মানগুলোর উপর যুক্তিমূলক কাজ করা হয়, তাকে **বুলিয়ান বীজগণিত (Boolean Algebra)** বলে।', '**Boolean algebra (বুলিয়ান বীজগণিত)** is the algebra in which a variable can only be true (1) or false (0), and logical operations are carried out on those values.'] },
    { t: 'h', x: ['কোথা থেকে এলো', 'Where it came from'] },
    { t: 'tbl', head: [['সাল', 'Year'], ['ঘটনা', 'Event']], rows: [
      [['১৮৪৭', '1847'], ['ইংরেজ গণিতবিদ জর্জ বুল (George Boole) "The Mathematical Analysis of Logic" বইয়ে প্রথম আলোচনা করেন', 'The English mathematician George Boole first discusses it in "The Mathematical Analysis of Logic"']],
      [['১৮৫৪', '1854'], ['"An Investigation of the Laws of Thought" বইয়ে বিস্তারিত ব্যাখ্যা দেন', 'He explains it in detail in "An Investigation of the Laws of Thought"']],
      [['১৯৩৭', '1937'], ['ক্লদ শ্যানন (Claude Shannon) দেখান, সুইচের বর্তনী বুলিয়ান বীজগণিত মেনে চলে', 'Claude Shannon shows that switching circuits obey Boolean algebra']],
    ] },
    { t: 'h', x: ['কেন প্রয়োজন', 'Why we need it'] },
    { t: 'p', x: ['কম্পিউটারের সার্কিটেও অবস্থা দুটি, অন আর অফ। তাই সার্কিটের আচরণ বুলিয়ান সমীকরণে লেখা যায়। সমীকরণ ছোট করতে পারলে সার্কিটও ছোট, সস্তা ও দ্রুত হয়।', 'A computer circuit also has two states, on and off, so its behaviour can be written as a Boolean equation. If we can shorten the equation, the circuit becomes smaller, cheaper and faster.'] },
  ] },
  { id: '1-2', topic: 1, blocks: [
    { t: 'h', x: ['কোন কথার বুলিয়ান মান আছে', 'Which statements have a Boolean value'] },
    { t: 'p', x: ['যে বাক্যকে নিশ্চিতভাবে সত্য অথবা মিথ্যা বলা যায়, কেবল তারই বুলিয়ান মান আছে। প্রশ্ন, আদেশ বা ইচ্ছার নেই।', 'Only a statement that is definitely true or definitely false has a Boolean value. Questions, commands and wishes do not.'] },
    { t: 'w', w: 'tf', cap: ['বাক্যগুলোর মান ঠিক করো', 'Decide the value of each statement'] },
    { t: 'h', x: ['উদাহরণ: পরীক্ষার হলে ঢোকা', 'Worked example: entering the exam hall'] },
    { t: 'p', x: ['হলে ঢুকতে প্রবেশপত্র **এবং** কলম দুটিই লাগবে। ধরো,', 'To enter the hall you need your admit card **and** a pen. Let'] },
    { t: 'ol', x: [
      ['$A$ = প্রবেশপত্র আছে, $B$ = কলম আছে, $Y$ = ঢুকতে পারবে।', '$A$ = you have the admit card, $B$ = you have a pen, $Y$ = you may enter.'],
      ['দুটিই দরকার, তাই "এবং" সম্পর্ক: $Y = A.B$', 'Both are needed, so the link is "and": $Y = A.B$'],
      ['প্রবেশপত্র আছে, কলম নেই: $A = 1$, $B = 0$। তাহলে $1.0 = 0$, ঢুকতে পারবে না।', 'You have the card but no pen: $A = 1$, $B = 0$. Then $1.0 = 0$, so you may not enter.'],
      ['দুটিই আছে: $1.1 = 1$, ঢুকতে পারবে।', 'You have both: $1.1 = 1$, so you may enter.'],
    ] },
  ] },
  { id: '1-3', topic: 1, blocks: [
    { t: 'h', x: ['সাধারণ বীজগণিতের সঙ্গে পার্থক্য', 'How it differs from ordinary algebra'] },
    { t: 'tbl', head: [['বিষয়', 'Point'], ['সাধারণ বীজগণিত', 'Ordinary algebra'], ['বুলিয়ান বীজগণিত', 'Boolean algebra']], rows: [
      [['চলকের মান', 'Values'], ['যেকোনো সংখ্যা', 'any number'], ['শুধু 0 অথবা 1', 'only 0 or 1']],
      [['মূল কাজ', 'Operations'], ['যোগ, বিয়োগ, গুণ, ভাগ', 'add, subtract, multiply, divide'], ['OR, AND, NOT', 'OR, AND, NOT']],
      [['ভগ্নাংশ, ঋণাত্মক', 'Fractions, negatives'], ['আছে', 'yes'], ['নেই', 'no']],
      [['A + A', 'A + A'], ['2A', '2A'], ['A', 'A']],
    ] },
    { t: 'w', w: 'cmp', cap: ['A ও B দুটিই 1 করে যোগের ফল মিলিয়ে দেখো', 'Set both A and B to 1 and compare the sums'] },
    { t: 'exam', x: ['জনকের নাম, 1847 ও 1854 সাল, আর §1+1 = 1§ এর ব্যাখ্যা প্রায়ই জিজ্ঞেস করা হয়। মনে রেখো, এখানে + মানে "অথবা", সাধারণ যোগ নয়।', 'Expect questions on the founder, the years 1847 and 1854, and why §1+1 = 1§. Remember that + here means "or", not ordinary addition.'] },
  ] },
  { id: '1-4', topic: 1, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['বুলিয়ান বীজগণিত সত্য (1) ও মিথ্যা (0) এর বীজগণিত। জর্জ বুল এর প্রবর্তক। এর সমীকরণ দিয়ে ডিজিটাল সার্কিটের আচরণ লেখা ও ছোট করা যায়।', 'Boolean algebra is the algebra of true (1) and false (0). George Boole introduced it. Its equations describe digital circuits and help make them smaller.'] },
    { t: 'mcq', x: [
      { q: ['বুলিয়ান বীজগণিতের প্রবর্তক কে?', 'Who introduced Boolean algebra?'], o: [['জর্জ বুল', 'George Boole'], ['ক্লদ শ্যানন', 'Claude Shannon'], ['অগাস্টাস ডি-মরগ্যান', 'Augustus De Morgan'], ['চার্লস ব্যাবেজ', 'Charles Babbage']], a: 0, w: ['জর্জ বুল ১৮৪৭ সালে এটি উপস্থাপন করেন। শ্যানন পরে একে সুইচিং বর্তনীতে প্রয়োগ করেন, আর ডি-মরগ্যান দিয়েছেন পূরকের দুটি সূত্র।', 'George Boole presented it in 1847. Shannon later applied it to switching circuits, and De Morgan gave the two laws of complements.'] },
      { q: ['বুলিয়ান বীজগণিতে একটি চলকের মান কয়টি হতে পারে?', 'How many values can a Boolean variable take?'], o: [['১টি', '1'], ['২টি', '2'], ['১০টি', '10'], ['অসীম', 'infinitely many']], a: 1, w: ['মান কেবল দুটি, 0 ও 1। দশটি অঙ্ক থাকে দশমিক পদ্ধতিতে।', 'Only two, 0 and 1. Ten digits belong to the decimal system.'] },
      { q: ['কোনটির বুলিয়ান মান আছে?', 'Which one has a Boolean value?'], o: [['তুমি কেমন আছ?', 'How are you?'], ['বই খোলো।', 'Open the book.'], ['5 সংখ্যাটি 3 এর চেয়ে বড়।', '5 is greater than 3.'], ['আহা, যদি পারতাম!', 'If only I could!']], a: 2, w: ['"5 সংখ্যাটি 3 এর চেয়ে বড়" কথাটি যাচাই করা যায় এবং তা সত্য, তাই মান 1। বাকিগুলো প্রশ্ন, আদেশ ও আক্ষেপ।', '"5 is greater than 3" can be checked and is true, so its value is 1. The others are a question, a command and a wish.'] },
    ] },
  ] },
  { id: '1-5', topic: 1, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['বুলিয়ান বীজগণিত ডিজিটাল সার্কিটের জন্য উপযোগী কেন?', 'Why does Boolean algebra suit digital circuits?'], a: ['সার্কিটের অবস্থা দুটি, অন ও অফ। বুলিয়ান মানও দুটি, 1 ও 0। তাই সার্কিটের প্রতিটি অবস্থা সরাসরি বুলিয়ান মানে লেখা যায়।', 'A circuit has two states, on and off, and Boolean algebra has two values, 1 and 0. So every state of the circuit maps directly to a Boolean value.'] },
      { q: ['§1+1 = 1§ কেন?', 'Why is §1+1 = 1§?'], a: ['বুলিয়ান + চিহ্ন "অথবা" বোঝায়। দুটি শর্তই সত্য হলে "অথবা" যুক্ত কথাটিও সত্য, অর্থাৎ 1। এখানে 1 কোনো পরিমাণ নয়, একটি অবস্থা।', 'The Boolean + means "or". If both conditions are true, the combined statement is true, that is, 1. Here 1 is a state, not a quantity.'] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ['একটি ব্যাংকের ভল্ট খুলতে ব্যবস্থাপক ও ক্যাশিয়ার দুজনের চাবিই একসঙ্গে লাগে। তবে আগুন লাগলে যেকোনো একজনের চাবিতেই জরুরি দরজা খুলে যায়।', 'A bank vault opens only when the manager and the cashier both use their keys together. In a fire, however, either one of the keys opens the emergency door.'], parts: [
      { q: ['ক. বুলিয়ান বীজগণিত কী?', 'a. What is Boolean algebra?'], a: ['যে বীজগণিতে চলকের মান কেবল 0 অথবা 1 এবং তার উপর যুক্তিমূলক কাজ করা হয়, তাই বুলিয়ান বীজগণিত।', 'The algebra in which variables are only 0 or 1 and logical operations are performed on them.'] },
      { q: ['খ. "বুলিয়ান বীজগণিতে 2 এর অস্তিত্ব নেই", ব্যাখ্যা করো।', 'b. "There is no 2 in Boolean algebra." Explain.'], a: ['এখানে মান মানে অবস্থা: সত্য অথবা মিথ্যা। সত্যের চেয়ে বেশি সত্য বলে কিছু নেই, তাই §1+1 = 1§, 2 নয়।', 'A value here is a state: true or false. Nothing can be more true than true, so §1+1 = 1§, not 2.'] },
      { q: ['গ. ভল্ট খোলার শর্তটি বুলিয়ান সমীকরণে লেখো।', 'c. Write the vault condition as a Boolean equation.'], a: ['ব্যবস্থাপকের চাবি $A$, ক্যাশিয়ারের চাবি $B$, ভল্ট খোলা $Y$ ধরলে দুটিই দরকার, তাই $Y = A.B$। কেবল $A = 1$ ও $B = 1$ হলে $Y = 1$।', 'Let $A$ be the manager\'s key, $B$ the cashier\'s key and $Y$ the open vault. Both are needed, so $Y = A.B$. Only $A = 1$ and $B = 1$ give $Y = 1$.'] },
      { q: ['ঘ. জরুরি দরজার শর্ত ভল্টের শর্ত থেকে কীভাবে আলাদা? বিশ্লেষণ করো।', 'd. Analyse how the emergency door condition differs from the vault condition.'], a: ['জরুরি দরজায় যেকোনো একটি চাবি যথেষ্ট, তাই $Y = A+B$। $A = 1$, $B = 0$ হলে ভল্টে $1.0 = 0$ কিন্তু জরুরি দরজায় $1+0 = 1$। প্রথমটি নিরাপত্তা, দ্বিতীয়টি দ্রুত বের হওয়া নিশ্চিত করে।', 'Either key is enough for the emergency door, so $Y = A+B$. With $A = 1$, $B = 0$ the vault gives $1.0 = 0$ but the emergency door gives $1+0 = 1$. The first protects the money, the second lets people out quickly.'] },
    ] } },
  ] },

  // ───── বিষয় ২
  { id: '2-1', topic: 2, open: true, blocks: [
    { t: 'p', x: ['আগের বিষয়ে দেখলে মান মাত্র দুটি। এবার দেখবে সেই দুই মানের উপর কী কী কাজ করা যায় এবং কোন নিয়মগুলো প্রমাণ ছাড়াই মেনে নেওয়া হয়।', 'The last topic showed that there are only two values. Now you will see which operations act on them, and which rules are accepted without proof.'] },
    { t: 'h', x: ['তিনটি মৌলিক কাজ', 'Three basic operations'] },
    { t: 'tbl', head: [['কাজ', 'Operation'], ['অর্থ', 'Meaning'], ['লেখার চিহ্ন', 'Signs'], ['উদাহরণ', 'Example']], rows: [
      [['বুলিয়ান যোগ (OR)', 'Boolean addition (OR)'], ['অথবা', 'or'], s('+ , ∨'), s('$A+B$')],
      [['বুলিয়ান গুণ (AND)', 'Boolean multiplication (AND)'], ['এবং', 'and'], s('. , ∧'), s('$A.B$')],
      [['বুলিয়ান পূরক (NOT)', 'Boolean complement (NOT)'], ['নয়', 'not'], ["উপরে দাগ, ′, ~", 'overbar, ′, ~'], s("$A'$")],
    ] },
    { t: 'def', x: ['বুলিয়ান বীজগণিতে যোগ, গুণ ও পূরকের যে নিয়মগুলো প্রমাণ ছাড়াই সত্য বলে মেনে নেওয়া হয়, সেগুলোকে **বুলিয়ান স্বতঃসিদ্ধ (Boolean Postulates)** বলে।', 'The rules of addition, multiplication and complement that are accepted as true without proof are called the **Boolean postulates (বুলিয়ান স্বতঃসিদ্ধ)**.'] },
    { t: 'tbl', mono: true, head: [['যোগ (OR)', 'Addition (OR)'], ['গুণ (AND)', 'Multiplication (AND)'], ['পূরক (NOT)', 'Complement (NOT)']], rows: [
      [s('§0+0 = 0§'), s('§0.0 = 0§'), s("§0' = 1§")], [s('§0+1 = 1§'), s('§0.1 = 0§'), s("§1' = 0§")], [s('§1+0 = 1§'), s('§1.0 = 0§'), s('')], [s('§1+1 = 1§'), s('§1.1 = 1§'), s('')],
    ] },
  ] },
  { id: '2-2', topic: 2, blocks: [
    { t: 'h', x: ['বুলিয়ান বীজগণিতের বৈশিষ্ট্য', 'Characteristics of Boolean algebra'] },
    { t: 'ul', x: [
      ['শুধু 0 এবং 1, এই দুটি অঙ্ক ব্যবহৃত হয়।', 'Only the two digits 0 and 1 are used.'],
      ['সব হিসাব যোগ, গুণ ও পূরকের মাধ্যমে হয়। বিয়োগ বা ভাগ নেই।', 'All work uses addition, multiplication and complement, never subtraction or division.'],
      ['ভগ্নাংশ, ঋণাত্মক সংখ্যা, বর্গ, লগারিদম নেই। জ্যামিতি বা ত্রিকোণমিতির সূত্রও চলে না।', 'It has no fractions, negatives, squares or logarithms, and no geometry or trigonometry.'],
    ] },
    { t: 'h', x: ['কোন কাজটি আগে', 'Which operation comes first'] },
    { t: 'p', x: ['একটি রাশিতে একাধিক কাজ থাকলে এই ক্রমে এগোতে হয়:', 'Work in this order:'] },
    { t: 'ol', x: [['বন্ধনীর ভেতরের কাজ', 'whatever is inside brackets'], ['পূরক (NOT)', 'complement (NOT)'], ['গুণ (AND)', 'multiplication (AND)'], ['যোগ (OR)', 'addition (OR)']] },
    { t: 'h', x: ['উদাহরণ', 'Worked example'] },
    { t: 'p', x: ["$A = 1$, $B = 0$, $C = 0$ হলে $A.B + C'$ এর মান কত?", "Find $A.B + C'$ when $A = 1$, $B = 0$, $C = 0$."] },
    { t: 'eq', x: ["A.B + C' = 1.0 + 0'", "1.0 + 0' = 1.0 + 1", '1.0 + 1 = 0 + 1', '0 + 1 = 1'] },
    { t: 'p', x: ['আগে পূরক, তারপর গুণ, শেষে যোগ। তিন ধাপেই উত্তর 1।', 'Complement, then product, then sum: the answer is 1.'] },
  ] },
  { id: '2-3', topic: 2, blocks: [
    { t: 'h', x: ['নিজে রাশি লিখে দেখো', 'Try your own expression'] },
    { t: 'w', w: 'eval', cap: ['প্রতি ধাপে একটি করে কাজ দেখানো হয়', 'One operation is carried out at each step'] },
    { t: 'exam', x: ["বন্ধনী ফল বদলে দেয়। $A = 0$, $B = 1$, $C = 1$ হলে $A.B+C = 1$ কিন্তু $A.(B+C) = 0$।", 'Brackets change the result. With $A = 0$, $B = 1$, $C = 1$, $A.B+C = 1$ but $A.(B+C) = 0$.'] },
  ] },
  { id: '2-4', topic: 2, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['মৌলিক কাজ তিনটি: OR, AND, NOT। প্রমাণ ছাড়া মেনে নেওয়া নিয়ম হলো স্বতঃসিদ্ধ। ক্রম: বন্ধনী, NOT, AND, OR।', 'There are three basic operations: OR, AND, NOT. Rules taken without proof are postulates. Order: brackets, NOT, AND, OR.'] },
    { t: 'mcq', x: [
      { q: ['কোনটি বুলিয়ান স্বতঃসিদ্ধ **নয়**?', 'Which is **not** a Boolean postulate?'], o: [s('$1+0 = 1$'), s('$1.1 = 1$'), ['1 + 1 = 0', '1 + 1 = 0'], s("$0' = 1$")], a: 2, w: ['বুলিয়ান যোগে §1+1 = 1§। 1 + 1 = 0 (হাতে 1) হয় বাইনারি যোগে, যা আলাদা বিষয়।', 'In Boolean addition §1+1 = 1§. Getting 0 with carry 1 belongs to binary addition.'] },
      { q: ["$1 + 0.1'$ এর মান কত?", "What is $1 + 0.1'$?"], o: [s('0'), s('1'), s('2'), ['নির্ণয় করা যায় না', 'cannot be found']], a: 1, w: ["আগে পূরক §1' = 0§, তারপর §0.0 = 0§, শেষে §1+0 = 1§।", "Complement first §1' = 0§, then §0.0 = 0§, and finally §1+0 = 1§."] },
      { q: ['বুলিয়ান বীজগণিতে কোন কাজটি নেই?', 'Which operation does Boolean algebra lack?'], o: [['যোগ', 'addition'], ['গুণ', 'multiplication'], ['পূরক', 'complement'], ['ভাগ', 'division']], a: 3, w: ['বুলিয়ান বীজগণিতের তিনটি কাজ যোগ, গুণ ও পূরক। ভাগ বা বিয়োগ নেই।', 'Its three operations are addition, multiplication and complement. There is no division or subtraction.'] },
      { q: ['বন্ধনী না থাকলে $A+B.C$ এ আগে কোনটি করতে হবে?', 'Without brackets, what comes first in $A+B.C$?'], o: [s('$A+B$'), s('$B.C$'), ['বাম দিকেরটি', 'whichever is on the left'], ['যেকোনোটি', 'either one']], a: 1, w: ['গুণ (AND) এর অগ্রাধিকার যোগের (OR) চেয়ে বেশি, তাই আগে $B.C$।', 'Multiplication (AND) ranks above addition (OR), so $B.C$ comes first.'] },
    ] },
  ] },
  { id: '2-5', topic: 2, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['স্বতঃসিদ্ধ ও উপপাদ্যের পার্থক্য কী?', 'How does a postulate differ from a theorem?'], a: ['স্বতঃসিদ্ধ প্রমাণ ছাড়াই মেনে নেওয়া হয়। উপপাদ্য সেই স্বতঃসিদ্ধ থেকে প্রমাণ করা হয়। পঞ্চম বিষয়ে উপপাদ্য শিখবে।', 'A postulate is accepted without proof. A theorem is proved from the postulates. You will meet theorems in topic 5.'] },
      { q: ['বুলিয়ান বীজগণিতে ঋণাত্মক সংখ্যা নেই কেন?', 'Why are there no negative numbers?'], a: ['বুলিয়ান মান পরিমাণ বোঝায় না, অবস্থা বোঝায়। অবস্থা কেবল দুটি, সত্য ও মিথ্যা, তাই ঋণাত্মক মানের কোনো অর্থ নেই।', 'A Boolean value shows a state, not an amount. There are only two states, true and false, so a negative value would mean nothing.'] },
    ] },
    { t: 'h', x: ['সমস্যা সমাধান', 'Problem solving'] },
    { t: 'qa', x: [
      { q: ["$A = 0$, $B = 1$, $C = 1$ হলে $(A+B).C'$ এর মান নির্ণয় করো।", "Find $(A+B).C'$ when $A = 0$, $B = 1$, $C = 1$."], a: ["$(0+1).1'$ থেকে বন্ধনী: §0+1 = 1§। পূরক: §1' = 0§। গুণ: §1.0 = 0§। উত্তর 0।", "From $(0+1).1'$, brackets: §0+1 = 1§. Complement: §1' = 0§. Product: §1.0 = 0§. The answer is 0."] },
      { q: ["$A = 1$, $B = 1$ হলে $(A.B)' + A'$ এর মান নির্ণয় করো।", "Find $(A.B)' + A'$ when $A = 1$, $B = 1$."], a: ["§(1.1)' = 0§ এবং §1' = 0§। যোগ করলে §0+0 = 0§। উত্তর 0।", "§(1.1)' = 0§ and §1' = 0§. Adding, §0+0 = 0§. The answer is 0."] },
      { q: ["$A.B + A'.B'$ এর মান কখন 1? সব ক্ষেত্র বের করো।", "When is $A.B + A'.B'$ equal to 1? Find every case."], a: ["$A$ ও $B$ সমান হলে। দুটিই 1 হলে প্রথম অংশ 1, দুটিই 0 হলে দ্বিতীয় অংশ 1। আলাদা হলে দুই অংশই 0।", "When $A$ and $B$ are equal. If both are 1 the first part is 1, and if both are 0 the second part is 1. If they differ, both parts are 0."] },
    ] },
  ] },
]
