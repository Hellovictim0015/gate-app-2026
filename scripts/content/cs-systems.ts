// CS · Compiler Design, Operating System, Databases and Computer Networks: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CS_SYSTEMS: Record<string, Record<string, TopicContent>> = {
  "Compiler Design": {
    "Lexical analysis": {
      lesson: [
        { id: "role", type: "text", heading: "What the lexer does", body: "It reads characters and groups them into tokens (keywords, identifiers, constants, operators, punctuation), drops whitespace and comments, and fills the symbol table. Token patterns are regular expressions, implemented as a DFA." },
        { id: "terms", type: "table", caption: "Terms", headers: ["Term", "Example"], rows: [["Token", "id, num, relop"], ["Lexeme", "count, 42, <="], ["Pattern", "letter (letter | digit)*"]] },
        { id: "longest", type: "callout", variant: "tip", title: "Longest match", body: "When several patterns match, the lexer takes the longest lexeme (<= rather than <), and breaks ties by the rule listed first (keywords before identifiers)." },
        { id: "ex", type: "example", title: "Counting tokens", question: "int x = a + 10;", steps: ["int, x, =, a, +, 10, ;"], answer: "7 tokens" },
      ],
      mcqs: [
        ["EASY", "The output of the lexical analyser is a stream of", ["tokens", "parse trees", "three-address codes", "machine instructions"], "A", "Its job is tokenising.", "Role"],
        ["EASY", "Lexical analysers are usually built from", ["regular expressions and finite automata", "context-free grammars", "Turing machines", "attribute grammars"], "A", "Token patterns are regular.", "Implementation"],
        ["MEDIUM", "How many tokens are in: int x = a + 10;", ["7", "6", "5", "8"], "A", "int, x, =, a, +, 10, ;.", "Counting tokens"],
        ["MEDIUM", "How many tokens are in: printf(\"%d\", x);", ["7", "5", "8", "6"], "A", "printf, (, \"%d\", ,, x, ), ;.", "Counting tokens"],
        ["HARD", "The lexer reads <= as one token rather than < followed by = because of", ["the longest-match rule", "operator precedence", "the parser's request", "left recursion"], "A", "Maximal munch.", "Longest match"],
        ["HARD", "Comments in the source are", ["removed by the lexer and produce no tokens", "passed to the parser as tokens", "kept until code generation", "turned into no-op instructions"], "A", "Discarded like whitespace.", "Role"],
      ],
    },
    Parsing: {
      lesson: [
        { id: "kinds", type: "table", caption: "Parsers", headers: ["Kind", "Examples", "Needs"], rows: [["Top-down", "Recursive descent, LL(1)", "No left recursion; left-factored; FIRST/FOLLOW sets"], ["Bottom-up (shift–reduce)", "LR(0), SLR(1), LALR(1), CLR(1)", "LR items; handles left recursion"]] },
        { id: "power", type: "formula", label: "Power of LR parsers", expression: "LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)", note: "LALR(1) has the same number of states as SLR(1)/LR(0); CLR(1) may have many more. No ambiguous grammar is LR." },
        { id: "ff", type: "text", heading: "FIRST and FOLLOW", body: "FIRST(α) is the set of terminals that can start a string derived from α (plus ε if α can vanish). FOLLOW(A) is the set of terminals that can appear right after A in some sentential form ($ for the start symbol)." },
        { id: "ex", type: "example", title: "Worked example", question: "S → aAb, A → c | ε. Find FIRST(A) and FOLLOW(A).", steps: ["A starts with c or vanishes: FIRST(A) = {c, ε}.", "In S → aAb, b follows A."], answer: "FIRST(A) = {c, ε}, FOLLOW(A) = {b}" },
      ],
      mcqs: [
        ["EASY", "An LL(1) parser is", ["top-down", "bottom-up", "operator precedence", "LR(0)"], "A", "Builds from the root.", "Parser types"],
        ["EASY", "An LL(1) grammar cannot have", ["left recursion", "right recursion", "ε-productions", "terminals"], "A", "It would recurse forever.", "LL(1)"],
        ["MEDIUM", "For S → aA, A → b | ε, FIRST(A) is", ["{b, ε}", "{a}", "{b}", "{a, b}"], "A", "A starts with b or is empty.", "FIRST"],
        ["MEDIUM", "Which LR parser is the most powerful?", ["CLR(1)", "LALR(1)", "SLR(1)", "LR(0)"], "A", "Canonical LR(1).", "LR parsers"],
        ["HARD", "For the same grammar, the number of states in LALR(1) and SLR(1) parsers is", ["the same", "more in LALR(1)", "more in SLR(1)", "unrelated"], "A", "Both use the LR(0) item sets.", "LR parsers"],
        ["HARD", "For S → aAb, A → c | ε, FOLLOW(A) is", ["{b}", "{c}", "{$}", "{a, b}"], "A", "b comes right after A.", "FOLLOW"],
      ],
    },
    "Syntax-directed translation": {
      lesson: [
        { id: "attrs", type: "table", caption: "Attributes", headers: ["Kind", "Computed from"], rows: [["Synthesized", "Children (flows up)"], ["Inherited", "Parent and siblings (flows down/sideways)"]] },
        { id: "defs", type: "table", caption: "Classes of definitions", headers: ["Class", "Rule", "Evaluation"], rows: [["S-attributed", "Only synthesized attributes", "Bottom-up (postorder), natural for LR parsers"], ["L-attributed", "Inherited only from the parent and left siblings", "One left-to-right pass"]] },
        { id: "note", type: "callout", variant: "note", body: "Every S-attributed definition is also L-attributed." },
        { id: "ex", type: "example", title: "Printing postfix", question: "E → E + T {print '+'} | T;  T → num {print num.val}. Input 2 + 3.", steps: ["T → 2 prints 2.", "T → 3 prints 3.", "Then E → E + T prints +."], answer: "23+" },
      ],
      mcqs: [
        ["EASY", "A synthesized attribute is computed from", ["the node's children", "the node's parent", "its left siblings", "global variables only"], "A", "Flows up the tree.", "Attributes"],
        ["EASY", "An S-attributed definition is evaluated", ["bottom-up (postorder)", "top-down only", "right to left", "it can't be evaluated"], "A", "Children first.", "S-attributed"],
        ["MEDIUM", "An L-attributed definition allows inherited attributes from", ["the parent and left siblings", "right siblings", "any node", "only children"], "A", "Left-to-right evaluability.", "L-attributed"],
        ["MEDIUM", "Every S-attributed definition is", ["also L-attributed", "never L-attributed", "ambiguous", "inherited-only"], "A", "No inherited attributes at all.", "Classes"],
        ["HARD", "With E → E₁ + T {E.val = E₁.val + T.val} and T → num {T.val = num}, the input 2 + 3 + 4 gives E.val =", ["9", "24", "234", "5"], "A", "Sum of the numbers.", "Evaluation"],
        ["HARD", "With E → E + T {print '+'} | T and T → num {print num}, the input 2 + 3 prints", ["23+", "+23", "2+3", "32+"], "A", "Postfix order.", "Translation"],
      ],
    },
    "Runtime environments": {
      lesson: [
        { id: "areas", type: "table", caption: "Storage", headers: ["Area", "Holds"], rows: [["Static", "Globals, code"], ["Stack", "Activation records of active calls"], ["Heap", "Dynamically allocated data (malloc/new)"]] },
        { id: "ar", type: "text", heading: "Activation record", body: "Holds parameters, return address, saved registers, local variables, a control link (caller's record) and an access link (record of the enclosing scope, for non-local names under static scoping). Recursion needs a stack because each call needs its own record." },
        { id: "scope", type: "example", title: "Static vs dynamic scoping", question: "int x = 1; void f() { print(x); } void g() { int x = 2; f(); }  g();", steps: ["Static: f sees the x where f is defined: 1.", "Dynamic: f sees the most recent x on the call stack: 2."], answer: "Static prints 1, dynamic prints 2" },
        { id: "pass", type: "table", caption: "Parameter passing", headers: ["Mode", "Effect"], rows: [["By value", "Callee gets a copy"], ["By reference", "Callee changes the caller's variable"], ["By value-result", "Copy in, copy back on return"], ["By name", "Argument re-evaluated at each use"]] },
      ],
      mcqs: [
        ["EASY", "Activation records are normally kept on the", ["stack", "heap", "static area", "disk"], "A", "One per active call.", "Activation records"],
        ["EASY", "Memory from malloc() comes from the", ["heap", "stack", "static area", "registers"], "A", "Dynamic allocation.", "Storage"],
        ["MEDIUM", "Recursion requires", ["stack allocation of activation records", "only static allocation", "only heap allocation", "no activation records"], "A", "Each call needs its own frame.", "Activation records"],
        ["MEDIUM", "The access link in an activation record is used for", ["non-local variables under static scoping", "returning to the caller", "heap allocation", "exception handling"], "A", "Points to the enclosing scope.", "Activation records"],
        ["HARD", "int x = 1; void f() { print(x); } void g() { int x = 2; f(); } — calling g() under dynamic scoping prints", ["2", "1", "0", "an error"], "A", "Most recent binding on the stack.", "Scoping"],
        ["HARD", "void f(int &a) { a = a + 1; } with x = 5, after f(x) x is", ["6", "5", "1", "undefined"], "A", "Passed by reference.", "Parameter passing"],
      ],
    },
    "Intermediate code generation": {
      lesson: [
        { id: "tac", type: "text", heading: "Three-address code", body: "Each instruction has at most one operator on the right and at most three addresses, e.g. t1 = b * c. Complex expressions are broken up using temporaries." },
        { id: "forms", type: "table", caption: "Representations", headers: ["Form", "Feature"], rows: [["Quadruples", "op, arg1, arg2, result"], ["Triples", "op, arg1, arg2; result is the instruction's position"], ["Indirect triples", "A list of pointers to triples: easy to reorder"], ["SSA", "Every variable is assigned exactly once"], ["DAG", "Shares common subexpressions"]] },
        { id: "ex", type: "example", title: "Worked example", question: "TAC for x = (a + b) * (c + d).", steps: ["t1 = a + b", "t2 = c + d", "x = t1 * t2"], answer: "3 instructions, 2 temporaries" },
      ],
      mcqs: [
        ["EASY", "A three-address code instruction has at most", ["three addresses", "two addresses", "one address", "four operators"], "A", "By definition.", "TAC"],
        ["EASY", "a = b * c + d needs how many TAC instructions?", ["2", "1", "3", "4"], "A", "t1 = b * c; a = t1 + d.", "TAC"],
        ["MEDIUM", "Compared with quadruples, triples do not store", ["a result field", "the operator", "the first argument", "the second argument"], "A", "Position names the result.", "Representations"],
        ["MEDIUM", "In SSA form, each variable is", ["assigned exactly once", "never assigned", "used only once", "global"], "A", "Static single assignment.", "SSA"],
        ["HARD", "x = (a + b) * (c + d) in TAC needs at least how many temporaries?", ["2", "1", "3", "0"], "A", "One per sum.", "TAC"],
        ["HARD", "Building a DAG for a basic block helps to", ["detect common subexpressions", "allocate the heap", "parse the program", "remove comments"], "A", "Identical subtrees are shared.", "DAG"],
      ],
    },
    "Local optimisation": {
      lesson: [
        { id: "bb", type: "text", heading: "Basic blocks", body: "Leaders are: the first instruction, every target of a jump, and every instruction right after a jump. A basic block runs from a leader up to (not including) the next leader. Local optimisations work inside one block." },
        { id: "opts", type: "table", caption: "Local optimisations", headers: ["Optimisation", "Example"], rows: [["Constant folding", "x = 2 * 3 → x = 6"], ["Strength reduction", "x * 2 → x + x or x << 1"], ["Copy propagation", "y = x; z = y → z = x"], ["Dead-code elimination", "Remove assignments whose result is never used"], ["Peephole", "Improve a small sliding window of instructions"]] },
        { id: "ex", type: "example", title: "Counting blocks", question: "1: i = 1  2: if i > 10 goto 6  3: x = x + i  4: i = i + 1  5: goto 2  6: print x", steps: ["Leaders: 1 (first), 2 and 6 (jump targets), 3 (after a jump).", "Blocks: {1}, {2}, {3, 4, 5}, {6}."], answer: "4 basic blocks" },
      ],
      mcqs: [
        ["EASY", "Replacing x = 2 * 3 by x = 6 is", ["constant folding", "strength reduction", "dead-code elimination", "loop unrolling"], "A", "Evaluate at compile time.", "Optimisations"],
        ["EASY", "Replacing x * 2 by x << 1 is", ["strength reduction", "constant folding", "copy propagation", "inlining"], "A", "Cheaper operation.", "Optimisations"],
        ["MEDIUM", "Leaders of basic blocks are the first instruction, jump targets, and", ["instructions right after a jump", "every assignment", "every function call", "instructions before a jump"], "A", "Standard rule.", "Basic blocks"],
        ["MEDIUM", "1: i = 1  2: if i > 10 goto 6  3: x = x + i  4: i = i + 1  5: goto 2  6: print x — how many basic blocks?", ["4", "3", "5", "6"], "A", "Leaders 1, 2, 3, 6.", "Basic blocks"],
        ["HARD", "Peephole optimisation looks at", ["a small window of consecutive instructions", "the whole program", "only loops", "the symbol table"], "A", "Local pattern replacement.", "Peephole"],
        ["HARD", "A statement is dead code when its result is", ["never used", "used once", "a constant", "global"], "A", "Can be removed safely.", "Dead code"],
      ],
    },
    "Data flow analyses: constant propagation, liveness, common subexpression elimination": {
      lesson: [
        { id: "table", type: "table", caption: "Classic analyses", headers: ["Analysis", "Direction", "Meet"], rows: [["Reaching definitions", "Forward", "Union"], ["Live variables", "Backward", "Union"], ["Available expressions", "Forward", "Intersection"], ["Constant propagation", "Forward", "Lattice meet"]] },
        { id: "uses", type: "text", heading: "What they enable", body: "Liveness drives register allocation and dead-code removal. Available expressions drive common subexpression elimination. Constant propagation replaces variables known to hold a constant." },
        { id: "ex", type: "example", title: "Liveness", question: "x = 5; y = x + 1; x = 3; print y. Is x live just after y = x + 1?", steps: ["The next use of x would have to come before its next definition.", "x = 3 redefines it first."], answer: "No: x is dead there" },
      ],
      mcqs: [
        ["EASY", "Live variable analysis is a", ["backward analysis", "forward analysis", "bidirectional analysis", "syntax analysis"], "A", "Depends on future uses.", "Liveness"],
        ["EASY", "Reaching definitions is a", ["forward analysis", "backward analysis", "lexical analysis", "type analysis"], "A", "Definitions flow forward.", "Reaching definitions"],
        ["MEDIUM", "The meet operator for available expressions is", ["intersection", "union", "difference", "product"], "A", "Available on all paths.", "Available expressions"],
        ["MEDIUM", "The meet operator for live variables is", ["union", "intersection", "complement", "none"], "A", "Live on any path.", "Liveness"],
        ["HARD", "In a = b + c; d = a; e = b + c (b and c unchanged), common subexpression elimination rewrites the last line as", ["e = a", "e = d + c", "e = b", "nothing changes"], "A", "b + c is already in a.", "CSE"],
        ["HARD", "In x = 5; y = x + 1; x = 3; print y — just after y = x + 1, the variable x is", ["dead", "live", "constant 5 and live", "undefined"], "A", "Redefined before any use.", "Liveness"],
      ],
    },
  },

  "Operating System": {
    "System calls": {
      lesson: [
        { id: "what", type: "text", heading: "Crossing into the kernel", body: "A system call is a controlled trap from user mode into kernel mode to request a service: process control (fork, exec, wait, exit), files (open, read, write, close), devices and communication." },
        { id: "fork", type: "table", caption: "fork() and exec()", headers: ["Call", "Effect"], rows: [["fork()", "Creates a copy of the process; returns 0 in the child, the child's PID in the parent"], ["n fork() calls in sequence", "2ⁿ processes in total, 2ⁿ − 1 of them new"], ["exec()", "Replaces the current process image; no new process"], ["wait()", "Parent waits for a child to finish"]] },
        { id: "ex", type: "example", title: "Worked example", question: "fork(); fork(); printf(\"x\\n\");", steps: ["After two forks there are 4 processes.", "Each prints once."], answer: "x printed 4 times" },
      ],
      mcqs: [
        ["EASY", "A system call switches the CPU from", ["user mode to kernel mode", "kernel mode to user mode", "real mode to protected mode", "one process to another"], "A", "A controlled trap.", "Modes"],
        ["EASY", "In the child process, fork() returns", ["0", "the child's PID", "−1", "the parent's PID"], "A", "So the child can tell it is the child.", "fork"],
        ["MEDIUM", "Three fork() calls in sequence result in how many processes in total?", ["8", "6", "4", "3"], "A", "2³.", "fork"],
        ["MEDIUM", "fork(); fork(); printf(\"x\\n\"); prints x how many times?", ["4", "2", "3", "1"], "A", "Four processes.", "fork"],
        ["HARD", "fork(); fork(); fork(); creates how many new (child) processes?", ["7", "8", "3", "6"], "A", "2³ − 1.", "fork"],
        ["HARD", "exec() in a process", ["replaces its program image without creating a process", "creates a new process", "terminates the parent", "duplicates the process"], "A", "Same PID, new program.", "exec"],
      ],
    },
    "Processes and threads": {
      lesson: [
        { id: "states", type: "text", heading: "Process states", body: "New → ready → running → (waiting ↔ ready) → terminated. A waiting process goes back to ready when its event happens, never straight to running. The PCB stores the state, PC, registers, memory and file information." },
        { id: "threads", type: "table", caption: "Threads of one process", headers: ["Shared", "Private to each thread"], rows: [["Code, global data, heap, open files", "Stack, registers, program counter"]] },
        { id: "models", type: "table", caption: "Thread models", headers: ["Model", "Note"], rows: [["User-level (many-to-one)", "Fast switching; one blocking call blocks every thread"], ["Kernel-level (one-to-one)", "True parallelism; costlier switches"]] },
      ],
      mcqs: [
        ["EASY", "Each thread has its own", ["stack and registers", "code segment", "heap", "open files"], "A", "Everything else is shared.", "Threads"],
        ["EASY", "A process waiting for I/O is in the", ["waiting (blocked) state", "running state", "ready state", "new state"], "A", "Until the I/O completes.", "States"],
        ["MEDIUM", "Threads of the same process share", ["global variables and the heap", "their stacks", "their registers", "their program counters"], "A", "Same address space.", "Threads"],
        ["MEDIUM", "On a context switch, the OS saves the process state in its", ["PCB", "page table", "TLB", "file table"], "A", "Process control block.", "Context switch"],
        ["HARD", "With many-to-one user-level threads, a blocking system call by one thread", ["blocks the whole process", "blocks only that thread", "is impossible", "creates a new thread"], "A", "The kernel sees one process.", "Thread models"],
        ["HARD", "Which state transition cannot happen directly?", ["Waiting → running", "Ready → running", "Running → waiting", "Running → ready"], "A", "Waiting goes to ready first.", "States"],
      ],
    },
    "Inter-process communication": {
      lesson: [
        { id: "models", type: "table", caption: "IPC models", headers: ["Model", "Feature"], rows: [["Shared memory", "Fast after set-up; processes must synchronise"], ["Message passing", "Kernel copies messages; simpler; works across machines"], ["Pipes", "Ordinary pipes are one-way, between related processes"]] },
        { id: "bb", type: "text", heading: "Bounded buffer", body: "A producer–consumer buffer of size n uses a mutex plus two counting semaphores: empty (starts at n) and full (starts at 0)." },
        { id: "sync", type: "callout", variant: "note", body: "If both send and receive block, the processes meet at a rendezvous." },
      ],
      mcqs: [
        ["EASY", "The two basic IPC models are", ["shared memory and message passing", "paging and segmentation", "threads and processes", "FIFO and LIFO"], "A", "Standard classification.", "Models"],
        ["EASY", "An ordinary pipe is", ["unidirectional", "bidirectional", "network-wide", "a file on disk"], "A", "One end writes, the other reads.", "Pipes"],
        ["MEDIUM", "After set-up, shared memory communication is usually", ["faster than message passing", "slower than message passing", "impossible without the kernel", "only for threads"], "A", "No kernel copy per message.", "Models"],
        ["MEDIUM", "Message passing is especially suited to", ["distributed systems", "single-threaded programs only", "interrupt handlers", "page replacement"], "A", "No shared memory needed.", "Models"],
        ["HARD", "A bounded-buffer producer–consumer solution needs a mutex and", ["two counting semaphores (empty and full)", "one binary semaphore only", "no semaphores", "a monitor and a pipe"], "A", "Track free and filled slots.", "Bounded buffer"],
        ["HARD", "Blocking send together with blocking receive gives", ["a rendezvous", "deadlock always", "asynchronous messaging", "a race condition"], "A", "Both meet at the transfer.", "Synchronisation"],
      ],
    },
    "Concurrency and synchronization": {
      lesson: [
        { id: "req", type: "table", caption: "Critical-section requirements", headers: ["Requirement", "Meaning"], rows: [["Mutual exclusion", "At most one process inside"], ["Progress", "If none is inside, the choice of who enters can't be postponed forever"], ["Bounded waiting", "A limit on how many times others enter before a waiting process"]] },
        { id: "sem", type: "text", heading: "Semaphores", body: "P (wait) decrements and blocks if the value becomes negative; V (signal) increments and wakes a waiter. A binary semaphore initialised to 1 acts as a mutex. Peterson's algorithm solves the problem for two processes in software." },
        { id: "race", type: "example", title: "A race", question: "x = 0; two threads each do x = x + 1 (load, add, store) without a lock. Final x?", steps: ["If they interleave load–load–store–store, one update is lost: 1.", "If they run one after the other: 2."], answer: "1 or 2" },
      ],
      mcqs: [
        ["EASY", "The three requirements of a critical-section solution are", ["mutual exclusion, progress, bounded waiting", "speed, fairness, priority", "deadlock, starvation, livelock", "atomicity, consistency, durability"], "A", "Standard list.", "Requirements"],
        ["EASY", "A binary semaphore can be used as a", ["mutex lock", "page table", "file descriptor", "timer"], "A", "Initialised to 1.", "Semaphores"],
        ["MEDIUM", "A counting semaphore starts at 10. After 6 P and 4 V operations it is", ["8", "6", "4", "12"], "A", "10 − 6 + 4.", "Semaphores"],
        ["MEDIUM", "Peterson's algorithm solves the critical-section problem for", ["two processes", "any number of processes", "one process", "only threads"], "A", "Uses flag[2] and turn.", "Peterson"],
        ["HARD", "Two processes each do P(S); critical section; V(S) with S initialised to 0. The result is", ["neither can enter: both block", "both enter together", "mutual exclusion works normally", "one enters twice"], "A", "P on 0 blocks.", "Semaphores"],
        ["HARD", "x = 0; two threads each run x = x + 1 once without synchronisation. The possible final values are", ["1 or 2", "only 2", "only 1", "0, 1 or 2"], "A", "A lost update gives 1.", "Race conditions"],
      ],
    },
    Deadlock: {
      lesson: [
        { id: "cond", type: "table", caption: "Necessary conditions (all four)", headers: ["Condition", "Meaning"], rows: [["Mutual exclusion", "Resources can't be shared"], ["Hold and wait", "Processes hold some while waiting for others"], ["No preemption", "Resources can't be taken away"], ["Circular wait", "A cycle of processes each waiting for the next"]] },
        { id: "handle", type: "table", caption: "Handling", headers: ["Approach", "Example"], rows: [["Prevention", "Break one condition (e.g. order resources)"], ["Avoidance", "Banker's algorithm keeps the state safe"], ["Detection and recovery", "Find cycles, then kill or roll back"]] },
        { id: "min", type: "formula", label: "Deadlock-free resource count", expression: "n processes each needing at most k units: R ≥ n(k − 1) + 1 guarantees no deadlock" },
        { id: "ex", type: "example", title: "Worked example", question: "3 processes each need 2 units of one resource. Minimum units to avoid deadlock?", steps: ["Each holds 1 and waits: 3 units used, deadlock.", "One more unit lets someone finish."], answer: "4" },
      ],
      mcqs: [
        ["EASY", "Which is not one of the four necessary conditions for deadlock?", ["Preemption", "Mutual exclusion", "Hold and wait", "Circular wait"], "A", "The condition is no preemption.", "Conditions"],
        ["EASY", "The Banker's algorithm is used for deadlock", ["avoidance", "prevention", "detection only", "recovery"], "A", "Grants only safe requests.", "Handling"],
        ["MEDIUM", "3 processes each need 2 units of a resource. The minimum units that guarantee no deadlock is", ["4", "3", "6", "5"], "A", "3 × 1 + 1.", "Resource count"],
        ["MEDIUM", "With single-instance resources, a cycle in the resource-allocation graph means", ["deadlock", "maybe deadlock", "no deadlock", "starvation only"], "A", "Necessary and sufficient here.", "RAG"],
        ["HARD", "Available = (3, 3, 2). Allocation: P0 (0,1,0), P1 (2,0,0), P2 (3,0,2), P3 (2,1,1), P4 (0,0,2). Need: P0 (7,4,3), P1 (1,2,2), P2 (6,0,0), P3 (0,1,1), P4 (4,3,1). The state is", ["safe", "unsafe", "deadlocked", "impossible"], "A", "e.g. P1, P3, P4, P0, P2 can all finish.", "Banker's algorithm"],
        ["HARD", "4 processes each need at most 3 units. The minimum units that guarantee no deadlock is", ["9", "8", "12", "4"], "A", "4 × 2 + 1.", "Resource count"],
      ],
    },
    "CPU and I/O scheduling": {
      lesson: [
        { id: "metrics", type: "formula", label: "Metrics", expression: "Turnaround = completion − arrival;  waiting = turnaround − burst" },
        { id: "algs", type: "table", caption: "CPU scheduling", headers: ["Algorithm", "Note"], rows: [["FCFS", "Simple; convoy effect"], ["SJF / SRTF", "Minimum average waiting time; needs burst estimates; may starve long jobs"], ["Priority", "Starvation, fixed by ageing"], ["Round robin", "Time quantum; good response time"]] },
        { id: "disk", type: "table", caption: "Disk scheduling", headers: ["Algorithm", "Idea"], rows: [["FCFS", "In order of arrival"], ["SSTF", "Nearest request next"], ["SCAN / LOOK", "Sweep one way then back (LOOK stops at the last request)"], ["C-SCAN", "Sweep one way, jump back to the start"]] },
        { id: "ex", type: "example", title: "FCFS vs SJF", question: "Bursts 24, 3, 3 all arriving at 0.", steps: ["FCFS waits: 0, 24, 27 → average 17.", "SJF order 3, 3, 24 waits: 0, 3, 6 → average 3."], answer: "17 vs 3" },
      ],
      mcqs: [
        ["EASY", "Which algorithm minimises the average waiting time?", ["SJF", "FCFS", "Round robin", "Priority"], "A", "Short jobs first.", "Algorithms"],
        ["EASY", "Round robin scheduling uses a", ["time quantum", "priority queue only", "burst estimate", "deadline"], "A", "Each process gets a slice.", "Round robin"],
        ["MEDIUM", "Bursts 24, 3, 3 arrive at time 0 in that order. The FCFS average waiting time is", ["17", "3", "10", "27"], "A", "(0 + 24 + 27)/3.", "FCFS"],
        ["MEDIUM", "For the same jobs, the SJF average waiting time is", ["3", "17", "6", "9"], "A", "(0 + 3 + 6)/3.", "SJF"],
        ["HARD", "Same jobs under round robin with quantum 4. The average waiting time is about", ["5.67", "17", "3", "7"], "A", "Waits 6, 4, 7 → 17/3.", "Round robin"],
        ["HARD", "Disk head at 53; requests 98, 183, 37, 122, 14, 124, 65, 67. Total head movement under SSTF is", ["236", "640", "208", "331"], "A", "53→65→67→37→14→98→122→124→183.", "Disk scheduling"],
      ],
    },
    "Memory management": {
      lesson: [
        { id: "frag", type: "table", caption: "Fragmentation", headers: ["Scheme", "Suffers"], rows: [["Contiguous (variable partitions)", "External fragmentation"], ["Paging", "Internal fragmentation (last page) only"], ["Segmentation", "External fragmentation"]] },
        { id: "pt", type: "formula", label: "Page table size (single level)", expression: "entries = 2^(logical address bits − offset bits);  size = entries × PTE size" },
        { id: "eat", type: "formula", label: "Effective access time with a TLB (hit ratio h)", expression: "EAT = h (t_TLB + t_mem) + (1 − h)(t_TLB + 2 t_mem)" },
        { id: "fit", type: "text", heading: "Placement", body: "First fit takes the first hole that fits; best fit the smallest that fits; worst fit the largest." },
        { id: "ex", type: "example", title: "Worked example", question: "32-bit addresses, 4 KB pages, 4-byte PTEs. Page table size?", steps: ["Offset 12 bits → 2²⁰ entries.", "2²⁰ × 4 B."], answer: "4 MB" },
      ],
      mcqs: [
        ["EASY", "Paging eliminates", ["external fragmentation", "internal fragmentation", "page faults", "the need for a page table"], "A", "Any free frame fits any page.", "Fragmentation"],
        ["EASY", "A TLB is a cache of", ["page table entries", "disk blocks", "instructions", "file descriptors"], "A", "Speeds up translation.", "TLB"],
        ["MEDIUM", "32-bit logical addresses, 4 KB pages and 4-byte entries give a single-level page table of", ["4 MB", "1 MB", "4 KB", "16 MB"], "A", "2²⁰ × 4 B.", "Page tables"],
        ["MEDIUM", "TLB hit ratio 80%, TLB 20 ns, memory 100 ns. The effective access time is", ["140 ns", "120 ns", "220 ns", "100 ns"], "A", "0.8 × 120 + 0.2 × 220.", "EAT"],
        ["HARD", "Two-level paging on a 32-bit system with 4 KB pages and 4-byte entries (each inner table fills a page) has an outer table of", ["2¹⁰ entries", "2²⁰ entries", "2¹² entries", "2⁸ entries"], "A", "Inner table: 1024 entries per 4 KB page, leaving 10 bits.", "Multilevel paging"],
        ["HARD", "Free blocks are 100, 500, 200, 300 and 600 KB. Best fit places a 212 KB process in the", ["300 KB block", "500 KB block", "600 KB block", "200 KB block"], "A", "Smallest block that fits.", "Placement"],
      ],
    },
    "Virtual memory": {
      lesson: [
        { id: "dp", type: "text", heading: "Demand paging", body: "Pages are loaded only when touched; a missing page causes a page fault, which is very slow. EAT = (1 − p) × memory time + p × fault service time." },
        { id: "repl", type: "table", caption: "Page replacement", headers: ["Algorithm", "Replaces", "Note"], rows: [["FIFO", "Oldest page", "Belady's anomaly possible"], ["LRU", "Least recently used", "Stack algorithm: no anomaly"], ["Optimal", "Page used farthest in the future", "Fewest faults; needs the future"]] },
        { id: "thrash", type: "text", heading: "Thrashing", body: "When processes don't have enough frames for their working sets, they fault constantly and the CPU sits idle. The working-set model allocates enough frames to cover recent references." },
        { id: "ex", type: "example", title: "Belady's anomaly", question: "Reference string 1 2 3 4 1 2 5 1 2 3 4 5 under FIFO.", steps: ["3 frames: 9 faults.", "4 frames: 10 faults."], answer: "More frames, more faults" },
      ],
      mcqs: [
        ["EASY", "Belady's anomaly can occur with", ["FIFO", "LRU", "Optimal", "LFU only"], "A", "FIFO isn't a stack algorithm.", "Belady"],
        ["EASY", "The optimal algorithm replaces the page that", ["won't be used for the longest time", "was loaded first", "was used least recently", "is smallest"], "A", "Needs future knowledge.", "Replacement"],
        ["MEDIUM", "Reference string 1 2 3 4 1 2 5 1 2 3 4 5 with 3 frames under FIFO gives how many faults?", ["9", "10", "8", "7"], "A", "Simulate FIFO.", "FIFO"],
        ["MEDIUM", "The same string with 3 frames under LRU gives how many faults?", ["10", "9", "8", "12"], "A", "Simulate LRU.", "LRU"],
        ["HARD", "The same string with 3 frames under the optimal algorithm gives how many faults?", ["7", "6", "8", "9"], "A", "Simulate OPT.", "Optimal"],
        ["HARD", "Memory access 100 ns, page-fault service 8 ms. For EAT ≤ 200 ns, the fault rate must be at most about", ["1.25 × 10⁻⁵", "1.25 × 10⁻³", "0.01", "10⁻⁸"], "A", "100 ≥ p × (8 × 10⁶ − 100) ns.", "EAT"],
      ],
    },
    "File systems": {
      lesson: [
        { id: "alloc", type: "table", caption: "Allocation methods", headers: ["Method", "Strength", "Weakness"], rows: [["Contiguous", "Fast sequential and random access", "External fragmentation; hard to grow"], ["Linked", "No external fragmentation", "No random access; pointer overhead"], ["Indexed (inode)", "Random access", "Index block overhead"]] },
        { id: "inode", type: "formula", label: "Maximum file size with an inode (block B, pointer p bytes, n = B/p)", expression: "(direct + n + n² + n³ …) × B" },
        { id: "free", type: "text", heading: "Free-space bitmap", body: "One bit per block: a disk with N blocks needs N bits." },
        { id: "ex", type: "example", title: "Worked example", question: "10 direct, 1 single and 1 double indirect pointer; 1 KB blocks; 4-byte pointers.", steps: ["n = 1024/4 = 256.", "(10 + 256 + 256²) KB = 65 802 KB."], answer: "65 802 KB (about 64 MB)" },
      ],
      mcqs: [
        ["EASY", "Indexed allocation keeps a file's block addresses in", ["an index block", "each data block", "the directory only", "a bitmap"], "A", "e.g. Unix inodes.", "Allocation"],
        ["EASY", "The main weakness of linked allocation is", ["no efficient random access", "external fragmentation", "no growth", "large index blocks"], "A", "Must follow the chain.", "Allocation"],
        ["MEDIUM", "An inode has 10 direct pointers and the block size is 1 KB. Direct blocks cover", ["10 KB", "1 KB", "100 KB", "256 KB"], "A", "10 × 1 KB.", "Inodes"],
        ["MEDIUM", "With 1 KB blocks and 4-byte pointers, a single indirect block covers", ["256 KB", "1 MB", "64 KB", "1 KB"], "A", "256 pointers × 1 KB.", "Inodes"],
        ["HARD", "10 direct, 1 single and 1 double indirect pointers, 1 KB blocks and 4-byte pointers allow a maximum file size of", ["65 802 KB", "65 536 KB", "266 KB", "16 MB"], "A", "10 + 256 + 65 536 KB.", "Inodes"],
        ["HARD", "A free-space bitmap for a 1 GB disk with 4 KB blocks needs", ["32 KB", "256 KB", "4 KB", "1 MB"], "A", "2¹⁸ bits.", "Free space"],
      ],
    },
  },

  Databases: {
    "ER model": {
      lesson: [
        { id: "parts", type: "table", caption: "Notation", headers: ["Element", "Drawn as"], rows: [["Entity set", "Rectangle (weak: double rectangle)"], ["Relationship set", "Diamond (identifying: double diamond)"], ["Attribute", "Ellipse (multivalued: double; derived: dashed)"], ["Total participation", "Double line"]] },
        { id: "weak", type: "text", heading: "Weak entities", body: "A weak entity set has no primary key of its own. It is identified by its owner's key plus its own partial key (discriminator), and participates totally in the identifying relationship." },
        { id: "map", type: "table", caption: "Minimum tables for E1 –R– E2", headers: ["Cardinality", "Tables"], rows: [["M:N", "3 (R gets its own table)"], ["1:N", "2 (R merges into the N side)"], ["1:1", "2 (merge R into either side)"], ["1:1 with total participation on both sides", "1"]] },
        { id: "mv", type: "callout", variant: "tip", body: "A multivalued attribute always needs its own table: (owner key, value)." },
      ],
      mcqs: [
        ["EASY", "A weak entity set has no", ["primary key of its own", "attributes", "relationships", "owner"], "A", "Uses the owner's key plus a partial key.", "Weak entities"],
        ["EASY", "A multivalued attribute is drawn as a", ["double ellipse", "dashed ellipse", "double rectangle", "diamond"], "A", "Dashed is derived.", "Notation"],
        ["MEDIUM", "E1 and E2 joined by an M:N relationship need at least how many tables?", ["3", "2", "1", "4"], "A", "The relationship gets its own.", "Mapping"],
        ["MEDIUM", "E1 and E2 joined by a 1:N relationship need at least how many tables?", ["2", "3", "1", "4"], "A", "Put the foreign key on the N side.", "Mapping"],
        ["HARD", "A 1:1 relationship with total participation on both sides can be mapped into at least", ["1 table", "2 tables", "3 tables", "4 tables"], "A", "Every row pairs up exactly.", "Mapping"],
        ["HARD", "An entity with one multivalued attribute (and no relationships) maps to at least", ["2 tables", "1 table", "3 tables", "0 tables"], "A", "The multivalued attribute needs its own.", "Mapping"],
      ],
    },
    "Relational algebra and tuple calculus": {
      lesson: [
        { id: "ops", type: "table", caption: "Operators", headers: ["Operator", "Does"], rows: [["σ (select)", "Keeps rows that satisfy a condition"], ["π (project)", "Keeps columns, removes duplicates"], ["×", "All pairs: |R| × |S| rows"], ["∪, −", "Set union and difference (union-compatible)"], ["ρ", "Rename"], ["⋈, ∩, ÷", "Derived: join, intersection, division"]] },
        { id: "div", type: "callout", variant: "tip", title: "Division", body: "R ÷ S answers \"for all\" queries, e.g. students who took every course." },
        { id: "trc", type: "text", heading: "Tuple calculus", body: "{t | P(t)} returns the tuples t for which P holds. Safe expressions use only values from the database; {t | ¬(t ∈ R)} is unsafe because it is infinite. Safe TRC has the same power as relational algebra (relational completeness)." },
        { id: "ex", type: "example", title: "Join size", question: "R(A, B) has 10 rows; S(B, C) has 5 rows with key B; R.B is a non-null foreign key to S. |R ⋈ S|?", steps: ["Each R row matches exactly one S row."], answer: "10" },
      ],
      mcqs: [
        ["EASY", "σ in relational algebra selects", ["rows", "columns", "tables", "keys"], "A", "π picks columns.", "Operators"],
        ["EASY", "R has 3 tuples and S has 4. R × S has", ["12 tuples", "7 tuples", "4 tuples", "3 tuples"], "A", "3 × 4.", "Cartesian product"],
        ["MEDIUM", "Which is not a basic relational algebra operator?", ["Natural join", "Select", "Set difference", "Cartesian product"], "A", "Join is derived from × and σ.", "Operators"],
        ["MEDIUM", "\"Students who registered for every course\" is most naturally written with", ["division", "union", "projection only", "rename"], "A", "A \"for all\" query.", "Division"],
        ["HARD", "R(A, B) has 10 rows; S(B, C) has 5 rows with key B; R.B is a non-null foreign key referencing S. R ⋈ S has", ["10 rows", "50 rows", "5 rows", "15 rows"], "A", "Each R row finds exactly one partner.", "Joins"],
        ["HARD", "The tuple calculus expression {t | ¬(t ∈ R)} is", ["unsafe", "safe", "equal to R", "empty"], "A", "Infinitely many tuples are not in R.", "Safety"],
      ],
    },
    SQL: {
      lesson: [
        { id: "order", type: "text", heading: "Clause order", body: "SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY. WHERE filters rows before grouping; HAVING filters groups after aggregation." },
        { id: "null", type: "table", caption: "NULL rules", headers: ["Case", "Result"], rows: [["Comparison with NULL", "UNKNOWN (row not returned)"], ["COUNT(*)", "Counts every row"], ["COUNT(col), SUM, AVG, MIN, MAX", "Ignore NULLs"], ["x NOT IN (…, NULL)", "Never TRUE"]] },
        { id: "joins", type: "text", heading: "Outer joins", body: "A LEFT OUTER JOIN keeps every left row, padding missing right columns with NULL." },
        { id: "ex", type: "example", title: "Aggregates with NULL", question: "sal values: 10, 20, NULL.", steps: ["COUNT(*) = 3, COUNT(sal) = 2.", "AVG(sal) = (10 + 20)/2."], answer: "AVG = 15" },
      ],
      mcqs: [
        ["EASY", "Conditions on groups are written in", ["HAVING", "WHERE", "ORDER BY", "FROM"], "A", "After GROUP BY.", "Clauses"],
        ["EASY", "Duplicate rows in a result are removed with", ["DISTINCT", "UNIQUE KEY", "GROUP", "DROP"], "A", "SELECT DISTINCT.", "Clauses"],
        ["MEDIUM", "A column sal holds 10, 20 and NULL. COUNT(*) returns", ["3", "2", "1", "NULL"], "A", "Counts rows.", "Aggregates"],
        ["MEDIUM", "For the same column, AVG(sal) returns", ["15", "10", "NULL", "30"], "A", "NULL is ignored.", "Aggregates"],
        ["HARD", "SELECT * FROM T WHERE a NOT IN (SELECT b FROM U), where U.b contains a NULL, returns", ["no rows", "all rows of T", "rows where a is NULL", "an error"], "A", "a <> NULL is UNKNOWN.", "NULL"],
        ["HARD", "R has 4 rows and S has 3. Each R row matches at most one S row, and 2 R rows have a match. R LEFT OUTER JOIN S returns", ["4 rows", "2 rows", "3 rows", "12 rows"], "A", "Every R row is kept.", "Outer joins"],
      ],
    },
    "Integrity constraints and normal forms": {
      lesson: [
        { id: "ic", type: "text", heading: "Constraints", body: "Domain, key (unique, not null for primary keys) and referential integrity (a foreign key must match a referenced key or be NULL; ON DELETE CASCADE removes dependants)." },
        { id: "closure", type: "text", heading: "Attribute closure", body: "X⁺ is everything X determines. X is a superkey if X⁺ is all attributes; a candidate key is a minimal superkey. Prime attributes belong to some candidate key." },
        { id: "nf", type: "table", caption: "Normal forms (for each non-trivial X → A)", headers: ["Form", "Condition"], rows: [["1NF", "Atomic values"], ["2NF", "No non-prime attribute depends on part of a key"], ["3NF", "X is a superkey or A is prime"], ["BCNF", "X is a superkey"]] },
        { id: "decomp", type: "callout", variant: "note", body: "3NF decomposition is always lossless and dependency preserving. BCNF is always lossless but may lose dependencies. A binary split is lossless if the common attributes are a key of one side." },
        { id: "ex", type: "example", title: "Worked example", question: "R(A, B, C, D), F = {A → B, B → C, C → D}.", steps: ["A⁺ = ABCD, so A is the only key.", "No partial dependency: 2NF.", "B → C has B not a key and C non-prime: not 3NF."], answer: "Highest form: 2NF" },
      ],
      mcqs: [
        ["EASY", "In BCNF, every determinant of a non-trivial FD is", ["a superkey", "a prime attribute", "a foreign key", "non-prime"], "A", "Definition.", "BCNF"],
        ["EASY", "A foreign key enforces", ["referential integrity", "entity integrity only", "domain integrity only", "atomicity"], "A", "Values must exist in the parent.", "Constraints"],
        ["MEDIUM", "R(A, B, C, D) with F = {A → B, B → C, C → D}. The candidate key is", ["A", "B", "AB", "AD"], "A", "A⁺ = ABCD.", "Keys"],
        ["MEDIUM", "R(A, B, C, D, E) with F = {A → B, BC → D, D → E}. The candidate key is", ["AC", "A", "BC", "AD"], "A", "(AC)⁺ = ABCDE; neither A nor C alone.", "Keys"],
        ["HARD", "R(A, B, C, D) with F = {A → B, B → C, C → D} is in", ["2NF but not 3NF", "BCNF", "3NF but not BCNF", "1NF but not 2NF"], "A", "Transitive dependencies.", "Normal forms"],
        ["HARD", "R(A, B, C) with F = {AB → C, C → B} is in", ["3NF but not BCNF", "BCNF", "2NF but not 3NF", "1NF only"], "A", "Keys AB and AC; C → B with B prime.", "Normal forms"],
      ],
    },
    "File organization and indexing (B and B+ trees)": {
      lesson: [
        { id: "idx", type: "table", caption: "Indexes", headers: ["Index", "On", "Density"], rows: [["Primary", "Ordering key of a sorted file", "Sparse: one entry per block"], ["Clustering", "Ordering non-key field", "Sparse"], ["Secondary", "Any other field", "Dense"]] },
        { id: "bplus", type: "text", heading: "B tree vs B+ tree", body: "A B tree stores data pointers in every node. A B+ tree keeps them only in the leaves, so internal nodes hold more keys (higher fan-out, lower height), and leaves are linked for range queries." },
        { id: "order", type: "formula", label: "B+ tree internal node order p (block B, key K, block pointer P)", expression: "p·P + (p − 1)·K ≤ B" },
        { id: "ex", type: "example", title: "Worked example", question: "B = 512 bytes, K = 9, P = 6.", steps: ["6p + 9(p − 1) ≤ 512 → 15p ≤ 521.", "p = 34."], answer: "34 pointers per internal node" },
      ],
      mcqs: [
        ["EASY", "In a B+ tree, record pointers are stored in", ["the leaves only", "the root only", "every node", "internal nodes only"], "A", "Internal nodes only guide the search.", "B+ tree"],
        ["EASY", "B+ tree leaves are linked mainly to support", ["range queries", "insertions", "deletions", "hashing"], "A", "Scan from leaf to leaf.", "B+ tree"],
        ["MEDIUM", "A primary index on a sorted file is usually", ["sparse", "dense", "hashed", "multilevel by definition"], "A", "One entry per block.", "Indexes"],
        ["MEDIUM", "Block 512 bytes, key 9 bytes, block pointer 6 bytes. The maximum pointers in a B+ tree internal node is", ["34", "35", "33", "56"], "A", "15p ≤ 521.", "Order"],
        ["HARD", "Every node has at most 100 children and each leaf holds 100 record pointers. Indexing 10⁶ records needs how many levels?", ["3", "2", "4", "6"], "A", "10⁴ leaves, 100 nodes above, then the root.", "Height"],
        ["HARD", "A sorted file has 30 000 records of 100 bytes in 1024-byte blocks (unspanned). Binary search on the key needs about how many block accesses?", ["12", "15", "10", "3000"], "A", "3000 blocks; ⌈log₂ 3000⌉.", "File organisation"],
      ],
    },
    "Transactions and concurrency control": {
      lesson: [
        { id: "acid", type: "table", caption: "ACID", headers: ["Property", "Meaning"], rows: [["Atomicity", "All or nothing"], ["Consistency", "Valid state to valid state"], ["Isolation", "As if run alone"], ["Durability", "Committed changes survive crashes"]] },
        { id: "ser", type: "text", heading: "Serializability", body: "Two operations conflict if they are from different transactions, touch the same item, and at least one is a write. Draw an edge Ti → Tj for each conflict with Ti first: no cycle means conflict serializable. View serializability is wider and includes some schedules with blind writes." },
        { id: "rec", type: "table", caption: "Recoverability", headers: ["Class", "Rule"], rows: [["Recoverable", "If Tj reads from Ti, Ti commits before Tj"], ["Cascadeless", "Read only committed values"], ["Strict", "Don't read or write uncommitted values"]] },
        { id: "cc", type: "text", heading: "Protocols", body: "2PL (a growing phase, then a shrinking phase) guarantees conflict serializability but not freedom from deadlock. Strict 2PL holds write locks until commit, avoiding cascading aborts. Timestamp ordering is deadlock-free." },
      ],
      mcqs: [
        ["EASY", "The A in ACID stands for", ["atomicity", "availability", "accuracy", "authorisation"], "A", "All or nothing.", "ACID"],
        ["EASY", "Conflict serializability is tested with a", ["precedence graph", "B+ tree", "hash table", "wait-free queue"], "A", "Look for cycles.", "Serializability"],
        ["MEDIUM", "The schedule r1(A) w2(A) w1(A) is", ["not conflict serializable", "conflict serializable", "serial", "strict"], "A", "Edges T1 → T2 and T2 → T1.", "Serializability"],
        ["MEDIUM", "Basic two-phase locking guarantees", ["conflict serializability", "freedom from deadlock", "no cascading aborts", "no starvation"], "A", "Deadlocks are still possible.", "2PL"],
        ["HARD", "The schedule r1(A) w2(A) w1(A) w3(A) is", ["view serializable but not conflict serializable", "conflict serializable", "neither", "serial"], "A", "Equivalent to T1, T2, T3 with blind writes.", "View serializability"],
        ["HARD", "In w1(A) r2(A) c2 c1, T2 reads from T1 and commits first. The schedule is", ["not recoverable", "recoverable", "cascadeless", "strict"], "A", "If T1 aborts, T2 can't be undone.", "Recoverability"],
      ],
    },
  },

  "Computer Networks": {
    "Principles of layering": {
      lesson: [
        { id: "osi", type: "table", caption: "Layers", headers: ["OSI layer", "PDU / device", "TCP/IP"], rows: [["7 Application, 6 Presentation, 5 Session", "Message", "Application"], ["4 Transport", "Segment", "Transport"], ["3 Network", "Packet; router", "Internet"], ["2 Data link", "Frame; switch, bridge", "Link"], ["1 Physical", "Bits; hub, repeater", "Link"]] },
        { id: "enc", type: "text", heading: "Encapsulation", body: "Each layer adds its header to what it gets from the layer above and talks only to its peer layer on the other side. Presentation handles encoding, encryption and compression; session handles dialogue and checkpoints." },
        { id: "dom", type: "callout", variant: "tip", body: "Switches split collision domains; routers split broadcast domains." },
        { id: "ex", type: "example", title: "Header overhead", question: "A 100-byte message passes 4 layers, each adding a 20-byte header.", steps: ["Total = 100 + 80 = 180 bytes.", "Header share = 80/180."], answer: "≈ 44.4%" },
      ],
      mcqs: [
        ["EASY", "The OSI model has how many layers?", ["7", "5", "4", "6"], "A", "Physical to application.", "OSI"],
        ["EASY", "Routers work at the", ["network layer", "data link layer", "physical layer", "transport layer"], "A", "They forward packets by IP address.", "Devices"],
        ["MEDIUM", "The transport-layer PDU in TCP is called a", ["segment", "frame", "packet", "bit"], "A", "Network: packet; link: frame.", "PDUs"],
        ["MEDIUM", "Encryption and compression belong to the OSI", ["presentation layer", "session layer", "network layer", "physical layer"], "A", "Data representation.", "OSI"],
        ["HARD", "A 100-byte message passes 4 layers, each adding a 20-byte header. The fraction of bytes that are headers is about", ["44.4%", "80%", "20%", "55.6%"], "A", "80/180.", "Overhead"],
        ["HARD", "Which device separates broadcast domains?", ["Router", "Switch", "Hub", "Repeater"], "A", "Switches only split collision domains.", "Devices"],
      ],
    },
    "Switching and performance metrics": {
      lesson: [
        { id: "sw", type: "table", caption: "Switching", headers: ["Type", "Note"], rows: [["Circuit", "Dedicated path reserved; set-up delay"], ["Packet (datagram)", "Each packet routed alone; store and forward"], ["Virtual circuit", "Path fixed at set-up; packets follow it"]] },
        { id: "delay", type: "formula", label: "Delays", expression: "transmission = L/R;  propagation = d/v;  BDP = R × RTT" },
        { id: "eff", type: "formula", label: "Efficiency (a = T_prop/T_trans)", expression: "stop-and-wait: 1/(1 + 2a);  window W: min(1, W/(1 + 2a))" },
        { id: "ex", type: "example", title: "Worked example", question: "1000-byte frames, 1 Mbps, one-way propagation 10 ms. Stop-and-wait efficiency?", steps: ["T_trans = 8000/10⁶ = 8 ms; a = 1.25.", "1/(1 + 2.5)."], answer: "≈ 28.6%" },
      ],
      mcqs: [
        ["EASY", "The transmission delay of a 1000-byte packet on a 1 Mbps link is", ["8 ms", "1 ms", "0.8 ms", "80 ms"], "A", "8000 bits / 10⁶ bps.", "Delays"],
        ["EASY", "Propagation delay depends on", ["distance and signal speed", "packet size", "bandwidth", "queue length"], "A", "d/v.", "Delays"],
        ["MEDIUM", "A 1000-bit packet crosses 3 store-and-forward links of 1 Mbps each. Ignoring propagation, the total delay is", ["3 ms", "1 ms", "6 ms", "0.33 ms"], "A", "1 ms per link.", "Store and forward"],
        ["MEDIUM", "The bandwidth-delay product of a 10 Mbps link with RTT 20 ms is", ["25 000 bytes", "200 000 bytes", "2 500 bytes", "50 000 bytes"], "A", "2 × 10⁵ bits.", "BDP"],
        ["HARD", "Stop-and-wait with 1000-byte frames, 1 Mbps and one-way propagation 10 ms has an efficiency of about", ["28.6%", "44.4%", "80%", "12.5%"], "A", "1/(1 + 2 × 1.25).", "Efficiency"],
        ["HARD", "On the same link, the smallest sliding window (in frames) for 100% utilisation is", ["4", "3", "2", "8"], "A", "1 + 2a = 3.5, round up.", "Sliding window"],
      ],
    },
    "Data link layer: error detection": {
      lesson: [
        { id: "parity", type: "text", heading: "Parity and checksums", body: "A single parity bit detects any odd number of bit errors but misses even ones. The Internet checksum adds 16-bit words in one's complement." },
        { id: "hd", type: "formula", label: "Hamming distance needed", expression: "detect d errors: d_min ≥ d + 1;  correct t errors: d_min ≥ 2t + 1;  Hamming code: 2^r ≥ m + r + 1" },
        { id: "crc", type: "text", heading: "CRC", body: "With a generator of degree r, append r zeros to the data and divide by the generator using XOR (mod-2) division. The r-bit remainder is sent after the data; the receiver's remainder is 0 if no error is detected." },
        { id: "ex", type: "example", title: "Worked example", question: "Data 1101011011, generator 10011.", steps: ["Append 0000 → 11010110110000.", "Mod-2 divide by 10011."], answer: "Remainder 1110; send 11010110111110" },
      ],
      mcqs: [
        ["EASY", "A single parity bit detects", ["any odd number of bit errors", "all errors", "any even number of errors", "burst errors only"], "A", "Even errors cancel out.", "Parity"],
        ["EASY", "The Hamming distance between 10101 and 11100 is", ["2", "1", "3", "4"], "A", "They differ in two positions.", "Hamming distance"],
        ["MEDIUM", "To detect up to 3 bit errors, the minimum Hamming distance is", ["4", "3", "7", "6"], "A", "d + 1.", "Hamming distance"],
        ["MEDIUM", "A Hamming code for 7 data bits needs how many check bits?", ["4", "3", "5", "7"], "A", "2⁴ ≥ 7 + 4 + 1.", "Hamming code"],
        ["HARD", "Data 1101011011 with generator 10011 gives a CRC of", ["1110", "1011", "0110", "1101"], "A", "Mod-2 division of 11010110110000.", "CRC"],
        ["HARD", "To correct up to 2 bit errors, the minimum Hamming distance is", ["5", "3", "4", "6"], "A", "2t + 1.", "Hamming distance"],
      ],
    },
    "Medium Access Control and Ethernet": {
      lesson: [
        { id: "aloha", type: "table", caption: "ALOHA", headers: ["Protocol", "Throughput S", "Maximum"], rows: [["Pure", "G e^(−2G)", "1/(2e) ≈ 18.4% at G = 0.5"], ["Slotted", "G e^(−G)", "1/e ≈ 36.8% at G = 1"]] },
        { id: "csmacd", type: "formula", label: "CSMA/CD minimum frame", expression: "L_min = 2 × T_prop × R" },
        { id: "eth", type: "text", heading: "Ethernet", body: "48-bit MAC addresses; frames carry 46–1500 bytes of data (64-byte minimum frame). After the n-th collision a station waits K slot times, K chosen at random from 0 to 2ⁿ − 1 (n capped at 10): binary exponential backoff." },
        { id: "ex", type: "example", title: "Worked example", question: "10 Mbps, 2 km, signal speed 2 × 10⁸ m/s. Minimum frame?", steps: ["T_prop = 2000/(2 × 10⁸) = 10 µs.", "2 × 10 µs × 10⁷ bps."], answer: "200 bits" },
      ],
      mcqs: [
        ["EASY", "The maximum throughput of slotted ALOHA is about", ["36.8%", "18.4%", "50%", "100%"], "A", "1/e.", "ALOHA"],
        ["EASY", "An Ethernet MAC address has", ["48 bits", "32 bits", "64 bits", "128 bits"], "A", "6 bytes.", "Ethernet"],
        ["MEDIUM", "The maximum throughput of pure ALOHA is about", ["18.4%", "36.8%", "25%", "50%"], "A", "1/(2e).", "ALOHA"],
        ["MEDIUM", "CSMA/CD at 10 Mbps over 2 km with signal speed 2 × 10⁸ m/s needs a minimum frame of", ["200 bits", "100 bits", "400 bits", "512 bits"], "A", "2 × 10 µs × 10 Mbps.", "CSMA/CD"],
        ["HARD", "After its 3rd collision, an Ethernet station picks its backoff K from", ["0 to 7", "0 to 3", "0 to 15", "1 to 8"], "A", "0 to 2³ − 1.", "Backoff"],
        ["HARD", "CSMA/CD at 1 Gbps with a 512-byte minimum frame and signal speed 2 × 10⁸ m/s allows a maximum cable length of about", ["409.6 m", "819.2 m", "204.8 m", "100 m"], "A", "4096 ns = 2 × T_prop.", "CSMA/CD"],
      ],
    },
    "Routing: distance vector and link state": {
      lesson: [
        { id: "cmp", type: "table", caption: "Two families", headers: ["", "Distance vector", "Link state"], rows: [["Knows", "Costs to destinations via neighbours", "The whole topology"], ["Shares", "Its vector, with neighbours only", "Link-state packets, flooded to all"], ["Computes", "Bellman–Ford", "Dijkstra"], ["Problem", "Count to infinity", "Flooding overhead"], ["Example", "RIP", "OSPF"]] },
        { id: "bf", type: "formula", label: "Distance vector update", expression: "D_x(y) = min over neighbours v of [ c(x, v) + D_v(y) ]" },
        { id: "fix", type: "callout", variant: "tip", body: "Split horizon: don't advertise a route back to the neighbour you learnt it from. Poison reverse advertises it as infinity instead." },
        { id: "ex", type: "example", title: "Worked example", question: "A's neighbours: B (cost 2) and C (cost 5). B reports D at 7; C reports D at 3.", steps: ["Via B: 2 + 7 = 9.", "Via C: 5 + 3 = 8."], answer: "8, via C" },
      ],
      mcqs: [
        ["EASY", "Distance vector routing is based on", ["Bellman–Ford", "Dijkstra", "Prim", "Kruskal"], "A", "Neighbour vectors.", "Distance vector"],
        ["EASY", "OSPF is a", ["link-state protocol", "distance vector protocol", "path vector protocol", "MAC protocol"], "A", "Runs Dijkstra.", "Link state"],
        ["MEDIUM", "The count-to-infinity problem affects", ["distance vector routing", "link-state routing", "static routing", "flooding"], "A", "Bad news spreads slowly.", "Distance vector"],
        ["MEDIUM", "A's neighbours are B (cost 2) and C (cost 5). B reports D at 7; C reports D at 3. A's cost to D is", ["8", "9", "3", "7"], "A", "min(2 + 7, 5 + 3).", "Distance vector"],
        ["HARD", "Links: A–B 1, A–C 4, B–C 2, B–D 6, C–D 3. The shortest A–D cost is", ["6", "7", "5", "9"], "A", "A–B–C–D.", "Link state"],
        ["HARD", "Split horizon means a router", ["doesn't advertise a route back to the neighbour it learnt it from", "floods every route", "uses two routing tables", "splits traffic over equal paths"], "A", "Reduces routing loops.", "Distance vector"],
      ],
    },
    "IPv4: fragmentation, CIDR, NAT": {
      lesson: [
        { id: "cidr", type: "formula", label: "CIDR", expression: "a.b.c.d/n: network = first n bits;  usable hosts = 2^(32 − n) − 2" },
        { id: "frag", type: "text", heading: "Fragmentation", body: "A router splits a datagram larger than the MTU. Each fragment gets its own 20-byte header; data in every fragment but the last is a multiple of 8 bytes; the offset field counts 8-byte units; MF = 1 on all but the last fragment." },
        { id: "nat", type: "text", heading: "NAT", body: "Private ranges 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 are rewritten to a public address, with port numbers used to tell inside hosts apart." },
        { id: "ex", type: "example", title: "Worked example", question: "A 4000-byte datagram (20-byte header) meets an MTU of 1500.", steps: ["Data per fragment: 1480.", "3980 = 1480 + 1480 + 1020.", "Offsets 0, 185, 370."], answer: "3 fragments" },
      ],
      mcqs: [
        ["EASY", "A /24 network has how many usable host addresses?", ["254", "256", "255", "252"], "A", "2⁸ − 2.", "CIDR"],
        ["EASY", "The fragment offset field is measured in units of", ["8 bytes", "1 byte", "4 bytes", "16 bytes"], "A", "So data sizes are multiples of 8.", "Fragmentation"],
        ["MEDIUM", "The network address of 200.10.5.130/26 is", ["200.10.5.128", "200.10.5.0", "200.10.5.192", "200.10.5.64"], "A", "Blocks of 64.", "CIDR"],
        ["MEDIUM", "A /27 network has how many usable host addresses?", ["30", "32", "62", "14"], "A", "2⁵ − 2.", "CIDR"],
        ["HARD", "A 4000-byte datagram with a 20-byte header crosses a link with MTU 1500. The third fragment's offset field is", ["370", "185", "2960", "0"], "A", "2960 bytes / 8.", "Fragmentation"],
        ["HARD", "The broadcast address of 10.1.2.3/20 is", ["10.1.15.255", "10.1.2.255", "10.1.255.255", "10.1.16.255"], "A", "Network 10.1.0.0, 4096 addresses.", "CIDR"],
      ],
    },
    "TCP: flow control and congestion control": {
      lesson: [
        { id: "hs", type: "text", heading: "Connections", body: "Set-up is a three-way handshake (SYN, SYN-ACK, ACK). Flow control uses the receiver's advertised window (rwnd) so the sender can't overrun the receiver." },
        { id: "win", type: "formula", label: "Send window", expression: "window = min(cwnd, rwnd)" },
        { id: "cc", type: "table", caption: "Congestion control", headers: ["Phase / event", "cwnd"], rows: [["Slow start (cwnd < ssthresh)", "Doubles every RTT"], ["Congestion avoidance", "+1 MSS every RTT"], ["Timeout", "ssthresh = cwnd/2; cwnd = 1 MSS"], ["3 duplicate ACKs (Reno)", "ssthresh = cwnd/2; cwnd = ssthresh (fast recovery)"]] },
        { id: "ex", type: "example", title: "Worked example", question: "cwnd starts at 1 MSS, ssthresh = 8 MSS, no loss. cwnd after 6 RTTs?", steps: ["1 → 2 → 4 → 8 (slow start).", "8 → 9 → 10 → 11 (linear)."], answer: "11 MSS" },
      ],
      mcqs: [
        ["EASY", "TCP connection set-up uses a", ["three-way handshake", "two-way handshake", "four-way handshake", "single SYN"], "A", "SYN, SYN-ACK, ACK.", "Connections"],
        ["EASY", "TCP flow control protects the", ["receiver", "routers", "sender's CPU", "DNS server"], "A", "Advertised window.", "Flow control"],
        ["MEDIUM", "cwnd = 20 KB and rwnd = 12 KB. The sender may have outstanding", ["12 KB", "20 KB", "32 KB", "8 KB"], "A", "min(cwnd, rwnd).", "Windows"],
        ["MEDIUM", "In slow start with cwnd = 1 MSS and ssthresh = 32 MSS, after 4 RTTs without loss cwnd is", ["16 MSS", "8 MSS", "4 MSS", "32 MSS"], "A", "1 → 2 → 4 → 8 → 16.", "Slow start"],
        ["HARD", "cwnd starts at 1 MSS with ssthresh = 8 MSS. With no loss, after 6 RTTs cwnd is", ["11 MSS", "32 MSS", "64 MSS", "14 MSS"], "A", "1, 2, 4, 8, 9, 10, 11.", "Congestion avoidance"],
        ["HARD", "A timeout occurs when cwnd = 24 MSS (TCP Tahoe). The new ssthresh and cwnd are", ["12 MSS and 1 MSS", "24 MSS and 12 MSS", "12 MSS and 12 MSS", "1 MSS and 12 MSS"], "A", "Halve the threshold; restart slow start.", "Timeouts"],
      ],
    },
    "Socket API": {
      lesson: [
        { id: "tcp", type: "table", caption: "TCP sockets", headers: ["Server", "Client"], rows: [["socket()", "socket()"], ["bind() to a port", ""], ["listen()", ""], ["accept() — blocks; returns a new socket", "connect()"], ["recv() / send()", "send() / recv()"], ["close()", "close()"]] },
        { id: "udp", type: "text", heading: "UDP sockets", body: "No listen, accept or connect is needed: sendto() and recvfrom() carry the peer address with each datagram." },
        { id: "id", type: "callout", variant: "note", body: "A TCP connection is identified by the 4-tuple (source IP, source port, destination IP, destination port). Port numbers are 16 bits." },
      ],
      mcqs: [
        ["EASY", "Which server call waits for a client and returns a new connected socket?", ["accept()", "listen()", "bind()", "connect()"], "A", "The listening socket stays open.", "TCP sockets"],
        ["EASY", "A UDP program sends a datagram with", ["sendto()", "accept()", "listen()", "connect() only"], "A", "Address passed per datagram.", "UDP sockets"],
        ["MEDIUM", "The correct order of calls on a TCP server is", ["socket, bind, listen, accept", "socket, listen, bind, accept", "bind, socket, accept, listen", "socket, connect, listen, accept"], "A", "Standard sequence.", "TCP sockets"],
        ["MEDIUM", "A TCP client opens a connection with", ["connect()", "accept()", "bind()", "listen()"], "A", "Starts the handshake.", "TCP sockets"],
        ["HARD", "A TCP connection is uniquely identified by", ["source IP, source port, destination IP, destination port", "the destination port only", "the source IP only", "the socket descriptor number"], "A", "The 4-tuple.", "Identification"],
        ["HARD", "TCP and UDP port numbers are", ["16 bits", "8 bits", "32 bits", "48 bits"], "A", "0 to 65 535.", "Ports"],
      ],
    },
    "DNS and HTTP": {
      lesson: [
        { id: "dns", type: "text", heading: "DNS", body: "Maps names to addresses through a hierarchy: root → TLD → authoritative servers, with caching by TTL. Queries normally use UDP port 53 (TCP for zone transfers and large replies). Resolution can be recursive or iterative." },
        { id: "rr", type: "table", caption: "Record types", headers: ["Type", "Holds"], rows: [["A / AAAA", "IPv4 / IPv6 address"], ["CNAME", "Alias"], ["MX", "Mail server"], ["NS", "Authoritative name server"]] },
        { id: "http", type: "text", heading: "HTTP", body: "Stateless request–response over TCP port 80 (HTTPS: 443); cookies add state. Status codes: 200 OK, 301 moved, 404 not found, 500 server error." },
        { id: "rtt", type: "example", title: "Response time", question: "A page with base HTML and 10 images; ignore transmission time.", steps: ["Non-persistent, one at a time: 2 RTT per object → 22 RTT.", "Persistent without pipelining: 2 + 10 = 12 RTT.", "Persistent with pipelining: 2 + 1 = 3 RTT."], answer: "22, 12 and 3 RTT" },
      ],
      mcqs: [
        ["EASY", "DNS queries normally use", ["UDP port 53", "TCP port 80", "UDP port 67", "TCP port 25"], "A", "TCP for zone transfers.", "DNS"],
        ["EASY", "HTTP status 404 means", ["not found", "OK", "moved permanently", "server error"], "A", "Resource missing.", "HTTP"],
        ["MEDIUM", "The DNS record that maps a name to an IPv4 address is", ["A", "MX", "CNAME", "NS"], "A", "AAAA for IPv6.", "Records"],
        ["MEDIUM", "The DNS record naming a domain's mail server is", ["MX", "A", "NS", "PTR"], "A", "Mail exchanger.", "Records"],
        ["HARD", "A page has base HTML and 10 images. With non-persistent HTTP, one object at a time, it takes about", ["22 RTT", "11 RTT", "12 RTT", "3 RTT"], "A", "2 RTT for each of 11 objects.", "Response time"],
        ["HARD", "The same page over persistent HTTP with pipelining takes about", ["3 RTT", "12 RTT", "2 RTT", "22 RTT"], "A", "2 RTT for the base, then 1 for all images.", "Response time"],
      ],
    },
  },
};
