// CS · Digital Logic and Computer Organization and Architecture: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CS_HARDWARE: Record<string, Record<string, TopicContent>> = {
  "Digital Logic": {
    "Boolean algebra": {
      lesson: [
        { id: "laws", type: "table", caption: "Laws to simplify with", headers: ["Law", "Form"], rows: [["Absorption", "A + AB = A;  A(A + B) = A"], ["Redundancy", "A + A′B = A + B"], ["De Morgan", "(A + B)′ = A′B′;  (AB)′ = A′ + B′"], ["Consensus", "AB + A′C + BC = AB + A′C"]] },
        { id: "univ", type: "text", heading: "Universal gates", body: "NAND alone (or NOR alone) can build any function. NOT needs 1 NAND, AND needs 2, OR needs 3, XOR needs 4." },
        { id: "count", type: "formula", label: "Number of Boolean functions of n variables", expression: "2^(2ⁿ)", note: "n = 2 gives 16." },
        { id: "ex", type: "example", title: "Worked example", question: "Simplify AB + A′C + BC.", steps: ["BC = BC(A + A′) = ABC + A′BC.", "ABC is absorbed by AB, A′BC by A′C."], answer: "AB + A′C" },
      ],
      mcqs: [
        ["EASY", "A + AB simplifies to", ["A", "B", "AB", "A + B"], "A", "Absorption.", "Laws"],
        ["EASY", "(A + B)′ equals", ["A′B′", "A′ + B′", "AB", "A + B"], "A", "De Morgan.", "Laws"],
        ["MEDIUM", "A + A′B simplifies to", ["A + B", "AB", "A", "B"], "A", "Redundancy law.", "Laws"],
        ["MEDIUM", "How many distinct Boolean functions of 2 variables are there?", ["16", "4", "8", "2"], "A", "2^(2²).", "Counting"],
        ["HARD", "AB + A′C + BC simplifies to", ["AB + A′C", "AB + BC", "A′C + BC", "AB + A′C + BC cannot be reduced"], "A", "Consensus theorem.", "Laws"],
        ["HARD", "How many 2-input NAND gates are needed to make an OR gate?", ["3", "2", "1", "4"], "A", "Invert both inputs, then NAND.", "Universal gates"],
      ],
    },
    "Minimization: K-maps and the tabular method": {
      lesson: [
        { id: "kmap", type: "text", heading: "Karnaugh maps", body: "Cells are in Gray-code order so neighbours differ in one variable. Group 1s in rectangles of 1, 2, 4, 8… cells (wrapping round the edges); a group of 2ᵏ cells drops k variables. Use the largest groups and as few as possible." },
        { id: "qm", type: "text", heading: "Tabular (Quine–McCluskey) method", body: "Group minterms by the number of 1s, combine pairs differing in one bit, repeat to get all prime implicants, then pick essential ones with a prime-implicant chart. It scales to more variables than a K-map." },
        { id: "terms", type: "table", caption: "Terms", headers: ["Term", "Meaning"], rows: [["Prime implicant", "A group that can't be enlarged"], ["Essential prime implicant", "The only one covering some minterm"], ["Don't care (d)", "May be grouped as 1 or 0 to simplify"]] },
        { id: "ex", type: "example", title: "Worked example", question: "F(A, B, C) = Σm(1, 3, 5, 7).", steps: ["All four minterms have C = 1.", "A group of 4 drops A and B."], answer: "F = C" },
      ],
      mcqs: [
        ["EASY", "A 4-variable K-map has how many cells?", ["16", "8", "4", "32"], "A", "2⁴.", "K-maps"],
        ["EASY", "In a 4-variable K-map, a group of 8 adjacent 1s eliminates how many variables?", ["3", "2", "1", "4"], "A", "8 = 2³.", "K-maps"],
        ["MEDIUM", "F(A, B, C) = Σm(0, 1, 2, 3) simplifies to", ["A′", "A", "B′", "C′"], "A", "All minterms have A = 0.", "K-maps"],
        ["MEDIUM", "F(A, B, C) = Σm(1, 3, 5, 7) simplifies to", ["C", "A", "B", "C′"], "A", "All have C = 1.", "K-maps"],
        ["HARD", "F(A, B, C) = Σm(0, 2, 4, 6) simplifies to", ["C′", "A′", "B′", "C"], "A", "All have C = 0.", "K-maps"],
        ["HARD", "The Quine–McCluskey method systematically finds", ["all prime implicants", "only the canonical SOP", "the truth table", "the circuit delay"], "A", "Tabular combining.", "Tabular method"],
      ],
    },
    "Combinational circuits": {
      lesson: [
        { id: "adders", type: "table", caption: "Adders", headers: ["Circuit", "Sum", "Carry"], rows: [["Half adder", "A ⊕ B", "AB"], ["Full adder", "A ⊕ B ⊕ Cin", "AB + Cin(A ⊕ B)"]] },
        { id: "blocks", type: "table", caption: "Building blocks", headers: ["Block", "Size rule"], rows: [["Multiplexer", "2ⁿ inputs need n select lines"], ["Decoder", "n inputs → 2ⁿ outputs"], ["Encoder", "2ⁿ inputs → n outputs"]] },
        { id: "ripple", type: "text", heading: "Ripple-carry delay", body: "In an n-bit ripple-carry adder the carry passes through every stage, so the delay grows linearly with n. Carry look-ahead computes carries in parallel." },
        { id: "mux", type: "callout", variant: "tip", body: "A 4:1 mux with selects A, B and data inputs (0, 1, 1, 0) outputs 1 for AB = 01 and 10: that is A ⊕ B. Any function of the select variables can be made this way." },
      ],
      mcqs: [
        ["EASY", "The carry output of a half adder is", ["AB", "A ⊕ B", "A + B", "A′B"], "A", "1 only when both are 1.", "Adders"],
        ["EASY", "An 8:1 multiplexer needs how many select lines?", ["3", "8", "2", "4"], "A", "2³ = 8.", "Multiplexers"],
        ["MEDIUM", "The sum output of a full adder is", ["A ⊕ B ⊕ Cin", "AB + Cin", "A + B + Cin", "(A ⊕ B)Cin"], "A", "Odd number of 1s.", "Adders"],
        ["MEDIUM", "A 3-to-8 decoder has how many outputs?", ["8", "3", "6", "16"], "A", "2³.", "Decoders"],
        ["HARD", "A 4-bit ripple-carry adder has 2 gate delays of carry per stage. The worst-case carry delay is", ["8 gate delays", "2", "4", "16"], "A", "4 stages × 2.", "Ripple carry"],
        ["HARD", "A 4:1 mux with selects A, B and inputs I₀–I₃ = 0, 1, 1, 0 implements", ["A ⊕ B", "AB", "A + B", "(A ⊕ B)′"], "A", "Output 1 for 01 and 10.", "Multiplexers"],
      ],
    },
    "Sequential circuits": {
      lesson: [
        { id: "ff", type: "table", caption: "Flip-flop characteristic equations", headers: ["Flip-flop", "Q⁺", "Note"], rows: [["D", "D", "Copies the input"], ["T", "T ⊕ Q", "Toggles when T = 1"], ["JK", "JQ′ + K′Q", "J = K = 1 toggles"], ["SR", "S + R′Q", "S = R = 1 not allowed"]] },
        { id: "counters", type: "table", caption: "Counters", headers: ["Counter", "Fact"], rows: [["Mod-N counter", "Needs ⌈log₂ N⌉ flip-flops"], ["Ripple (asynchronous)", "Delays add up: f_max = 1/(n × t_pd)"], ["Ring counter (n FFs)", "n states"], ["Johnson counter (n FFs)", "2n states"]] },
        { id: "latch", type: "text", heading: "Latch vs flip-flop", body: "A latch is level-sensitive: it follows its input while enabled. A flip-flop is edge-triggered: it samples only at the clock edge, which is what synchronous design relies on." },
        { id: "ex", type: "example", title: "Worked example", question: "A 3-bit ripple counter uses flip-flops with 10 ns delay. Max clock?", steps: ["Worst case: 3 × 10 = 30 ns.", "f = 1/30 ns."], answer: "≈ 33.3 MHz" },
      ],
      mcqs: [
        ["EASY", "The next state of a D flip-flop is", ["D", "D′", "Q", "Q′"], "A", "Q⁺ = D.", "Flip-flops"],
        ["EASY", "A JK flip-flop with J = K = 1", ["toggles", "resets", "sets", "holds"], "A", "Q⁺ = Q′.", "Flip-flops"],
        ["MEDIUM", "A mod-10 counter needs at least how many flip-flops?", ["4", "3", "10", "5"], "A", "⌈log₂ 10⌉.", "Counters"],
        ["MEDIUM", "The characteristic equation of a T flip-flop is", ["Q⁺ = T ⊕ Q", "Q⁺ = T", "Q⁺ = TQ", "Q⁺ = T + Q"], "A", "Toggle on T = 1.", "Flip-flops"],
        ["HARD", "A 3-bit ripple counter uses flip-flops with a 10 ns delay. Its maximum clock frequency is about", ["33.3 MHz", "100 MHz", "10 MHz", "300 MHz"], "A", "1/(3 × 10 ns).", "Counters"],
        ["HARD", "A Johnson counter with 4 flip-flops has how many states?", ["8", "4", "16", "15"], "A", "2n.", "Counters"],
      ],
    },
    "Number representation": {
      lesson: [
        { id: "signed", type: "table", caption: "Signed n-bit integers", headers: ["System", "Range", "Zeros"], rows: [["Sign-magnitude", "−(2ⁿ⁻¹ − 1) … 2ⁿ⁻¹ − 1", "Two"], ["1's complement", "−(2ⁿ⁻¹ − 1) … 2ⁿ⁻¹ − 1", "Two"], ["2's complement", "−2ⁿ⁻¹ … 2ⁿ⁻¹ − 1", "One"]] },
        { id: "neg", type: "text", heading: "Negating in 2's complement", body: "Invert all bits and add 1. For example +90 = 0101 1010, so −90 = 1010 0110." },
        { id: "conv", type: "callout", variant: "tip", body: "Each hex digit is 4 bits: (FF)₁₆ = 1111 1111 = 255. Fractions like 0.1 (decimal) have no finite binary form." },
      ],
      mcqs: [
        ["EASY", "(1011)₂ in decimal is", ["11", "13", "9", "1011"], "A", "8 + 2 + 1.", "Conversion"],
        ["EASY", "The range of 8-bit 2's complement integers is", ["−128 to 127", "−127 to 127", "0 to 255", "−256 to 255"], "A", "−2⁷ to 2⁷ − 1.", "2's complement"],
        ["MEDIUM", "−90 in 8-bit 2's complement is", ["1010 0110", "1101 1010", "0101 1010", "1010 0101"], "A", "Invert 0101 1010 and add 1.", "2's complement"],
        ["MEDIUM", "(FF)₁₆ in decimal is", ["255", "256", "15", "240"], "A", "16² − 1.", "Conversion"],
        ["HARD", "How many representations of zero does 1's complement have?", ["2", "1", "0", "3"], "A", "+0 and −0.", "1's complement"],
        ["HARD", "The decimal 0.1 in binary is", ["non-terminating", "0.1", "0.0001", "0.01"], "A", "1/10 has a factor 5 in the denominator.", "Fractions"],
      ],
    },
    "Fixed and floating point arithmetic": {
      lesson: [
        { id: "ovf", type: "text", heading: "Overflow in 2's complement", body: "Adding two numbers of the same sign overflows if the result has the other sign. In hardware: overflow = carry into the sign bit XOR carry out of it." },
        { id: "ieee", type: "table", caption: "IEEE 754", headers: ["Format", "Sign", "Exponent (bias)", "Fraction"], rows: [["Single (32-bit)", "1", "8 (127)", "23"], ["Double (64-bit)", "1", "11 (1023)", "52"]] },
        { id: "val", type: "formula", label: "Value of a normalised number", expression: "(−1)ˢ × 1.f × 2^(e − bias)" },
        { id: "ex", type: "example", title: "Encode −6.5 (single)", question: "Find the IEEE 754 single-precision bits.", steps: ["6.5 = 110.1₂ = 1.101 × 2².", "Exponent 2 + 127 = 129 = 1000 0001; sign 1.", "1 10000001 10100…0."], answer: "0xC0D00000" },
      ],
      mcqs: [
        ["EASY", "The exponent bias in IEEE 754 single precision is", ["127", "128", "1023", "255"], "A", "8-bit exponent.", "IEEE 754"],
        ["EASY", "IEEE 754 single precision uses how many bits?", ["32", "64", "16", "23"], "A", "1 + 8 + 23.", "IEEE 754"],
        ["MEDIUM", "The single-precision pattern 0x40400000 represents", ["3.0", "2.0", "4.0", "1.5"], "A", "Exponent 128 → 2¹; mantissa 1.1₂ = 1.5.", "IEEE 754"],
        ["MEDIUM", "Adding two positive 2's complement numbers overflows when the result is", ["negative", "zero", "positive", "even"], "A", "Sign flips.", "Overflow"],
        ["HARD", "−6.5 in IEEE 754 single precision is", ["0xC0D00000", "0x40D00000", "0xC0C00000", "0xC1500000"], "A", "Sign 1, exponent 129, fraction .101.", "IEEE 754"],
        ["HARD", "In 4-bit 2's complement, 0111 + 0001 gives", ["overflow (1000 = −8)", "8", "0000", "no overflow"], "A", "7 + 1 exceeds the range.", "Overflow"],
      ],
    },
  },

  "Computer Organization and Architecture": {
    "Instruction set and addressing modes": {
      lesson: [
        { id: "modes", type: "table", caption: "Addressing modes", headers: ["Mode", "Operand / effective address"], rows: [["Immediate", "Operand is in the instruction"], ["Register", "Operand in a register"], ["Direct", "EA = address field"], ["Indirect", "EA = memory[address field]: 2 memory accesses"], ["Register indirect", "EA = register"], ["Indexed", "EA = address field + index register"], ["PC-relative", "EA = PC + offset (branches)"]] },
        { id: "format", type: "text", heading: "Instruction formats", body: "Split the instruction width among opcode, register and immediate fields: k opcodes need ⌈log₂ k⌉ bits, and each register field needs ⌈log₂ (number of registers)⌉ bits." },
        { id: "ex", type: "example", title: "Worked example", question: "32-bit instruction, 6-bit opcode, two register fields for 32 registers. How many bits remain for an immediate?", steps: ["Registers: 2 × 5 = 10 bits.", "32 − 6 − 10."], answer: "16 bits" },
      ],
      mcqs: [
        ["EASY", "When the operand itself is part of the instruction, the mode is", ["immediate", "direct", "indirect", "indexed"], "A", "No memory access for the operand.", "Addressing modes"],
        ["EASY", "PC-relative addressing is mainly used for", ["branches", "array access", "stack operations", "I/O"], "A", "Position-independent jumps.", "Addressing modes"],
        ["MEDIUM", "Indirect addressing needs how many memory accesses to get the operand (after fetching the instruction)?", ["2", "1", "0", "3"], "A", "One for the address, one for the operand.", "Addressing modes"],
        ["MEDIUM", "A 32-bit instruction has a 6-bit opcode and two register fields for 32 registers. The immediate field can be", ["16 bits", "21 bits", "26 bits", "11 bits"], "A", "32 − 6 − 10.", "Instruction formats"],
        ["HARD", "An ISA has 64 opcodes and three register operands from 16 registers. The minimum instruction size is", ["18 bits", "16 bits", "24 bits", "12 bits"], "A", "6 + 3 × 4.", "Instruction formats"],
        ["HARD", "In indexed addressing, the effective address is", ["address field + index register", "index register only", "memory[address field]", "PC + address field"], "A", "Good for arrays.", "Addressing modes"],
      ],
    },
    "ALU design": {
      lesson: [
        { id: "sub", type: "text", heading: "Adder–subtractor", body: "A − B is computed as A + B′ + 1: XOR gates invert B when the subtract line is 1, and the same line feeds the carry-in." },
        { id: "cla", type: "formula", label: "Carry look-ahead", expression: "Gᵢ = AᵢBᵢ,  Pᵢ = Aᵢ ⊕ Bᵢ,  Cᵢ₊₁ = Gᵢ + PᵢCᵢ", note: "Expanding the carries gives a two-level circuit: delay doesn't grow with the number of bits inside a block." },
        { id: "flags", type: "table", caption: "Flags", headers: ["Flag", "Set when"], rows: [["Carry", "Unsigned result overflows"], ["Overflow (V)", "Cₙ ⊕ Cₙ₋₁ = 1 (signed overflow)"], ["Zero", "Result is 0"], ["Sign", "MSB of the result is 1"]] },
        { id: "booth", type: "callout", variant: "tip", title: "Booth's algorithm", body: "Recoding the multiplier turns a run of 1s into one subtraction and one addition, so fewer partial products are needed." },
      ],
      mcqs: [
        ["EASY", "In 2's complement hardware, A − B is computed as", ["A + B′ + 1", "A + B", "A + B′", "A′ + B + 1"], "A", "Add the 2's complement of B.", "Adder–subtractor"],
        ["EASY", "In carry look-ahead, the generate signal is", ["Gᵢ = AᵢBᵢ", "Gᵢ = Aᵢ ⊕ Bᵢ", "Gᵢ = Aᵢ + Bᵢ", "Gᵢ = Cᵢ"], "A", "Both bits 1 create a carry.", "Carry look-ahead"],
        ["MEDIUM", "In carry look-ahead, C₁ equals", ["G₀ + P₀C₀", "P₀ + G₀C₀", "G₀P₀", "C₀"], "A", "Generate, or propagate an incoming carry.", "Carry look-ahead"],
        ["MEDIUM", "Booth's multiplication algorithm helps because it", ["reduces additions for runs of 1s in the multiplier", "avoids all additions", "works only on unsigned numbers", "needs no shifting"], "A", "Run of 1s → one subtract + one add.", "Multiplication"],
        ["HARD", "Within a carry look-ahead block, the carry delay", ["is constant (two-level logic), not linear in the number of bits", "grows linearly", "grows quadratically", "is zero"], "A", "Carries are computed in parallel.", "Carry look-ahead"],
        ["HARD", "The signed overflow flag is", ["Cₙ ⊕ Cₙ₋₁", "Cₙ", "Cₙ₋₁", "the sign bit"], "A", "Carry into and out of the sign bit differ.", "Flags"],
      ],
    },
    "Control unit: hardwired and microprogrammed": {
      lesson: [
        { id: "compare", type: "table", caption: "Two designs", headers: ["", "Hardwired", "Microprogrammed"], rows: [["Signals from", "Combinational logic", "Control memory (microinstructions)"], ["Speed", "Faster", "Slower"], ["Changes", "Hard", "Easy: rewrite microcode"], ["Typical in", "RISC", "CISC"]] },
        { id: "fmt", type: "table", caption: "Microinstruction formats", headers: ["Format", "Feature"], rows: [["Horizontal", "One bit per control signal: wide, highly parallel, no decoding"], ["Vertical", "Encoded fields: narrow, needs decoders, less parallel"]] },
        { id: "ex", type: "example", title: "Worked example", question: "32 mutually exclusive control signals are encoded in one vertical field. Field width?", steps: ["⌈log₂ 32⌉."], answer: "5 bits" },
      ],
      mcqs: [
        ["EASY", "Which control unit design is faster?", ["Hardwired", "Microprogrammed", "Both equal", "Neither"], "A", "No control-memory fetch.", "Comparison"],
        ["EASY", "A microprogrammed control unit stores control signals in", ["control memory", "main memory", "the register file", "cache"], "A", "As microinstructions.", "Microprogramming"],
        ["MEDIUM", "Horizontal microinstructions are", ["wide, with one bit per signal", "narrow and encoded", "only used in RISC", "always 8 bits"], "A", "Maximum parallelism.", "Formats"],
        ["MEDIUM", "Vertical microinstructions", ["use encoded fields that need decoding", "have one bit per signal", "are faster than horizontal", "need no control memory"], "A", "Compact but needs decoders.", "Formats"],
        ["HARD", "32 mutually exclusive control signals are encoded vertically. The field needs", ["5 bits", "32 bits", "6 bits", "4 bits"], "A", "log₂ 32.", "Formats"],
        ["HARD", "A control memory of 256 words needs a microaddress of", ["8 bits", "256 bits", "16 bits", "7 bits"], "A", "log₂ 256.", "Control memory"],
      ],
    },
    "Memory interfacing and hierarchy": {
      lesson: [
        { id: "h", type: "text", heading: "The hierarchy", body: "Registers → cache → main memory → disk: each level is bigger, cheaper per bit and slower. Locality (temporal and spatial) makes small fast levels effective." },
        { id: "t", type: "table", caption: "Average access time (hit ratio h)", headers: ["Organisation", "Formula"], rows: [["Hierarchical (check cache first)", "h·t_c + (1 − h)(t_c + t_m)"], ["Simultaneous (parallel lookup)", "h·t_c + (1 − h)·t_m"]] },
        { id: "chips", type: "formula", label: "Building memory from chips", expression: "Chips = (total words / chip words) × (total width / chip width)", note: "Address lines = log₂(number of addressable units)." },
        { id: "ex", type: "example", title: "Worked example", question: "h = 0.9, cache 10 ns, memory 100 ns, hierarchical access.", steps: ["0.9 × 10 + 0.1 × 110."], answer: "20 ns" },
      ],
      mcqs: [
        ["EASY", "The fastest level of the memory hierarchy is", ["registers", "cache", "main memory", "disk"], "A", "Inside the CPU.", "Hierarchy"],
        ["EASY", "How many 1K × 8 chips are needed for a 4K × 16 memory?", ["8", "4", "16", "2"], "A", "4 × 2.", "Chips"],
        ["MEDIUM", "A 64 KB byte-addressable memory needs how many address lines?", ["16", "64", "8", "20"], "A", "2¹⁶ = 65 536.", "Addressing"],
        ["MEDIUM", "h = 0.9, cache 10 ns and memory 100 ns, hierarchical access. The average access time is", ["20 ns", "19 ns", "10 ns", "55 ns"], "A", "0.9 × 10 + 0.1 × 110.", "Access time"],
        ["HARD", "With the same numbers but simultaneous (parallel) lookup, the average access time is", ["19 ns", "20 ns", "11 ns", "100 ns"], "A", "0.9 × 10 + 0.1 × 100.", "Access time"],
        ["HARD", "To select one of 8 memory chips from the high address bits, you need a", ["3-to-8 decoder", "8-to-3 encoder", "2-to-4 decoder", "8:1 multiplexer"], "A", "3 address bits pick 1 of 8.", "Interfacing"],
      ],
    },
    "Cache memory mapping": {
      lesson: [
        { id: "fields", type: "table", caption: "Address fields", headers: ["Mapping", "Fields"], rows: [["Direct-mapped", "Tag | Line index | Block offset"], ["k-way set-associative", "Tag | Set index | Block offset (sets = lines / k)"], ["Fully associative", "Tag | Block offset (no index)"]] },
        { id: "calc", type: "text", heading: "Working out the bits", body: "Offset = log₂(block size). Lines = cache size / block size. Index = log₂(lines) or log₂(sets). Tag = address bits − index − offset. A k-way cache compares k tags at once." },
        { id: "ex", type: "example", title: "Worked example", question: "32-bit addresses, 64 KB direct-mapped cache, 64-byte blocks.", steps: ["Offset = 6 bits; lines = 65 536 / 64 = 1024 → index 10 bits.", "Tag = 32 − 10 − 6."], answer: "Tag 16, index 10, offset 6" },
        { id: "trap", type: "callout", variant: "trap", body: "In a direct-mapped cache, blocks that map to the same line evict each other (conflict misses) even if the cache is mostly empty." },
      ],
      mcqs: [
        ["EASY", "In a direct-mapped cache, each memory block can go into", ["exactly one line", "any line", "any line of one set", "two lines"], "A", "Line = block mod lines.", "Direct mapping"],
        ["EASY", "A fully associative cache address has", ["no index field", "no tag field", "no offset field", "only an index"], "A", "Any block can go anywhere.", "Associativity"],
        ["MEDIUM", "32-bit address, 64 KB direct-mapped cache, 64 B blocks. The tag has", ["16 bits", "10 bits", "6 bits", "22 bits"], "A", "32 − 10 − 6.", "Direct mapping"],
        ["MEDIUM", "The same cache made 4-way set-associative has a tag of", ["18 bits", "16 bits", "14 bits", "20 bits"], "A", "256 sets → 8 index bits.", "Set associativity"],
        ["HARD", "A 4-way set-associative cache needs how many tag comparators?", ["4", "1", "number of sets", "16"], "A", "One per way in the set.", "Set associativity"],
        ["HARD", "A direct-mapped cache with 8 lines sees block addresses 0, 8, 0, 8. How many misses?", ["4", "2", "0", "1"], "A", "0 and 8 both map to line 0 and keep evicting each other.", "Conflict misses"],
      ],
    },
    "I/O interface: interrupts and DMA": {
      lesson: [
        { id: "modes", type: "table", caption: "I/O methods", headers: ["Method", "How", "CPU cost"], rows: [["Programmed I/O", "CPU polls the device", "High: busy waiting"], ["Interrupt-driven", "Device interrupts when ready", "One ISR per transfer"], ["DMA", "Controller moves blocks directly to memory", "Interrupt only at the end"]] },
        { id: "dma", type: "text", heading: "DMA modes", body: "In burst mode the DMA controller holds the bus for the whole block. In cycle stealing it takes the bus for one word at a time, interleaving with the CPU." },
        { id: "int", type: "text", heading: "Interrupt handling", body: "With vectored interrupts the device supplies the address of its service routine. In a daisy chain, priority depends on position: the device nearest the CPU wins." },
        { id: "ex", type: "example", title: "Worked example", question: "A device sends 10 000 bytes/s, one interrupt per byte, each ISR taking 10 μs. CPU share?", steps: ["10 000 × 10 μs = 0.1 s per second."], answer: "10%" },
      ],
      mcqs: [
        ["EASY", "DMA transfers data between an I/O device and memory", ["without the CPU handling each word", "through the CPU registers", "only by polling", "only for keyboards"], "A", "The DMA controller does it.", "DMA"],
        ["EASY", "Programmed I/O wastes CPU time on", ["busy waiting", "DMA set-up", "cache misses", "page faults"], "A", "Polling the status.", "Programmed I/O"],
        ["MEDIUM", "In cycle-stealing DMA, the controller", ["takes the bus for one word at a time", "holds the bus for the whole block", "never uses the bus", "interrupts every byte"], "A", "Interleaves with the CPU.", "DMA"],
        ["MEDIUM", "With vectored interrupts, the ISR address comes from", ["the interrupting device", "a fixed polling loop", "the user program", "the cache"], "A", "Device supplies a vector.", "Interrupts"],
        ["HARD", "A device sends 10 000 bytes/s with one interrupt per byte; each ISR takes 10 μs. The CPU spends", ["10% of its time on it", "1%", "0.1%", "100%"], "A", "0.1 s every second.", "Interrupts"],
        ["HARD", "In daisy-chain interrupt priority, priority is decided by", ["position in the chain", "device speed", "the ISR length", "random choice"], "A", "Nearest device answers first.", "Interrupts"],
      ],
    },
    "Instruction pipelining and pipeline hazards": {
      lesson: [
        { id: "time", type: "formula", label: "k-stage pipeline, n instructions", expression: "Cycles = k + n − 1;  speedup → k as n grows", note: "Clock period = slowest stage + latch delay." },
        { id: "haz", type: "table", caption: "Hazards", headers: ["Hazard", "Cause", "Remedy"], rows: [["Structural", "Two stages need one resource", "Duplicate hardware"], ["Data (RAW)", "Read after write", "Forwarding, stalls"], ["Control", "Branches", "Prediction, delayed branch"]] },
        { id: "cpi", type: "formula", label: "CPI with stalls", expression: "CPI = 1 + (stall cycles per instruction)" },
        { id: "ex", type: "example", title: "Branch penalty", question: "20% of instructions are branches with a 2-cycle penalty.", steps: ["CPI = 1 + 0.2 × 2."], answer: "1.4" },
      ],
      mcqs: [
        ["EASY", "A RAW hazard is a", ["read-after-write data hazard", "write-after-read hazard", "control hazard", "structural hazard"], "A", "Needs a value not yet written.", "Hazards"],
        ["EASY", "Operand forwarding reduces", ["stalls due to data hazards", "branch mispredictions", "cache misses", "page faults"], "A", "Results bypass the register file.", "Forwarding"],
        ["MEDIUM", "A 5-stage pipeline runs 100 instructions with no stalls in", ["104 cycles", "100 cycles", "500 cycles", "105 cycles"], "A", "k + n − 1.", "Pipeline timing"],
        ["MEDIUM", "Its speedup over a non-pipelined machine (5 cycles per instruction, same clock) is about", ["4.81", "5", "4", "1"], "A", "500/104.", "Speedup"],
        ["HARD", "20% of instructions are branches with a 2-cycle penalty. The CPI is", ["1.4", "1.2", "2", "1.04"], "A", "1 + 0.2 × 2.", "CPI"],
        ["HARD", "Stage delays are 10, 20 and 15 ns with a 1 ns latch. The pipeline clock period is", ["21 ns", "46 ns", "16 ns", "20 ns"], "A", "Slowest stage + latch.", "Clock period"],
      ],
    },
  },
};
