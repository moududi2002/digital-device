import { s, type Page } from './types'

const T = (rows: string[]) => rows.map((r) => r.split(' ').map((x) => s(x.startsWith('$') ? x : x.replaceAll('_', ' '))))
const I4 = ['I_0', 'I_1', 'I_2', 'I_3'].map((x) => s(`$${x}$`))

export const A8: Page[] = [
  // ───── বিষয় ২৯
  { id: '29-1', topic: 29, open: true, blocks: [
    { t: 'p', x: ['কী-বোর্ডে 5 চাপলে কম্পিউটার "5" দেখে না, দেখে কিছু 0 আর 1। চাপা কী থেকে বাইনারি কোড বানানোর এই কাজটি করে এনকোডার।', 'When you press 5 on a keyboard, the computer does not see "5". It sees 0s and 1s. The circuit that turns the pressed key into a binary code is the encoder.'] },
    { t: 'def', x: ['যে সমবায় বর্তনী সর্বাধিক 2ⁿ টি ইনপুট লাইনের মধ্যে সক্রিয় লাইনটিকে n বিটের বাইনারি কোডে রূপান্তর করে, তাকে **এনকোডার (Encoder)** বলে।', 'An **encoder (এনকোডার)** is a combinational circuit that converts the active line, out of at most 2ⁿ input lines, into an n-bit binary code.'] },
    { t: 'p', x: ['**সমবায় বর্তনী (Combinational Circuit)** মানে আউটপুট শুধু এখনকার ইনপুটের উপর নির্ভর করে, আগের কিছু মনে রাখে না। এ পর্যন্ত বানানো সব বর্তনীই এমন।', 'In a **combinational circuit (সমবায় বর্তনী)** the output depends only on the present inputs. It remembers nothing. Every circuit so far has been of this kind.'] },
    { t: 'h', x: ['ইনপুট ও আউটপুটের সম্পর্ক', 'Inputs and outputs'] },
    { t: 'tbl', mono: true, head: [['আউটপুট n', 'Outputs n'], ['ইনপুট 2ⁿ', 'Inputs 2ⁿ'], ['নাম', 'Name']], rows: [[s('2'), s('4'), ['4-থেকে-2 এনকোডার', '4-to-2 encoder']], [s('3'), s('8'), ['8-থেকে-3 (অক্টাল) এনকোডার', '8-to-3 (octal) encoder']], [s('4'), s('16'), ['16-থেকে-4 এনকোডার', '16-to-4 encoder']]] },
    { t: 'p', x: ['দশমিকের জন্য লাগে 10টি ইনপুট। ৩ বিটে 8টির বেশি কোড হয় না, তাই আউটপুট নিতে হয় 4টি।', 'Decimal digits need 10 inputs. Three bits give only 8 codes, so 4 outputs are needed.'] },
    { t: 'exam', x: ['সাধারণ এনকোডারে **এক সময়ে একটিমাত্র ইনপুট 1** ধরা হয়। এই শর্তটি সংজ্ঞায় লিখো।', 'An ordinary encoder assumes that **only one input is 1 at a time**. Mention this condition in your definition.'] },
  ] },
  { id: '29-2', topic: 29, blocks: [
    { t: 'h', x: ['4-থেকে-2 এনকোডারের সমীকরণ', 'Equations of the 4-to-2 encoder'] },
    { t: 'p', x: ['ইনপুট $I_0$ থেকে $I_3$, আউটপুট $A$ ও $B$। কোন লাইনে 1, তার নম্বরটিই আউটপুটে বাইনারিতে আসে।', 'The inputs are $I_0$ to $I_3$ and the outputs are $A$ and $B$. The number of the active line appears at the output in binary.'] },
    { t: 'tbl', mono: true, head: [...I4, s('A'), s('B')], rows: T(['1 0 0 0 0 0', '0 1 0 0 0 1', '0 0 1 0 1 0', '0 0 0 1 1 1']) },
    { t: 'ol', x: [
      ['$A = 1$ হয়েছে $I_2$ ও $I_3$ এর সারিতে। তাই $A = I_2+I_3$।', '$A = 1$ in the rows of $I_2$ and $I_3$, so $A = I_2+I_3$.'],
      ['$B = 1$ হয়েছে $I_1$ ও $I_3$ এর সারিতে। তাই $B = I_1+I_3$।', '$B = 1$ in the rows of $I_1$ and $I_3$, so $B = I_1+I_3$.'],
    ] },
    { t: 'p', x: ['দুটি OR গেটেই কাজ শেষ। চারটি ইনপুটে বিন্যাস হতে পারত ১৬টি, কিন্তু এক সময়ে একটি লাইনই 1 হয় বলে সারণিতে মাত্র ৪টি সারি।', 'Two OR gates do the whole job. Four inputs could have 16 combinations, but only one line is 1 at a time, so the table has just 4 rows.'] },
    { t: 'h', x: ['সমীকরণ মনে রাখতে হয় না', 'No need to memorise'] },
    { t: 'p', x: ['লাইনের নম্বরটি বাইনারিতে লেখো। যে ঘরে 1, সেই আউটপুটের OR গেটে লাইনটি যাবে। 2 মানে 10, তাই $I_2$ যায় কেবল $A$ তে। 3 মানে 11, তাই $I_3$ যায় দুটিতেই।', 'Write the line number in binary. Wherever there is a 1, the line goes to that OR gate. 2 is 10, so $I_2$ goes only to $A$. 3 is 11, so $I_3$ goes to both.'] },
  ] },
  { id: '29-2b', topic: 29, blocks: [
    { t: 'h', x: ['সারণি থেকে A এর সমীকরণ', 'From the table to the equation of A'] },
    { t: 'p', x: ['সারণি থেকে সমীকরণ বের করার দুই পথই এখানে চালিয়ে দেখি। যে সারিতে $A = 1$, তার **মিনটার্ম** যোগ করলে SOP। যে সারিতে $A = 0$, তার **ম্যাক্সটার্ম** গুণ করলে POS।', 'Let us follow both routes from table to equation. Adding the **minterms** of rows where $A = 1$ gives SOP. Multiplying the **maxterms** of rows where $A = 0$ gives POS.'] },
    { t: 'w', w: 'dv-enc-A', cap: ['সারিতে চাপ দাও, পদটি কীভাবে হলো দেখাবে', 'Press a row to see how its term is made'] },
    { t: 'p', x: ["মিনটার্মটি ছোট হয় কেন? $I_2 = 1$ হলে বাকি তিন লাইন নিজে থেকেই 0। তাই $I_0'.I_1'.I_2.I_3'$ বলা আর শুধু $I_2$ বলা একই কথা। এক সময়ে একটি লাইন 1 হওয়ার শর্তটিই সমীকরণকে ছোট করে।", "Why does the minterm shrink? When $I_2 = 1$ the other three lines must be 0. So $I_0'.I_1'.I_2.I_3'$ says no more than $I_2$ does. The one-line-at-a-time condition is what shortens the equation."] },
  ] },
  { id: '29-2c', topic: 29, blocks: [
    { t: 'h', x: ['সারণি থেকে B এর সমীকরণ', 'From the table to the equation of B'] },
    { t: 'w', w: 'dv-enc-B', cap: ['একই চার সারি, এবার B এর কলাম দেখে', 'The same four rows, now reading the B column'] },
    { t: 'p', x: ['এখানে মিলটা লক্ষ করো। $B = 1$ যে দুই সারিতে, তার লাইন $I_1$ ও $I_3$। 1 এবং 3, দুটি নম্বরই বিজোড়, আর বিজোড় সংখ্যার শেষ বিট 1।', 'Notice the pattern. The rows with $B = 1$ belong to $I_1$ and $I_3$. Both 1 and 3 are odd, and the last bit of an odd number is 1.'] },
  ] },
  { id: '29-3', topic: 29, blocks: [
    { t: 'h', x: ['4-থেকে-2 এনকোডার চালাও', 'Run the 4-to-2 encoder'] },
    { t: 'w', w: 'enc4', cap: ['একটি লাইন চাপো, কোডটি আউটপুটে আসবে', 'Press a line and its code appears at the output'] },
    { t: 'p', x: ['ঘরটিতে টিক দিয়ে $I_1$ ও $I_2$ একসঙ্গে চাপো। আউটপুট আসে 11, যা আসলে $I_3$ এর কোড। তাই একসঙ্গে দুটি ইনপুট চলে না।', 'Tick the box and press $I_1$ and $I_2$ together. The output is 11, which is really the code of $I_3$. That is why two inputs cannot be active together.'] },
  ] },
  { id: '29-4', topic: 29, blocks: [
    { t: 'h', x: ['8-থেকে-3 এনকোডার', 'The 8-to-3 encoder'] },
    { t: 'w', w: 'enc8', cap: ['অক্টাল অঙ্ক 0 থেকে 7, আউটপুট তিন বিট', 'Octal digits 0 to 7 give three bits'] },
  ] },
  { id: '29-5', topic: 29, title: ['ব্যবহার ও অনুশীলন', 'Uses and practice'], blocks: [
    { t: 'ul', x: [
      ['কী-বোর্ড ও অন্য ইনপুট যন্ত্রে, চাপা কী থেকে কোড বানাতে', 'In keyboards and other input devices, to turn a key press into a code'],
      ['অক্ষর ও অঙ্ককে ASCII, EBCDIC বা BCD কোডে বদলাতে', 'To change letters and digits into ASCII, EBCDIC or BCD'],
      ['অনেক লাইনের খবর অল্প তারে পাঠাতে', 'To send the state of many lines over a few wires'],
    ] },
    { t: 'sum', x: ['2ⁿ ইনপুট, n আউটপুট, ভেতরে OR গেট। আউটপুট হলো সক্রিয় লাইনের নম্বর।', '2ⁿ inputs, n outputs, OR gates inside. The output is the number of the active line.'] },
    { t: 'mcq', x: [
      { q: ['একটি এনকোডারে 32টি ইনপুট। আউটপুট কয়টি?', 'An encoder has 32 inputs. How many outputs?'], o: [s('4'), s('5'), s('6'), s('16')], a: 1, w: ['32 হলো 2 এর পঞ্চম ঘাত, তাই n = 5।', '32 is 2 to the power 5, so n = 5.'] },
      { q: ['8-থেকে-3 এনকোডারে $I_6 = 1$ হলে $A,B,C$ কত?', 'In an 8-to-3 encoder, what are $A,B,C$ when $I_6 = 1$?'], o: [s('011'), s('101'), s('110'), s('111')], a: 2, w: ['6 এর বাইনারি 110।', '6 in binary is 110.'] },
      { q: ['এনকোডার বানাতে মূলত কোন গেট লাগে?', 'Which gate is an encoder mainly built from?'], o: [s('AND'), s('OR'), s('NOT'), s('XOR')], a: 1, w: ['প্রতিটি আউটপুট কয়েকটি ইনপুট লাইনের যোগ, তাই OR। AND দিয়ে তৈরি হয় ডিকোডার।', 'Each output is a sum of some input lines, so OR. AND gates build a decoder.'] },
    ] },
    { t: 'qa', x: [
      { q: ['একটি এনকোডারের ইনপুট 1024টি হলে আউটপুট কয়টি?', 'How many outputs for an encoder with 1024 inputs?'], a: ['1024 = 2¹⁰। তাই n = 10, আউটপুট 10টি।', '1024 = 2¹⁰, so n = 10 and there are 10 outputs.'] },
    ] },
  ] },

  // ───── বিষয় ৩০
  { id: '30-1', topic: 30, open: true, blocks: [
    { t: 'p', x: ['এনকোডার যা বানিয়েছে, তা মানুষকে আবার পড়ে শোনানো চাই। বাইনারি কোড দেখে ঠিক লাইনটি খুঁজে বের করে ডিকোডার।', 'What the encoder made has to be read back for people. The decoder takes a binary code and finds the right line.'] },
    { t: 'def', x: ['যে সমবায় বর্তনী n বিটের কোড ইনপুট নিয়ে সর্বাধিক 2ⁿ টি আউটপুট লাইনের **কেবল একটিকে** 1 করে, তাকে **ডিকোডার (Decoder)** বলে।', 'A **decoder (ডিকোডার)** is a combinational circuit that takes an n-bit code and makes **only one** of at most 2ⁿ output lines equal to 1.'] },
    { t: 'h', x: ['2-থেকে-4 ডিকোডার', 'The 2-to-4 decoder'] },
    { t: 'tbl', mono: true, head: [s('A'), s('B'), s('$D_0$'), s('$D_1$'), s('$D_2$'), s('$D_3$')], rows: T(['0 0 1 0 0 0', '0 1 0 1 0 0', '1 0 0 0 1 0', '1 1 0 0 0 1']) },
    { t: 'p', x: ['প্রতিটি আউটপুট একটিমাত্র সারিতে 1। ২৪ নম্বর বিষয়ের ভাষায়, প্রতিটি আউটপুট একটি **মিনটার্ম**।', 'Each output is 1 in exactly one row. In the words of topic 24, every output is a **minterm**.'] },
    { t: 'eq', x: ["D_0 = A'.B'", "D_1 = A'.B", "D_2 = A.B'", 'D_3 = A.B'] },
    { t: 'p', x: ['তাই লাগে ২টি NOT আর ৪টি AND গেট।', 'So it needs 2 NOT gates and 4 AND gates.'] },
  ] },
  { id: '30-1b', topic: 30, blocks: [
    { t: 'h', x: ['ডিকোডারে মিনটার্ম ও ম্যাক্সটার্ম', 'Minterms and maxterms in the decoder'] },
    { t: 'p', x: ['চারটি আউটপুটের প্রতিটির জন্য আলাদা সমীকরণ। একটি আউটপুট বেছে নিয়ে তার কলাম ধরে এগোও।', 'Each of the four outputs has its own equation. Pick an output and work down its column.'] },
    { t: 'w', w: 'dvs-dec', cap: ['সারিতে চাপ দাও, পদটি কীভাবে হলো দেখাবে', 'Press a row to see how its term is made'] },
    { t: 'p', x: ['প্রতিটি কলামে 1 একটিই, তাই SOP এ একটি মিনটার্ম আর সেটিই পূর্ণ সমীকরণ। POS এ আসে তিনটি ম্যাক্সটার্ম, সরল করলে সেই একই পদ। তাই ডিকোডারের জন্য SOP সহজ, আর এক একটি আউটপুট মানে এক একটি AND গেট।', 'Each column has a single 1, so the SOP is one minterm and that is already the full equation. The POS has three maxterms and simplifies to the same term. So SOP is the easy route for a decoder, and each output is one AND gate.'] },
  ] },
  { id: '30-2', topic: 30, blocks: [
    { t: 'h', x: ['2-থেকে-4 ডিকোডার চালাও', 'Run the 2-to-4 decoder'] },
    { t: 'w', w: 'dec4' },
    { t: 'h', x: ['কোথায় ব্যবহার হয়', 'Where it is used'] },
    { t: 'ul', x: [
      ['ডিসপ্লে ও অন্য আউটপুট যন্ত্রে, কোডকে পড়ার মতো রূপে আনতে', 'In displays, to make a code readable for people'],
      ['বাইনারি সংখ্যাকে দশমিকে দেখাতে', 'To show binary numbers in decimal'],
      ['মেমরির ঠিকানা দেখে ঠিক ঘরটি বেছে নিতে', 'To pick the right memory location from its address'],
    ] },
  ] },
  { id: '30-3', topic: 30, blocks: [
    { t: 'h', x: ['3-থেকে-8 ডিকোডার', 'The 3-to-8 decoder'] },
    { t: 'w', w: 'dec8', cap: ['ভেতরে ৩টি NOT ও ৮টি তিন ইনপুটের AND', 'Inside are 3 NOT gates and 8 three-input AND gates'] },
  ] },
  { id: '30-4', topic: 30, blocks: [
    { t: 'h', x: ['দুটি একসঙ্গে', 'The two together'] },
    { t: 'w', w: 'chain' },
    { t: 'h', x: ['এনকোডার ও ডিকোডারের পার্থক্য', 'Encoder and decoder compared'] },
    { t: 'tbl', head: [['বিষয়', 'Point'], ['এনকোডার', 'Encoder'], ['ডিকোডার', 'Decoder']], rows: [
      [['কাজ', 'Job'], ['লাইন থেকে কোড', 'line to code'], ['কোড থেকে লাইন', 'code to line']],
      [['ইনপুট', 'Inputs'], ['সর্বাধিক 2ⁿ', 'at most 2ⁿ'], s('n')],
      [['আউটপুট', 'Outputs'], s('n'), ['সর্বাধিক 2ⁿ', 'at most 2ⁿ']],
      [['মূল গেট', 'Main gate'], s('OR'), ['AND ও NOT', 'AND and NOT']],
      [['কোথায় থাকে', 'Found in'], ['ইনপুট যন্ত্রে, যেমন কী-বোর্ড', 'input devices (keyboard)'], ['আউটপুট যন্ত্রে, যেমন ডিসপ্লে', 'output devices (display)']],
    ] },
  ] },
  { id: '30-5', topic: 30, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'mcq', x: [
      { q: ['3-থেকে-8 ডিকোডারে $D_5$ এর সমীকরণ কোনটি?', 'What is the equation of $D_5$ in a 3-to-8 decoder?'], o: [s("$A'.B.C'$"), s("$A.B'.C$"), s("$A.B.C'$"), s('$A+C$')], a: 1, w: ["5 এর বাইনারি 101। 1 হলে চলক, 0 হলে পূরক: $A.B'.C$।", "5 is 101 in binary. Use the variable for 1 and its complement for 0: $A.B'.C$."] },
      { q: ['ডিকোডারের ইনপুট 9টি হলে আউটপুট সর্বাধিক কয়টি?', 'A decoder has 9 inputs. At most how many outputs?'], o: [s('18'), s('81'), s('256'), s('512')], a: 3, w: ['2⁹ = 512।', '2⁹ = 512.'] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ['একটি লিফটে তলা 0 থেকে 7। যাত্রী বোতাম চাপলে তলার নম্বর তিনটি তারে কোড হয়ে যায়। ভেতরের একটি বর্তনী সেই কোড পড়ে ঠিক তলার বাতি জ্বালায়।', 'A lift serves floors 0 to 7. When a passenger presses a button, the floor number travels as a code over three wires. A circuit inside reads the code and lights the lamp of that floor.'], parts: [
      { q: ['ক. এনকোডার কী?', 'a. What is an encoder?'], a: ['যে সমবায় বর্তনী সর্বাধিক 2ⁿ টি ইনপুট লাইনের সক্রিয়টিকে n বিটের কোডে রূপান্তর করে।', 'A combinational circuit that converts the active one of at most 2ⁿ input lines into an n-bit code.'] },
      { q: ['খ. তিনটি তারই কেন যথেষ্ট?', 'b. Why are three wires enough?'], a: ['তলা ৮টি, আর ৩ বিটে 2³ = 8টি আলাদা কোড হয়। তাই প্রতিটি তলার নিজের একটি কোড থাকে।', 'There are 8 floors, and 3 bits give 2³ = 8 different codes, so each floor has its own code.'] },
      { q: ['গ. বোতামের দিকের বর্তনীর সমীকরণগুলো লেখো।', 'c. Write the equations of the circuit on the button side.'], a: ['এটি 8-থেকে-3 এনকোডার: $A = I_4+I_5+I_6+I_7$, $B = I_2+I_3+I_6+I_7$, $C = I_1+I_3+I_5+I_7$।', 'It is an 8-to-3 encoder: $A = I_4+I_5+I_6+I_7$, $B = I_2+I_3+I_6+I_7$, $C = I_1+I_3+I_5+I_7$.'] },
      { q: ['ঘ. তলা বেড়ে 12টি হলে দুই পাশের বর্তনীতে কী বদলাবে? যুক্তি দাও।', 'd. What changes on both sides if there are 12 floors? Give reasons.'], a: ['৩ বিটে 8টির বেশি কোড হয় না, তাই তার লাগবে 4টি (2⁴ = 16)। এনকোডার হবে 12 ইনপুট ও 4 আউটপুটের, ডিকোডার হবে 4 ইনপুটের, যার 16টি আউটপুটের 12টি কাজে লাগবে।', 'Three bits give only 8 codes, so 4 wires are needed (2⁴ = 16). The encoder will have 12 inputs and 4 outputs. The decoder will have 4 inputs and use 12 of its 16 outputs.'] },
    ] } },
  ] },

  // ───── বিষয় ৩১
  { id: '31-1', topic: 31, open: true, blocks: [
    { t: 'p', x: ['সুইচ ছেড়ে দিলে কলিং বেল থেমে যায়, কিন্তু ঘরের বাতি জ্বলেই থাকে। বাতির সুইচ তার শেষ অবস্থা **মনে রাখে**। বর্তনীতে এই মনে রাখার কাজ করে ফ্লিপ-ফ্লপ।', 'A doorbell stops when you let go, but a room light stays on. The light switch **remembers** its last state. In circuits, the flip-flop does this remembering.'] },
    { t: 'def', x: ['যে বর্তনীর দুটি স্থায়ী অবস্থা আছে এবং যা নতুন নির্দেশ না আসা পর্যন্ত **এক বিট** তথ্য ধরে রাখে, তাকে **ফ্লিপ-ফ্লপ (Flip-Flop)** বলে।', 'A **flip-flop (ফ্লিপ-ফ্লপ)** is a circuit with two stable states that holds **one bit** until it is told to change.'] },
    { t: 'p', x: ["আউটপুট দুটি: $Q$ ও তার পূরক $Q'$। $Q = 1$ হলে অবস্থাটি **সেট (Set)**, $Q = 0$ হলে **রিসেট (Reset)**।", "It has two outputs, $Q$ and its complement $Q'$. When $Q = 1$ the state is **set (সেট)**; when $Q = 0$ it is **reset (রিসেট)**."] },
    { t: 'h', x: ['কীভাবে মনে রাখে', 'How it remembers'] },
    { t: 'p', x: ['দুটি গেট মুখোমুখি জুড়ে দেওয়া হয়: একটির আউটপুট অন্যটির ইনপুট। একে বলে **ফিডব্যাক (Feedback)**। দুই গেট একে অপরের মান ধরে রাখে, তাই ইনপুট সরে গেলেও আউটপুট টিকে থাকে।', 'Two gates are joined so that the output of each is an input of the other. This is **feedback (ফিডব্যাক)**. The gates hold each other in place, so the output stays even after the input is gone.'] },
    { t: 'tbl', head: [['সমবায় বর্তনী', 'Combinational circuit'], ['পর্যায়ক্রমিক বর্তনী (Sequential)', 'Sequential circuit']], rows: [
      [['শুধু এখনকার ইনপুট দেখে', 'uses only the present inputs'], ['এখনকার ইনপুট ও আগের অবস্থা দেখে', 'uses the inputs and the previous state']],
      [['স্মৃতি নেই', 'no memory'], ['স্মৃতি আছে', 'has memory']],
      [['গেট, এনকোডার, অ্যাডার', 'gates, encoder, adder'], ['ফ্লিপ-ফ্লপ, রেজিস্টার, কাউন্টার', 'flip-flop, register, counter']],
    ] },
  ] },
  { id: '31-2', topic: 31, blocks: [
    { t: 'h', x: ['সবচেয়ে সরল স্মৃতি: SR ল্যাচ', 'The simplest memory: the SR latch'] },
    { t: 'w', w: 'latch', cap: ['একটি ইনপুট বদলে আবার আগের মানে ফিরিয়ে দাও। Q কি ফিরে গেল?', 'Change an input and then put it back. Did Q go back too?'] },
    { t: 'p', x: ["NOR ল্যাচ কাজ করে ইনপুট **1** হলে। NAND ল্যাচ কাজ করে ইনপুট **0** হলে, তাই তার ইনপুটের নাম $S'$ ও $R'$। দুটির সারণি গুলিয়ে ফেলো না।", "A NOR latch acts when an input is **1**. A NAND latch acts when an input is **0**, so its inputs are called $S'$ and $R'$. Do not mix up the two tables."] },
  ] },
  { id: '31-3', topic: 31, blocks: [
    { t: 'h', x: ['ক্লক পালস', 'The clock pulse'] },
    { t: 'p', x: ['একটি যন্ত্রে হাজার হাজার ফ্লিপ-ফ্লপ থাকে। সবাই যার যার মতো বদলালে হিসাব গুলিয়ে যাবে। তাই সবাইকে একটি সাধারণ তাল দেওয়া হয়: **ক্লক পালস (Clock Pulse, CP)**, যা নিয়মিত 0 থেকে 1 হয়ে আবার 0 হয়।', 'A device has thousands of flip-flops. If each changed whenever it liked, the work would fall apart. So they share a common beat, the **clock pulse (ক্লক পালস, CP)**, which goes from 0 to 1 and back to 0 regularly.'] },
    { t: 'ul', x: [
      ['পালস না এলে ইনপুট যতই বদলাও, $Q$ বদলায় না।', 'Without a pulse, $Q$ does not change however much the inputs change.'],
      ['পালস এলে ইনপুট দেখে $Q$ এর নতুন মান ঠিক হয়।', 'When a pulse arrives, the inputs decide the new value of $Q$.'],
    ] },
    { t: 'h', x: ['ল্যাচ ও ফ্লিপ-ফ্লপ', 'Latch and flip-flop'] },
    { t: 'p', x: ['ক্লক ছাড়া বর্তনীটিকে সাধারণত **ল্যাচ (Latch)** বলে, আর ক্লকের তালে চললে **ফ্লিপ-ফ্লপ**। অনেক পাঠ্যবইয়ে দুটি নামই একই অর্থে লেখা থাকে। দুই স্থায়ী অবস্থার জন্য একে **বাইস্টেবল মাল্টিভাইব্রেটর** ও বলে।', 'Without a clock the circuit is usually called a **latch (ল্যাচ)**, and with a clock a **flip-flop**. Many textbooks use both names for the same thing. Because it has two stable states, it is also called a **bistable multivibrator**.'] },
    { t: 'h', x: ['কোথায় ব্যবহার হয়', 'Where it is used'] },
    { t: 'ul', x: [
      ['এক বিটের মেমরি হিসেবে', 'As one bit of memory'],
      ['রেজিস্টার ও কাউন্টার বানাতে', 'To build registers and counters'],
      ['এক অংশ থেকে অন্য অংশে তালে তালে তথ্য পাঠাতে', 'To pass data from one part to another in step'],
    ] },
    { t: 'exam', x: ['এই বইয়ের মূল পাঠ্যবইয়ে বলা আছে, ফ্লিপ-ফ্লপ সিলেবাসের আলাদা বিষয় নয়, রেজিস্টার বোঝার জন্য দেওয়া। তাই এর ধারণা ও সারণিতেই জোর দাও।', 'The textbook this book follows says the flip-flop is not a separate syllabus topic but is given to help you understand registers. Focus on the idea and the tables.'] },
  ] },
  { id: '31-4', topic: 31, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'sum', x: ['ফ্লিপ-ফ্লপ এক বিট ধরে রাখে। ফিডব্যাক দেয় স্মৃতি, ক্লক দেয় তাল।', 'A flip-flop holds one bit. Feedback gives it memory and the clock gives it the beat.'] },
    { t: 'mcq', x: [
      { q: ['একটি ফ্লিপ-ফ্লপ কত বিট তথ্য রাখে?', 'How many bits does one flip-flop store?'], o: [s('1'), s('2'), s('4'), s('8')], a: 0, w: ['$Q$ এর মান 0 বা 1, তাই এক বিট। আউটপুট দুটি হলেও দ্বিতীয়টি প্রথমটির পূরকমাত্র।', '$Q$ is 0 or 1, so one bit. There are two outputs, but the second is only the complement of the first.'] },
      { q: ['NOR ল্যাচে $S = 0$, $R = 0$, আগে $Q = 1$ ছিল। এখন $Q$ কত?', 'In a NOR latch $S = 0$, $R = 0$ and $Q$ was 1. What is $Q$ now?'], o: [s('0'), s('1'), ['নিষিদ্ধ', 'forbidden'], ['বলা যায় না', 'unknown']], a: 1, w: ['দুটিই 0 মানে ধরে রাখা, তাই আগের মান 1।', 'Both 0 means hold, so the old value 1 stays.'] },
      { q: ['কোনটি পর্যায়ক্রমিক বর্তনী?', 'Which one is a sequential circuit?'], o: [['ডিকোডার', 'decoder'], ['XOR গেট', 'XOR gate'], ['ফ্লিপ-ফ্লপ', 'flip-flop'], ['এনকোডার', 'encoder']], a: 2, w: ['শুধু ফ্লিপ-ফ্লপের আউটপুট আগের অবস্থার উপর নির্ভর করে।', 'Only the flip-flop\'s output depends on its previous state.'] },
    ] },
    { t: 'h', x: ['সংক্ষিপ্ত প্রশ্ন', 'Short questions'] },
    { t: 'qa', x: [
      { q: ['ফ্লিপ-ফ্লপকে মেমরির ক্ষুদ্রতম একক বলা হয় কেন?', 'Why is the flip-flop called the smallest unit of memory?'], a: ['তথ্যের ক্ষুদ্রতম একক বিট, আর একটি ফ্লিপ-ফ্লপ ঠিক একটি বিট ধরে রাখে। বেশি বিট রাখতে কয়েকটি ফ্লিপ-ফ্লপ পাশাপাশি লাগে।', 'The smallest unit of data is the bit, and one flip-flop holds exactly one bit. Several flip-flops side by side hold more.'] },
      { q: ['বিদ্যুৎ চলে গেলে ফ্লিপ-ফ্লপের তথ্যের কী হয়?', 'What happens to the stored bit when the power goes off?'], a: ['মুছে যায়। গেটগুলো একে অপরকে ধরে রাখে বিদ্যুতের জোরেই।', 'It is lost. The gates can hold each other only while they have power.'] },
    ] },
  ] },

  // ───── বিষয় ৩২
  { id: '32-1', topic: 32, open: true, blocks: [
    { t: 'p', x: ['ভেতরের স্মৃতি একই, তবে ইনপুটের ধরন বদলে চার রকম ফ্লিপ-ফ্লপ বানানো হয়। প্রতিটির নামই তার ইনপুটের নাম।', 'The memory inside is the same, but different inputs give four kinds of flip-flop. Each is named after its inputs.'] },
    { t: 'w', w: 'ffsym', cap: ['চার ফ্লিপ-ফ্লপের প্রতীক, ত্রিভুজ চিহ্নটি ক্লকের ইনপুট', 'Symbols of the four flip-flops; the triangle marks the clock input'] },
    { t: 'tbl', head: [['নাম', 'Name'], ['পুরো নাম', 'Full name'], ['এক কথায়', 'In a word']], rows: [
      [s('SR'), s('Set-Reset'), ['একটি ইনপুট 1 করে, অন্যটি 0 করে', 'one input makes Q 1, the other 0']],
      [s('D'), s('Data / Delay'), ['যা দেবে, তা-ই জমা হবে', 'stores whatever you give it']],
      [s('JK'), ['SR এর উন্নত রূপ', 'an improved SR'], ['11 দিলে টগল', 'toggles on 11']],
      [s('T'), s('Toggle'), ['1 দিলে প্রতি পালসে উল্টে যায়', 'flips on every pulse when T is 1']],
    ] },
    { t: 'h', x: ['সারণি পড়ার নিয়ম', 'Reading the tables'] },
    { t: 'p', x: ["সাধারণ সত্যক সারণিতে আউটপুট হয় 0 বা 1। এখানে **নতুন Q** এর ঘরে $Q$ লেখা মানে আগের মানই থাকবে, আর $Q'$ লেখা মানে আগের মান উল্টে যাবে।", "In an ordinary truth table the output is 0 or 1. Here, $Q$ in the **new Q** column means the old value stays, and $Q'$ means the old value flips."] },
  ] },
  { id: '32-2', topic: 32, blocks: [
    { t: 'h', x: ['SR ফ্লিপ-ফ্লপ', 'The SR flip-flop'] },
    { t: 'p', x: ['$S$ দিয়ে সেট, $R$ দিয়ে রিসেট। দুটি একসঙ্গে 1 দেওয়া যায় না।', '$S$ sets and $R$ resets. The two must not be 1 together.'] },
    { t: 'w', w: 'ff-SR' },
  ] },
  { id: '32-3', topic: 32, blocks: [
    { t: 'h', x: ['D ফ্লিপ-ফ্লপ', 'The D flip-flop'] },
    { t: 'p', x: ['একটি ইনপুট $D$, আর তার পূরক যায় অন্য গেটে। তাই 11 কখনো আসে না। পালসে $D$ এর মান $Q$ তে জমা হয়।', 'There is one input, $D$, and its complement goes to the other gate, so 11 never happens. On a pulse the value of $D$ is stored in $Q$.'] },
    { t: 'w', w: 'ff-D' },
  ] },
  { id: '32-4', topic: 32, blocks: [
    { t: 'h', x: ['JK ফ্লিপ-ফ্লপ', 'The JK flip-flop'] },
    { t: 'p', x: ["$J$ সেট, $K$ রিসেট। আউটপুট ঘুরে ইনপুট গেটে আসে, তাই 11 দিলে গোলমাল না হয়ে $Q$ উল্টে যায়।", "$J$ sets and $K$ resets. The outputs come back to the input gates, so 11 flips $Q$ instead of causing trouble."] },
    { t: 'w', w: 'ff-JK' },
  ] },
  { id: '32-5', topic: 32, blocks: [
    { t: 'h', x: ['T ফ্লিপ-ফ্লপ', 'The T flip-flop'] },
    { t: 'p', x: ['JK এর দুই ইনপুট জুড়ে দিলেই T। $T = 1$ রেখে পরপর পালস দাও: প্রতি দুই পালসে $Q$ একবার 1 হয়। কাউন্টার এভাবেই গোনে।', 'Join the two inputs of a JK and you get T. Keep $T = 1$ and send pulses: $Q$ becomes 1 once in every two pulses. This is how counters count.'] },
    { t: 'w', w: 'ff-T' },
  ] },
  { id: '32-6', topic: 32, blocks: [
    { t: 'h', x: ['চারটি পাশাপাশি', 'The four side by side'] },
    { t: 'tbl', mono: true, head: [['ইনপুট', 'Inputs'], ['SR এ Q', 'Q in SR'], ['JK তে Q', 'Q in JK']], rows: [[s('0 0'), s('$Q$'), s('$Q$')], [s('0 1'), s('0'), s('0')], [s('1 0'), s('1'), s('1')], [s('1 1'), ['অনির্ধারিত', 'undefined'], s("$Q'$")]] },
    { t: 'tbl', mono: true, head: [['ইনপুট', 'Input'], ['D তে Q', 'Q in D'], ['T তে Q', 'Q in T']], rows: [[s('0'), s('0'), s('$Q$')], [s('1'), s('1'), s("$Q'$")]] },
    { t: 'p', x: ['SR ও JK এর তফাত কেবল শেষ সারিতে। এই একটি সারি মনে রাখলেই দুটি সারণি মনে থাকে।', 'SR and JK differ only in the last row. Remember that one row and you know both tables.'] },
    { t: 'h', x: ['নিজেকে যাচাই করো', 'Test yourself'] },
    { t: 'w', w: 'predict' },
  ] },
  { id: '32-7', topic: 32, blocks: [
    { t: 'h', x: ['উদাহরণ: পরপর পালস', 'Worked example: a run of pulses'] },
    { t: 'p', x: ['একটি JK ফ্লিপ-ফ্লপে শুরুতে $Q = 0$। পাঁচটি পালসে ইনপুট নিচের মতো। প্রতি পালসের পরে $Q$ কত?', 'A JK flip-flop starts with $Q = 0$. The inputs for five pulses are below. What is $Q$ after each pulse?'] },
    { t: 'tbl', mono: true, head: [['পালস', 'Pulse'], s('J'), s('K'), ['আগে Q', 'Q before'], ['পরে Q', 'Q after'], ['কাজ', 'Action']], rows: [
      [['১', '1'], s('1'), s('0'), s('0'), s('1'), ['সেট', 'set']], [['২', '2'], s('0'), s('0'), s('1'), s('1'), ['ধরে রাখা', 'hold']], [['৩', '3'], s('1'), s('1'), s('1'), s('0'), ['টগল', 'toggle']], [['৪', '4'], s('1'), s('1'), s('0'), s('1'), ['টগল', 'toggle']], [['৫', '5'], s('0'), s('1'), s('1'), s('0'), ['রিসেট', 'reset']],
    ] },
    { t: 'p', x: ['প্রতিটি সারির "পরে Q" পরের সারির "আগে Q"। এই শিকলটি ঠিক রাখলেই এমন অঙ্কে ভুল হয় না। উত্তরটি ৩২ নম্বর বিষয়ের JK ল্যাবে পালস দিয়ে মিলিয়ে নাও।', 'The "Q after" of each row is the "Q before" of the next. Keep this chain right and you will not go wrong. Check the answer by sending the same pulses in the JK lab.'] },
    { t: 'h', x: ['পালস কেন ছোট', 'Why the pulse is short'] },
    { t: 'p', x: ['JK তে 11 দিয়ে CP অনেকক্ষণ 1 রাখলে $Q$ বারবার উল্টাতে থাকত। তাই পালস খুব ছোট রাখা হয়, কিংবা বর্তনীটি এমনভাবে বানানো হয় যাতে CP 0 থেকে 1 (বা 1 থেকে 0) হওয়ার **মুহূর্তেই** কেবল কাজ করে।', 'If a JK had 11 and CP stayed 1 for long, $Q$ would keep flipping. So the pulse is made very short, or the circuit is built to act only at the **moment** CP goes from 0 to 1 (or from 1 to 0).'] },
  ] },
  { id: '32-8', topic: 32, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'mcq', x: [
      { q: ['$Q = 0$, $T = 1$। তিনটি পালসের পরে $Q$ কত?', '$Q = 0$ and $T = 1$. What is $Q$ after three pulses?'], o: [s('0'), s('1'), ['অনির্ধারিত', 'undefined'], ['বদলায় না', 'no change']], a: 1, w: ['0 থেকে 1, 0, 1। বিজোড় সংখ্যক টগলে মান উল্টে যায়।', '0 goes to 1, 0, 1. An odd number of toggles flips the value.'] },
      { q: ['কোন ফ্লিপ-ফ্লপে 11 ইনপুট নিষিদ্ধ?', 'Which flip-flop does not allow the input 11?'], o: [s('SR'), s('D'), s('JK'), s('T')], a: 0, w: ['JK তে 11 মানে টগল। D ও T এর ইনপুটই একটি।', 'In JK, 11 means toggle. D and T have only one input.'] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ['কুইজের একটি যন্ত্রে বোতাম একবার চাপলে বাতি জ্বলে, ছেড়ে দিলেও জ্বলে থাকে। আবার চাপলে নিভে যায়।', 'In a quiz device, pressing a button once turns a lamp on, and it stays on after release. Pressing again turns it off.'], parts: [
      { q: ['ক. ক্লক পালস কী?', 'a. What is a clock pulse?'], a: ['নিয়মিত 0 থেকে 1 হয়ে আবার 0 হওয়া যে সংকেত ফ্লিপ-ফ্লপকে কখন বদলাতে হবে বলে দেয়।', 'A signal that goes regularly from 0 to 1 and back to 0 and tells the flip-flop when to change.'] },
      { q: ['খ. শুধু AND, OR ও NOT পাশাপাশি বসিয়ে এই বাতি চালানো যায় না কেন?', 'b. Why can plain AND, OR and NOT gates without feedback not do this?'], a: ['সমবায় বর্তনী আগের অবস্থা মনে রাখে না। বোতাম ছাড়লে ইনপুট 0, তখন আউটপুটও বদলে যাবে।', 'A combinational circuit does not remember. When the button is released the input is 0 again, and the output goes back too.'] },
      { q: ['গ. উপযুক্ত ফ্লিপ-ফ্লপটি কোনটি? সারণিসহ বলো।', 'c. Which flip-flop suits this? Give its table.'], a: ["T ফ্লিপ-ফ্লপ, $T = 1$ রেখে বোতামটি ক্লক হিসেবে। সারণি: $T = 0$ হলে $Q$ আগের মতো, $T = 1$ হলে $Q'$। প্রতিটি চাপে বাতি উল্টে যায়।", "A T flip-flop with $T = 1$ and the button as the clock. Table: for $T = 0$, $Q$ stays; for $T = 1$, it becomes $Q'$. Each press flips the lamp."] },
      { q: ['ঘ. হাতে শুধু JK বা D থাকলে কাজটি কীভাবে করবে?', 'd. How would you do it with only a JK or a D flip-flop?'], a: ["JK তে $J = K = 1$ রাখলে প্রতি পালসে টগল হয়। D তে $Q'$ কে ঘুরিয়ে $D$ তে দিলে প্রতি পালসে উল্টো মান জমা হয়, সেটিও টগল। দুটিই চলে, তবে JK তে বাড়তি তার লাগে না।", "With JK, keep $J = K = 1$ and it toggles on every pulse. With D, feed $Q'$ back to $D$ so that each pulse stores the opposite value, which is also a toggle. Both work, but JK needs no extra feedback wire."] },
    ] } },
  ] },

  // ───── পুনরালোচনা
  { id: 'rev-6', title: ['সূত্রপত্র: এনকোডার থেকে ফ্লিপ-ফ্লপ', 'Formula sheet: encoder to flip-flop'], open: true, blocks: [
    { t: 'tbl', head: [['যন্ত্র', 'Device'], ['ইনপুট', 'Inputs'], ['আউটপুট', 'Outputs'], ['গেট', 'Gates']], rows: [
      [['এনকোডার', 'Encoder'], s('2ⁿ'), s('n'), s('OR')], [['ডিকোডার', 'Decoder'], s('n'), s('2ⁿ'), ['NOT ও AND', 'NOT and AND']],
    ] },
    { t: 'tbl', head: [['4-থেকে-2 এনকোডার', '4-to-2 encoder'], ['2-থেকে-4 ডিকোডার', '2-to-4 decoder']], rows: [[s('$A = I_2+I_3$'), s("$D_0 = A'.B'$ , $D_1 = A'.B$")], [s('$B = I_1+I_3$'), s("$D_2 = A.B'$ , $D_3 = A.B$")]] },
    { t: 'h', x: ['ফ্লিপ-ফ্লপের নতুন Q', 'New Q of each flip-flop'] },
    { t: 'tbl', mono: true, head: [['নাম', 'Name'], s('00'), s('01'), s('10'), s('11'), ['সমীকরণ', 'Equation']], rows: [
      [s('SR'), s('$Q$'), s('0'), s('1'), s('×'), s("$S+R'.Q$")], [s('JK'), s('$Q$'), s('0'), s('1'), s("$Q'$"), s("$J.Q'+K'.Q$")],
    ] },
    { t: 'tbl', mono: true, head: [['নাম', 'Name'], s('0'), s('1'), ['সমীকরণ', 'Equation']], rows: [[s('D'), s('0'), s('1'), s('$D$')], [s('T'), s('$Q$'), s("$Q'$"), s('$T⊕Q$')]] },
    { t: 'h', x: ['দ্রুত ঝালাই', 'Quick revision'] },
    { t: 'ul', x: [
      ['এনকোডারে এক সময়ে একটি ইনপুট 1, ডিকোডারে এক সময়ে একটি আউটপুট 1।', 'One input is 1 at a time in an encoder; one output is 1 at a time in a decoder.'],
      ['একটি ফ্লিপ-ফ্লপ এক বিট রাখে, পালস ছাড়া Q বদলায় না।', 'A flip-flop holds one bit, and Q does not change without a pulse.'],
    ] },
  ] },
  { id: 'test-11', title: ['অনুশীলন পরীক্ষা: এনকোডার থেকে ফ্লিপ-ফ্লপ', 'Practice test: encoder to flip-flop'], open: true, blocks: [
    { t: 'mcq', x: [
      { q: ['কী-বোর্ডের সঙ্গে কোন বর্তনী যুক্ত থাকে?', 'Which circuit goes with a keyboard?'], o: [['ডিকোডার', 'decoder'], ['এনকোডার', 'encoder'], ['কাউন্টার', 'counter'], ['অ্যাডার', 'adder']], a: 1, w: ['চাপা কী থেকে কোড বানানো এনকোডারের কাজ।', 'Turning a key press into a code is the encoder\'s job.'] },
      { q: ['4-থেকে-2 এনকোডারে $I_1$ ও $I_2$ ভুল করে একসঙ্গে 1 হলে $A,B$ কত?', 'In a 4-to-2 encoder $I_1$ and $I_2$ are 1 together by mistake. What are $A,B$?'], o: [s('00'), s('01'), s('10'), s('11')], a: 3, w: ['$A = I_2+I_3$ ও $B = I_1+I_3$, দুটিই 1। দেখে মনে হবে 3 চাপা হয়েছে।', '$A = I_2+I_3$ and $B = I_1+I_3$ are both 1. It looks as if 3 was pressed.'] },
      { q: ['2-থেকে-4 ডিকোডারে $A,B$ = 1, 0 হলে কোন লাইনে 1?', 'In a 2-to-4 decoder $A,B$ = 1, 0. Which line is 1?'], o: [s('$D_0$'), s('$D_1$'), s('$D_2$'), s('$D_3$')], a: 2, w: ["10 মানে দশমিক 2, আর $D_2 = A.B'$।", "10 is 2 in decimal, and $D_2 = A.B'$."] },
      { q: ['3-থেকে-8 ডিকোডারে কয়টি AND গেট লাগে?', 'How many AND gates are in a 3-to-8 decoder?'], o: [s('3'), s('6'), s('8'), s('11')], a: 2, w: ['প্রতিটি আউটপুটের জন্য একটি তিন ইনপুটের AND, মোট 8টি। সঙ্গে 3টি NOT।', 'One three-input AND for each output, 8 in all, plus 3 NOT gates.'] },
    ] },
  ] },
  { id: 'test-12', title: ['অনুশীলন পরীক্ষা: এনকোডার থেকে ফ্লিপ-ফ্লপ', 'Practice test: encoder to flip-flop'], blocks: [
    { t: 'mcq', from: 5, x: [
      { q: ["ফ্লিপ-ফ্লপে $Q = 1$ হলে $Q'$ কত?", "If $Q = 1$ in a flip-flop, what is $Q'$?"], o: [s('1'), s('0'), ['ক্লকের উপর নির্ভর করে', 'depends on the clock'], ['অনির্ধারিত', 'undefined']], a: 1, w: ['স্বাভাবিক অবস্থায় দুটি আউটপুট সব সময় পরস্পরের পূরক।', 'In normal operation the two outputs are always complements.'] },
      { q: ['SR ফ্লিপ-ফ্লপে $Q = 1$। ইনপুট $S = 0$, $R = 1$ বসানো হলো, কিন্তু পালস আসেনি। $Q$ কত?', 'An SR flip-flop has $Q = 1$. The inputs are set to $S = 0$, $R = 1$ but no pulse has come. What is $Q$?'], o: [s('0'), s('1'), ['অনির্ধারিত', 'undefined'], ['উল্টে যাবে', 'it flips']], a: 1, w: ['পালস ছাড়া কিছু বদলায় না। পালস এলে রিসেট হয়ে 0 হতো।', 'Nothing changes without a pulse. With one, it would reset to 0.'] },
      { q: ['JK ফ্লিপ-ফ্লপে $J = K = 1$, $Q = 1$। দুটি পালসের পরে $Q$ কত?', 'A JK flip-flop has $J = K = 1$ and $Q = 1$. What is $Q$ after two pulses?'], o: [s('0'), s('1'), ['অনির্ধারিত', 'undefined'], ['নিষিদ্ধ', 'forbidden']], a: 1, w: ['1 থেকে 0, আবার 1। দুবার উল্টালে আগের মান ফিরে আসে।', '1 to 0 and back to 1. Two flips bring back the old value.'] },
      { q: ['ইনপুটের মান হুবহু জমা রাখতে কোনটি সবচেয়ে সুবিধাজনক?', 'Which is most convenient for storing an input exactly as it is?'], o: [s('T'), s('JK'), s('SR'), s('D')], a: 3, w: ['D তে পালসের পরে $Q = D$। তাই রেজিস্টার সাধারণত D ফ্লিপ-ফ্লপে বানানো হয়।', 'In D, $Q = D$ after the pulse. That is why registers usually use D flip-flops.'] },
    ] },
    { t: 'p', x: ['দুই পৃষ্ঠায় ৮টির মধ্যে ৬টির কম ঠিক হলে পরীক্ষাগারের "Q কত হবে?" অংশটি আরেকবার করো।', 'Fewer than 6 of 8 right? Go back to "What will Q be?" in the laboratory.'] },
  ] },
]
