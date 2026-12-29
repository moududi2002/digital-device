import { s, type Page } from './types'

export const A2: Page[] = [
  // ───── বিষয় ৩
  { id: '3-1', topic: 3, open: true, blocks: [
    { t: 'p', x: ['স্বতঃসিদ্ধে তুমি 0 ও 1 নিয়ে সরাসরি হিসাব করেছ। কিন্তু সুইচের অবস্থা তো বদলায়। বদলানো মানকে ধরতে লাগে চলক, আর না-বদলানো মানকে ধরতে ধ্রুবক।', 'With the postulates you calculated directly with 0 and 1. But a switch changes its state. We need variables for values that change and constants for values that do not.'] },
    { t: 'def', x: ['যে রাশির মান সব সময় 0 অথবা সব সময় 1 থাকে, তাকে **বুলিয়ান ধ্রুবক (Boolean Constant)** বলে।', 'A quantity that is always 0 or always 1 is a **Boolean constant (বুলিয়ান ধ্রুবক)**.'] },
    { t: 'def', x: ['যে রাশির মান সময়ভেদে 0 অথবা 1 হতে পারে, তাকে **বুলিয়ান চলক (Boolean Variable)** বলে। সাধারণত $A$, $B$, $C$ অক্ষর দিয়ে লেখা হয়।', 'A quantity that may be 0 at one time and 1 at another is a **Boolean variable (বুলিয়ান চলক)**. We usually write it as $A$, $B$ or $C$.'] },
    { t: 'w', w: 'cv', cap: ['উপরের দুটি লাইনের মান বদলানো যায় না, তৃতীয়টির যায়', 'The first two lines never change. The third one can'] },
    { t: 'p', x: ['বর্তনীর ইনপুট ও আউটপুটের লজিক অবস্থা লিখতে চলক লাগে। কোনো ইনপুট স্থায়ীভাবে 5 ভোল্ট বা 0 ভোল্টে বাঁধা থাকলে সেটি ধ্রুবক।', 'Variables describe the logic state of a circuit\'s inputs and outputs. An input tied permanently to 5 volts or 0 volts is a constant.'] },
  ] },
  { id: '3-2', topic: 3, blocks: [
    { t: 'h', x: ['বুলিয়ান পূরক', 'Boolean complement'] },
    { t: 'p', x: ["চলকের দুটি সম্ভাব্য মানের একটি অপরটির পূরক। 1 এর পূরক 0, আর 0 এর পূরক 1। $A$ এর পূরক লেখা হয় $A'$ অথবা A′, পড়া হয় \"এ নট\"।", "Each of the two values is the complement of the other. The complement of 1 is 0, and that of 0 is 1. The complement of $A$ is written $A'$ or A′ and read \"A not\"."] },
    { t: 'p', x: ["$A = 0$ হলে $A' = 1$, আর $A = 1$ হলে $A' = 0$।", "If $A = 0$ then $A' = 1$, and if $A = 1$ then $A' = 0$."] },
    { t: 'h', x: ['চলক বাড়লে অবস্থা কয়টি', 'More variables, more states'] },
    { t: 'p', x: ['একটি চলকের অবস্থা ২টি। প্রতিটি নতুন চলক আগের সব অবস্থাকে দ্বিগুণ করে। তাই n টি চলকের বিন্যাস 2ⁿ টি।', 'One variable has 2 states. Each new variable doubles the count. So n variables have 2ⁿ combinations.'] },
    { t: 'w', w: 'combos', cap: ['চলকের সংখ্যা বদলাও এবং একটি বিন্যাস বেছে নাও', 'Change the number of variables and pick a combination'] },
    { t: 'exam', x: ['বিন্যাসগুলো 000, 001, 010 এভাবে বাইনারি গণনার ক্রমে লিখবে। তাহলে একটিও বাদ পড়বে না। সত্যক সারণিতে এই ক্রমই কাজে লাগবে।', 'Write combinations in binary counting order: 000, 001, 010 and so on. Then you will miss none. Truth tables use this same order.'] },
  ] },
  { id: '3-3', topic: 3, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'h', x: ['উদাহরণ: ফ্যান ও লোডশেডিং', 'Worked example: fan and load-shedding'] },
    { t: 'p', x: ['ঘরের ফ্যান চলে যখন বিদ্যুৎ আছে এবং সুইচ অন। কোনগুলো চলক, আর বিন্যাস কয়টি?', 'A fan runs when there is power and the switch is on. Which quantities are variables, and how many combinations are there?'] },
    { t: 'p', x: ['বিদ্যুৎ $P$ ও সুইচ $S$ দুটিই বদলায়, তাই দুটিই চলক। ইনপুট বিন্যাস 2² = 4 টি। ফ্যান $Y = P.S$। হাসপাতালের যে লাইনে বিদ্যুৎ কখনো যায় না, সেখানে $P$ সব সময় 1, অর্থাৎ ধ্রুবক। তখন $Y = 1.S = S$, ফ্যান কেবল সুইচের উপর নির্ভর করে।', 'Power $P$ and switch $S$ both change, so both are variables. There are 2² = 4 input combinations, and the fan is $Y = P.S$. On a hospital line that never loses power, $P$ is always 1, a constant. Then $Y = 1.S = S$: the fan depends on the switch alone.'] },
    { t: 'mcq', x: [
      { q: ['একটি ইনপুট স্থায়ীভাবে 5 V এ যুক্ত। এটি কী?', 'An input is permanently wired to 5 V. What is it?'], o: [['চলক', 'a variable'], ['ধ্রুবক 1', 'the constant 1'], ['ধ্রুবক 0', 'the constant 0'], ['পূরক', 'a complement']], a: 1, w: ['5 V মানে 1, আর মানটি কখনো বদলায় না, তাই ধ্রুবক 1। 0 V এ বাঁধা থাকলে হতো ধ্রুবক 0।', '5 V means 1 and it never changes, so it is the constant 1. Tied to 0 V it would be the constant 0.'] },
      { q: ['৪টি বুলিয়ান চলকের বিন্যাস কয়টি?', 'How many combinations do 4 Boolean variables have?'], o: [['৪', '4'], ['৮', '8'], ['১৬', '16'], ['৩২', '32']], a: 2, w: ['2⁴ = 16। ৮ হয় তিনটি চলকে (2³), আর ৩২ হয় পাঁচটিতে (2⁵)।', '2⁴ = 16. Three variables give 8 (2³) and five give 32 (2⁵).'] },
      { q: ["$A = 0$ হলে $(A')'$ এর মান কত?", "If $A = 0$, what is $(A')'$?"], o: [s('0'), s('1'), s('2'), ['কোনোটিই নয়', 'none of these']], a: 0, w: ["§0' = 1§, আবার §1' = 0§। দুবার উল্টালে আগের মানই ফিরে আসে।", "§0' = 1§, and then §1' = 0§. Flipping twice brings back the original value."] },
    ] },
  ] },
  { id: '3-4', topic: 3, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ["ধ্রুবকের মান স্থির, চলকের মান 0 বা 1 এর মধ্যে বদলায়। পূরক মানকে উল্টে দেয়। n টি চলকের বিন্যাস 2ⁿ টি।", 'A constant is fixed; a variable switches between 0 and 1. A complement flips the value. n variables have 2ⁿ combinations.'] },
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['বুলিয়ান ধ্রুবক ও চলকের একটি করে উদাহরণ দাও।', 'Give one example each of a Boolean constant and a variable.'], a: ['গ্রাউন্ডে (0 V) যুক্ত ইনপুট একটি ধ্রুবক, মান 0। দরজার সেন্সর একটি চলক: দরজা খোলা থাকলে 1, বন্ধ থাকলে 0।', 'An input tied to ground (0 V) is a constant, 0. A door sensor is a variable: 1 when the door is open, 0 when it is shut.'] },
      { q: ["$A$ ও $A'$ কি একই সময়ে 1 হতে পারে?", "Can $A$ and $A'$ both be 1 at the same time?"], a: ["না। একটি 1 হলে অপরটি অবশ্যই 0। তাই §A.A' = 0§ এবং §A+A' = 1§।", "No. If one is 1 the other must be 0. So §A.A' = 0§ and §A+A' = 1§."] },
      { q: ['একটি সার্কিটে ইনপুট বিন্যাস ৩২টি। চলক কয়টি?', 'A circuit has 32 input combinations. How many variables are there?'], a: ['2⁵ = 32, তাই চলক ৫টি।', '2⁵ = 32, so there are 5 variables.'] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ['একটি গ্রিনহাউসে তাপ সেন্সর $T$, আর্দ্রতা সেন্সর $H$ ও আলো সেন্সর $L$ আছে। প্রতিটি সেন্সর 0 অথবা 1 পাঠায়।', 'A greenhouse has a heat sensor $T$, a humidity sensor $H$ and a light sensor $L$. Each sends 0 or 1.'], parts: [
      { q: ['ক. বুলিয়ান চলক কী?', 'a. What is a Boolean variable?'], a: ['যে রাশির মান সময়ভেদে 0 অথবা 1 হতে পারে, তাকে বুলিয়ান চলক বলে।', 'A quantity that can be 0 at one time and 1 at another.'] },
      { q: ['খ. "আলো সেন্সর নষ্ট হয়ে সব সময় 1 পাঠাচ্ছে", তখন $L$ কে কী বলা যায়?', 'b. The light sensor breaks and always sends 1. What does $L$ become?'], a: ['মানটি আর বদলায় না, তাই $L$ তখন ধ্রুবক 1 এর মতো আচরণ করে।', 'Its value no longer changes, so $L$ behaves like the constant 1.'] },
      { q: ['গ. সব সেন্সর ঠিক থাকলে কয়টি অবস্থা সম্ভব? লিখে দেখাও।', 'c. With all sensors working, how many states are possible? List them.'], a: ['তিনটি চলক, তাই 2³ = 8 টি: 000, 001, 010, 011, 100, 101, 110, 111।', 'Three variables give 2³ = 8 states: 000, 001, 010, 011, 100, 101, 110, 111.'] },
      { q: ['ঘ. $L$ নষ্ট হলে মোট অবস্থার সংখ্যায় কী প্রভাব পড়ে? বিশ্লেষণ করো।', 'd. Analyse how the broken $L$ affects the number of states.'], a: ['বদলানো চলক থাকে দুটি, $T$ ও $H$। তাই অবস্থা 2² = 4 টি: 001, 011, 101, 111। অর্ধেক অবস্থা আর আলাদা করে ধরা যায় না, ফলে নিয়ন্ত্রণব্যবস্থা অন্ধকার চিনতে পারবে না।', 'Only $T$ and $H$ still vary, so there are 2² = 4 states: 001, 011, 101, 111. Half the states can no longer be detected, so the system cannot recognise darkness.'] },
    ] } },
  ] },

  // ───── বিষয় ৪
  { id: '4-1', topic: 4, open: true, blocks: [
    { t: 'p', x: ['চলক চিনেছ, নিয়মও জেনেছ। এবার তিনটি মৌলিক কাজ একে একে হাতে-কলমে দেখবে। শুরু হোক "এবং" দিয়ে।', 'You know variables and the rules. Now try the three basic operations one at a time, starting with "and".'] },
    { t: 'h', x: ['AND অপারেশন (বুলিয়ান গুণ)', 'The AND operation (Boolean multiplication)'] },
    { t: 'def', x: ['যে অপারেশনে সব ইনপুট 1 হলেই কেবল আউটপুট 1 হয়, তাকে **AND অপারেশন** বলে। সমীকরণ $Y = A.B$', 'In the **AND operation** the output is 1 only when every input is 1. Its equation is $Y = A.B$'] },
    { t: 'p', x: ['শ্রেণিতে (series) বসানো দুটি সুইচ ভাবো। বাতি জ্বলতে দুটিকেই অন হতে হবে।', 'Think of two switches in series. Both must be on for the lamp to light.'] },
    { t: 'w', w: 'sw-AND', cap: ['শ্রেণিবদ্ধ সুইচ: AND', 'Switches in series: AND'] },
  ] },
  { id: '4-2', topic: 4, blocks: [
    { t: 'h', x: ['AND এর সংকেত ও সত্যক সারণি', 'AND: signals and truth table'] },
    { t: 'w', w: 'gate-AND', cap: ['ইনপুট বদলাও অথবা সারণির একটি সারি বেছে নাও', 'Change an input, or choose a row of the table'] },
    { t: 'ol', x: [
      ['$A$ ও $B$ এর মান তার বেয়ে গেটে ঢোকে।', 'The values of $A$ and $B$ travel along the wires into the gate.'],
      ['গেট দেখে কোনো ইনপুট 0 আছে কি না। একটি 0 থাকলেই ফল 0।', 'The gate checks whether any input is 0. A single 0 makes the result 0.'],
      ['সব ইনপুট 1 হলে ফল 1, বাতি জ্বলে।', 'If every input is 1 the result is 1 and the lamp lights.'],
    ] },
    { t: 'exam', x: ['তিন ইনপুটেও নিয়ম একই: $Y = A.B.C$, আটটি সারির মধ্যে কেবল 111 এ আউটপুট 1।', 'The rule holds for three inputs too: $Y = A.B.C$ gives 1 in only one of eight rows, 111.'] },
  ] },
  { id: '4-3', topic: 4, blocks: [
    { t: 'h', x: ['OR অপারেশন (বুলিয়ান যোগ)', 'The OR operation (Boolean addition)'] },
    { t: 'def', x: ['যে অপারেশনে অন্তত একটি ইনপুট 1 হলেই আউটপুট 1 হয়, তাকে **OR অপারেশন** বলে। সমীকরণ $Y = A+B$', 'In the **OR operation** the output is 1 when at least one input is 1. Its equation is $Y = A+B$'] },
    { t: 'p', x: ['সমান্তরালে (parallel) বসানো দুটি সুইচের যেকোনো একটি অন করলেই বাতি জ্বলে।', 'With two switches in parallel, turning on either one lights the lamp.'] },
    { t: 'w', w: 'sw-OR', cap: ['সমান্তরাল সুইচ: OR', 'Switches in parallel: OR'] },
    { t: 'p', x: ['দুই সুইচই অন করলে বাতি দ্বিগুণ জ্বলে না, শুধু জ্বলেই থাকে। এটাই §1+1 = 1§ এর বাস্তব ছবি।', 'With both switches on the lamp is not "twice on". It is simply on. That is what §1+1 = 1§ looks like in practice.'] },
  ] },
  { id: '4-4', topic: 4, blocks: [
    { t: 'h', x: ['OR এর সংকেত ও সত্যক সারণি', 'OR: signals and truth table'] },
    { t: 'w', w: 'gate-OR', cap: ['কোন একটি সারিতে আউটপুট 0, খুঁজে বের করো', 'Find the one row where the output is 0'] },
    { t: 'h', x: ['উদাহরণ: গাড়ির ভেতরের আলো', 'Worked example: the light inside a car'] },
    { t: 'p', x: ['গাড়ির বাম দরজা $L$ অথবা ডান দরজা $R$ খুললে ভেতরের আলো জ্বলে। শর্তটি "অথবা", তাই $Y = L+R$।', 'The cabin light turns on when the left door $L$ or the right door $R$ opens. The condition is "or", so $Y = L+R$.'] },
    { t: 'ol', x: [
      ['বাম খোলা, ডান বন্ধ: $1+0 = 1$, আলো জ্বলে।', 'Left open, right shut: $1+0 = 1$, light on.'],
      ['দুটিই খোলা: $1+1 = 1$, আলো জ্বলে।', 'Both open: $1+1 = 1$, light on.'],
      ['দুটিই বন্ধ: $0+0 = 0$, আলো নেভে।', 'Both shut: $0+0 = 0$, light off.'],
    ] },
  ] },
  { id: '4-5', topic: 4, blocks: [
    { t: 'h', x: ['NOT অপারেশন (বুলিয়ান পূরক)', 'The NOT operation (Boolean complement)'] },
    { t: 'def', x: ["যে অপারেশন একটিমাত্র ইনপুট নেয় এবং তার মান উল্টে দেয়, তাকে **NOT অপারেশন** বলে। সমীকরণ $Y = A'$", "The **NOT operation** takes a single input and reverses its value. Its equation is $Y = A'$"] },
    { t: 'w', w: 'sw-NOT', cap: ['সুইচ অন করলে বিদ্যুৎ বাতি এড়িয়ে সুইচের পথে যায়', 'When the switch closes, current takes the switch path and bypasses the lamp'] },
    { t: 'p', x: ['এখানে সুইচ বাতির সমান্তরালে। সুইচ খোলা থাকলে বাতি জ্বলে, বন্ধ করলে নেভে। রোধ $R$ না থাকলে সুইচ অন করার সময় সরাসরি শর্ট সার্কিট হতো।', 'Here the switch sits across the lamp. With the switch open the lamp is lit; closing it puts the lamp out. Without the resistor $R$, closing the switch would short-circuit the supply.'] },
    { t: 'exam', x: ['NOT অপারেশনে ইনপুট সব সময় একটি, আর আউটপুটও একটি। তাই সারণিতে সারি মাত্র দুটি।', 'NOT always has exactly one input and one output, so its truth table has only two rows.'] },
  ] },
  { id: '4-6', topic: 4, blocks: [
    { t: 'h', x: ['তিনটি একসঙ্গে', 'All three side by side'] },
    { t: 'tbl', mono: true, head: [s('A'), s('B'), s('$A.B$'), s('$A+B$'), s("$A'$")], rows: [[s('0'), s('0'), s('0'), s('0'), s('1')], [s('0'), s('1'), s('0'), s('1'), s('1')], [s('1'), s('0'), s('0'), s('1'), s('0')], [s('1'), s('1'), s('1'), s('1'), s('0')]] },
    { t: 'h', x: ['উদাহরণ: পানির পাম্প', 'Worked example: a water pump'] },
    { t: 'p', x: ['পাম্প চলবে যদি ছাদের ট্যাংক **পূর্ণ না** থাকে এবং বিদ্যুৎ থাকে, **অথবা** কেউ জরুরি বোতাম চাপে।', 'The pump runs if the roof tank is **not** full **and** there is power, **or** if someone presses the emergency button.'] },
    { t: 'ol', x: [
      ['চলক: ট্যাংক পূর্ণ $F$, বিদ্যুৎ আছে $P$, জরুরি বোতাম $E$।', 'Variables: tank full $F$, power on $P$, emergency button $E$.'],
      ["\"পূর্ণ নয়\" হলো $F'$। \"এবং বিদ্যুৎ আছে\" যোগ করলে $F'.P$।", "\"Not full\" is $F'$. Adding \"and there is power\" gives $F'.P$."],
      ["\"অথবা জরুরি বোতাম\" যোগ করলে $Y = F'.P + E$।", "Adding \"or the button\" gives $Y = F'.P + E$."],
      ["ট্যাংক পূর্ণ, বিদ্যুৎ আছে, বোতাম চাপা নেই: $1'.1 + 0 = 0$, পাম্প বন্ধ।", "Tank full, power on, button not pressed: $1'.1 + 0 = 0$, pump off."],
    ] },
    { t: 'p', x: ['বাক্যের "এবং" হয় গুণ, "অথবা" হয় যোগ, "নয়" হয় পূরক। যেকোনো শর্ত এভাবে সমীকরণে আনা যায়।', '"And" becomes a product, "or" a sum and "not" a complement. Any condition can be turned into an equation this way.'] },
  ] },
  { id: '4-7', topic: 4, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['AND: সব 1 হলে 1। OR: অন্তত একটি 1 হলে 1। NOT: মান উল্টে যায়।', 'AND gives 1 when all inputs are 1. OR gives 1 when at least one is 1. NOT reverses the value.'] },
    { t: 'mcq', x: [
      { q: ['তিন ইনপুটের OR অপারেশনে কয়টি সারিতে আউটপুট 1?', 'For a three-input OR, how many rows give 1?'], o: [['১', '1'], ['৩', '3'], ['৭', '7'], ['৮', '8']], a: 2, w: ['মোট ৮টি সারির মধ্যে কেবল 000 এ আউটপুট 0, বাকি ৭টিতে 1। একটি সারিতে 1 হয় AND এ।', 'Of 8 rows only 000 gives 0, so 7 give 1. It is AND that has a single 1.'] },
      { q: ['শ্রেণিবদ্ধ দুটি সুইচ কোন অপারেশন বোঝায়?', 'Which operation do two switches in series show?'], o: [s('OR'), s('AND'), s('NOT'), s('NOR')], a: 1, w: ['শ্রেণিতে বিদ্যুৎ যেতে দুটি সুইচই অন লাগে, তাই AND। সমান্তরাল হলে OR হতো।', 'In series both switches must be on for current to flow, so it is AND. Parallel would be OR.'] },
      { q: ["$A = 1$, $B = 0$ হলে কোনটির মান 1?", 'If $A = 1$ and $B = 0$, which equals 1?'], o: [s('$A.B$'), s("$A'+B$"), s("$A.B'$"), s("$A'.B$")], a: 2, w: ["$A.B'$ হলো §1.0' = 1§। বাকিগুলো: §1.0 = 0§, §1'+0 = 0§, §1'.0 = 0§।", "$A.B'$ is §1.0' = 1§. The others are §1.0 = 0§, §1'+0 = 0§ and §1'.0 = 0§."] },
      { q: ['কোন অপারেশনে ইনপুট সব সময় একটি?', 'Which operation always has one input?'], o: [s('AND'), s('OR'), s('XOR'), s('NOT')], a: 3, w: ['NOT কেবল একটি মান উল্টায়। AND, OR ও XOR এ অন্তত দুটি ইনপুট লাগে।', 'NOT reverses a single value. AND, OR and XOR need at least two inputs.'] },
    ] },
  ] },
  { id: '4-8', topic: 4, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['AND ও OR অপারেশনের একটি মূল পার্থক্য লেখো।', 'State one key difference between AND and OR.'], a: ['একটি ইনপুট 0 হলেই AND এর ফল 0। আর একটি ইনপুট 1 হলেই OR এর ফল 1।', 'One 0 is enough to make AND give 0. One 1 is enough to make OR give 1.'] },
      { q: ['NOT অপারেশনকে ইনভার্টার বলা হয় কেন?', 'Why is NOT called an inverter?'], a: ['কারণ এটি ইনপুটকে উল্টে (invert) আউটপুটে দেয়: 0 হয় 1, আর 1 হয় 0।', 'Because it inverts the input: 0 becomes 1 and 1 becomes 0.'] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ['একটি লিফট চলে যখন দরজা বন্ধ ($D = 1$) এবং ওজন অতিরিক্ত নয়। অতিরিক্ত ওজন হলে $W = 1$ হয়। অগ্নিনির্বাপক চাবি $K = 1$ হলে লিফট সব অবস্থায় চলে।', 'A lift moves when the door is closed ($D = 1$) and it is not overloaded. Overload makes $W = 1$. The fire key $K = 1$ makes the lift move in every case.'], parts: [
      { q: ['ক. AND অপারেশন কী?', 'a. What is the AND operation?'], a: ['যে অপারেশনে সব ইনপুট 1 হলেই কেবল আউটপুট 1 হয়, তাকে AND অপারেশন বলে।', 'The operation whose output is 1 only when every input is 1.'] },
      { q: ['খ. "$W$ এর পূরক নেওয়া জরুরি", ব্যাখ্যা করো।', 'b. Why must we take the complement of $W$?'], a: ["লিফট চলতে ওজন অতিরিক্ত **না** হওয়া দরকার। $W = 1$ মানে অতিরিক্ত, তাই চলার শর্ত হলো $W'$।", "The lift needs the load **not** to be excessive. $W = 1$ means overload, so the condition for moving is $W'$."] },
      { q: ['গ. লিফট চলার বুলিয়ান সমীকরণ লেখো।', 'c. Write the Boolean equation for the lift.'], a: ["দরজা বন্ধ এবং ওজন ঠিক: $D.W'$। অথবা চাবি: $Y = D.W' + K$", "Door closed and load fine: $D.W'$. Or the key: $Y = D.W' + K$"] },
      { q: ['ঘ. $D = 1$, $W = 1$ হলে $K$ এর দুই মানে ফল তুলনা করো।', 'd. With $D = 1$, $W = 1$, compare the result for both values of $K$.'], a: ["§1.1' = 0§। তাই $K = 0$ হলে $0+0 = 0$, লিফট থেমে থাকে। $K = 1$ হলে $0+1 = 1$, অতিরিক্ত ওজনেও চলে। OR এর একটি ইনপুট 1 হলেই ফল 1, চাবির অগ্রাধিকার সেখান থেকেই আসে।", "§1.1' = 0§. With $K = 0$, $0+0 = 0$ and the lift stays. With $K = 1$, $0+1 = 1$ and it moves even when overloaded. One input of 1 is enough for OR, which is why the key wins."] },
    ] } },
  ] },

  // ───── বিষয় ১–৪ এর পুনরালোচনা
  { id: 'rev', title: ['সূত্রপত্র: বিষয় ১–৪', 'Formula sheet: topics 1–4'], open: true, blocks: [
    { t: 'tbl', mono: true, head: [s('OR'), s('AND'), s('NOT')], rows: [
      [s('§0+0 = 0§'), s('§0.0 = 0§'), s("§0' = 1§")], [s('§0+1 = 1§'), s('§0.1 = 0§'), s("§1' = 0§")], [s('§1+0 = 1§'), s('§1.0 = 0§'), s("§(A')' = A§")], [s('§1+1 = 1§'), s('§1.1 = 1§'), s("§A+A' = 1§")],
    ] },
    { t: 'h', x: ['দ্রুত ঝালাই', 'Quick revision'] },
    { t: 'ul', x: [
      ['জর্জ বুল, 1847 ও 1854। ক্লদ শ্যানন, 1937।', 'George Boole, 1847 and 1854. Claude Shannon, 1937.'],
      ['লজিক 0: 0 থেকে 0.8 ভোল্ট। লজিক 1: 2 থেকে 5 ভোল্ট।', 'Logic 0: 0 to 0.8 volts. Logic 1: 2 to 5 volts.'],
      ['ক্রম: বন্ধনী, NOT, AND, OR।', 'Order: brackets, NOT, AND, OR.'],
      ['n টি চলক, 2ⁿ টি বিন্যাস।', 'n variables, 2ⁿ combinations.'],
      ['শ্রেণিবদ্ধ সুইচ AND, সমান্তরাল সুইচ OR।', 'Switches in series are AND, in parallel OR.'],
      ['এবং → গুণ, অথবা → যোগ, নয় → পূরক।', 'and → product, or → sum, not → complement.'],
    ] },
    { t: 'h', x: ['যে ভুলগুলো বেশি হয়', 'Common mistakes'] },
    { t: 'ul', x: [
      ['$1+1$ এর ফল 2 বা 0 লেখা। বুলিয়ান যোগে ফল 1।', 'Writing 2 or 0 for $1+1$. In Boolean addition it is 1.'],
      ["$(A.B)'$ কে $A'.B'$ ভাবা। $A = 1$, $B = 0$ বসালে প্রথমটি 1, দ্বিতীয়টি 0।", "Treating $(A.B)'$ as $A'.B'$. Put $A = 1$, $B = 0$: the first is 1, the second is 0."],
      ['গুণের আগে যোগ করে ফেলা।', 'Adding before multiplying.'],
    ] },
  ] },
  { id: 'test-1', title: ['অনুশীলন পরীক্ষা: বিষয় ১–৪', 'Practice test: topics 1–4'], open: true, blocks: [
    { t: 'mcq', x: [
      { q: ['লজিক 1 এর ভোল্টেজ সীমা কোনটি?', 'Which voltage range means logic 1?'], o: [['0–0.8 V', '0–0.8 V'], ['0.8–2 V', '0.8–2 V'], ['2–5 V', '2–5 V'], ['5–12 V', '5–12 V']], a: 2, w: ['2 থেকে 5 ভোল্ট লজিক 1। 0–0.8 V হলো লজিক 0, আর মাঝের অংশ অনির্ধারিত।', '2 to 5 volts is logic 1. 0–0.8 V is logic 0 and the gap between is undefined.'] },
      { q: ["$A = 1$, $B = 1$, $C = 0$ হলে $A.B' + C$ এর মান কত?", "If $A = 1$, $B = 1$, $C = 0$, what is $A.B' + C$?"], o: [s('0'), s('1'), s('2'), s('10')], a: 0, w: ["§1.1' = 0§, তারপর §0+0 = 0§। পূরকটি শুধু $B$ এর উপর, $A.B$ এর উপর নয়।", "§1.1' = 0§, then §0+0 = 0§. The complement applies to $B$ alone, not to $A.B$."] },
      { q: ['কোন সমীকরণটি সব মানের জন্য সত্য?', 'Which equation holds for every value?'], o: [s('$A+A = 1$'), s("$A+A' = 1$"), s("$A.A' = 1$"), s('$A.A = 1$')], a: 1, w: ["$A$ ও $A'$ এর একটি সব সময় 1, তাই §A+A' = 1§। বাকিগুলো $A = 0$ বসালেই মেলে না।", "One of $A$ and $A'$ is always 1, so §A+A' = 1§. The others fail as soon as $A = 0$."] },
      { q: ['ইনপুট বিন্যাস 8 টি হলে চলক কয়টি?', 'With 8 input combinations, how many variables are there?'], o: [['২', '2'], ['৩', '3'], ['৪', '4'], ['৮', '8']], a: 1, w: ['2³ = 8, তাই চলক তিনটি।', '2³ = 8, so there are three variables.'] },
    ] },
  ] },
  { id: 'test-2', title: ['অনুশীলন পরীক্ষা: বিষয় ১–৪', 'Practice test: topics 1–4'], blocks: [
    { t: 'mcq', from: 5, x: [
      { q: ['একটি অ্যালার্ম বাজে যদি জানালা খোলা ($W$) অথবা দরজা খোলা ($D$) থাকে এবং সিস্টেম চালু ($S$) থাকে। সমীকরণ কোনটি?', 'An alarm sounds if the window ($W$) or the door ($D$) is open, and the system ($S$) is on. Which equation fits?'], o: [s('$W+D.S$'), s('$(W+D).S$'), s('$W.D+S$'), s('$W.D.S$')], a: 1, w: ['জানালা বা দরজা, এই পুরো শর্তের সঙ্গে সিস্টেম চালু থাকতে হবে, তাই বন্ধনী। $W+D.S$ লিখলে সিস্টেম বন্ধ থাকলেও জানালা খুললেই অ্যালার্ম বাজত।', 'The system must be on together with the whole "window or door" condition, so brackets are needed. With $W+D.S$ an open window would trigger the alarm even with the system off.'] },
      { q: ['$1.S$ এর সরল রূপ কী?', 'What does $1.S$ simplify to?'], o: [s('0'), s('1'), s('$S$'), s("$S'$")], a: 2, w: ['$S = 0$ হলে §1.0 = 0§, $S = 1$ হলে §1.1 = 1§। দুই ক্ষেত্রেই ফল $S$ এর সমান, অর্থাৎ §1.S = S§।', 'If $S = 0$, §1.0 = 0§; if $S = 1$, §1.1 = 1§. Either way the result equals $S$, so §1.S = S§.'] },
      { q: ["$((1+0).1)'$ এর মান কত?", "What is $((1+0).1)'$?"], o: [s('0'), s('1'), s('$A$'), s('2')], a: 0, w: ["§1+0 = 1§, §1.1 = 1§, শেষে §1' = 0§।", "§1+0 = 1§, §1.1 = 1§, and finally §1' = 0§."] },
      { q: ['বুলিয়ান স্বতঃসিদ্ধ সম্পর্কে কোনটি ঠিক?', 'Which is correct about Boolean postulates?'], o: [['প্রমাণ করতে হয়', 'they must be proved'], ['প্রমাণ ছাড়া মেনে নেওয়া হয়', 'they are accepted without proof'], ['কেবল AND এর জন্য প্রযোজ্য', 'they apply only to AND'], ['মান বদলালে বদলে যায়', 'they change with the values']], a: 1, w: ['স্বতঃসিদ্ধ প্রমাণ ছাড়াই মেনে নেওয়া মূল নিয়ম। যেগুলো প্রমাণ করা হয় সেগুলো উপপাদ্য।', 'Postulates are basic rules accepted without proof. Rules that are proved are theorems.'] },
    ] },
    { t: 'p', x: ['দুই পৃষ্ঠায় ৮টির মধ্যে ৬টির কম ঠিক হলে সূত্রপত্রটি আরেকবার দেখে নাও।', 'If you got fewer than 6 of the 8 right across both pages, go through the formula sheet once more.'] },
  ] },
  { id: 'next', title: ['এরপর', 'What comes next'], open: true, blocks: [
    { t: 'p', x: ['বিষয় ১ থেকে ৪ শেষ। পরের অংশে থাকবে বিষয় ৫ থেকে ১০: উপপাদ্য, সরলীকরণ, দ্বৈত নীতি ও ডি-মরগ্যানের সূত্র।', 'Topics 1 to 4 are done. The next part covers topics 5 to 10: theorems, simplification, duality and De Morgan\'s theorems.'] },
    { t: 'h', x: ['তার আগে একটি ধাঁধা', 'A puzzle before then'] },
    { t: 'p', x: ["$A + A'.B$ আর $A + B$ কি সব সময় সমান? নিচে দুটি রাশির মান আলাদা করে বের করে মিলিয়ে দেখো।", "Are $A + A'.B$ and $A + B$ always equal? Work out each one below and compare."] },
    { t: 'w', w: 'puzzle', cap: ['চারটি বিন্যাসেই মিলিয়ে দেখো', 'Compare them for all four combinations'] },
  ] },
]
