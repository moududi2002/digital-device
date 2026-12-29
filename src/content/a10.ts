import { s, type Page } from './types'

const T = (rows: string[]) => rows.map((r) => r.split(' ').map((x) => s(x)))
const F = (...x: string[]) => x.map((y) => s(`$${y}$`))

export const A10: Page[] = [
  // ───── বিষয় ৪৪
  { id: '44-1', topic: 44, open: true, blocks: [
    { t: 'p', x: ['একটি ফ্লিপ-ফ্লপ রাখে এক বিট। কিন্তু একটি অক্ষর রাখতেই লাগে ৮ বিট। তাই কয়েকটি ফ্লিপ-ফ্লপকে পাশাপাশি বসিয়ে একসঙ্গে চালানো হয়।', 'One flip-flop holds one bit, but a single letter needs 8 bits. So several flip-flops are placed side by side and run together.'] },
    { t: 'def', x: ['একই ক্লকে চলা একগুচ্ছ ফ্লিপ-ফ্লপ দিয়ে তৈরি যে যন্ত্র কয়েক বিট তথ্য সাময়িকভাবে ধরে রাখে, তাকে **রেজিস্টার (Register)** বলে।', 'A **register (রেজিস্টার)** is a group of flip-flops on one clock that holds several bits of data for a short time.'] },
    { t: 'p', x: ['n বিটের রেজিস্টারে থাকে **n টি ফ্লিপ-ফ্লপ**। তথ্য ঢোকানোকে বলে **লোড (Load)**।', 'An n-bit register has **n flip-flops**. Putting data in is called **loading (লোড)**.'] },
    { t: 'h', x: ['কোথায় থাকে', 'Where it is found'] },
    { t: 'ul', x: [
      ['প্রসেসরের ভেতরে, যে সংখ্যা নিয়ে এখনই কাজ হচ্ছে তা রাখতে', 'Inside the processor, for the numbers being worked on right now'],
      ['কী-বোর্ড ও প্রিন্টারের বাফারে', 'In keyboard and printer buffers'],
      ['ক্যালকুলেটর ও ডিজিটাল ঘড়িতে', 'In calculators and digital clocks'],
    ] },
    { t: 'h', x: ['কাজ অনুযায়ী নাম', 'Names by use'] },
    { t: 'tbl', head: [['নাম', 'Name'], ['কাজ', 'Use']], rows: [
      [['অ্যাকুমুলেটর (Accumulator)', 'Accumulator'], ['গাণিতিক কাজের ফল রাখে', 'holds the result of arithmetic']],
      [['সাধারণ রেজিস্টার', 'General register'], ['যেকোনো তথ্য রাখতে', 'holds any data']],
      [['বিশেষ রেজিস্টার', 'Special register'], ['নির্দিষ্ট কাজে, যেমন পরের নির্দেশের ঠিকানা রাখা', 'a fixed job, such as the address of the next instruction']],
    ] },
    { t: 'exam', x: ['রেজিস্টারের তথ্য **অস্থায়ী**: বিদ্যুৎ গেলে মুছে যায়। এটি প্রসেসরের সবচেয়ে দ্রুত মেমরি।', 'Data in a register is **temporary**: it is lost when the power goes. It is the fastest memory in a processor.'] },
  ] },
  { id: '44-2', topic: 44, blocks: [
    { t: 'h', x: ['লেখো, রাখো, পড়ো', 'Write, hold, read'] },
    { t: 'w', w: 'preg', cap: ['D বদলাও, তারপর পালস দাও', 'Change D, then send a pulse'] },
    { t: 'mcq', x: [
      { q: ['32 বিটের একটি রেজিস্টারে কয়টি ফ্লিপ-ফ্লপ থাকে?', 'How many flip-flops are in a 32-bit register?'], o: [s('5'), s('8'), s('16'), s('32')], a: 3, w: ['প্রতি বিটে একটি। 5টি লাগে 32 পর্যন্ত গোনার কাউন্টারে, রেজিস্টারে নয়।', 'One per bit. Five is what a counter of 32 states needs, not a register.'] },
    ] },
  ] },

  // ───── বিষয় ৪৫
  { id: '45-1', topic: 45, open: true, blocks: [
    { t: 'p', x: ['গঠন অনুযায়ী রেজিস্টার দুই রকম। তফাতটি তথ্য ঢোকার পথে।', 'By structure there are two kinds of register. They differ in how the data goes in.'] },
    { t: 'h', x: ['প্যারালাল লোড বা বাফার রেজিস্টার', 'Parallel load (buffer) register'] },
    { t: 'p', x: ['প্রতিটি ফ্লিপ-ফ্লপের নিজের ইনপুট আছে। এক পালসেই সব বিট একসঙ্গে জমা হয়। আগের পৃষ্ঠার যন্ত্রটি এই ধরনের।', 'Each flip-flop has its own input, so one pulse stores all the bits. The device on the last page is of this kind.'] },
    { t: 'h', x: ['শিফট রেজিস্টার', 'Shift register'] },
    { t: 'def', x: ['যে রেজিস্টারে প্রতি ক্লক পালসে সব বিট এক ঘর করে ডানে বা বামে সরে, তাকে **শিফট রেজিস্টার (Shift Register)** বলে।', 'A **shift register (শিফট রেজিস্টার)** moves every bit one place to the right or left on each clock pulse.'] },
    { t: 'p', x: ['এখানে একটির $Q$ জোড়া থাকে পরেরটির $D$ তে। পালস এলে প্রত্যেকে পাশের জনের **পুরোনো** মান নেয়, তাই সবাই একসঙ্গে সরলেও গোলমাল হয় না।', 'The $Q$ of each joins the $D$ of the next. On a pulse each takes its neighbour\'s **old** value, so nothing is mixed up.'] },
    { t: 'h', x: ['উদাহরণ: 1011 কে ডানে সরানো, ঢুকছে 0', 'Example: shift 1011 right, with 0 entering'] },
    { t: 'tbl', mono: true, head: [['পালস', 'Pulse'], ['জমা', 'Stored'], ['বেরোল', 'Out'], ['দশমিকে', 'Decimal']], rows: [[['শুরু', 'start'], s('1011'), s('·'), s('11')], [['১', '1'], s('0101'), s('1'), s('5')], [['২', '2'], s('0010'), s('1'), s('2')], [['৩', '3'], s('0001'), s('0'), s('1')], [['৪', '4'], s('0000'), s('1'), s('0')]] },
  ] },
  { id: '45-2', topic: 45, blocks: [
    { t: 'h', x: ['শিফট রেজিস্টার চালাও', 'Run the shift register'] },
    { t: 'w', w: 'sreg', cap: ['দুই দিকেই চালাও, সংখ্যার কী হয় দেখো', 'Run it both ways and see what happens to the number'] },
    { t: 'mcq', x: [
      { q: ['0110 কে বামে এক ঘর সরিয়ে 0 ঢোকালে কত হয়?', '0110 is shifted left once and 0 enters. What is it now?'], o: [s('0011'), s('1100'), s('1101'), s('0100')], a: 1, w: ['6 হয়ে গেল 12। বামে সরানো মানে 2 দিয়ে গুণ।', '6 became 12. Shifting left multiplies by 2.'] },
    ] },
  ] },
  { id: '45-3', topic: 45, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'tbl', head: [['বিষয়', 'Point'], ['শিফট রেজিস্টার', 'Shift register'], ['প্যারালাল লোড রেজিস্টার', 'Parallel load register']], rows: [
      [['n বিট ঢোকাতে', 'To load n bits'], ['n টি পালস', 'n pulses'], ['১টি পালস', '1 pulse']],
      [['সংযোগ', 'Connection'], ['একটির Q পরেরটির D তে', 'Q of one to D of the next'], ['প্রতিটির আলাদা ইনপুট', 'a separate input for each']],
      [['কাজ', 'Use'], ['রাখা ও সরানো', 'holds and shifts'], ['শুধু রাখা', 'only holds']],
      [['উদাহরণ', 'Example'], ['সিরিয়াল অ্যাডার, চলন্ত লেখার ডিসপ্লে', 'serial adder, moving-text display'], ['ইনপুট ও আউটপুট বাফার', 'input and output buffers']],
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ['একটি ডিজিটাল সাইনবোর্ডে আলোর সারি প্রতি সেকেন্ডে এক ঘর করে বামে সরে। প্রতিটি আলোর জন্য একটি করে ফ্লিপ-ফ্লপ আছে, মোট ১৬টি।', 'On a digital signboard a row of lights moves one place to the left every second. Each light has its own flip-flop, 16 in all.'], parts: [
      { q: ['ক. রেজিস্টার কী?', 'a. What is a register?'], a: ['একই ক্লকে চলা একগুচ্ছ ফ্লিপ-ফ্লপ, যা কয়েক বিট তথ্য সাময়িকভাবে ধরে রাখে।', 'A group of flip-flops on one clock that holds several bits for a short time.'] },
      { q: ['খ. রেজিস্টারে সাধারণত D ফ্লিপ-ফ্লপ ব্যবহার হয় কেন?', 'b. Why do registers usually use D flip-flops?'], a: ['পালসের পরে $Q = D$, অর্থাৎ ইনপুট হুবহু জমা হয়। আগের মান কী ছিল তা ভাবতে হয় না।', 'After the pulse $Q = D$, so the input is stored exactly. The old value does not matter.'] },
      { q: ['গ. সাইনবোর্ডটি কোন রেজিস্টার? 1001 এর দুই পালস পরের অবস্থা দেখাও, ঢুকছে 0।', 'c. Which register is the signboard? Show 1001 after two pulses with 0 entering.'], a: ['বামে সরা শিফট রেজিস্টার। 1001 থেকে 0010, তারপর 0100। প্রথম পালসে বামের 1 বেরিয়ে গেছে।', 'A left-shift register. 1001 becomes 0010 and then 0100. The left 1 dropped out on the first pulse.'] },
      { q: ['ঘ. পুরো সারির নকশা এক সেকেন্ডে বদলাতে চাইলে কী করবে?', 'd. How would you change the whole pattern within one second?'], a: ['শিফট রেজিস্টারে নতুন ১৬ বিট ঢোকাতে ১৬টি পালস, অর্থাৎ ১৬ সেকেন্ড লাগে। প্যারালাল লোড রেজিস্টারে এক পালসেই সব বদলায়, তবে ১৬টি আলাদা ইনপুট তার লাগবে।', 'A shift register needs 16 pulses, that is, 16 seconds, for 16 new bits. A parallel load register changes everything in one pulse, but it needs 16 separate input wires.'] },
    ] } },
  ] },

  // ───── বিষয় ৪৬
  { id: '46-1', topic: 46, open: true, blocks: [
    { t: 'def', x: ['ফ্লিপ-ফ্লপ দিয়ে তৈরি যে পর্যায়ক্রমিক বর্তনী তার ইনপুটে আসা **পালসের সংখ্যা গোনে**, তাকে **কাউন্টার (Counter)** বলে।', 'A **counter (কাউন্টার)** is a sequential circuit of flip-flops that **counts the pulses** arriving at its input.'] },
    { t: 'p', x: ['গণনার ফল থাকে ফ্লিপ-ফ্লপগুলোর $Q$ তে, বাইনারিতে। n টি ফ্লিপ-ফ্লপ থাকলে 0 থেকে 2ⁿ − 1 পর্যন্ত গোনা যায়, তারপর আবার 0।', 'The count stands in the $Q$ outputs, in binary. With n flip-flops it goes from 0 to 2ⁿ − 1 and then back to 0.'] },
    { t: 'h', x: ['মডিউলাস', 'Modulus'] },
    { t: 'def', x: ['একটি কাউন্টার মোট যতগুলো আলাদা অবস্থা দেখায়, তাকে তার **মডিউলাস (Modulus)** বা মোড নম্বর বলে। n টি ফ্লিপ-ফ্লপে সর্বোচ্চ 2ⁿ।', 'The number of different states a counter shows is its **modulus (মডিউলাস)**. With n flip-flops it is at most 2ⁿ.'] },
    { t: 'p', x: ['মডিউলাস 8 মানে 8 **পর্যন্ত** গোনা নয়। অবস্থা 8টি: 0 থেকে 7।', 'Modulus 8 does not mean counting **up to** 8. There are 8 states: 0 to 7.'] },
    { t: 'h', x: ['কোথায় ব্যবহার হয়', 'Where it is used'] },
    { t: 'ul', x: [
      ['ডিজিটাল ঘড়িতে সেকেন্ড, মিনিট ও ঘণ্টা গুনতে', 'In digital clocks, to count seconds, minutes and hours'],
      ['ঘটনা গুনতে, যেমন গাড়ি বা দর্শকের সংখ্যা', 'To count events, such as cars or visitors'],
      ['যন্ত্রের কাজের সময় ঠিক করতে ও ফ্রিকোয়েন্সি মাপতে', 'To time the steps of a machine and to measure frequency'],
      ['অ্যানালগ সংকেতকে ডিজিটালে বদলাতে', 'In changing analogue signals to digital'],
    ] },
  ] },
  { id: '46-2', topic: 46, blocks: [
    { t: 'h', x: ['কাউন্টারের অবস্থা চক্রে ঘোরে', 'The states go round in a cycle'] },
    { t: 'w', w: 'ring', cap: ['মডিউলাস বদলাও, পালস দাও', 'Change the modulus and send pulses'] },
    { t: 'qa', x: [
      { q: ['একটি ঘড়ির সেকেন্ডের কাউন্টারের মডিউলাস 60। কয়টি ফ্লিপ-ফ্লপ লাগে?', 'The seconds counter of a clock has modulus 60. How many flip-flops does it need?'], a: ['2⁵ = 32 যথেষ্ট নয়, 2⁶ = 64 যথেষ্ট। তাই ৬টি, আর ৪টি অবস্থা বাদ থাকে।', '2⁵ = 32 is not enough but 2⁶ = 64 is. So 6, with 4 states skipped.'] },
      { q: ['৩ বিটের কাউন্টারে ২০টি পালস দিলে শেষ অবস্থা কী?', 'What is the state of a 3-bit counter after 20 pulses?'], a: ['20 কে 8 দিয়ে ভাগ করলে ভাগশেষ 4, তাই 100 (000 থেকে শুরু ধরে)।', '20 divided by 8 leaves 4, so 100 (starting from 000).'] },
    ] },
  ] },

  // ───── বিষয় ৪৭
  { id: '47-1', topic: 47, open: true, blocks: [
    { t: 'p', x: ['গোনার রহস্যটি বাইনারি সারণিতেই আছে। প্রতিটি কলাম কখন বদলায় দেখো।', 'The secret of counting is in the binary table itself. See when each column changes.'] },
    { t: 'tbl', mono: true, head: [['পালস', 'Pulse'], s('$Q_2$'), s('$Q_1$'), s('$Q_0$')], rows: T(['0 0 0 0', '1 0 0 1', '2 0 1 0', '3 0 1 1', '4 1 0 0', '5 1 0 1', '6 1 1 0', '7 1 1 1']) },
    { t: 'ul', x: [
      ['$Q_0$ প্রতি পালসে বদলায়।', '$Q_0$ changes on every pulse.'],
      ['$Q_1$ বদলায় $Q_0$ যখন 1 থেকে 0 হয়, অর্থাৎ প্রতি ২ পালসে।', '$Q_1$ changes when $Q_0$ goes from 1 to 0, that is, every 2 pulses.'],
      ['$Q_2$ বদলায় $Q_1$ যখন 1 থেকে 0 হয়, অর্থাৎ প্রতি ৪ পালসে।', '$Q_2$ changes when $Q_1$ goes from 1 to 0, that is, every 4 pulses.'],
    ] },
    { t: 'p', x: ['তিনটি নিয়মেই মিল আছে: ডানের ঘরটি 1 থেকে 0 হলেই বামের ঘরটি উল্টায়। খাতায় যোগের সময় হাতের সংখ্যা যেমন বামে যায়, এখানেও তেমন।', 'The rules share one idea: when the place on the right goes from 1 to 0, the place on its left flips. It is like the carry moving left when you add on paper.'] },
  ] },
  { id: '47-1b', topic: 47, blocks: [
    { t: 'h', x: ['রিপল বা অ্যাসিনক্রোনাস কাউন্টার', 'Ripple (asynchronous) counter'] },
    { t: 'p', x: ['তাই $T = 1$ রাখা কয়েকটি T ফ্লিপ-ফ্লপ পরপর বসাও, আর **একটির $Q$ কে পরেরটির ক্লক** বানাও। বাইরের পালস যায় কেবল প্রথমটিতে, বাকিরা ঢেউয়ের মতো একে একে বদলায়। ঢেউ থেকেই নাম রিপল (Ripple)।', 'So put several T flip-flops with $T = 1$ in a row and make the **$Q$ of each the clock of the next**. The outside pulse goes only to the first, and the others change one after another like a ripple. That is where the name comes from.'] },
    { t: 'exam', x: ['ক্লকের মুখে ছোট বৃত্ত মানে ফ্লিপ-ফ্লপটি 1 থেকে 0 হওয়ার মুহূর্তে কাজ করে। উপরে গোনার জন্য এই বৃত্তটি দরকার, আঁকতে ভুলো না।', 'A small circle at the clock input means the flip-flop acts when the clock goes from 1 to 0. Counting up needs this circle, so do not leave it out.'] },
    { t: 'h', x: ['উদাহরণ: 011 থেকে 100', 'Example: from 011 to 100'] },
    { t: 'ol', x: [
      ['পালস আসে। $Q_0$ 1 থেকে 0 হয়: 010।', 'The pulse arrives. $Q_0$ goes from 1 to 0: 010.'],
      ['$Q_0$ নামায় FF1 উল্টায়, $Q_1$ 1 থেকে 0 হয়: 000।', 'Because $Q_0$ fell, FF1 flips and $Q_1$ goes from 1 to 0: 000.'],
      ['$Q_1$ নামায় FF2 উল্টায়, $Q_2$ 0 থেকে 1 হয়: 100।', 'Because $Q_1$ fell, FF2 flips and $Q_2$ goes from 0 to 1: 100.'],
    ] },
    { t: 'p', x: ['মাঝের 010 ও 000 থাকে খুব অল্প সময়, একটি ফ্লিপ-ফ্লপ বদলাতে যতটুকু লাগে। বিট বাড়লে এই দেরি যোগ হতে থাকে।', 'The in-between values 010 and 000 last only as long as one flip-flop takes to change. With more bits these delays add up.'] },
    { t: 'mcq', x: [{ q: ['৩ বিটের রিপল কাউন্টারে 111 থেকে পরের অবস্থায় যেতে কয়টি ফ্লিপ-ফ্লপ বদলায়?', 'How many flip-flops change when a 3-bit ripple counter moves on from 111?'], o: [['১টি', '1'], ['২টি', '2'], ['৩টি', '3'], ['একটিও নয়', 'none']], a: 2, w: ['111 থেকে 000: তিনটিই 1 থেকে 0 হয়, একে একে।', '111 becomes 000: all three go from 1 to 0, one after another.'] }] },
  ] },
  { id: '47-2', topic: 47, blocks: [
    { t: 'h', x: ['রিপল কাউন্টার চালাও', 'Run the ripple counter'] },
    { t: 'w', w: 'ripple', cap: ['011 থেকে 100 হওয়ার সময় তিনটি কীভাবে একে একে বদলায় দেখো', 'Watch the three change one by one from 011 to 100'] },
    { t: 'p', x: ["$Q$ এর জায়গায় $Q'$ কে পরেরটির ক্লক বানালে কাউন্টার **নিচের দিকে** গোনে: 111, 110, 101। একে ডাউন কাউন্টার বলে।", "If $Q'$ is used as the next clock in place of $Q$, the counter goes **down**: 111, 110, 101. This is a down counter."] },
  ] },
  { id: '47-3', topic: 47, blocks: [
    { t: 'h', x: ['সিনক্রোনাস কাউন্টার', 'Synchronous counter'] },
    { t: 'p', x: ['রিপল কাউন্টারে বিট বেশি হলে শেষ ফ্লিপ-ফ্লপ পর্যন্ত ঢেউ পৌঁছাতে দেরি হয়। **সিনক্রোনাস (Synchronous)** কাউন্টারে সবাই একই ক্লক পায়, তাই একসঙ্গে বদলায়। কে বদলাবে, তা ঠিক করে $T$: নিচের সব $Q$ যখন 1, তখনই $T = 1$।', 'With many bits, the ripple takes time to reach the last flip-flop. In a **synchronous (সিনক্রোনাস)** counter all share one clock and change together. $T$ decides who changes: it is 1 only when every lower $Q$ is 1.'] },
    { t: 'eq', x: ['T_0 = 1', 'T_1 = Q_0', 'T_2 = Q_0.Q_1'] },
    { t: 'w', w: 'sync' },
  ] },
  { id: '47-4', topic: 47, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'tbl', head: [['বিষয়', 'Point'], ['রিপল', 'Ripple'], ['সিনক্রোনাস', 'Synchronous']], rows: [
      [['ক্লক', 'Clock'], ['শুধু প্রথমটিতে', 'only to the first'], ['সবগুলোতে', 'to all']], [['বদলায়', 'Change'], ['একে একে', 'one by one'], ['একসঙ্গে', 'together']], [['গতি', 'Speed'], ['ধীর', 'slower'], ['দ্রুত', 'faster']], [['বাড়তি গেট', 'Extra gates'], ['লাগে না', 'none'], ['AND গেট', 'AND gates']],
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ['একটি গ্যারেজে ১৪টি গাড়ি রাখা যায়। ঢোকার মুখে সেন্সর প্রতি গাড়িতে একটি পালস পাঠায়, আর একটি কাউন্টার তা গোনে।', 'A garage holds 14 cars. A sensor at the entrance sends a pulse for each car, and a counter counts them.'], parts: [
      { q: ['ক. মডিউলাস কী?', 'a. What is the modulus?'], a: ['একটি কাউন্টার মোট যতগুলো আলাদা অবস্থা দেখায়।', 'The number of different states a counter shows.'] },
      { q: ['খ. কাউন্টারকে পর্যায়ক্রমিক বর্তনী বলা হয় কেন?', 'b. Why is a counter called a sequential circuit?'], a: ['পরের সংখ্যাটি নির্ভর করে এখনকার সংখ্যার উপর, অর্থাৎ আগের অবস্থা মনে রাখতে হয়।', 'The next number depends on the present one, so the previous state must be remembered.'] },
      { q: ['গ. কমপক্ষে কয়টি ফ্লিপ-ফ্লপ লাগবে? পাঁচটি গাড়ি ঢোকার পরে অবস্থা কী?', 'c. At least how many flip-flops are needed? What is the state after five cars?'], a: ['0 থেকে 14 মোট ১৫টি অবস্থা। 2³ = 8 কম, 2⁴ = 16 যথেষ্ট, তাই ৪টি। পাঁচটি গাড়ির পরে 0101।', 'From 0 to 14 there are 15 states. 2³ = 8 is too few and 2⁴ = 16 is enough, so 4. After five cars the state is 0101.'] },
      { q: ['ঘ. বের হওয়ার গাড়ি হিসাবে নিতে কী বদলাতে হবে?', 'd. What must change to take leaving cars into account?'], a: ["ঢুকলে সংখ্যা বাড়বে, বেরোলে কমবে, তাই আপ-ডাউন কাউন্টার লাগবে। বেরোনোর মুখে আরেকটি সেন্সর বসবে। নিচে গোনার সময় পরের ফ্লিপ-ফ্লপের ক্লক নিতে হবে $Q'$ থেকে।", "The number goes up on entry and down on exit, so an up-down counter is needed, with a second sensor at the exit. When counting down, the next flip-flop takes its clock from $Q'$."] },
    ] } },
  ] },
  { id: 'test-15', title: ['অনুশীলন পরীক্ষা: রেজিস্টার ও কাউন্টার', 'Practice test: registers and counters'], open: true, blocks: [
    { t: 'mcq', x: [
      { q: ['রেজিস্টারের মূল উপাদান কোনটি?', 'What is a register mainly made of?'], o: [['ডিকোডার', 'decoders'], ['ফ্লিপ-ফ্লপ', 'flip-flops'], ['অ্যাডার', 'adders'], ['এনকোডার', 'encoders']], a: 1, w: ['প্রতিটি ফ্লিপ-ফ্লপ এক বিট রাখে।', 'Each flip-flop holds one bit.'] },
      { q: ['৮ বিটের শিফট রেজিস্টারে এক তার দিয়ে ৮টি বিট ঢোকাতে কয়টি পালস লাগে?', 'How many pulses load 8 bits through one wire into an 8-bit shift register?'], o: [s('1'), s('3'), s('8'), s('16')], a: 2, w: ['প্রতি পালসে একটি বিট ঢোকে।', 'One bit enters on each pulse.'] },
      { q: ['0011 কে বামে দুই ঘর সরিয়ে 0 ঢোকালে দশমিকে কত হয়?', '0011 is shifted left twice with 0 entering. What is it in decimal?'], o: [s('6'), s('9'), s('1'), s('12')], a: 3, w: ['3 থেকে 6, তারপর 12। বাইনারিতে 1100।', '3 to 6, then 12. In binary 1100.'] },
      { q: ['মডিউলাস 10 কাউন্টারে কমপক্ষে কয়টি ফ্লিপ-ফ্লপ লাগে?', 'At least how many flip-flops does a modulus-10 counter need?'], o: [s('4'), s('3'), s('5'), s('10')], a: 0, w: ['3টিতে 8টি অবস্থা, কম পড়ে। 4টিতে 16টি, তার 10টি কাজে লাগে।', '3 give 8 states, too few. 4 give 16, of which 10 are used.'] },
    ] },
  ] },
  { id: 'test-16', title: ['অনুশীলন পরীক্ষা: রেজিস্টার ও কাউন্টার', 'Practice test: registers and counters'], blocks: [
    { t: 'mcq', from: 5, x: [
      { q: ['৪ বিটের কাউন্টার সর্বোচ্চ কত পর্যন্ত গোনে?', 'What is the largest number a 4-bit counter shows?'], o: [s('16'), s('15'), s('8'), s('4')], a: 1, w: ['অবস্থা 16টি, কিন্তু শুরু 0 থেকে, তাই শেষ 15।', 'There are 16 states, but they start at 0, so the last is 15.'] },
      { q: ['কোন কাউন্টারে একটি ফ্লিপ-ফ্লপের আউটপুট পরেরটির ক্লক হয়?', 'In which counter is the output of one flip-flop the clock of the next?'], o: [['রিপল', 'ripple'], ['সিনক্রোনাস', 'synchronous'], ['দুটিতেই', 'both'], ['কোনোটিতেই নয়', 'neither']], a: 0, w: ['সিনক্রোনাসে সবাই একই ক্লক পায়।', 'In a synchronous counter all share the same clock.'] },
      { q: ['৩ বিটের আপ কাউন্টার 111 এ আছে। পরের পালসে কী হবে?', 'A 3-bit up counter is at 111. What comes on the next pulse?'], o: [s('1000'), s('110'), s('111'), s('000')], a: 3, w: ['৩ বিটে 8 লেখা যায় না, তাই আবার 000।', '3 bits cannot hold 8, so it returns to 000.'] },
      { q: ['৩ বিটের সিনক্রোনাস কাউন্টারে $Q_2$ বদলায় কখন?', 'When does $Q_2$ change in a 3-bit synchronous counter?'], o: [['প্রতি পালসে', 'on every pulse'], ['$Q_0 = 1$ হলেই', 'whenever $Q_0 = 1$'], ['$Q_0$ ও $Q_1$ দুটিই 1 হলে', 'when $Q_0$ and $Q_1$ are both 1'], ['$Q_1 = 0$ হলে', 'when $Q_1 = 0$']], a: 2, w: ['$T_2 = Q_0.Q_1$। তাই 011 ও 111 এর পরের পালসে।', '$T_2 = Q_0.Q_1$, so on the pulse after 011 and after 111.'] },
    ] },
    { t: 'p', x: ['দুই পৃষ্ঠায় ৮টির মধ্যে ৬টির কম ঠিক হলে কাউন্টারের ল্যাবটি আরেকবার চালাও।', 'Fewer than 6 of 8 right? Run the counter lab once more.'] },
  ] },

  // ───── পুরো অধ্যায়ের পুনরালোচনা
  { id: 'full-1', title: ['পূর্ণ সূত্রপত্র ১: বুলিয়ান সূত্র', 'Full formula sheet 1: Boolean laws'], open: true, blocks: [
    { t: 'tbl', head: [['সূত্র', 'Law'], ['যোগের রূপ', 'OR form'], ['গুণের রূপ', 'AND form']], rows: [
      [['পরিচিতি', 'Identity'], ...F('A+0 = A', 'A.1 = A')], [['কর্তৃত্ব', 'Dominance'], ...F('A+1 = 1', 'A.0 = 0')], [['অপরিবর্তনীয়', 'Idempotent'], ...F('A+A = A', 'A.A = A')], [['পূরক', 'Complement'], ...F("A+A' = 1", "A.A' = 0")], [['দ্বৈত পরিপূরক', 'Double negation'], ...F("(A')' = A"), s('')],
      [['বিনিময়', 'Commutative'], ...F('A+B = B+A', 'A.B = B.A')], [['অনুষঙ্গ', 'Associative'], ...F('A+(B+C) = (A+B)+C', 'A.(B.C) = (A.B).C')], [['বিভাজন', 'Distributive'], ...F('A+B.C = (A+B).(A+C)', 'A.(B+C) = A.B+A.C')], [['সহায়ক', 'Absorption'], ...F('A+A.B = A', 'A.(A+B) = A')], [s(''), ...F("A+A'.B = A+B", "A.(A'+B) = A.B")], [['ডি-মরগ্যান', 'De Morgan'], ...F("(A+B)' = A'.B'", "(A.B)' = A'+B'")],
    ] },
    { t: 'p', x: ['**দ্বৈত নীতি:** $+$ ও $.$ অদলবদল, 0 ও 1 অদলবদল, চলক একই। উপরের দুই কলাম একে অপরের দ্বৈত।', '**Duality:** swap $+$ with $.$ and 0 with 1, and leave the variables. The two columns above are duals.'] },
    { t: 'p', x: ['**ক্রম:** বন্ধনী, NOT, AND, OR।', '**Order:** brackets, NOT, AND, OR.'] },
  ] },
  { id: 'full-2', title: ['পূর্ণ সূত্রপত্র ২: গেট', 'Full formula sheet 2: gates'], open: true, blocks: [
    { t: 'sym' },
    { t: 'eq', x: ["A⊕B = A'.B+A.B'", "(A⊕B)' = A.B+A'.B'"] },
    { t: 'tbl', mono: true, head: [['বানাতে লাগে', 'To build'], s('NOT'), s('AND'), s('OR'), s('XOR'), s('XNOR')], rows: [[s('NAND'), s('1'), s('2'), s('3'), s('4'), s('5')], [s('NOR'), s('1'), s('3'), s('2'), s('5'), s('4')]] },
  ] },
  { id: 'full-3', title: ['পূর্ণ সূত্রপত্র ৩: বর্তনী ও যন্ত্র', 'Full formula sheet 3: circuits and devices'], open: true, blocks: [
    { t: 'tbl', head: [['আকার', 'Form'], ['সারি', 'Rows'], ['পদ', 'Terms'], ['জোড়া', 'Joined by']], rows: [[s('SOP'), ['Y = 1', 'Y = 1'], ['মিনটার্ম: 1 হলে চলক', 'minterms: variable for 1'], ['যোগ', 'OR']], [s('POS'), ['Y = 0', 'Y = 0'], ['ম্যাক্সটার্ম: 0 হলে চলক', 'maxterms: variable for 0'], ['গুণ', 'AND']]] },
    { t: 'h', x: ['অ্যাডার', 'Adders'] },
    { t: 'tbl', head: [['ধরন', 'Kind'], ['যোগফল', 'Sum'], ['ক্যারি', 'Carry'], s('NAND'), s('NOR')], rows: [[['হাফ', 'Half'], ...F('A⊕B', 'A.B'), s('5'), s('5')], [['ফুল', 'Full'], ...F('A⊕B⊕C_i', 'A.B+B.C_i+A.C_i'), s('9'), s('9')]] },
    { t: 'h', x: ['n দিয়ে হিসাব', 'Counting with n'] },
    { t: 'tbl', head: [['যন্ত্র', 'Device'], ['মনে রাখো', 'Remember']], rows: [
      [['সত্যক সারণি', 'Truth table'], ['n চলকে 2ⁿ সারি', '2ⁿ rows for n variables']],
      [['এনকোডার, ডিকোডার', 'Encoder, decoder'], ['এনকোডার 2ⁿ থেকে n, ডিকোডার n থেকে 2ⁿ', 'encoder 2ⁿ to n, decoder n to 2ⁿ']],
      [['n বিটের অ্যাডার', 'n-bit adder'], ['সিরিয়ালে n পালস, প্যারালালে n টি ফুল অ্যাডার', 'serial: n pulses; parallel: n full adders']],
      [['রেজিস্টার', 'Register'], ['n বিটে n টি ফ্লিপ-ফ্লপ', 'n flip-flops for n bits']], [['কাউন্টার', 'Counter'], ['n টি ফ্লিপ-ফ্লপে গোনে 0 থেকে 2ⁿ − 1', 'n flip-flops count 0 to 2ⁿ − 1']],
    ] },
    { t: 'h', x: ['ফ্লিপ-ফ্লপের নতুন Q', 'New Q of flip-flops'] },
    { t: 'tbl', mono: true, head: [s('SR'), s('D'), s('JK'), s('T')], rows: [F("S+R'.Q", 'D', "J.Q'+K'.Q", 'T⊕Q')] },
  ] },
  { id: 'gloss-1', title: ['গুরুত্বপূর্ণ সংজ্ঞা', 'Key definitions'], open: true, blocks: [
    { t: 'tbl', head: [['শব্দ', 'Term'], ['এক কথায়', 'In short']], rows: [
      [['বুলিয়ান বীজগণিত (Boolean Algebra)', 'Boolean algebra (বুলিয়ান বীজগণিত)'], ['কেবল 0 ও 1 নিয়ে যুক্তির গণিত; ১৮৪৭ সালে জর্জ বুল দেন', 'the algebra of logic with only 0 and 1; given by George Boole in 1847']],
      [['সত্যক সারণি (Truth Table)', 'Truth table (সত্যক সারণি)'], ['সব ইনপুট বিন্যাসে আউটপুটের তালিকা', 'the output for every combination of inputs']],
      [['লজিক গেট (Logic Gate)', 'Logic gate (লজিক গেট)'], ['একটি বুলিয়ান অপারেশন করে এমন বর্তনী', 'a circuit that does one Boolean operation']],
      [['সর্বজনীন গেট (Universal Gate)', 'Universal gate (সর্বজনীন গেট)'], ['যা একাই সব মৌলিক গেটের কাজ করে', 'one that alone can do the work of all basic gates']],
      [['দ্বৈত নীতি (Duality)', 'Duality (দ্বৈত নীতি)'], ['AND ও OR, 0 ও 1 বদলালে আরেকটি সত্য সূত্র মেলে', 'swapping AND with OR and 0 with 1 gives another true law']],
      [['মিনটার্ম (Minterm)', 'Minterm (মিনটার্ম)'], ['সব চলক আছে এমন গুণ পদ', 'a product term with every variable']],
      [['ম্যাক্সটার্ম (Maxterm)', 'Maxterm (ম্যাক্সটার্ম)'], ['সব চলক আছে এমন যোগ পদ', 'a sum term with every variable']],
      [['সমবায় বর্তনী (Combinational)', 'Combinational circuit (সমবায় বর্তনী)'], ['আউটপুট শুধু এখনকার ইনপুটে নির্ভর করে', 'output depends only on present inputs']],
      [['পর্যায়ক্রমিক বর্তনী (Sequential)', 'Sequential circuit (পর্যায়ক্রমিক বর্তনী)'], ['আগের অবস্থাও মনে রাখে', 'also remembers the previous state']],
    ] },
  ] },
  { id: 'gloss-2', title: ['গুরুত্বপূর্ণ সংজ্ঞা', 'Key definitions'], blocks: [
    { t: 'tbl', head: [['শব্দ', 'Term'], ['এক কথায়', 'In short']], rows: [
      [['এনকোডার (Encoder)', 'Encoder (এনকোডার)'], ['সক্রিয় লাইন থেকে বাইনারি কোড', 'active line to binary code']],
      [['ডিকোডার (Decoder)', 'Decoder (ডিকোডার)'], ['বাইনারি কোড থেকে একটি সক্রিয় লাইন', 'binary code to one active line']],
      [['হাফ অ্যাডার (Half Adder)', 'Half adder (হাফ অ্যাডার)'], ['দুই বিট যোগ করে', 'adds two bits']],
      [['ফুল অ্যাডার (Full Adder)', 'Full adder (ফুল অ্যাডার)'], ['ক্যারিসহ তিন বিট যোগ করে', 'adds three bits, one a carry']],
      [['ক্যারি (Carry)', 'Carry (ক্যারি)'], ['যোগের যে অংশ পরের ঘরে যায়', 'the part of a sum that goes to the next column']],
      [['ফ্লিপ-ফ্লপ (Flip-Flop)', 'Flip-flop (ফ্লিপ-ফ্লপ)'], ['এক বিট মনে রাখা বর্তনী', 'a circuit that remembers one bit']],
      [['ক্লক পালস (Clock Pulse)', 'Clock pulse (ক্লক পালস)'], ['নিয়মিত 0, 1, 0 হওয়া তাল দেওয়ার সংকেত', 'a regular 0, 1, 0 signal that keeps the beat']],
      [['টগল (Toggle)', 'Toggle (টগল)'], ['Q উল্টে যাওয়া', 'Q changing to its opposite']],
      [['রেজিস্টার (Register)', 'Register (রেজিস্টার)'], ['কয়েক বিট রাখার একগুচ্ছ ফ্লিপ-ফ্লপ', 'a group of flip-flops holding several bits']],
      [['কাউন্টার (Counter)', 'Counter (কাউন্টার)'], ['পালস গোনার বর্তনী', 'a circuit that counts pulses']],
      [['মডিউলাস (Modulus)', 'Modulus (মডিউলাস)'], ['কাউন্টারের মোট অবস্থার সংখ্যা', 'the number of states of a counter']],
    ] },
  ] },
  { id: 'board-1', title: ['বাড়তি সরলীকরণ', 'More simplification'], open: true, blocks: [
    { t: 'p', x: ['বোর্ড পরীক্ষায় এ ধরনের রাশি বারবার আসে। আগে খাতায় করো, তারপর ধাপ মিলিয়ে নাও।', 'Expressions like these keep appearing in board exams. Do them on paper first, then check the steps.'] },
    { t: 'w', w: 'simp3' },
  ] },
  { id: 'model-1', title: ['মডেল টেস্ট: বহুনির্বাচনি', 'Model test: multiple choice'], open: true, blocks: [{ t: 'w', w: 'model' }] },
  { id: 'model-2', title: ['মডেল টেস্ট: সৃজনশীল', 'Model test: creative questions'], open: true, blocks: [
    { t: 'p', x: ['প্রতিটির মান ১০ (ক ১, খ ২, গ ৩, ঘ ৪)। লিখে তারপর উত্তর খোলো।', 'Each has 10 marks (a 1, b 2, c 3, d 4). Write first, then open the answers.'] },
    { t: 'h', x: ['প্রশ্ন ১', 'Question 1'] },
    { t: 'cq', x: { stem: ["একটি বর্তনীর আউটপুট $F = A'.B.C+A.B'.C+A.B.C'+A.B.C$।", "The output of a circuit is $F = A'.B.C+A.B'.C+A.B.C'+A.B.C$."], parts: [
      { q: ['ক. সত্যক সারণি কী?', 'a. What is a truth table?'], a: ['ইনপুটের সব বিন্যাস ও প্রতিটির আউটপুটের তালিকা।', 'A list of all input combinations with the output of each.'] },
      { q: ['খ. $A+A = A$ কেন, $2A$ নয় কেন?', 'b. Why is $A+A = A$ and not twice $A$?'], a: ['বুলিয়ান যোগ মানে OR, আর মান কেবল 0 বা 1। §0+0 = 0§ ও §1+1 = 1§, তাই ফল $A$ ই থাকে।', 'Boolean addition is OR and values are only 0 or 1. §0+0 = 0§ and §1+1 = 1§, so the result stays $A$.'] },
      { q: ['গ. $F$ সরল করো।', 'c. Simplify $F$.'], a: ["$A.B.C$ কে আরও দুবার লিখে জোড়া বানাও: §A'.B.C+A.B.C = B.C§, §A.B'.C+A.B.C = A.C§, §A.B.C'+A.B.C = A.B§। তাই $F = A.B+B.C+A.C$।", "Write $A.B.C$ twice more and pair up: §A'.B.C+A.B.C = B.C§, §A.B'.C+A.B.C = A.C§, §A.B.C'+A.B.C = A.B§. So $F = A.B+B.C+A.C$."] },
      { q: ['ঘ. সরল $F$ শুধু NAND দিয়ে বাস্তবায়ন করো। এটি কোন যন্ত্রের কোন আউটপুট?', 'd. Build the simplified $F$ with NAND only. Which output of which device is it?'], a: ["§A.B+B.C+A.C = ((A.B)'.(B.C)'.(A.C)')'§। তিনটি দুই ইনপুটের NAND, আর তাদের আউটপুট একটি তিন ইনপুটের NAND এ, মোট ৪টি। $C$ কে আগের ক্যারি ধরলে এটি ফুল অ্যাডারের ক্যারি আউটপুট।", "§A.B+B.C+A.C = ((A.B)'.(B.C)'.(A.C)')'§. Three two-input NANDs feed one three-input NAND, 4 in all. Taking $C$ as the incoming carry, this is the carry output of a full adder."] },
    ] } },
    { t: 'h', x: ['প্রশ্ন ২', 'Question 2'] },
    { t: 'cq', x: { stem: ['X বর্তনী দুটি বিট যোগ করে। Y বর্তনী তিনটি বিট যোগ করে, তার একটি আগের ঘরের ক্যারি।', 'Circuit X adds two bits. Circuit Y adds three bits, one of which is the carry from the previous column.'], parts: [
      { q: ['ক. অ্যাডার কী?', 'a. What is an adder?'], a: ['যে সমবায় বর্তনী বাইনারি সংখ্যা যোগ করে।', 'A combinational circuit that adds binary numbers.'] },
      { q: ['খ. X দিয়ে কয়েক অঙ্কের সংখ্যা পুরো যোগ করা যায় না কেন?', 'b. Why can X alone not add numbers of several digits?'], a: ['X হাফ অ্যাডার, এতে আগের ঘরের ক্যারি ঢোকানোর ইনপুট নেই।', 'X is a half adder and has no input for the carry of the previous column.'] },
      { q: ['গ. Y এর সত্যক সারণি থেকে যোগফলের সমীকরণ বের করো।', 'c. Derive the sum equation of Y from its table.'], a: ["$S = 1$ হয় 001, 010, 100, 111 এ। $S = A'.B'.C_i+A'.B.C_i'+A.B'.C_i'+A.B.C_i$, যা সরল করলে $A⊕B⊕C_i$।", "$S = 1$ for 001, 010, 100, 111. $S = A'.B'.C_i+A'.B.C_i'+A.B'.C_i'+A.B.C_i$, which simplifies to $A⊕B⊕C_i$."] },
      { q: ['ঘ. X ব্যবহার করে Y বানানো সম্ভব, প্রমাণ করো।', 'd. Prove that Y can be built from X.'], a: ['প্রথম X দেয় $S_1 = A⊕B$, $C_1 = A.B$। দ্বিতীয় X এ $S_1$ ও $C_i$ দিলে $S = S_1⊕C_i$, $C_2 = S_1.C_i$। OR গেটে $C_o = C_1+C_2$, আর §A.B+C_i.(A⊕B) = A.B+B.C_i+A.C_i§। দুটি আউটপুটই Y এর।', 'The first X gives $S_1 = A⊕B$ and $C_1 = A.B$. Feed $S_1$ and $C_i$ to the second X: $S = S_1⊕C_i$ and $C_2 = S_1.C_i$. An OR gate gives $C_o = C_1+C_2$, and §A.B+C_i.(A⊕B) = A.B+B.C_i+A.C_i§. Both outputs are those of Y.'] },
    ] } },
  ] },
  { id: 'model-3', title: ['মডেল টেস্ট: সৃজনশীল', 'Model test: creative questions'], blocks: [
    { t: 'h', x: ['প্রশ্ন ৩', 'Question 3'] },
    { t: 'cq', x: { stem: ["একটি বর্তনীতে $A$ ও $B$ যায় NAND গেটে, $A'$ ও $B'$ যায় আরেকটি NAND গেটে। দুটির আউটপুট যায় একটি AND গেটে, ফল $Y$।", "In a circuit $A$ and $B$ enter a NAND gate, and $A'$ and $B'$ enter another NAND gate. Both outputs enter an AND gate, giving $Y$."], parts: [
      { q: ['ক. যৌগিক গেট কী?', 'a. What is a compound gate?'], a: ['মৌলিক গেট মিলিয়ে তৈরি গেট, যেমন NAND ও NOR।', 'A gate made by combining basic gates, such as NAND and NOR.'] },
      { q: ['খ. NAND কে সর্বজনীন গেট বলা হয় কেন?', 'b. Why is NAND called a universal gate?'], a: ['শুধু NAND দিয়েই NOT, AND ও OR বানানো যায়, আর এই তিনটি দিয়ে যেকোনো বর্তনী হয়।', 'NAND alone can make NOT, AND and OR, and those three can make any circuit.'] },
      { q: ['গ. $Y$ নির্ণয় করে সরল করো।', 'c. Find and simplify $Y$.'], a: ["$Y = (A.B)'.(A'.B')'$। দাগ ভাঙলে §(A.B)'.(A'.B')' = (A'+B').(A+B)§, গুণ করলে $A'.B+A.B'$, অর্থাৎ $A⊕B$।", "$Y = (A.B)'.(A'.B')'$. Breaking the bars, §(A.B)'.(A'.B')' = (A'+B').(A+B)§, which multiplies out to $A'.B+A.B'$, that is, $A⊕B$."] },
      { q: ['ঘ. কোন একটি গেট বদলালে $Y$ একটি XNOR হবে? যুক্তি দাও।', 'd. Which single gate change turns $Y$ into XNOR? Give reasons.'], a: ["শেষের AND এর জায়গায় NAND বসালে আউটপুট উল্টে যায়: $(A⊕B)'$, অর্থাৎ XNOR। বাকি বর্তনী একই থাকে।", "Replace the last AND with a NAND. The output is inverted to $(A⊕B)'$, which is XNOR. The rest of the circuit stays."] },
    ] } },
    { t: 'h', x: ['প্রশ্ন ৪', 'Question 4'] },
    { t: 'cq', x: { stem: ['একটি কুইজের যন্ত্রে ৮ জন প্রতিযোগীর ৮টি বোতাম। চাপলে নম্বরটি তিন বিটে কোড হয়ে ফ্লিপ-ফ্লপে জমা থাকে, আর তার বাতি জ্বলে। আরেকটি অংশ প্রশ্ন গোনে।', 'A quiz machine has 8 buttons for 8 players. A press becomes a 3-bit code kept in flip-flops, and that player\'s lamp lights. Another part counts the questions.'], parts: [
      { q: ['ক. ডিকোডার কী?', 'a. What is a decoder?'], a: ['n বিটের কোড নিয়ে সর্বাধিক 2ⁿ টি আউটপুটের কেবল একটিকে 1 করে এমন সমবায় বর্তনী।', 'A combinational circuit that takes an n-bit code and makes only one of at most 2ⁿ outputs 1.'] },
      { q: ['খ. বোতাম ছেড়ে দিলেও বাতি জ্বলে থাকে কীভাবে?', 'b. How does the lamp stay on after the button is released?'], a: ['কোডটি ফ্লিপ-ফ্লপে জমা থাকে। পরের পালস না আসা পর্যন্ত তার মান বদলায় না।', 'The code is stored in flip-flops, which do not change until the next pulse.'] },
      { q: ['গ. 5 নম্বর বোতামে তিন বিটের মান কত? $I_5$ কোন কোন সমীকরণে আছে?', 'c. What are the three bits for button 5? Which equations contain $I_5$?'], a: ['5 এর বাইনারি 101। তাই $A = 1$, $B = 0$, $C = 1$। $I_5$ আছে $A = I_4+I_5+I_6+I_7$ ও $C = I_1+I_3+I_5+I_7$ এ।', '5 is 101 in binary, so $A = 1$, $B = 0$, $C = 1$. $I_5$ is in $A = I_4+I_5+I_6+I_7$ and $C = I_1+I_3+I_5+I_7$.'] },
      { q: ['ঘ. ৩০টি প্রশ্ন গুনতে কী লাগবে? যন্ত্রটির সব অংশের নাম লেখো।', 'd. What is needed to count 30 questions? Name every part of the machine.'], a: ['0 থেকে 30 মোট ৩১টি অবস্থা, 2⁵ = 32, তাই ৫টি ফ্লিপ-ফ্লপের কাউন্টার। পুরো যন্ত্র: 8-থেকে-3 এনকোডার, ৩ বিটের প্যারালাল লোড রেজিস্টার, 3-থেকে-8 ডিকোডার, আর ৫ বিটের কাউন্টার।', 'From 0 to 30 there are 31 states and 2⁵ = 32, so a counter of 5 flip-flops. The machine has an 8-to-3 encoder, a 3-bit parallel load register, a 3-to-8 decoder and a 5-bit counter.'] },
    ] } },
  ] },
  { id: 'end', title: ['শেষ কথা', 'Closing note'], open: true, blocks: [
    { t: 'p', x: ['শুরু করেছিলে 0 আর 1 দিয়ে। এখন তুমি জানো সেই দুই অঙ্ক থেকে কীভাবে গেট হয়, গেট থেকে অ্যাডার ও ফ্লিপ-ফ্লপ, আর সেখান থেকে রেজিস্টার ও কাউন্টার। কম্পিউটারের ভেতরে এগুলোই আছে, শুধু সংখ্যায় অনেক বেশি।', 'You began with 0 and 1. Now you know how gates come from those two digits, how adders and flip-flops come from gates, and how registers and counters come from flip-flops. A computer holds the same things, only many more of them.'] },
    { t: 'h', x: ['পরীক্ষার আগের দিন', 'The day before the exam'] },
    { t: 'ol', x: [
      ['পূর্ণ সূত্রপত্রের তিনটি পৃষ্ঠা একবার দেখে নাও।', 'Go through the three pages of the full formula sheet.'],
      ['দুই হাফ অ্যাডারে ফুল অ্যাডারের প্রমাণ না দেখে লেখো।', 'Write the proof of the full adder from two half adders without looking.'],
      ['NAND ও NOR দিয়ে তিন মৌলিক গেট এঁকে দেখো।', 'Draw the three basic gates with NAND and with NOR.'],
      ['ক্যানভাসে নিজের একটি সমীকরণের বর্তনী বানাও।', 'Build the circuit of an equation of your own on the canvas.'],
      ['মডেল টেস্টের ভুলগুলোর বিষয় আবার পড়ো।', 'Read again the topics you missed in the model test.'],
    ] },
    { t: 'h', x: ['এই বই সম্পর্কে', 'About this book'] },
    { t: 'p', x: ['বিষয়ের ক্রম ও পরিভাষা মিলিয়ে দেখা হয়েছে মাহবুবুর রহমানের একাদশ-দ্বাদশ শ্রেণির তথ্য ও যোগাযোগ প্রযুক্তি বইয়ের সঙ্গে। লেখা, ছবি ও পরীক্ষাগার নতুন করে তৈরি।', 'The order of topics and the terms were checked against Mahbubur Rahman\'s ICT textbook for classes 11 and 12. The text, drawings and laboratories were made anew.'] },
  ] },
]
