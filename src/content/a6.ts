import { s, type Page } from './types'
import type { Tx } from '../lib/i18n'

const bnd = (n: number): Tx => [String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[+d]), String(n)]

export const A6: Page[] = [
  // ───── বিষয় ১৭
  { id: '17-1', topic: 17, open: true, blocks: [
    { t: 'p', x: ['মৌলিক গেট তিনটি দিয়ে সব বর্তনী বানানো যায়। কিন্তু যদি মাত্র **এক রকম** গেট দিয়েই সব হয়ে যেত? কারখানায় একই চিপ বানালেই চলত। NAND আর NOR ঠিক এই সুবিধাটি দেয়।', 'The three basic gates can build any circuit. But what if **one kind** of gate were enough? A factory would need to make only one chip. NAND and NOR offer exactly that.'] },
    { t: 'def', x: ['যে গেট দিয়ে মৌলিক তিনটি গেটসহ (AND, OR, NOT) যেকোনো লজিক গেট ও বর্তনী বাস্তবায়ন করা যায়, তাকে **সর্বজনীন গেট (Universal Gate)** বলে। NAND ও NOR সর্বজনীন গেট।', 'A **universal gate (সর্বজনীন গেট)** can build the three basic gates (AND, OR, NOT) and so any logic gate or circuit. NAND and NOR are universal gates.'] },
    { t: 'h', x: ['সর্বজনীনতা প্রমাণ করতে কী দেখাতে হয়', 'What proves a gate universal'] },
    { t: 'p', x: ['গেটটি দিয়ে NOT, AND ও OR, এই তিনটি বানিয়ে দেখালেই হয়। যেকোনো রাশি তো এই তিনটি দিয়েই লেখা, তাই তিনটি পারলে সব পারবে।', 'It is enough to build NOT, AND and OR with it. Every expression is written with these three, so a gate that can make them can make everything.'] },
    { t: 'h', x: ['কেন সুবিধাজনক', 'Why it helps'] },
    { t: 'ul', x: [
      ['একই ধরনের আইসি দিয়ে পুরো বর্তনী তৈরি হয়, নানা রকম চিপ মজুত রাখতে হয় না।', 'A whole circuit uses one type of IC, so there is no need to stock many kinds.'],
      ['একটি আইসিতে সাধারণত একই রকম কয়েকটি গেট থাকে। এক রকম গেট লাগলে সবগুলোই কাজে আসে।', 'An IC usually holds several gates of one type. If only that type is needed, none are wasted.'],
      ['তৈরি ও মেরামত সহজ, খরচ কম।', 'Making and repairing circuits is easier and cheaper.'],
    ] },
  ] },
  { id: '17-2', topic: 17, blocks: [
    { t: 'h', x: ['প্রথম চাবি: NOT', 'The first key: NOT'] },
    { t: 'p', x: ['দুটি ইনপুটেই একই সংকেত দিলে NAND বা NOR, দুটিই NOT এর মতো কাজ করে।', 'Feed the same signal to both inputs, and either NAND or NOR behaves as a NOT gate.'] },
    { t: 'w', w: 'nots', cap: ['দুই ইনপুট জোড়া দেওয়া, তাই গেটটি একটি সংকেতই পায়', 'Both inputs are joined, so the gate receives one signal'] },
    { t: 'h', x: ['AND বা OR সর্বজনীন নয় কেন', 'Why AND and OR are not universal'] },
    { t: 'p', x: ['সব ইনপুট 1 দিলে AND ও OR দুটিই 1 দেয়। এদের যতগুলোই জোড়া হোক, সব ইনপুট 1 হলে ফল 1 ই থাকে, কখনো 0 হয় না। অথচ NOT এ ইনপুট 1 হলে 0 চাই। তাই এরা NOT বানাতে পারে না।', 'With every input at 1, both AND and OR give 1. However many you connect, all-1 inputs still give 1, never 0. But NOT must turn 1 into 0. So they cannot make NOT.'] },
  ] },
  { id: '17-3', topic: 17, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['সর্বজনীন গেট দুটি: NAND ও NOR। এদের যেকোনো একটি দিয়েই NOT, AND, OR এবং তাই সব বর্তনী বানানো যায়।', 'There are two universal gates, NAND and NOR. Either one alone can make NOT, AND and OR, and so every circuit.'] },
    { t: 'mcq', x: [
      { q: ['কোন জোড়াটি সর্বজনীন গেট?', 'Which pair are universal gates?'], o: [['AND ও OR', 'AND and OR'], ['XOR ও XNOR', 'XOR and XNOR'], ['NAND ও NOR', 'NAND and NOR'], ['NOT ও OR', 'NOT and OR']], a: 2, w: ['NAND বা NOR একাই NOT, AND ও OR বানাতে পারে। XOR ও XNOR হলো বিশেষ গেট।', 'NAND or NOR alone can make NOT, AND and OR. XOR and XNOR are special gates.'] },
      { q: ['একটি গেটকে সর্বজনীন বলতে হলে কমপক্ষে কী বানিয়ে দেখাতে হবে?', 'What must be built to show that a gate is universal?'], o: [['শুধু NOT', 'only NOT'], ['NOT, AND ও OR', 'NOT, AND and OR'], ['XOR ও XNOR', 'XOR and XNOR'], ['একটি অ্যাডার', 'an adder']], a: 1, w: ['যেকোনো রাশি NOT, AND ও OR দিয়ে লেখা যায়, তাই এই তিনটি পারলেই যথেষ্ট।', 'Any expression can be written with NOT, AND and OR, so these three are enough.'] },
      { q: ['NOR গেটের দুই ইনপুটে $A$ দিলে আউটপুট কী?', 'If both inputs of a NOR gate are $A$, what is the output?'], o: [s('$A$'), s("$A'$"), s('0'), s('1')], a: 1, w: ["§(A+A)' = A'§, কারণ §A+A = A§।", "§(A+A)' = A'§, because §A+A = A§."] },
    ] },
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['NAND কে সর্বজনীন গেট বলা হয় কেন?', 'Why is NAND called a universal gate?'], a: ['কারণ শুধু NAND গেট দিয়ে NOT, AND ও OR বানানো যায়। আর এই তিনটি দিয়ে সব বর্তনী হয়, তাই শুধু NAND দিয়েই সব বর্তনী সম্ভব।', 'Because NAND gates alone can make NOT, AND and OR. These three make every circuit, so NAND alone can too.'] },
    ] },
  ] },

  // ───── বিষয় ১৮
  { id: '18-1', topic: 18, open: true, blocks: [
    { t: 'p', x: ["NAND দিয়ে NOT বানিয়েছ। এবার বাকি দুটি মৌলিক গেট।", 'NAND has already made NOT. Now for the other two.'] },
    { t: 'h', x: ['NAND দিয়ে AND', 'AND from NAND'] },
    { t: 'p', x: ['NAND হলো উল্টানো AND। তাকে আরেকবার উল্টালেই AND ফিরে আসে।', 'NAND is an inverted AND. Invert it once more and AND comes back.'] },
    { t: 'prf', x: [['A.B'], ["((A.B)')'", ['দুটি দাগ', 'two bars']], ["((A.B)'.(A.B)')'", s('§X = X.X§')]] },
    { t: 'w', w: 'u:NAND:AND', cap: ['প্রথমটি NAND, দ্বিতীয়টি NOT এর কাজ করছে', 'The first is a NAND; the second works as a NOT'] },
    { t: 'exam', x: ['একটি গেটের দুই ইনপুট জোড়া দিলে সংযোগস্থলে বিন্দু দেবে। বিন্দু না থাকলে তার দুটি শুধু পাশ কাটিয়ে গেছে বোঝায়।', 'Put a dot where joined wires meet. Without it they merely cross.'] },
  ] },
  { id: '18-2', topic: 18, blocks: [
    { t: 'h', x: ['NAND দিয়ে OR', 'OR from NAND'] },
    { t: 'p', x: ['এখানে লাগে ডি-মরগ্যানের সূত্র। যোগকে গুণে বদলাতে হবে, কারণ NAND এর ভেতরে আছে গুণ।', 'Here De Morgan is needed. The sum has to become a product, because NAND works on a product.'] },
    { t: 'prf', x: [['A+B'], ["((A+B)')'", ['দুটি দাগ', 'two bars']], ["(A'.B')'", ['ডি-মরগ্যান', 'De Morgan']], ["((A.A)'.(B.B)')'", s("§A' = (A.A)'§")]] },
    { t: 'w', w: 'u:NAND:OR', cap: ['দুই ইনপুট আগে উল্টে নিয়ে তারপর NAND', 'Invert both inputs first, then NAND'] },
    { t: 'p', x: ["অর্থাৎ $((A.A)'.(B.B)')'$ একটি OR গেট।", "So $((A.A)'.(B.B)')'$ is an OR gate."] },
  ] },
  { id: '18-3', topic: 18, blocks: [
    { t: 'h', x: ['NAND দিয়ে NOR', 'NOR from NAND'] },
    { t: 'p', x: ['OR বানানো হয়ে গেছে। তার শেষে আরেকটি NAND দিয়ে উল্টে দিলেই NOR।', 'OR is already done. Add one more NAND at the end as an inverter and you have NOR.'] },
    { t: 'w', w: 'u:NAND:NOR', cap: ["§(A+B)' = ((A'.B')')'§", "§(A+B)' = ((A'.B')')'§"] },
    { t: 'p', x: ['তিনটি মৌলিক গেটই বানানো গেল, তাই **NAND একটি সর্বজনীন গেট**।', 'All three basic gates have been built, so **NAND is a universal gate**.'] },
  ] },
  { id: '18-4', topic: 18, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['NAND দিয়ে NOT এ ১টি, AND এ ২টি, OR এ ৩টি, NOR এ ৪টি গেট লাগে।', 'With NAND, NOT takes 1 gate, AND takes 2, OR takes 3 and NOR takes 4.'] },
    { t: 'mcq', x: [
      { q: ['শুধু NAND দিয়ে AND বানাতে কয়টি গেট লাগে?', 'How many NAND gates make an AND?'], o: [['১', '1'], ['২', '2'], ['৩', '3'], ['৪', '4']], a: 1, w: ['একটি NAND, তারপর উল্টানোর জন্য আরেকটি।', 'One NAND, then another to invert it.'] },
      { q: ["$((A.A)'.(B.B)')'$ কোন গেটের সমান?", "Which gate does $((A.A)'.(B.B)')'$ match?"], o: [s('AND'), s('OR'), s('NOR'), s('XOR')], a: 1, w: ["§((A.A)'.(B.B)')' = (A'.B')'§, আর ডি-মরগ্যানে §(A'.B')' = A+B§।", "§((A.A)'.(B.B)')' = (A'.B')'§ and by De Morgan §(A'.B')' = A+B§."] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ['ল্যাবে শুধু NAND আইসি আছে। তা দিয়ে একটি OR গেট বানাতে হবে।', 'A lab has only NAND ICs. The task is to build an OR gate.'], parts: [
      { q: ['ক. সর্বজনীন গেট কী?', 'a. What is a universal gate?'], a: ['যে গেট দিয়ে AND, OR, NOT সহ যেকোনো গেট ও বর্তনী বাস্তবায়ন করা যায়, তাকে সর্বজনীন গেট বলে।', 'A gate that can build AND, OR, NOT and so any gate or circuit.'] },
      { q: ['খ. NAND গেট কীভাবে NOT গেটের কাজ করে?', 'b. How does a NAND gate act as a NOT gate?'], a: ["দুই ইনপুটে একই সংকেত $A$ দিলে আউটপুট §(A.A)' = A'§, যা NOT গেটের আউটপুট।", "Give both inputs the same signal $A$. The output is §(A.A)' = A'§, the output of a NOT gate."] },
      { q: ['গ. OR গেটটি শুধু NAND দিয়ে বাস্তবায়ন করো।', 'c. Implement the OR gate with NAND only.'], a: ["§A+B = ((A+B)')'§, আর §((A+B)')' = (A'.B')'§। দুটি NAND দিয়ে $A'$ ও $B'$ বানিয়ে তৃতীয় NAND এ দিলে আউটপুট $A+B$। মোট ৩টি গেট।", "§A+B = ((A+B)')'§ and §((A+B)')' = (A'.B')'§. Two NANDs make $A'$ and $B'$; a third NAND joins them to give $A+B$. That is 3 gates."] },
      { q: ['ঘ. NAND এর বদলে শুধু AND আইসি থাকলে কাজটি সম্ভব হতো কি? যুক্তি দাও।', 'd. Could it be done with only AND ICs? Give reasons.'], a: ['না। AND গেট সংকেত উল্টাতে পারে না: সব ইনপুট 1 হলে যত AND ই জোড়া হোক, আউটপুট 1। আবার একটি ইনপুট 0 হলে AND 0 দেয়, কিন্তু OR এ অন্যটি 1 থাকলে 1 চাই। তাই শুধু AND দিয়ে OR সম্ভব নয়।', 'No. AND gates cannot invert: with all inputs at 1 any chain of ANDs gives 1. Also, one 0 input makes AND give 0, while OR must give 1 if the other input is 1. So AND alone cannot make OR.'] },
    ] } },
  ] },

  // ───── বিষয় ১৯
  { id: '19-1', topic: 19, open: true, blocks: [
    { t: 'p', x: ['NAND এর সব কাজ NOR ও পারে, শুধু AND ও OR এর জায়গা অদলবদল হয়। দ্বৈত নীতি মনে থাকলে এই অংশ খুব চেনা লাগবে।', 'NOR can do everything NAND can, with AND and OR changing places. If you remember duality, this will look very familiar.'] },
    { t: 'h', x: ['NOR দিয়ে OR', 'OR from NOR'] },
    { t: 'p', x: ['NOR হলো উল্টানো OR। আরেকবার উল্টালে OR।', 'NOR is an inverted OR. Invert it again and you get OR.'] },
    { t: 'prf', x: [['A+B'], ["((A+B)')'", ['দুটি দাগ', 'two bars']], ["((A+B)'+(A+B)')'", s('§X = X+X§')]] },
    { t: 'w', w: 'u:NOR:OR', cap: ['প্রথমটি NOR, দ্বিতীয়টি NOT এর কাজ করছে', 'The first is a NOR; the second works as a NOT'] },
  ] },
  { id: '19-2', topic: 19, blocks: [
    { t: 'h', x: ['NOR দিয়ে AND', 'AND from NOR'] },
    { t: 'p', x: ['এবার গুণকে যোগে বদলাতে হবে, কারণ NOR এর ভেতরে আছে যোগ।', 'This time the product has to become a sum, because NOR works on a sum.'] },
    { t: 'prf', x: [['A.B'], ["((A.B)')'", ['দুটি দাগ', 'two bars']], ["(A'+B')'", ['ডি-মরগ্যান', 'De Morgan']], ["((A+A)'+(B+B)')'", s("§A' = (A+A)'§")]] },
    { t: 'w', w: 'u:NOR:AND', cap: ['দুই ইনপুট আগে উল্টে নিয়ে তারপর NOR', 'Invert both inputs first, then NOR'] },
    { t: 'p', x: ['NOT, OR ও AND তিনটিই হলো, তাই **NOR একটি সর্বজনীন গেট**।', 'NOT, OR and AND are all done, so **NOR is a universal gate**.'] },
  ] },
  { id: '19-3', topic: 19, blocks: [
    { t: 'h', x: ['NOR দিয়ে NAND', 'NAND from NOR'] },
    { t: 'w', w: 'u:NOR:NAND', cap: ["§(A.B)' = ((A'+B')')'§", "§(A.B)' = ((A'+B')')'§"] },
    { t: 'h', x: ['পাশাপাশি দেখো', 'Side by side'] },
    { t: 'tbl', mono: true, head: [['গেট', 'Gate'], ['শুধু NAND', 'NAND only'], ['শুধু NOR', 'NOR only']], rows: [
      [s('NOT'), s("$(A.A)'$"), s("$(A+A)'$")], [s('AND'), s("$((A.B)')'$"), s("$(A'+B')'$")], [s('OR'), s("$(A'.B')'$"), s("$((A+B)')'$")],
    ] },
    { t: 'exam', x: ['NAND এ AND সহজ (২টি), OR কঠিন (৩টি)। NOR এ OR সহজ (২টি), AND কঠিন (৩টি)।', 'With NAND, AND is easy (2 gates) and OR harder (3). With NOR, OR is easy (2) and AND harder (3).'] },
  ] },
  { id: '19-4', topic: 19, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['NOR দিয়ে NOT এ ১টি, OR এ ২টি, AND এ ৩টি, NAND এ ৪টি গেট লাগে।', 'With NOR, NOT takes 1 gate, OR takes 2, AND takes 3 and NAND takes 4.'] },
    { t: 'mcq', x: [
      { q: ["$(A'+B')'$ এর সমান কোনটি?", "Which equals $(A'+B')'$?"], o: [s('$A+B$'), s('$A.B$'), s("$A'.B'$"), s("$(A.B)'$")], a: 1, w: ["§(A'+B')' = (A')'.(B')'§, অর্থাৎ $A.B$। NOR দিয়ে AND বানানোর মূল সূত্র এটি।", "§(A'+B')' = (A')'.(B')'§, that is $A.B$. This is how NOR makes AND."] },
      { q: ['শুধু NOR দিয়ে কোনটি বানাতে সবচেয়ে কম গেট লাগে?', 'Which takes the fewest gates with NOR only?'], o: [s('AND'), s('OR'), s('NAND'), s('NOT')], a: 3, w: ['NOT এ ১টি, OR এ ২টি, AND এ ৩টি, NAND এ ৪টি।', 'NOT takes 1, OR 2, AND 3 and NAND 4.'] },
    ] },
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['NOR দিয়ে AND বানাতে ডি-মরগ্যানের কোন সূত্র লাগে?', 'Which De Morgan theorem makes AND from NOR?'], a: ["দ্বিতীয় সূত্র: §(A.B)' = A'+B'§। $A.B$ এর উপর দুটি দাগ দিয়ে ভেতরেরটি ভাঙলে $(A'+B')'$ পাওয়া যায়।", "The second: §(A.B)' = A'+B'§. Put two bars over $A.B$ and break the inner one to get $(A'+B')'$."] },
      { q: ['একটি NOR গেটের এক ইনপুটে সব সময় 0 দিলে কী হয়?', 'What happens if one input of a NOR gate is always 0?'], a: ["§(A+0)' = A'§। তখনো গেটটি NOT এর কাজ করে।", "§(A+0)' = A'§. The gate still works as a NOT."] },
    ] },
  ] },

  // ───── বিষয় ২০
  { id: '20-1', topic: 20, open: true, blocks: [
    { t: 'p', x: ['মৌলিক গেট বানানো শেষ। এবার পুরো একটি রাশি, শুধু NAND দিয়ে। প্রতিবার একটি একটি করে গেট বদলানোর দরকার নেই, তিন ধাপের একটি নিয়ম আছে।', 'The basic gates are done. Now for whole expressions with NAND only. There is no need to replace gates one by one; a three-step rule does it.'] },
    { t: 'ol', x: [
      ['রাশিটি সরল করে **গুণের যোগ** আকারে লেখো, যেমন $A.B+C.D$।', 'Simplify the expression and write it as a **sum of products**, such as $A.B+C.D$.'],
      ['পুরো রাশির উপর **দুটি দাগ** দাও। মান বদলায় না।', 'Put **two bars** over the whole expression. The value does not change.'],
      ['**ভেতরের দাগটি ভাঙো** ডি-মরগ্যানের সূত্রে। প্রতিটি অংশ NAND হয়ে যাবে।', '**Break the inner bar** with De Morgan. Every part turns into a NAND.'],
    ] },
    { t: 'h', x: ['উদাহরণ', 'Worked example'] },
    { t: 'prf', x: [['A.B+C.D'], ["((A.B+C.D)')'", ['দুটি দাগ', 'two bars']], ["((A.B)'.(C.D)')'", ['ডি-মরগ্যান', 'De Morgan']]] },
    { t: 'p', x: ["$(A.B)'$ একটি NAND, $(C.D)'$ একটি NAND, আর বাইরের দাগসহ গুণটিও একটি NAND। মোট ৩টি গেট। মূল রাশিতেও ছিল ৩টি গেট, কিন্তু দুই রকমের।", "$(A.B)'$ is a NAND, $(C.D)'$ is a NAND, and the outer product with its bar is a third. That is 3 gates. The original also had 3, but of two kinds."] },
    { t: 'exam', x: ['লক্ষ্য একটাই: প্রতিটি গুণের উপর একটি দাগ থাকবে, আর কোথাও $+$ থাকবে না।', 'There is one goal: a bar over every product and no $+$ left anywhere.'] },
  ] },
  { id: '20-2', topic: 20, blocks: [
    { t: 'h', x: ['NAND দিয়ে XOR', 'XOR from NAND'] },
    { t: 'prf', x: [["A'.B+A.B'", ['XOR', 'XOR']], ["((A'.B+A.B')')'", ['দুটি দাগ', 'two bars']], ["((A'.B)'.(A.B')')'", ['ডি-মরগ্যান', 'De Morgan']]] },
    { t: 'w', w: 'u:NAND:XOR', cap: ["$A'$ ও $B'$ এর জন্য দুটি, বাকি তিনটি রাশি থেকে", "Two for $A'$ and $B'$, three from the expression"] },
  ] },
  { id: '20-3', topic: 20, blocks: [
    { t: 'h', x: ['চার NAND দিয়েই XOR', 'XOR with only four NANDs'] },
    { t: 'p', x: ["$(A.B)'$ অংশটি দুই জায়গায় ব্যবহার করলে $A'$ ও $B'$ আলাদা বানাতে হয় না।", "If the part $(A.B)'$ is used twice, there is no need to make $A'$ and $B'$ separately."] },
    { t: 'prf', x: [["((A.(A.B)')'.(B.(A.B)')')'", ['বর্তনী থেকে', 'from the circuit']], ["A.(A.B)'+B.(A.B)'", ['ডি-মরগ্যান', 'De Morgan']], ["A.(A'+B')+B.(A'+B')", ['ডি-মরগ্যান', 'De Morgan']], ["A.B'+A'.B", s("§A.A' = 0§")]] },
    { t: 'w', w: 'u4:NAND', cap: ['দুই ইনপুটের NAND দিয়ে XOR এর সবচেয়ে ছোট বর্তনী', 'The smallest XOR circuit with two-input NANDs'] },
  ] },
  { id: '20-4', topic: 20, blocks: [
    { t: 'h', x: ['NAND দিয়ে XNOR', 'XNOR from NAND'] },
    { t: 'prf', x: [["A.B+A'.B'", ['XNOR', 'XNOR']], ["((A.B+A'.B')')'", ['দুটি দাগ', 'two bars']], ["((A.B)'.(A'.B')')'", ['ডি-মরগ্যান', 'De Morgan']]] },
    { t: 'w', w: 'u:NAND:XNOR', cap: ['এখানেও লাগে ৫টি NAND', 'This one also takes 5 NANDs'] },
  ] },
  { id: '20-5', topic: 20, blocks: [
    { t: 'h', x: ['যেকোনো রাশি, শুধু NAND', 'Any expression, NAND only'] },
    { t: 'w', w: 'ul:NAND', cap: ['নিচে নামলে বর্তনী ও যাচাই দেখতে পাবে', 'Scroll down for the circuit and the check'] },
  ] },
  { id: '20-6', topic: 20, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['গুণের যোগ লেখো, দুটি দাগ দাও, ভেতরের দাগ ভাঙো। শেষে শুধু দাগওয়ালা গুণ থাকবে।', 'Write a sum of products, add two bars, break the inner one. Only barred products remain.'] },
    { t: 'mcq', x: [
      { q: ['দুই ইনপুটের NAND দিয়ে XOR বানাতে কমপক্ষে কয়টি গেট লাগে?', 'What is the least number of two-input NANDs for XOR?'], o: [['৩', '3'], ['৪', '4'], ['৫', '5'], ['৬', '6']], a: 1, w: ["সরাসরি রূপান্তরে ৫টি, কিন্তু $(A.B)'$ দুবার কাজে লাগালে ৪টিতেই হয়। ৩টিতে সম্ভব নয়।", "Direct conversion gives 5, but using $(A.B)'$ twice brings it to 4. It cannot be done with 3."] },
      { q: ["$A.B+C$ এর শুধু NAND রূপ কোনটি?", "Which is the NAND-only form of $A.B+C$?"], o: [s("$((A.B)'.C')'$"), s("$((A.B)'.C)'$"), s("$(A.B)'.C'$"), s("$((A.B).C)'$")], a: 0, w: ["§A.B+C = ((A.B+C)')'§, ভেতরের দাগ ভাঙলে §((A.B+C)')' = ((A.B)'.C')'§। $C$ এর উপর দাগ বসাতে ভুলো না।", "§A.B+C = ((A.B+C)')'§, and breaking the inner bar, §((A.B+C)')' = ((A.B)'.C')'§. Do not forget the bar on $C$."] },
    ] },
    { t: 'h', x: ['সমস্যা সমাধান', 'Problem solving'] },
    { t: 'qa', x: [
      { q: ["$F = A.B'+C$ কে শুধু NAND এ প্রকাশ করো। কয়টি গেট লাগবে?", "Express $F = A.B'+C$ with NAND only. How many gates are needed?"], a: ["§A.B'+C = ((A.B')'.C')'§। $B'$ এর জন্য ১টি, $(A.B')'$ এর জন্য ১টি, $C'$ এর জন্য ১টি, শেষে ১টি। মোট ৪টি।", "§A.B'+C = ((A.B')'.C')'§. One gate for $B'$, one for $(A.B')'$, one for $C'$ and one at the end: 4 in all."] },
      { q: ["$F = (A+B).C$ কে শুধু NAND এ প্রকাশ করো।", "Express $F = (A+B).C$ with NAND only."], a: ["আগে গুণের যোগ: §(A+B).C = A.C+B.C§। তারপর §A.C+B.C = ((A.C)'.(B.C)')'§। মোট ৩টি NAND।", "First a sum of products: §(A+B).C = A.C+B.C§. Then §A.C+B.C = ((A.C)'.(B.C)')'§. That is 3 NANDs."] },
    ] },
  ] },

  // ───── বিষয় ২১
  { id: '21-1', topic: 21, open: true, blocks: [
    { t: 'p', x: ['NOR এর নিয়ম NAND এর দ্বৈত। শুরু হয় **যোগের গুণ** দিয়ে।', 'The rule for NOR is the dual: start from a **product of sums**.'] },
    { t: 'ol', x: [
      ['রাশিটি যোগের গুণ আকারে লেখো, যেমন $(A+B).(C+D)$।', 'Write the expression as a product of sums, such as $(A+B).(C+D)$.'],
      ['পুরো রাশির উপর দুটি দাগ দাও।', 'Put two bars over the whole expression.'],
      ['ভেতরের দাগ ভাঙো। প্রতিটি অংশ NOR হয়ে যাবে।', 'Break the inner bar. Every part turns into a NOR.'],
    ] },
    { t: 'h', x: ['উদাহরণ ১', 'Example 1'] },
    { t: 'prf', x: [['(A+B).(C+D)'], ["(((A+B).(C+D))')'", ['দুটি দাগ', 'two bars']], ["((A+B)'+(C+D)')'", ['ডি-মরগ্যান', 'De Morgan']]] },
    { t: 'h', x: ['উদাহরণ ২: গুণের যোগ থেকে শুরু', 'Example 2: starting from a sum of products'] },
    { t: 'p', x: ['প্রতিটি গুণ পদকে আলাদা করে ভাঙো, শেষে পুরোটায় দুটি দাগ দাও।', 'Convert each product term separately, then put two bars over the whole.'] },
    { t: 'prf', x: [["A.B+C"], ["((A.B)')'+C", ['দুটি দাগ', 'two bars']], ["(A'+B')'+C", ['ডি-মরগ্যান', 'De Morgan']], ["(((A'+B')'+C)')'", ['দুটি দাগ', 'two bars']]] },
    { t: 'exam', x: ['প্রতিটি যোগের উপর একটি দাগ থাকবে, কোথাও $.$ থাকবে না।', 'A bar over every sum, and no $.$ left anywhere.'] },
  ] },
  { id: '21-2', topic: 21, blocks: [
    { t: 'h', x: ['NOR দিয়ে XOR', 'XOR from NOR'] },
    { t: 'prf', x: [["A'.B+A.B'", ['XOR', 'XOR']], ["((A'.B)')'+((A.B')')'", ['প্রতিটি পদে দুটি দাগ', 'two bars on each term']], ["(A+B')'+(A'+B)'", ['ডি-মরগ্যান', 'De Morgan']], ["(((A+B')'+(A'+B)')')'", ['পুরোটায় দুটি দাগ', 'two bars over all']]] },
    { t: 'w', w: 'u:NOR:XOR', cap: ['সরাসরি রূপান্তরে ৬টি NOR', 'Direct conversion takes 6 NORs'] },
  ] },
  { id: '21-3', topic: 21, blocks: [
    { t: 'h', x: ['NOR দিয়ে XNOR', 'XNOR from NOR'] },
    { t: 'prf', x: [["A.B+A'.B'", ['XNOR', 'XNOR']], ["(A'+B')'+(A+B)'", ['ডি-মরগ্যান', 'De Morgan']], ["(((A'+B')'+(A+B)')')'", ['দুটি দাগ', 'two bars']]] },
    { t: 'w', w: 'u:NOR:XNOR', cap: ['বইয়ের পদ্ধতিতে ৬টি NOR', 'The textbook method takes 6 NORs'] },
  ] },
  { id: '21-4', topic: 21, blocks: [
    { t: 'h', x: ['চার NOR দিয়েই XNOR', 'XNOR with only four NORs'] },
    { t: 'p', x: ['চার NAND এর XOR বর্তনীটি মনে আছে? হুবহু সেই বর্তনীতে সব NAND এর জায়গায় NOR বসাও। দ্বৈত নীতিতে XOR হয়ে যায় XNOR।', 'Remember the XOR made of four NANDs? Take exactly that circuit and replace every NAND with NOR. By duality XOR becomes XNOR.'] },
    { t: 'w', w: 'u4:NOR', cap: ['একই নকশা, গেট বদলে গেছে', 'Same design, different gates'] },
    { t: 'p', x: ['এর শেষে আরেকটি NOR দিয়ে উল্টে দিলে ৫টি NOR এ XOR পাওয়া যায়, ৬টির বদলে।', 'Add one more NOR as an inverter and you get XOR with 5 NORs instead of 6.'] },
  ] },
  { id: '21-5', topic: 21, blocks: [
    { t: 'h', x: ['যেকোনো রাশি, শুধু NOR', 'Any expression, NOR only'] },
    { t: 'w', w: 'ul:NOR', cap: ['নিচে নামলে বর্তনী ও যাচাই দেখতে পাবে', 'Scroll down for the circuit and the check'] },
  ] },
  { id: '21-6', topic: 21, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'mcq', x: [
      { q: ['$(A+B).C$ এর শুধু NOR রূপ কোনটি?', 'Which is the NOR-only form of $(A+B).C$?'], o: [s("$((A+B)'+C)'$"), s("$((A+B)'+C')'$"), s("$(A+B)'+C'$"), s("$((A+B)+C')'$")], a: 1, w: ["§(A+B).C = (((A+B).C)')'§, ভেতরের দাগ ভাঙলে §(((A+B).C)')' = ((A+B)'+C')'§।", "§(A+B).C = (((A+B).C)')'§, and breaking the inner bar, §(((A+B).C)')' = ((A+B)'+C')'§."] },
      { q: ['শুধু NOR দিয়ে বানাতে কোন আকারটি সুবিধাজনক?', 'Which form suits a NOR-only circuit?'], o: [['গুণের যোগ', 'sum of products'], ['যোগের গুণ', 'product of sums'], ['শুধু গুণ', 'products only'], ['যেকোনোটি', 'any form']], a: 1, w: ['NOR এর ভেতরে যোগ থাকে, তাই যোগের গুণে দুটি দাগ দিয়ে একটি ভাঙলেই সব NOR হয়ে যায়। গুণের যোগ NAND এর জন্য সুবিধাজনক।', 'NOR works on sums, so a product of sums turns into NORs with two bars and one break. A sum of products suits NAND.'] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ["একটি নিয়ন্ত্রণ বর্তনীর সমীকরণ $F = A.B+A'.C$। প্রকৌশলীর কাছে শুধু এক ধরনের আইসি আছে।", "A control circuit has the equation $F = A.B+A'.C$. The engineer has ICs of only one type."], parts: [
      { q: ['ক. NOR গেট কী?', 'a. What is a NOR gate?'], a: ["OR গেটের আউটপুট উল্টে দিলে যে গেট হয়: $Y = (A+B)'$। সব ইনপুট 0 হলেই কেবল আউটপুট 1।", "An OR gate with its output inverted: $Y = (A+B)'$. The output is 1 only when every input is 0."] },
      { q: ['খ. রাশির উপর দুটি দাগ দিলে মান বদলায় না কেন?', 'b. Why do two bars not change the value?'], a: ["§(X')' = X§। একবার উল্টালে মান বদলায়, দ্বিতীয়বার উল্টালে আগের মান ফিরে আসে।", "§(X')' = X§. The first inversion changes the value and the second restores it."] },
      { q: ['গ. $F$ কে শুধু NAND দিয়ে বাস্তবায়ন করো।', 'c. Implement $F$ with NAND only.'], a: ["§A.B+A'.C = ((A.B)'.(A'.C)')'§। গেট: $A'$, $(A.B)'$, $(A'.C)'$ এবং শেষেরটি, মোট ৪টি NAND।", "§A.B+A'.C = ((A.B)'.(A'.C)')'§. The gates are $A'$, $(A.B)'$, $(A'.C)'$ and the last one: 4 NANDs."] },
      { q: ['ঘ. শুধু NOR আইসি থাকলে কি বেশি গেট লাগত? বিশ্লেষণ করো।', 'd. Would NOR ICs need more gates? Analyse.'], a: ["গুণের যোগ থেকে সরাসরি গেলে বেশি লাগে। তবে আগে যোগের গুণে নিলে §A.B+A'.C = (A+C).(A'+B)§, আর §(A+C).(A'+B) = ((A+C)'+(A'+B)')'§। গেট: $A'$, $(A+C)'$, $(A'+B)'$ ও শেষেরটি, মোট ৪টি। তাই ঠিক আকার বেছে নিলে NOR এও সমান গেট লাগে।", "Going straight from the sum of products takes more. But written as a product of sums, §A.B+A'.C = (A+C).(A'+B)§, and §(A+C).(A'+B) = ((A+C)'+(A'+B)')'§. The gates are $A'$, $(A+C)'$, $(A'+B)'$ and the last one: 4 in all. With the right form, NOR needs the same number."] },
    ] } },
  ] },

  // ───── খ অংশের পুনরালোচনা
  { id: 'rev-4', title: ['সূত্রপত্র: সর্বজনীন গেট', 'Formula sheet: universal gates'], open: true, blocks: [
    { t: 'p', x: ['দুই ইনপুটের গেট ধরে কমপক্ষে কয়টি লাগে:', 'The least number of two-input gates needed:'] },
    { t: 'tbl', mono: true, head: [['গেট', 'Gate'], ['শুধু NAND', 'NAND only'], ['শুধু NOR', 'NOR only']], rows: [
      [s('NOT'), bnd(1), bnd(1)], [s('AND'), bnd(2), bnd(3)], [s('OR'), bnd(3), bnd(2)], [s('NAND'), bnd(1), bnd(4)], [s('NOR'), bnd(4), bnd(1)], [s('XOR'), bnd(4), bnd(5)], [s('XNOR'), bnd(5), bnd(4)],
    ] },
    { t: 'p', x: ['বইয়ের সরাসরি পদ্ধতিতে XOR এ লাগে ৫টি NAND বা ৬টি NOR, আর XNOR এ ৫টি NAND বা ৬টি NOR।', 'The direct textbook method takes 5 NANDs or 6 NORs for XOR, and 5 NANDs or 6 NORs for XNOR.'] },
    { t: 'h', x: ['দ্রুত ঝালাই', 'Quick revision'] },
    { t: 'ul', x: [
      ['NAND এর জন্য: গুণের যোগ, দুটি দাগ, ভেতরেরটি ভাঙো।', 'For NAND: sum of products, two bars, break the inner one.'],
      ['NOR এর জন্য: যোগের গুণ, দুটি দাগ, ভেতরেরটি ভাঙো।', 'For NOR: product of sums, two bars, break the inner one.'],
      ["ইনপুট দুটি জোড়া দিলেই NOT: §(A.A)' = A'§, §(A+A)' = A'§।", "Joined inputs give NOT: §(A.A)' = A'§, §(A+A)' = A'§."],
    ] },
  ] },
  { id: 'test-7', title: ['অনুশীলন পরীক্ষা: খ অংশ', 'Practice test: Part B'], open: true, blocks: [
    { t: 'mcq', x: [
      { q: ['শুধু NAND দিয়ে OR বানাতে কয়টি গেট লাগে?', 'How many NANDs make an OR?'], o: [['১', '1'], ['২', '2'], ['৩', '3'], ['৪', '4']], a: 2, w: ["$(A'.B')'$ এর জন্য ২টি ইনভার্টার ও ১টি NAND, মোট ৩টি।", "$(A'.B')'$ needs 2 inverters and 1 NAND, 3 in all."] },
      { q: ["$((A.B)'.(A.B)')'$ কোন গেট?", "Which gate does $((A.B)'.(A.B)')'$ match?"], o: [s('NAND'), s('AND'), s('OR'), s('NOR')], a: 1, w: ["দুই ইনপুট একই, তাই দ্বিতীয় NAND শুধু উল্টায়: §((A.B)'.(A.B)')' = A.B§।", "Both inputs are the same, so the second NAND only inverts: §((A.B)'.(A.B)')' = A.B§."] },
      { q: ['কোন গেট দিয়ে NOT বানানো যায় না?', 'Which gate cannot make a NOT?'], o: [s('NAND'), s('NOR'), s('XOR'), s('AND')], a: 3, w: ["AND এ সব ইনপুট 1 হলে সব সময় 1। XOR এ §A⊕1 = A'§, তাই একটি ইনপুটে 1 বেঁধে NOT পাওয়া যায়।", "AND always gives 1 when every input is 1. XOR can: §A⊕1 = A'§ with one input tied to 1."] },
      { q: ["$(A+B)'$ কে শুধু NAND এ লিখলে কোনটি হয়?", "Which equals $(A+B)'$ using NAND only?"], o: [s("$(A'.B')'$"), s("$((A'.B')')'$"), s("$((A.B)')'$"), s("$(A.B)'$")], a: 1, w: ["§(A+B)' = A'.B'§, আর $A'.B'$ বানাতে NAND এর পরে আরেকটি NAND দিয়ে উল্টাতে হয়।", "§(A+B)' = A'.B'§, and making $A'.B'$ takes a NAND followed by another NAND to invert it."] },
    ] },
  ] },
  { id: 'test-8', title: ['অনুশীলন পরীক্ষা: খ অংশ', 'Practice test: Part B'], blocks: [
    { t: 'mcq', from: 5, x: [
      { q: ['চার NAND এর XOR বর্তনীতে সব NAND বদলে NOR বসালে কোন গেট হয়?', 'Replace every NAND in the four-NAND XOR with NOR. What gate results?'], o: [s('XOR'), s('XNOR'), s('OR'), s('NAND')], a: 1, w: ['দ্বৈত নীতিতে XOR এর দ্বৈত XNOR।', 'By duality, the dual of XOR is XNOR.'] },
      { q: ["$A'+B$ কে শুধু NAND এ লিখলে কোনটি হয়?", "Which equals $A'+B$ using NAND only?"], o: [s("$(A.B')'$"), s("$(A'.B)'$"), s("$(A.B)'$"), s("$(A'.B')'$")], a: 0, w: ["§A'+B = ((A'+B)')'§, আর ভেতরের দাগ ভাঙলে §((A'+B)')' = (A.B')'§। মাত্র ২টি NAND।", "§A'+B = ((A'+B)')'§, and breaking the inner bar, §((A'+B)')' = (A.B')'§. Just 2 NANDs."] },
      { q: ['সর্বজনীন গেট ব্যবহারের প্রধান সুবিধা কী?', 'What is the main advantage of universal gates?'], o: [['ইনপুট কম লাগে', 'fewer inputs'], ['এক ধরনের আইসিতেই পুরো বর্তনী হয়', 'one type of IC builds the whole circuit'], ['আউটপুট বেশি হয়', 'more outputs'], ['সত্যক সারণি লাগে না', 'no truth table is needed']], a: 1, w: ['এক রকম চিপ দিয়েই সব বর্তনী হয়, তাই তৈরি ও মজুত রাখা সহজ।', 'One kind of chip builds everything, so making and stocking parts is easier.'] },
      { q: ['$A.B+C.D$ কে দুই ইনপুটের NAND দিয়ে বানাতে কয়টি গেট লাগে?', 'How many two-input NANDs build $A.B+C.D$?'], o: [['২', '2'], ['৩', '3'], ['৫', '5'], ['৭', '7']], a: 1, w: ["§A.B+C.D = ((A.B)'.(C.D)')'§, তিনটি NAND।", "§A.B+C.D = ((A.B)'.(C.D)')'§: three NANDs."] },
    ] },
    { t: 'p', x: ['দুই পৃষ্ঠায় ৮টির মধ্যে ৬টির কম ঠিক হলে সর্বজনীন গেট ল্যাবে আরও কয়েকটি রাশি রূপান্তর করো।', 'Fewer than 6 of 8 right? Practise in the universal gate lab.'] },
  ] },
  { id: 'next', title: ['এরপর', 'What comes next'], open: true, blocks: [
    { t: 'p', x: ['খ অংশ শেষ। পরের অংশে সমীকরণ, সারণি ও বর্তনী, একটি থেকে অন্যটিতে যাওয়া শিখবে। সেখানে থাকবে নিজে গেট বসিয়ে তার জুড়ে বর্তনী বানানোর ক্যানভাস।', 'Next come equations, tables and circuits, with a canvas for building your own.'] },
    { t: 'h', x: ['তার আগে একটি ধাঁধা', 'A puzzle before then'] },
    { t: 'p', x: ['নিচে $Y$ কলামে নিজের পছন্দমতো 0 ও 1 বসাও। বইটি তার সমীকরণ বের করে দেবে। কীভাবে করছে, ধরতে পারো?', 'Fill column $Y$ with any 0s and 1s. The book finds the equation. Can you tell how?'] },
    { t: 'w', w: 't2e2', cap: ['উত্তর আসবে পরের অংশের প্রথম বিষয়ে', 'The first topic of the next part explains it'] },
  ] },
]
