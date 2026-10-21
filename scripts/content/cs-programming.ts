// CS · Programming and Data Structures, Algorithms, Theory of Computation: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const CS_PROGRAMMING: Record<string, Record<string, TopicContent>> = {
  "Programming and Data Structures": {
    "Programming in C": {
      lesson: [
        { id: "rules", type: "table", caption: "Rules GATE questions lean on", headers: ["Rule", "Example"], rows: [["Integer division truncates", "7 / 2 is 3"], ["Arrays and pointers", "a[i] is *(a + i)"], ["Arguments are passed by value", "A swap(int, int) doesn't change the caller's variables"], ["static locals keep their value", "Initialised once, persist across calls"], ["sizeof a char array counts the '\\0'", "char s[] = \"GATE\" has size 5"]] },
        { id: "inc", type: "text", heading: "Increment operators", body: "i++ uses the old value then increments; ++i increments first. Modifying the same variable twice in one expression without a sequence point (like i++ + ++i) is undefined behaviour, so exam questions avoid it." },
        { id: "ptr", type: "callout", variant: "tip", body: "To change a caller's variable, pass its address: void swap(int *a, int *b)." },
      ],
      mcqs: [
        ["EASY", "What does printf(\"%d\", 7 / 2); print?", ["3", "3.5", "4", "2"], "A", "Integer division truncates.", "Operators"],
        ["EASY", "For int a[5];, the expression *(a + 2) is the same as", ["a[2]", "a + 2", "&a[2]", "a[0] + 2"], "A", "Pointer arithmetic.", "Pointers"],
        ["MEDIUM", "int i = 5; int j = i++; printf(\"%d %d\", i, j); prints", ["6 5", "5 6", "6 6", "5 5"], "A", "j gets the old value, then i becomes 6.", "Increment"],
        ["MEDIUM", "void f() { static int c = 0; c++; printf(\"%d\", c); } is called three times. The output is", ["123", "111", "000", "333"], "A", "c keeps its value between calls.", "Static variables"],
        ["HARD", "void swap(int a, int b) { int t = a; a = b; b = t; }\nWith x = 1, y = 2, after swap(x, y); printf(\"%d %d\", x, y); prints", ["1 2", "2 1", "2 2", "1 1"], "A", "Only the copies are swapped.", "Parameter passing"],
        ["HARD", "char s[] = \"GATE\"; printf(\"%d\", (int) sizeof(s)); prints", ["5", "4", "8", "1"], "A", "Four letters plus the terminating '\\0'.", "Strings"],
      ],
    },
    Recursion: {
      lesson: [
        { id: "parts", type: "text", heading: "Two parts", body: "A base case that stops, and a recursive case that moves towards it. Each call gets its own stack frame, so the recursion depth is the stack space used." },
        { id: "trace", type: "text", heading: "Tracing", body: "Draw the recursion tree. Statements before the recursive call run on the way down; statements after it run on the way back up, in reverse order." },
        { id: "fib", type: "callout", variant: "trap", title: "Naive Fibonacci", body: "f(n) = f(n − 1) + f(n − 2) recomputes the same values again and again: the number of calls grows exponentially. Memoisation makes it linear." },
        { id: "ex", type: "example", title: "Worked example", question: "int f(int n) { if (n == 0) return 0; return n % 10 + f(n / 10); }  f(1234)?", steps: ["4 + f(123) = 4 + 3 + f(12) = …", "4 + 3 + 2 + 1."], answer: "10 (the digit sum)" },
      ],
      mcqs: [
        ["EASY", "int f(int n) { if (n <= 1) return 1; return n * f(n - 1); }  f(5) returns", ["120", "24", "5", "720"], "A", "5!.", "Recursion"],
        ["EASY", "A recursive function without a reachable base case will", ["recurse until the stack overflows", "return 0", "run once", "loop forever without using memory"], "A", "Each call adds a frame.", "Base case"],
        ["MEDIUM", "int f(int n) { if (n == 0) return 0; return n % 10 + f(n / 10); }  f(1234) returns", ["10", "4321", "1234", "4"], "A", "Sum of digits.", "Tracing"],
        ["MEDIUM", "int f(int n) { if (n <= 1) return n; return f(n - 1) + f(n - 2); }  f(6) returns", ["8", "13", "5", "6"], "A", "Fibonacci: 0, 1, 1, 2, 3, 5, 8.", "Tracing"],
        ["HARD", "For the naive Fibonacci function above, how many calls (including the first) does f(5) make?", ["15", "8", "9", "25"], "A", "calls(n) = calls(n − 1) + calls(n − 2) + 1 with calls(0) = calls(1) = 1.", "Recursion trees"],
        ["HARD", "void p(int n) { if (n > 0) { p(n - 1); printf(\"%d\", n); p(n - 1); } }  p(3) prints", ["1213121", "3213123", "123", "1121231"], "A", "p(2) prints 121, so p(3) = 121 3 121.", "Tracing"],
      ],
    },
    Arrays: {
      lesson: [
        { id: "addr", type: "table", caption: "Address of A[i][j] (0-based, R rows × C columns, element size w)", headers: ["Order", "Address"], rows: [["Row-major", "base + (i·C + j)·w"], ["Column-major", "base + (j·R + i)·w"]] },
        { id: "one", type: "callout", variant: "trap", title: "1-based indices", body: "If indices start at 1, subtract 1 first: A[i][j] → base + ((i − 1)·C + (j − 1))·w." },
        { id: "cost", type: "table", caption: "Costs", headers: ["Operation", "Time"], rows: [["Access by index", "O(1)"], ["Insert/delete at the front", "O(n): shift elements"], ["Lower-triangular n × n storage", "n(n + 1)/2 elements"]] },
        { id: "ex", type: "example", title: "Worked example", question: "A[10][20], row-major, base 1000, 4-byte elements. Address of A[2][3]?", steps: ["1000 + (2 × 20 + 3) × 4."], answer: "1172" },
      ],
      mcqs: [
        ["EASY", "A[10][20] is stored row-major from address 1000 with 4-byte elements. A[2][3] is at", ["1172", "1128", "1043", "1092"], "A", "1000 + 43 × 4.", "Row-major"],
        ["EASY", "Accessing an array element by index takes", ["O(1)", "O(n)", "O(log n)", "O(n²)"], "A", "Direct address computation.", "Access"],
        ["MEDIUM", "The same A[10][20] stored column-major puts A[2][3] at", ["1128", "1172", "1032", "1092"], "A", "1000 + (3 × 10 + 2) × 4.", "Column-major"],
        ["MEDIUM", "Inserting an element at the front of an n-element array takes", ["O(n)", "O(1)", "O(log n)", "O(n²)"], "A", "Everything shifts right.", "Insertion"],
        ["HARD", "A lower-triangular 10 × 10 matrix stored without zeros needs how many elements?", ["55", "50", "100", "45"], "A", "10 × 11 / 2.", "Triangular storage"],
        ["HARD", "A[1..10][1..15] is stored row-major from 100 with 2-byte elements. A[5][7] is at", ["232", "230", "216", "246"], "A", "100 + (4 × 15 + 6) × 2.", "Row-major"],
      ],
    },
    "Stacks and queues": {
      lesson: [
        { id: "adt", type: "table", caption: "The two ADTs", headers: ["", "Stack", "Queue"], rows: [["Order", "LIFO", "FIFO"], ["Operations", "push, pop, top: O(1)", "enqueue, dequeue: O(1)"], ["Uses", "Recursion, expression evaluation, undo", "BFS, scheduling, buffers"]] },
        { id: "postfix", type: "text", heading: "Expressions", body: "Convert infix to postfix with an operator stack (pop higher-or-equal precedence first). Evaluate postfix with an operand stack: push numbers, and on an operator pop two, apply, push the result." },
        { id: "circ", type: "callout", variant: "trap", title: "Circular queue", body: "With the 'one slot empty' convention, an array of size n holds at most n − 1 items; it is full when (rear + 1) mod n == front." },
        { id: "ex", type: "example", title: "Evaluate postfix", question: "2 3 4 * +", steps: ["Push 2, 3, 4.", "*: 3 × 4 = 12.", "+: 2 + 12."], answer: "14" },
      ],
      mcqs: [
        ["EASY", "A stack follows", ["LIFO", "FIFO", "random access", "priority order"], "A", "Last in, first out.", "Stacks"],
        ["EASY", "Push 1, 2, 3 onto an empty stack, then pop twice. The top is", ["1", "2", "3", "empty"], "A", "3 and 2 are removed.", "Stacks"],
        ["MEDIUM", "The postfix form of A + B * C is", ["ABC*+", "AB+C*", "ABC+*", "+A*BC"], "A", "* binds tighter.", "Expressions"],
        ["MEDIUM", "The postfix expression 2 3 4 * + evaluates to", ["14", "20", "24", "10"], "A", "2 + 12.", "Expressions"],
        ["HARD", "A circular queue in an array of size n (one slot kept empty) can hold at most", ["n − 1 items", "n items", "n + 1 items", "n/2 items"], "A", "Distinguishes full from empty.", "Queues"],
        ["HARD", "A queue built from two stacks has an amortised dequeue cost of", ["O(1)", "O(n)", "O(log n)", "O(n²)"], "A", "Each element moves between stacks once.", "Queues"],
      ],
    },
    "Linked lists": {
      lesson: [
        { id: "cost", type: "table", caption: "Costs (singly linked)", headers: ["Operation", "Time"], rows: [["Insert/delete at head", "O(1)"], ["Access k-th node / search", "O(n)"], ["Reverse in place", "O(n) time, O(1) space, three pointers"]] },
        { id: "tricks", type: "table", caption: "Pointer tricks", headers: ["Problem", "Idea"], rows: [["Find the middle", "Slow pointer 1 step, fast pointer 2 steps"], ["Detect a cycle", "Floyd: fast and slow pointers meet if there's a cycle"], ["Delete a node with only its pointer", "Copy the next node's data, then delete the next node"]] },
        { id: "dll", type: "text", heading: "Doubly linked lists", body: "Each node has next and prev. Deleting node p needs p→prev→next = p→next and p→next→prev = p→prev: two pointer updates." },
      ],
      mcqs: [
        ["EASY", "Accessing the k-th node of a singly linked list takes", ["O(k)", "O(1)", "O(log k)", "O(k²)"], "A", "Walk from the head.", "Access"],
        ["EASY", "Inserting at the head of a linked list takes", ["O(1)", "O(n)", "O(log n)", "O(n²)"], "A", "Just relink the head.", "Insertion"],
        ["MEDIUM", "Given only a pointer to a node (not the last), it can be deleted in O(1) by", ["copying the next node's data into it and deleting the next node", "walking from the head", "it can't be done", "reversing the list"], "A", "A classic trick.", "Deletion"],
        ["MEDIUM", "Floyd's cycle detection uses", ["two pointers moving at different speeds", "a hash table", "recursion", "sorting"], "A", "Tortoise and hare.", "Cycles"],
        ["HARD", "Reversing a singly linked list iteratively needs", ["O(n) time and O(1) extra space", "O(n²) time", "O(n) extra space", "O(log n) time"], "A", "prev, curr, next pointers.", "Reversal"],
        ["HARD", "Deleting a middle node p from a doubly linked list updates how many pointers in the neighbours?", ["2", "1", "4", "3"], "A", "prev's next and next's prev.", "Doubly linked lists"],
      ],
    },
    "Trees and binary search trees": {
      lesson: [
        { id: "props", type: "table", caption: "Binary tree facts (root at height 0)", headers: ["Fact", "Formula"], rows: [["Max nodes of height h", "2^(h+1) − 1"], ["Leaves vs degree-2 nodes", "L = D₂ + 1"], ["Structurally different BSTs on n keys", "Catalan number Cₙ (C₃ = 5)"]] },
        { id: "bst", type: "text", heading: "Binary search trees", body: "Every key in the left subtree is smaller and every key in the right is larger, so an inorder traversal gives sorted order. Search, insert and delete take O(h): O(log n) if balanced, O(n) if skewed." },
        { id: "trav", type: "text", heading: "From preorder to postorder", body: "For a BST, the preorder sequence alone fixes the tree: the first key is the root, the following smaller keys form the left subtree, the larger ones the right." },
        { id: "ex", type: "example", title: "Worked example", question: "BST preorder: 10 5 1 7 40 50. Postorder?", steps: ["Root 10; left subtree 5 1 7; right subtree 40 50.", "Left postorder: 1 7 5; right postorder: 50 40."], answer: "1 7 5 50 40 10" },
      ],
      mcqs: [
        ["EASY", "The inorder traversal of a BST gives keys in", ["sorted order", "reverse order", "level order", "random order"], "A", "Left, root, right.", "BST"],
        ["EASY", "A binary tree of height 3 (root at height 0) has at most how many nodes?", ["15", "8", "7", "16"], "A", "2⁴ − 1.", "Tree facts"],
        ["MEDIUM", "How many structurally different BSTs can hold 3 distinct keys?", ["5", "6", "3", "4"], "A", "Catalan number C₃.", "BST"],
        ["MEDIUM", "A binary tree has 10 leaves. How many nodes have two children?", ["9", "10", "11", "5"], "A", "L = D₂ + 1.", "Tree facts"],
        ["HARD", "A BST has preorder 10 5 1 7 40 50. Its postorder is", ["1 7 5 50 40 10", "1 5 7 10 40 50", "7 1 5 50 40 10", "1 7 5 40 50 10"], "A", "Rebuild from the preorder.", "Traversals"],
        ["HARD", "The worst-case search time in a BST with n keys is", ["O(n)", "O(log n)", "O(1)", "O(n log n)"], "A", "A skewed tree is a list.", "BST"],
      ],
    },
    "Binary heaps": {
      lesson: [
        { id: "def", type: "text", heading: "Heap", body: "A complete binary tree stored in an array with the heap property: every parent ≥ its children (max-heap) or ≤ (min-heap). The root holds the maximum (or minimum)." },
        { id: "idx", type: "table", caption: "Array indexing (0-based)", headers: ["Relation", "Index"], rows: [["Left child of i", "2i + 1"], ["Right child of i", "2i + 2"], ["Parent of i", "⌊(i − 1)/2⌋"]] },
        { id: "ops", type: "table", caption: "Operations", headers: ["Operation", "Time"], rows: [["Insert (sift up)", "O(log n)"], ["Extract max/min (sift down)", "O(log n)"], ["Build heap", "O(n)"], ["Heapsort", "O(n log n)"], ["Height", "⌊log₂ n⌋"]] },
        { id: "ex", type: "example", title: "Insert into a max-heap", question: "Insert 60 into [50, 30, 40, 10, 20].", steps: ["Add at index 5: parent index 2 holds 40 → swap.", "Parent index 0 holds 50 → swap."], answer: "[60, 30, 50, 10, 20, 40]" },
      ],
      mcqs: [
        ["EASY", "Building a binary heap from n elements takes", ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], "A", "Bottom-up heapify.", "Build heap"],
        ["EASY", "The root of a max-heap holds", ["the maximum element", "the minimum element", "the median", "the last inserted element"], "A", "Heap property.", "Heaps"],
        ["MEDIUM", "In a 0-based array heap, the parent of index 9 is", ["4", "3", "5", "8"], "A", "⌊(9 − 1)/2⌋.", "Indexing"],
        ["MEDIUM", "Inserting 60 into the max-heap [50, 30, 40, 10, 20] gives", ["[60, 30, 50, 10, 20, 40]", "[60, 50, 40, 10, 20, 30]", "[50, 30, 40, 10, 20, 60]", "[60, 30, 40, 10, 20, 50]"], "A", "Sift up past 40, then 50.", "Insertion"],
        ["HARD", "In a min-heap, the largest element must be", ["at a leaf", "at the root", "a child of the root", "anywhere"], "A", "Any node with a child is smaller than it.", "Heaps"],
        ["HARD", "A binary heap with 100 elements has height", ["6", "7", "10", "50"], "A", "⌊log₂ 100⌋.", "Height"],
      ],
    },
    Graphs: {
      lesson: [
        { id: "rep", type: "table", caption: "Representations", headers: ["", "Adjacency matrix", "Adjacency list"], rows: [["Space", "O(V²)", "O(V + E)"], ["Is (u, v) an edge?", "O(1)", "O(deg u)"], ["Best for", "Dense graphs", "Sparse graphs"]] },
        { id: "facts", type: "table", caption: "Facts", headers: ["Fact", "Value"], rows: [["Max edges, undirected simple", "n(n − 1)/2"], ["Max edges, directed (no self-loops)", "n(n − 1)"], ["Sum of in-degrees (directed)", "E"], ["Topological order", "Exists iff the graph is a DAG"]] },
        { id: "ex", type: "example", title: "Topological orders", question: "DAG with edges a → b and a → c. How many topological orders?", steps: ["a must be first.", "b and c can come in either order."], answer: "2" },
      ],
      mcqs: [
        ["EASY", "An adjacency list uses space", ["O(V + E)", "O(V²)", "O(E²)", "O(V)"], "A", "One entry per vertex plus edges.", "Representations"],
        ["EASY", "A simple undirected graph on n vertices has at most how many edges?", ["n(n − 1)/2", "n²", "n − 1", "2n"], "A", "Every pair once.", "Facts"],
        ["MEDIUM", "With an adjacency matrix, checking whether (u, v) is an edge takes", ["O(1)", "O(V)", "O(E)", "O(log V)"], "A", "Direct lookup.", "Representations"],
        ["MEDIUM", "In a directed graph, the sum of all in-degrees equals", ["the number of edges", "twice the number of edges", "the number of vertices", "zero"], "A", "Each edge enters one vertex.", "Facts"],
        ["HARD", "A DAG on {a, b, c} has edges a → b and a → c. How many topological orderings?", ["2", "1", "3", "6"], "A", "a, then b and c in either order.", "Topological sort"],
        ["HARD", "A dense graph is usually better stored as", ["an adjacency matrix", "an adjacency list", "an edge list only", "a linked list of vertices"], "A", "E ≈ V² makes the matrix compact and fast.", "Representations"],
      ],
    },
  },

  Algorithms: {
    Searching: {
      lesson: [
        { id: "cmp", type: "table", caption: "Searching", headers: ["Method", "Requires", "Worst case"], rows: [["Linear search", "Nothing", "O(n)"], ["Binary search", "Sorted array", "O(log n): ⌈log₂(n + 1)⌉ comparisons"], ["Search in a rotated sorted array", "Modified binary search", "O(log n)"]] },
        { id: "minmax", type: "text", heading: "Max and min together", body: "Comparing elements in pairs finds both the maximum and minimum in ⌈3n/2⌉ − 2 comparisons, fewer than the 2n − 2 of two separate scans." },
        { id: "ex", type: "example", title: "Worked example", question: "Worst-case comparisons for binary search on 1000 sorted items.", steps: ["⌈log₂ 1001⌉."], answer: "10" },
      ],
      mcqs: [
        ["EASY", "Binary search requires the array to be", ["sorted", "of even length", "stored in a linked list", "unique"], "A", "It discards half each step.", "Binary search"],
        ["EASY", "The worst-case time of linear search is", ["O(n)", "O(log n)", "O(1)", "O(n²)"], "A", "May check every element.", "Linear search"],
        ["MEDIUM", "Binary search on 1000 sorted items needs at most how many comparisons?", ["10", "9", "11", "500"], "A", "⌈log₂ 1001⌉.", "Binary search"],
        ["MEDIUM", "The worst-case time of binary search is", ["O(log n)", "O(n)", "O(1)", "O(n log n)"], "A", "Halving.", "Binary search"],
        ["HARD", "The minimum number of comparisons to find both the max and min of 10 elements is", ["13", "18", "10", "15"], "A", "⌈3n/2⌉ − 2.", "Max and min"],
        ["HARD", "Searching a sorted array that has been rotated (e.g. 4 5 6 1 2 3) can be done in", ["O(log n)", "O(n)", "O(n log n)", "O(1)"], "A", "One half is always sorted.", "Variants"],
      ],
    },
    Sorting: {
      lesson: [
        { id: "table", type: "table", caption: "Sorting algorithms", headers: ["Algorithm", "Best", "Average", "Worst", "Stable"], rows: [["Insertion", "O(n)", "O(n²)", "O(n²)", "Yes"], ["Selection", "O(n²)", "O(n²)", "O(n²)", "No"], ["Merge", "O(n log n)", "O(n log n)", "O(n log n)", "Yes (O(n) extra space)"], ["Quick", "O(n log n)", "O(n log n)", "O(n²)", "No"], ["Heap", "O(n log n)", "O(n log n)", "O(n log n)", "No"], ["Counting/radix", "Linear for bounded keys", "", "", "Yes"]] },
        { id: "lb", type: "formula", label: "Lower bound for comparison sorting", expression: "Ω(n log n)", note: "A decision tree must have n! leaves." },
        { id: "trap", type: "callout", variant: "trap", body: "Quicksort hits O(n²) when the pivot is always the smallest or largest, e.g. already sorted input with the first element as pivot." },
      ],
      mcqs: [
        ["EASY", "The worst-case time of merge sort is", ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], "A", "Always splits evenly.", "Merge sort"],
        ["EASY", "Insertion sort on an already sorted array takes", ["O(n)", "O(n²)", "O(n log n)", "O(1)"], "A", "One comparison per element.", "Insertion sort"],
        ["MEDIUM", "The worst-case time of quicksort is", ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], "A", "Bad pivots every time.", "Quicksort"],
        ["MEDIUM", "Which of these sorts is stable?", ["Merge sort", "Heap sort", "Selection sort", "Quicksort"], "A", "Equal keys keep their order.", "Stability"],
        ["HARD", "Any comparison-based sort needs, in the worst case,", ["Ω(n log n) comparisons", "Ω(n) comparisons", "Ω(n²) comparisons", "Ω(log n) comparisons"], "A", "Decision-tree argument.", "Lower bound"],
        ["HARD", "Selection sort on n elements makes at most how many swaps?", ["n − 1", "n²", "n log n", "n(n − 1)/2"], "A", "One swap per position.", "Selection sort"],
      ],
    },
    Hashing: {
      lesson: [
        { id: "coll", type: "table", caption: "Collision handling", headers: ["Method", "Probe sequence", "Problem"], rows: [["Chaining", "List at each slot", "Long chains if α is high"], ["Linear probing", "h, h + 1, h + 2, …", "Primary clustering"], ["Quadratic probing", "h + i²", "Secondary clustering"], ["Double hashing", "h₁ + i·h₂", "Least clustering"]] },
        { id: "alpha", type: "table", caption: "Expected cost (load factor α = n/m)", headers: ["Scheme", "Unsuccessful search"], rows: [["Chaining", "1 + α (average chain length α)"], ["Open addressing (uniform)", "1/(1 − α)"]] },
        { id: "ex", type: "example", title: "Linear probing", question: "Insert 12, 22, 32 into a table of size 10 with h(k) = k mod 10.", steps: ["12 → 2.", "22 → 2 taken → 3.", "32 → 2, 3 taken → 4."], answer: "32 lands in slot 4" },
      ],
      mcqs: [
        ["EASY", "With chaining, the average chain length is", ["α = n/m", "m/n", "n·m", "log n"], "A", "Keys per slot.", "Chaining"],
        ["EASY", "Linear probing suffers from", ["primary clustering", "no clustering", "secondary clustering only", "chaining overhead"], "A", "Runs of filled slots grow.", "Open addressing"],
        ["MEDIUM", "Keys 12, 22, 32 go into a size-10 table with h(k) = k mod 10 and linear probing. 32 is stored at", ["4", "2", "3", "5"], "A", "Slots 2 and 3 are taken.", "Linear probing"],
        ["MEDIUM", "With uniform open addressing at α = 0.5, the expected probes for an unsuccessful search are", ["2", "1.5", "0.5", "4"], "A", "1/(1 − 0.5).", "Open addressing"],
        ["HARD", "Insert 15, 25, 35, 5 into a size-10 table with h(k) = k mod 10 and quadratic probing (h + i²). Where does 5 go?", ["4", "9", "6", "8"], "A", "Slots 5, 6, 9 are taken: 5 + 9 = 14 → 4.", "Quadratic probing"],
        ["HARD", "Double hashing mainly reduces", ["secondary clustering", "table size", "load factor", "hash computation time"], "A", "Each key gets its own step size.", "Double hashing"],
      ],
    },
    "Asymptotic time and space complexity": {
      lesson: [
        { id: "order", type: "formula", label: "Growth order", expression: "1 < log n < √n < n < n log n < n² < n³ < 2ⁿ < n! < nⁿ" },
        { id: "master", type: "table", caption: "Master theorem for T(n) = aT(n/b) + f(n)", headers: ["Case", "Result"], rows: [["f(n) = O(n^(log_b a − ε))", "Θ(n^(log_b a))"], ["f(n) = Θ(n^(log_b a))", "Θ(n^(log_b a) log n)"], ["f(n) = Ω(n^(log_b a + ε)) and regular", "Θ(f(n))"]] },
        { id: "loops", type: "table", caption: "Loops", headers: ["Loop", "Iterations"], rows: [["for (i = 1; i < n; i *= 2)", "log n"], ["Nested i to n, j to n", "n²"], ["for (i = 1; i*i <= n; i++)", "√n"]] },
        { id: "ex", type: "example", title: "Worked example", question: "T(n) = 4T(n/2) + n.", steps: ["log₂ 4 = 2, so compare n with n².", "f grows slower: case 1."], answer: "Θ(n²)" },
      ],
      mcqs: [
        ["EASY", "Which grows more slowly?", ["log n", "n", "n log n", "n²"], "A", "Logarithms are slowest here.", "Growth"],
        ["EASY", "3n² + 2n + 1 is", ["Θ(n²)", "Θ(n)", "Θ(n³)", "Θ(1)"], "A", "Leading term.", "Asymptotics"],
        ["MEDIUM", "T(n) = 2T(n/2) + n solves to", ["Θ(n log n)", "Θ(n)", "Θ(n²)", "Θ(log n)"], "A", "Master theorem case 2.", "Recurrences"],
        ["MEDIUM", "T(n) = T(n/2) + 1 solves to", ["Θ(log n)", "Θ(n)", "Θ(1)", "Θ(n log n)"], "A", "Binary search recurrence.", "Recurrences"],
        ["HARD", "T(n) = 4T(n/2) + n solves to", ["Θ(n²)", "Θ(n log n)", "Θ(n)", "Θ(n³)"], "A", "n^(log₂ 4) dominates.", "Recurrences"],
        ["HARD", "Which grows fastest?", ["n!", "2ⁿ", "n¹⁰⁰", "n log n"], "A", "Factorial beats exponential.", "Growth"],
      ],
    },
    "Greedy algorithms": {
      lesson: [
        { id: "idea", type: "text", heading: "Greedy choice", body: "Make the locally best choice and never undo it. It works only when the problem has the greedy-choice property and optimal substructure; otherwise it can fail (0/1 knapsack)." },
        { id: "classics", type: "table", caption: "Classic greedy algorithms", headers: ["Problem", "Greedy rule"], rows: [["Activity selection", "Pick the activity that finishes earliest"], ["Fractional knapsack", "Take by highest value/weight, split the last item"], ["Huffman coding", "Repeatedly merge the two least frequent"], ["MST (Kruskal, Prim) and Dijkstra", "Cheapest safe edge / nearest vertex"]] },
        { id: "ex", type: "example", title: "Fractional knapsack", question: "Capacity 50; items (w, v): (10, 60), (20, 100), (30, 120).", steps: ["Ratios 6, 5, 4: take items 1 and 2 (30 kg, value 160).", "20 kg left: 2/3 of item 3 → 80."], answer: "240" },
      ],
      mcqs: [
        ["EASY", "Greedy activity selection picks next the activity with the", ["earliest finish time", "earliest start time", "longest duration", "shortest duration"], "A", "Leaves the most room.", "Activity selection"],
        ["EASY", "Fractional knapsack is solved by sorting items by", ["value/weight", "weight", "value", "index"], "A", "Best value per kg first.", "Knapsack"],
        ["MEDIUM", "Capacity 50 and items (w, v) = (10, 60), (20, 100), (30, 120). The best fractional knapsack value is", ["240", "220", "280", "160"], "A", "60 + 100 + 80.", "Knapsack"],
        ["MEDIUM", "Huffman coding of frequencies a:5, b:9, c:12, d:13, e:16, f:45 uses how many bits in total?", ["224", "300", "250", "200"], "A", "Sum of weighted code lengths.", "Huffman"],
        ["HARD", "For the same items as a 0/1 knapsack (no splitting), the best value is", ["220", "240", "160", "180"], "A", "Items 2 and 3: greedy by ratio would give only 160.", "Knapsack"],
        ["HARD", "Activities (start, finish): (1,4), (3,5), (0,6), (5,7), (3,9), (5,9), (6,10), (8,11), (8,12), (2,14), (12,16). The maximum number of compatible activities is", ["4", "3", "5", "6"], "A", "(1,4), (5,7), (8,11), (12,16).", "Activity selection"],
      ],
    },
    "Dynamic programming": {
      lesson: [
        { id: "when", type: "text", heading: "When DP applies", body: "Optimal substructure (an optimal solution is built from optimal sub-solutions) plus overlapping subproblems (the same subproblems recur). Store each answer once, in a table or by memoisation." },
        { id: "classics", type: "table", caption: "Classic DP problems", headers: ["Problem", "Time"], rows: [["Longest common subsequence", "O(mn)"], ["0/1 knapsack", "O(nW)"], ["Matrix-chain multiplication", "O(n³)"], ["Edit distance", "O(mn)"], ["Coin change (number of ways)", "O(n × amount)"]] },
        { id: "ex", type: "example", title: "Matrix chain", question: "A (10 × 30), B (30 × 5), C (5 × 60). Cheapest order?", steps: ["(AB)C: 10·30·5 + 10·5·60 = 1500 + 3000 = 4500.", "A(BC): 30·5·60 + 10·30·60 = 9000 + 18 000 = 27 000."], answer: "4500 multiplications" },
      ],
      mcqs: [
        ["EASY", "Dynamic programming applies when a problem has", ["optimal substructure and overlapping subproblems", "only independent subproblems", "no recursive structure", "a greedy choice"], "A", "Both properties.", "Principles"],
        ["EASY", "The DP solution for LCS of strings of lengths m and n takes", ["O(mn)", "O(m + n)", "O(2ⁿ)", "O(n log n)"], "A", "Fill an m × n table.", "LCS"],
        ["MEDIUM", "The length of the LCS of ABCBDAB and BDCABA is", ["4", "3", "5", "6"], "A", "e.g. BCBA.", "LCS"],
        ["MEDIUM", "A is 10 × 30, B is 30 × 5, C is 5 × 60. The minimum number of scalar multiplications for ABC is", ["4500", "27 000", "9000", "1500"], "A", "(AB)C.", "Matrix chain"],
        ["HARD", "The edit distance from kitten to sitting is", ["3", "2", "4", "5"], "A", "k→s, e→i, insert g.", "Edit distance"],
        ["HARD", "How many ways can you make 5 from coins {1, 2, 5} (order doesn't matter)?", ["4", "3", "5", "6"], "A", "5; 2+2+1; 2+1+1+1; 1×5.", "Coin change"],
      ],
    },
    "Divide and conquer": {
      lesson: [
        { id: "idea", type: "text", heading: "Split, solve, combine", body: "Break the problem into smaller copies, solve them recursively, and combine. The recurrence T(n) = aT(n/b) + f(n) and the master theorem give the cost." },
        { id: "classics", type: "table", caption: "Examples", headers: ["Algorithm", "Recurrence", "Time"], rows: [["Merge sort", "2T(n/2) + n", "n log n"], ["Binary search", "T(n/2) + 1", "log n"], ["Karatsuba multiplication", "3T(n/2) + n", "n^(log₂ 3) ≈ n^1.585"], ["Strassen matrix multiplication", "7T(n/2) + n²", "n^(log₂ 7) ≈ n^2.81"]] },
        { id: "merge", type: "callout", variant: "tip", body: "Merging sorted lists of sizes m and n needs at most m + n − 1 comparisons." },
      ],
      mcqs: [
        ["EASY", "The recurrence for merge sort is", ["T(n) = 2T(n/2) + n", "T(n) = T(n/2) + 1", "T(n) = T(n − 1) + n", "T(n) = 2T(n − 1)"], "A", "Two halves plus a linear merge.", "Recurrences"],
        ["EASY", "Strassen's algorithm multiplies 2 × 2 block matrices with how many multiplications?", ["7", "8", "6", "4"], "A", "Instead of 8.", "Strassen"],
        ["MEDIUM", "Strassen's algorithm runs in", ["O(n^2.81)", "O(n³)", "O(n²)", "O(n log n)"], "A", "n^(log₂ 7).", "Strassen"],
        ["MEDIUM", "Karatsuba multiplication of n-digit numbers runs in", ["O(n^1.585)", "O(n²)", "O(n log n)", "O(n)"], "A", "n^(log₂ 3).", "Karatsuba"],
        ["HARD", "Merging sorted lists of 5 and 7 elements needs at most how many comparisons?", ["11", "12", "35", "7"], "A", "m + n − 1.", "Merging"],
        ["HARD", "T(n) = 3T(n/3) + n solves to", ["Θ(n log n)", "Θ(n)", "Θ(n²)", "Θ(log n)"], "A", "Master theorem case 2.", "Recurrences"],
      ],
    },
    "Graph traversals": {
      lesson: [
        { id: "bfsdfs", type: "table", caption: "BFS vs DFS", headers: ["", "BFS", "DFS"], rows: [["Structure", "Queue", "Stack / recursion"], ["Finds", "Shortest paths in edges (unweighted)", "Cycles, components, topological order"], ["Time (adjacency list)", "O(V + E)", "O(V + E)"]] },
        { id: "edges", type: "text", heading: "DFS edge types", body: "Tree, back, forward and cross edges. A back edge in a directed graph means a cycle. Ordering vertices by decreasing DFS finish time gives a topological sort of a DAG." },
        { id: "ex", type: "example", title: "BFS order", question: "Edges A–B, A–C, B–D, C–D, D–E. BFS from A (neighbours alphabetical).", steps: ["Visit A; queue B, C.", "B adds D; C adds nothing new; D adds E."], answer: "A B C D E" },
      ],
      mcqs: [
        ["EASY", "BFS uses a", ["queue", "stack", "heap", "hash table"], "A", "Level by level.", "BFS"],
        ["EASY", "With adjacency lists, BFS and DFS take", ["O(V + E)", "O(V²)", "O(E log V)", "O(VE)"], "A", "Each vertex and edge once.", "Complexity"],
        ["MEDIUM", "A back edge found during DFS of a directed graph means", ["the graph has a cycle", "the graph is a tree", "the graph is disconnected", "nothing"], "A", "It points to an ancestor.", "DFS"],
        ["MEDIUM", "BFS from a source in an unweighted graph gives", ["shortest paths in number of edges", "a minimum spanning tree", "a topological order", "longest paths"], "A", "Levels are distances.", "BFS"],
        ["HARD", "A DFS-based topological sort lists vertices in", ["decreasing order of finish time", "increasing order of discovery time", "alphabetical order", "BFS order"], "A", "A vertex finishes after all its descendants.", "Topological sort"],
        ["HARD", "Edges A–B, A–C, B–D, C–D, D–E. BFS from A, taking neighbours alphabetically, visits", ["A B C D E", "A B D E C", "A C B D E", "A B D C E"], "A", "Level 1: B, C; level 2: D; level 3: E.", "BFS"],
      ],
    },
    "Minimum spanning trees": {
      lesson: [
        { id: "algs", type: "table", caption: "MST algorithms", headers: ["Algorithm", "Idea", "Time"], rows: [["Kruskal", "Add edges in increasing weight unless they form a cycle (union–find)", "O(E log E)"], ["Prim", "Grow one tree by the cheapest edge leaving it (binary heap)", "O(E log V)"]] },
        { id: "props", type: "table", caption: "Properties", headers: ["Property", "Statement"], rows: [["Size", "n − 1 edges for n vertices"], ["Uniqueness", "Distinct edge weights → unique MST"], ["Cut property", "The lightest edge across any cut is in some MST"], ["Cycle property", "The strictly heaviest edge on a cycle is in no MST"]] },
        { id: "ex", type: "example", title: "Kruskal", question: "Edges AB 1, BC 2, AC 3, CD 4, BD 5. MST weight?", steps: ["Take AB (1), BC (2).", "AC (3) would form a cycle: skip.", "Take CD (4): all 4 vertices joined."], answer: "7" },
      ],
      mcqs: [
        ["EASY", "An MST of a connected graph with n vertices has", ["n − 1 edges", "n edges", "n + 1 edges", "2n edges"], "A", "It is a spanning tree.", "Properties"],
        ["EASY", "Kruskal's algorithm considers edges in", ["increasing order of weight", "decreasing order", "BFS order", "random order"], "A", "Greedy by weight.", "Kruskal"],
        ["MEDIUM", "Edges AB 1, BC 2, AC 3, CD 4, BD 5. The MST weight is", ["7", "6", "8", "10"], "A", "AB + BC + CD.", "Kruskal"],
        ["MEDIUM", "If all edge weights are distinct, the MST is", ["unique", "not unique", "empty", "a path"], "A", "No ties to choose between.", "Properties"],
        ["HARD", "Prim's algorithm with a binary heap runs in", ["O(E log V)", "O(V²)", "O(E + V)", "O(VE)"], "A", "Each edge may decrease a key.", "Prim"],
        ["HARD", "The strictly heaviest edge on a cycle", ["is never in an MST", "is always in the MST", "may or may not be", "is the root"], "A", "Cycle property.", "Properties"],
      ],
    },
    "Shortest paths": {
      lesson: [
        { id: "algs", type: "table", caption: "Algorithms", headers: ["Algorithm", "Handles", "Time"], rows: [["Dijkstra", "Non-negative weights", "O((V + E) log V) with a heap"], ["Bellman–Ford", "Negative weights; detects negative cycles", "O(VE): V − 1 rounds"], ["DAG relaxation", "Any weights on a DAG", "O(V + E)"], ["Floyd–Warshall", "All pairs", "O(V³)"]] },
        { id: "trap", type: "callout", variant: "trap", body: "Dijkstra can give wrong answers with negative edges because it finalises a vertex before all paths to it are known." },
        { id: "ex", type: "example", title: "Worked example", question: "S→A 4, S→B 1, B→A 2, A→C 1, B→C 5. dist(C)?", steps: ["dist(B) = 1; via B, dist(A) = 3 (better than 4).", "dist(C) = min(3 + 1, 1 + 5)."], answer: "4" },
      ],
      mcqs: [
        ["EASY", "Dijkstra's algorithm can fail when the graph has", ["negative edge weights", "cycles", "more than 100 vertices", "undirected edges"], "A", "It finalises vertices too early.", "Dijkstra"],
        ["EASY", "The Floyd–Warshall algorithm runs in", ["O(V³)", "O(V²)", "O(E log V)", "O(VE)"], "A", "Three nested loops.", "Floyd–Warshall"],
        ["MEDIUM", "Bellman–Ford relaxes all edges how many times?", ["V − 1", "V", "E", "log V"], "A", "Longest simple path has V − 1 edges.", "Bellman–Ford"],
        ["MEDIUM", "Edges S→A 4, S→B 1, B→A 2, A→C 1, B→C 5. The shortest distance from S to C is", ["4", "5", "6", "3"], "A", "S–B–A–C.", "Computation"],
        ["HARD", "An extra relaxation round in Bellman–Ford that still improves a distance shows", ["a negative-weight cycle", "a disconnected graph", "the answer is optimal", "a zero-weight edge"], "A", "Distances keep falling.", "Bellman–Ford"],
        ["HARD", "Single-source shortest paths in a DAG take", ["O(V + E)", "O(V²)", "O(VE)", "O(E log V)"], "A", "Relax in topological order.", "DAGs"],
      ],
    },
  },

  "Theory of Computation": {
    "Regular expressions and finite automata": {
      lesson: [
        { id: "equiv", type: "text", heading: "All the same power", body: "DFAs, NFAs, ε-NFAs and regular expressions describe exactly the regular languages. Subset construction turns an n-state NFA into a DFA with at most 2ⁿ states." },
        { id: "min", type: "table", caption: "Minimal DFAs worth knowing (alphabet {0, 1})", headers: ["Language", "States"], rows: [["Strings ending in 01", "3"], ["Binary numbers divisible by 3", "3"], ["Second-last symbol is 1", "4"], ["Strings with an even number of 0s", "2"]] },
        { id: "ids", type: "table", caption: "Regular expression identities", headers: ["Identity", ""], rows: [["(a + b)* = (a*b*)*", "Both mean every string"], ["(a*)* = a*", ""], ["ε + aa* = a*", ""]] },
        { id: "nth", type: "callout", variant: "tip", body: "'The n-th symbol from the end is 1' needs 2ⁿ states in a DFA but only n + 1 in an NFA." },
      ],
      mcqs: [
        ["EASY", "Every NFA has an equivalent", ["DFA", "PDA only", "Turing machine only", "nothing simpler"], "A", "Subset construction.", "Equivalence"],
        ["EASY", "Converting an NFA with n states to a DFA can produce at most", ["2ⁿ states", "n² states", "n states", "n! states"], "A", "One DFA state per subset.", "Subset construction"],
        ["MEDIUM", "The minimal DFA for binary strings ending in 01 has", ["3 states", "2 states", "4 states", "5 states"], "A", "Track how much of 01 has been seen.", "Minimal DFAs"],
        ["MEDIUM", "The minimal DFA accepting binary numbers divisible by 3 has", ["3 states", "2 states", "4 states", "8 states"], "A", "One state per remainder.", "Minimal DFAs"],
        ["HARD", "The minimal DFA for (0 + 1)*1(0 + 1) — the second-last symbol is 1 — has", ["4 states", "3 states", "2 states", "8 states"], "A", "Remember the last two symbols.", "Minimal DFAs"],
        ["HARD", "Is (a + b)* = (a*b*)*?", ["Yes", "No", "Only for strings starting with a", "Only for even-length strings"], "A", "Both describe all strings over {a, b}.", "Identities"],
      ],
    },
    "Context-free grammars and push-down automata": {
      lesson: [
        { id: "cfg", type: "text", heading: "CFGs and PDAs", body: "Context-free grammars generate exactly the languages accepted by non-deterministic PDAs (a finite automaton with a stack). Deterministic PDAs are strictly weaker: some CFLs, like palindromes, need non-determinism." },
        { id: "forms", type: "table", caption: "Normal forms and ambiguity", headers: ["Idea", "Fact"], rows: [["Chomsky normal form", "Rules A → BC or A → a; a string of length n takes 2n − 1 steps"], ["Ambiguous grammar", "Some string has two different parse trees"], ["E → E + E | E * E | id", "Ambiguous (precedence not fixed)"]] },
        { id: "ex", type: "example", title: "A classic grammar", question: "What does S → aSb | ε generate?", steps: ["Each step adds one a on the left and one b on the right.", "ε stops it."], answer: "{aⁿbⁿ : n ≥ 0}" },
      ],
      mcqs: [
        ["EASY", "{aⁿbⁿ : n ≥ 0} is", ["context-free but not regular", "regular", "not context-free", "finite"], "A", "Needs a counter: a stack.", "Classification"],
        ["EASY", "A pushdown automaton is a finite automaton plus", ["a stack", "a queue", "a tape", "two counters"], "A", "Definition.", "PDA"],
        ["MEDIUM", "In Chomsky normal form, deriving a string of length 5 takes how many steps?", ["9", "5", "10", "4"], "A", "2n − 1.", "CNF"],
        ["MEDIUM", "Compared with non-deterministic PDAs, deterministic PDAs are", ["strictly less powerful", "equally powerful", "more powerful", "equivalent to DFAs"], "A", "e.g. even-length palindromes.", "PDA"],
        ["HARD", "S → aSb | ε generates", ["{aⁿbⁿ : n ≥ 0}", "{aⁿbᵐ}", "(ab)*", "{aⁿbⁿ : n ≥ 1}"], "A", "Includes the empty string.", "Grammars"],
        ["HARD", "The grammar E → E + E | E * E | id is", ["ambiguous", "unambiguous", "regular", "in Chomsky normal form"], "A", "id + id * id has two parse trees.", "Ambiguity"],
      ],
    },
    "Regular and context-free languages, pumping lemma": {
      lesson: [
        { id: "closure", type: "table", caption: "Closure properties", headers: ["Operation", "Regular", "Context-free"], rows: [["Union, concatenation, star", "Yes", "Yes"], ["Intersection", "Yes", "No"], ["Complement", "Yes", "No"], ["Intersection with a regular language", "Yes", "Yes"]] },
        { id: "pump", type: "text", heading: "Pumping lemma", body: "Every regular (or context-free) language has a pumping property. Showing a language breaks it proves the language is not regular (or not context-free). It can't prove that a language is regular." },
        { id: "examples", type: "table", caption: "Examples", headers: ["Language", "Class"], rows: [["aⁿbⁿ", "CFL, not regular"], ["aⁿbⁿcⁿ", "Not CFL"], ["w wᴿ (even palindromes)", "CFL"], ["w w (a string repeated)", "Not CFL"]] },
      ],
      mcqs: [
        ["EASY", "Regular languages are closed under complement:", ["true", "false", "only for finite languages", "only for infinite languages"], "A", "Swap accepting states of a DFA.", "Closure"],
        ["EASY", "Context-free languages are closed under intersection:", ["false", "true", "only for deterministic CFLs", "only for finite CFLs"], "A", "aⁿbⁿcᵐ ∩ aᵐbⁿcⁿ = aⁿbⁿcⁿ.", "Closure"],
        ["MEDIUM", "{aⁿbⁿcⁿ : n ≥ 0} is", ["not context-free", "context-free", "regular", "finite"], "A", "Pumping lemma for CFLs.", "Classification"],
        ["MEDIUM", "The intersection of a context-free language with a regular language is", ["context-free", "always regular", "not context-free", "always finite"], "A", "Run a PDA and DFA together.", "Closure"],
        ["HARD", "Over {a, b}, which language is context-free?", ["{w wᴿ}", "{w w}", "{aⁿbⁿcⁿ}", "{a^(n²)}"], "A", "Push the first half, match in reverse.", "Classification"],
        ["HARD", "The pumping lemma for regular languages is used to prove that a language is", ["not regular", "regular", "context-free", "decidable"], "A", "It gives a necessary condition only.", "Pumping lemma"],
      ],
    },
    "Turing machines and undecidability": {
      lesson: [
        { id: "classes", type: "table", caption: "Language classes", headers: ["Class", "Meaning"], rows: [["Recursive (decidable)", "Some TM halts on every input with yes/no"], ["Recursively enumerable", "Some TM accepts members (may loop on non-members)"], ["L and its complement both RE", "Then L is recursive"]] },
        { id: "dec", type: "table", caption: "Decidable or not", headers: ["Problem", "Status"], rows: [["Membership in a CFL (CYK)", "Decidable"], ["Is a CFG's language empty?", "Decidable"], ["Halting problem", "Undecidable"], ["Is a CFG ambiguous?", "Undecidable"], ["Are two CFGs equivalent?", "Undecidable"]] },
        { id: "rice", type: "text", heading: "Rice's theorem", body: "Every non-trivial property of the language a Turing machine recognises is undecidable — e.g. 'is L(M) empty?', 'is L(M) regular?'." },
      ],
      mcqs: [
        ["EASY", "The halting problem is", ["undecidable", "decidable", "regular", "context-free"], "A", "Turing's diagonal argument.", "Halting problem"],
        ["EASY", "A language accepted by some Turing machine is called", ["recursively enumerable", "regular", "context-free", "finite"], "A", "Definition.", "Classes"],
        ["MEDIUM", "Membership for context-free grammars (is w in L(G)?) is", ["decidable", "undecidable", "semi-decidable only", "unknown"], "A", "CYK algorithm.", "Decidability"],
        ["MEDIUM", "Whether an arbitrary CFG is ambiguous is", ["undecidable", "decidable", "decidable in linear time", "always yes"], "A", "A standard undecidable problem.", "Decidability"],
        ["HARD", "If both L and its complement are recursively enumerable, then L is", ["recursive", "regular", "not decidable", "context-free"], "A", "Run both recognisers in parallel.", "Classes"],
        ["HARD", "Rice's theorem says that any non-trivial property of the language of a Turing machine is", ["undecidable", "decidable", "regular", "polynomial-time"], "A", "Standard statement.", "Rice's theorem"],
      ],
    },
  },
};
