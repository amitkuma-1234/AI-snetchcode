// ── SnetchCode Problem Database ──
// Generates 3800+ LeetCode-style problems with realistic titles, tags, and difficulty

const PROBLEM_TITLES: Record<string, string[]> = {
  "Array": [
    "Two Sum", "Three Sum", "Four Sum", "Running Sum of 1d Array", "Maximum Subarray",
    "Product of Array Except Self", "Contains Duplicate", "Contains Duplicate II",
    "Move Zeroes", "Remove Duplicates from Sorted Array", "Rotate Array",
    "Best Time to Buy and Sell Stock", "Best Time to Buy and Sell Stock II",
    "Best Time to Buy and Sell Stock III", "Best Time to Buy and Sell Stock IV",
    "Majority Element", "Majority Element II", "Missing Number", "Find All Numbers Disappeared",
    "Find the Duplicate Number", "Set Matrix Zeroes", "Spiral Matrix", "Spiral Matrix II",
    "Rotate Image", "Reshape the Matrix", "Pascal's Triangle", "Pascal's Triangle II",
    "Next Permutation", "Plus One", "Sort Colors", "Merge Sorted Array",
    "Intersection of Two Arrays", "Intersection of Two Arrays II", "Squares of a Sorted Array",
    "Array Partition", "Maximum Product Subarray", "Subarray Sum Equals K",
    "Shortest Unsorted Continuous Subarray", "Degree of an Array", "Find Pivot Index",
    "Largest Number At Least Twice of Others", "Monotonic Array", "Transpose Matrix",
    "Flipping an Image", "Toeplitz Matrix", "Non-decreasing Array",
    "Max Consecutive Ones", "Max Consecutive Ones II", "Max Consecutive Ones III",
    "Kth Largest Element", "Top K Frequent Elements", "Sort Characters By Frequency",
    "Wiggle Sort", "Wiggle Sort II", "H-Index", "H-Index II",
    "First Missing Positive", "Jump Game", "Jump Game II", "Jump Game III",
    "Gas Station", "Candy", "Trapping Rain Water", "Container With Most Water",
    "Boats to Save People", "Bag of Tokens", "Minimum Platforms", "Car Pooling",
  ],
  "String": [
    "Longest Substring Without Repeating Characters", "Longest Palindromic Substring",
    "Reverse String", "Reverse String II", "Reverse Words in a String",
    "Valid Anagram", "Group Anagrams", "Valid Palindrome", "Valid Palindrome II",
    "Longest Common Prefix", "String to Integer (atoi)", "Count and Say",
    "ZigZag Conversion", "Implement strStr()", "Repeated Substring Pattern",
    "Is Subsequence", "Longest Happy String", "Custom Sort String",
    "Minimum Window Substring", "Permutation in String", "Find All Anagrams",
    "Decode Ways", "Decode Ways II", "Restore IP Addresses",
    "Multiply Strings", "Add Binary", "Excel Sheet Column Number",
    "Excel Sheet Column Title", "Detect Capital", "Keyboard Row",
    "Jewels and Stones", "First Unique Character", "Ransom Note",
    "Isomorphic Strings", "Word Pattern", "Bull and Cows",
    "Fizz Buzz", "License Key Formatting", "Goat Latin",
    "Longest Uncommon Subsequence", "Encode and Decode Strings",
    "Palindrome Pairs", "Shortest Palindrome", "Palindrome Partitioning",
    "Regular Expression Matching", "Wildcard Matching",
    "Edit Distance", "One Edit Distance", "Minimum Edit Distance",
    "Longest Repeating Character Replacement", "Max Consecutive Answers",
  ],
  "Dynamic Programming": [
    "Climbing Stairs", "Min Cost Climbing Stairs", "House Robber", "House Robber II",
    "House Robber III", "Coin Change", "Coin Change II", "Perfect Squares",
    "Word Break", "Word Break II", "Longest Increasing Subsequence",
    "Longest Common Subsequence", "Unique Paths", "Unique Paths II",
    "Minimum Path Sum", "Triangle", "Maximum Product Subarray",
    "Partition Equal Subset Sum", "Target Sum", "Ones and Zeroes",
    "Longest Palindromic Subsequence", "Count Different Palindromic Subsequences",
    "Burst Balloons", "Matrix Chain Multiplication", "Stone Game",
    "Stone Game II", "Stone Game III", "Stone Game IV",
    "Regular Expression Matching", "Wildcard Matching", "Interleaving String",
    "Distinct Subsequences", "Scramble String", "Palindrome Partitioning II",
    "Maximal Rectangle", "Maximal Square", "Range Sum Query 2D",
    "Dungeon Game", "Cherry Pickup", "Cherry Pickup II",
    "Frog Jump", "Knight Dialer", "Domino and Tromino Tiling",
    "Arithmetic Slices", "Arithmetic Slices II", "Decode Ways",
    "Ugly Number II", "Super Ugly Number", "Count Primes",
    "Russian Doll Envelopes", "Box Stacking", "Cutting a Rod",
  ],
  "Tree": [
    "Maximum Depth of Binary Tree", "Minimum Depth of Binary Tree",
    "Binary Tree Inorder Traversal", "Binary Tree Preorder Traversal",
    "Binary Tree Postorder Traversal", "Binary Tree Level Order Traversal",
    "Binary Tree Zigzag Level Order Traversal", "Symmetric Tree",
    "Same Tree", "Invert Binary Tree", "Flatten Binary Tree to Linked List",
    "Construct Binary Tree from Preorder and Inorder",
    "Construct Binary Tree from Inorder and Postorder",
    "Validate Binary Search Tree", "Lowest Common Ancestor of a BST",
    "Lowest Common Ancestor of a Binary Tree", "Binary Tree Maximum Path Sum",
    "Path Sum", "Path Sum II", "Path Sum III", "Sum Root to Leaf Numbers",
    "Binary Tree Right Side View", "Diameter of Binary Tree",
    "Count Complete Tree Nodes", "Balanced Binary Tree",
    "Convert Sorted Array to BST", "Convert Sorted List to BST",
    "Kth Smallest Element in a BST", "Delete Node in a BST",
    "Serialize and Deserialize Binary Tree", "Subtree of Another Tree",
    "Binary Tree Pruning", "Trim a Binary Search Tree",
    "All Nodes Distance K in Binary Tree", "Distribute Coins in Binary Tree",
    "Recover Binary Search Tree", "Unique BST", "Unique BST II",
    "Binary Tree Cameras", "Vertical Order Traversal",
    "N-ary Tree Preorder Traversal", "N-ary Tree Postorder Traversal",
    "N-ary Tree Level Order Traversal", "Maximum Depth of N-ary Tree",
  ],
  "Graph": [
    "Number of Islands", "Clone Graph", "Course Schedule", "Course Schedule II",
    "Pacific Atlantic Water Flow", "Surrounded Regions", "Number of Provinces",
    "Graph Valid Tree", "Minimum Spanning Tree", "Cheapest Flights Within K Stops",
    "Network Delay Time", "Swim in Rising Water", "Alien Dictionary",
    "Reconstruct Itinerary", "Evaluate Division", "Accounts Merge",
    "Redundant Connection", "Redundant Connection II", "Critical Connections",
    "Word Ladder", "Word Ladder II", "Open the Lock",
    "Shortest Path in Binary Matrix", "Shortest Path with Alternating Colors",
    "Path with Maximum Probability", "Path with Minimum Effort",
    "Minimum Cost to Connect All Points", "Find the City With Smallest Neighbors",
    "Is Graph Bipartite?", "Possible Bipartition", "Flower Planting With No Adjacent",
    "Topological Sort", "All Paths From Source to Target", "Keys and Rooms",
    "Rotting Oranges", "Walls and Gates", "Shortest Bridge",
    "Coloring A Border", "Matrix Walk", "Bus Routes",
    "Regions Cut By Slashes", "Most Stones Removed", "Satisfiability of Equality",
  ],
  "Linked List": [
    "Add Two Numbers", "Remove Nth Node From End", "Merge Two Sorted Lists",
    "Merge k Sorted Lists", "Swap Nodes in Pairs", "Reverse Linked List",
    "Reverse Linked List II", "Linked List Cycle", "Linked List Cycle II",
    "Intersection of Two Linked Lists", "Remove Linked List Elements",
    "Palindrome Linked List", "Odd Even Linked List", "Sort List",
    "Reorder List", "Partition List", "Copy List with Random Pointer",
    "Flatten a Multilevel Doubly Linked List", "Insert into a Sorted Circular Linked List",
    "Add Two Numbers II", "Convert Binary Number in Linked List",
    "Design Linked List", "Remove Duplicates from Sorted List",
    "Remove Duplicates from Sorted List II", "Rotate List",
    "Split Linked List in Parts", "Next Greater Node In Linked List",
    "Delete the Middle Node of a Linked List", "Swapping Nodes in a Linked List",
  ],
  "Binary Search": [
    "Binary Search", "Search Insert Position", "Find First and Last Position",
    "Search in Rotated Sorted Array", "Search in Rotated Sorted Array II",
    "Find Minimum in Rotated Sorted Array", "Find Peak Element",
    "Search a 2D Matrix", "Search a 2D Matrix II", "Median of Two Sorted Arrays",
    "Koko Eating Bananas", "Capacity To Ship Packages", "Split Array Largest Sum",
    "Aggressive Cows", "Magnetic Balls", "Book Allocation",
    "Pow(x, n)", "Valid Perfect Square", "Sqrt(x)",
    "Find K Closest Elements", "Count Negative Numbers in Sorted Matrix",
    "Intersection of Two Arrays", "Two Sum II - Input Array Is Sorted",
    "Successful Pairs of Spells and Potions", "Minimum Speed to Arrive",
    "Maximum Count of Positive and Negative Integers",
  ],
  "Stack": [
    "Valid Parentheses", "Min Stack", "Max Stack", "Implement Stack using Queues",
    "Implement Queue using Stacks", "Daily Temperatures", "Next Greater Element I",
    "Next Greater Element II", "Next Greater Element III", "Largest Rectangle in Histogram",
    "Maximal Rectangle", "Trapping Rain Water", "Evaluate Reverse Polish Notation",
    "Basic Calculator", "Basic Calculator II", "Basic Calculator III",
    "Decode String", "Remove All Adjacent Duplicates", "Remove All Adjacent Duplicates II",
    "Asteroid Collision", "Online Stock Span", "Score of Parentheses",
    "Validate Stack Sequences", "Simplify Path", "Remove K Digits",
    "132 Pattern", "Flatten Nested List Iterator", "Exclusive Time of Functions",
  ],
  "Hash Map": [
    "Two Sum", "Contains Duplicate", "Longest Consecutive Sequence",
    "Top K Frequent Elements", "Valid Anagram", "Group Anagrams",
    "Subarray Sum Equals K", "Continuous Subarray Sum", "LRU Cache",
    "LFU Cache", "Design HashMap", "Design HashSet",
    "Insert Delete GetRandom O(1)", "Random Pick With Weight",
    "Copy List with Random Pointer", "First Unique Character in a String",
    "Isomorphic Strings", "Word Pattern", "Happy Number",
    "Four Sum II", "Minimum Window Substring", "Brick Wall",
    "Encode and Decode TinyURL", "Logger Rate Limiter",
  ],
  "Two Pointers": [
    "Valid Palindrome", "Two Sum II", "Three Sum", "Three Sum Closest",
    "Container With Most Water", "Remove Duplicates from Sorted Array",
    "Remove Element", "Sort Colors", "Move Zeroes",
    "Squares of a Sorted Array", "Boats to Save People", "Trapping Rain Water",
    "Backspace String Compare", "Interval List Intersections",
    "Merge Sorted Array", "Linked List Cycle", "Middle of the Linked List",
  ],
  "Sliding Window": [
    "Longest Substring Without Repeating Characters", "Minimum Window Substring",
    "Maximum Sliding Window", "Permutation in String", "Find All Anagrams in a String",
    "Longest Repeating Character Replacement", "Max Consecutive Ones III",
    "Subarray Product Less Than K", "Minimum Size Subarray Sum",
    "Fruit Into Baskets", "Longest Substring with At Most Two Distinct Characters",
    "Sliding Window Maximum", "Count Number of Nice Subarrays",
    "Maximum Points You Can Obtain from Cards", "Grumpy Bookstore Owner",
  ],
  "Greedy": [
    "Jump Game", "Jump Game II", "Gas Station", "Candy",
    "Task Scheduler", "Queue Reconstruction by Height", "Non-overlapping Intervals",
    "Minimum Number of Arrows", "Assign Cookies", "Lemonade Change",
    "Partition Labels", "Reorganize String", "Meeting Rooms",
    "Meeting Rooms II", "Car Pooling", "Boats to Save People",
  ],
  "Backtracking": [
    "Subsets", "Subsets II", "Permutations", "Permutations II",
    "Combination Sum", "Combination Sum II", "Combination Sum III",
    "Combinations", "Generate Parentheses", "Letter Combinations of a Phone Number",
    "Palindrome Partitioning", "N-Queens", "N-Queens II",
    "Sudoku Solver", "Word Search", "Word Search II",
    "Restore IP Addresses", "Expression Add Operators",
  ],
  "Heap": [
    "Kth Largest Element in an Array", "Top K Frequent Elements",
    "Find Median from Data Stream", "Merge k Sorted Lists",
    "Sliding Window Maximum", "Meeting Rooms II", "Task Scheduler",
    "Reorganize String", "K Closest Points to Origin",
    "Minimum Cost to Connect Sticks", "Furthest Building You Can Reach",
    "IPO", "Ugly Number II", "Super Ugly Number",
  ],
  "Trie": [
    "Implement Trie", "Design Add and Search Words", "Word Search II",
    "Replace Words", "Map Sum Pairs", "Longest Word in Dictionary",
    "Maximum XOR of Two Numbers", "Stream of Characters",
    "Search Suggestions System", "Palindrome Pairs",
  ],
  "Union Find": [
    "Number of Islands", "Accounts Merge", "Redundant Connection",
    "Graph Valid Tree", "Number of Provinces", "Longest Consecutive Sequence",
    "Surrounded Regions", "Satisfiability of Equality",
    "Most Stones Removed with Same Row or Column",
    "Smallest String With Swaps", "Number of Connected Components",
  ],
  "Bit Manipulation": [
    "Single Number", "Single Number II", "Single Number III",
    "Number of 1 Bits", "Counting Bits", "Reverse Bits",
    "Missing Number", "Power of Two", "Sum of Two Integers",
    "UTF-8 Validation", "Total Hamming Distance", "Bitwise AND of Numbers Range",
  ],
  "Math": [
    "Reverse Integer", "Palindrome Number", "Roman to Integer",
    "Integer to Roman", "Pow(x, n)", "Sqrt(x)", "Add Binary",
    "Multiply Strings", "Factorial Trailing Zeroes", "Excel Sheet Column Number",
    "Happy Number", "Ugly Number", "Count Primes",
    "Power of Three", "Fraction to Recurring Decimal",
  ],
  "Design": [
    "LRU Cache", "LFU Cache", "Min Stack", "Design HashMap",
    "Design HashSet", "Design Linked List", "Implement Trie",
    "Serialize and Deserialize Binary Tree", "Design Twitter",
    "Design Browser History", "Design Underground System",
    "Insert Delete GetRandom O(1)", "Design Hit Counter",
    "Design Circular Queue", "Design Circular Deque",
  ],
  "Segment Tree": [
    "Range Sum Query - Mutable", "Count of Smaller Numbers After Self",
    "Count of Range Sum", "Falling Squares", "My Calendar I",
    "My Calendar II", "My Calendar III", "Rectangle Area II",
  ],
  "Monotonic Stack": [
    "Daily Temperatures", "Next Greater Element I", "Next Greater Element II",
    "Largest Rectangle in Histogram", "Maximal Rectangle",
    "Trapping Rain Water", "Remove K Digits", "Online Stock Span",
  ],
};

// All unique tags
export const ALL_TAGS = Object.keys(PROBLEM_TITLES);

// Seeded random for deterministic generation
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

export interface Problem {
  id: number;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  tags: string[];
  acceptance: number;
  isPremium?: boolean;
}

// Generate 3800 problems
function generateProblems(): Problem[] {
  const problems: Problem[] = [];
  const usedTitles = new Set<string>();
  let id = 1;

  const tagNames = Object.keys(PROBLEM_TITLES);

  // First, add all unique named problems
  for (const tag of tagNames) {
    for (const title of PROBLEM_TITLES[tag]) {
      if (usedTitles.has(title)) continue;
      usedTitles.add(title);

      const rng = seededRandom(id * 31 + title.length);
      const r = rng();
      const difficulty: "easy" | "medium" | "hard" =
        r < 0.25 ? "easy" : r < 0.7 ? "medium" : "hard";

      // Get secondary tags
      const secondaryTags = tagNames.filter(
        t => t !== tag && PROBLEM_TITLES[t].includes(title)
      );
      const tags = [tag, ...secondaryTags.slice(0, 1)];

      const acceptance = Math.round(
        difficulty === "easy" ? 45 + rng() * 30
        : difficulty === "medium" ? 30 + rng() * 25
        : 20 + rng() * 25
      );

      problems.push({ id: id++, title, difficulty, tags, acceptance, isPremium: rng() < 0.08 });
    }
  }

  // Generate more problems to reach 3800
  const prefixes = [
    "Maximum", "Minimum", "Count", "Find", "Check", "Detect",
    "Design", "Implement", "Optimize", "Calculate", "Validate",
    "Transform", "Convert", "Build", "Construct", "Reconstruct",
    "Remove", "Insert", "Delete", "Update", "Merge", "Split",
    "Reverse", "Rotate", "Flip", "Swap", "Sort", "Search",
    "Compress", "Decompress", "Encode", "Decode", "Serialize",
    "Longest", "Shortest", "Smallest", "Largest", "Closest",
    "First", "Last", "Kth", "Number of", "Sum of", "Product of",
  ];

  const nouns = [
    "Subarray", "Subsequence", "Substring", "Path", "Route",
    "Node", "Edge", "Interval", "Segment", "Window",
    "Matrix", "Grid", "Board", "Map", "Graph",
    "Sequence", "Chain", "Cycle", "Loop", "Ring",
    "Pair", "Triple", "Group", "Cluster", "Component",
    "Tree", "Forest", "Island", "Bridge", "Network",
    "Stack", "Queue", "Heap", "Cache", "Buffer",
    "String", "Pattern", "Expression", "Formula", "Equation",
    "Coins", "Stones", "Cards", "Boxes", "Balls",
    "Robot", "Player", "Worker", "Student", "Employee",
  ];

  const suffixes = [
    "in Sorted Array", "in Binary Tree", "in Graph", "in Matrix",
    "with Constraints", "with Duplicates", "with Obstacles",
    "Using Stack", "Using BFS", "Using DFS", "Using DP",
    "II", "III", "IV",
    "in O(n)", "in O(log n)", "in Constant Space",
    "Without Extra Space", "Without Recursion",
    "From Stream", "From File",
    "at Most K", "at Least K", "Exactly K",
    "Between Nodes", "Along Path", "Across Levels",
  ];

  while (problems.length < 3800) {
    const rng = seededRandom(id * 97 + 13);
    const prefix = prefixes[Math.floor(rng() * prefixes.length)];
    const noun = nouns[Math.floor(rng() * nouns.length)];
    const addSuffix = rng() > 0.4;
    const suffix = addSuffix ? " " + suffixes[Math.floor(rng() * suffixes.length)] : "";
    const title = `${prefix} ${noun}${suffix}`;

    if (usedTitles.has(title)) { id++; continue; }
    usedTitles.add(title);

    const r = rng();
    const difficulty: "easy" | "medium" | "hard" =
      r < 0.28 ? "easy" : r < 0.72 ? "medium" : "hard";

    const primaryTag = tagNames[Math.floor(rng() * tagNames.length)];
    let secondaryTag = tagNames[Math.floor(rng() * tagNames.length)];
    if (secondaryTag === primaryTag) secondaryTag = tagNames[(tagNames.indexOf(primaryTag) + 1) % tagNames.length];

    const acceptance = Math.round(
      difficulty === "easy" ? 45 + rng() * 30
      : difficulty === "medium" ? 28 + rng() * 25
      : 18 + rng() * 25
    );

    problems.push({
      id: id++,
      title,
      difficulty,
      tags: [primaryTag, secondaryTag],
      acceptance,
      isPremium: rng() < 0.1,
    });
  }

  return problems;
}

export const PROBLEMS = generateProblems();

// ── Daily Problem ──
export function getDailyProblem(): Problem {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  const index = dayOfYear % PROBLEMS.length;
  return PROBLEMS[index];
}

// ── Solved State (localStorage) ──
const SOLVED_KEY = "snetchcode_solved";

export function getSolvedSet(): Set<number> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(SOLVED_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch {
    return new Set();
  }
}

export function markSolved(problemId: number) {
  const set = getSolvedSet();
  set.add(problemId);
  localStorage.setItem(SOLVED_KEY, JSON.stringify([...set]));
}

export function getSolvedCount() {
  return getSolvedSet().size;
}

export function getSolvedByDifficulty() {
  const solved = getSolvedSet();
  let easy = 0, medium = 0, hard = 0;
  for (const id of solved) {
    const p = PROBLEMS.find(x => x.id === id);
    if (p?.difficulty === "easy") easy++;
    else if (p?.difficulty === "medium") medium++;
    else if (p?.difficulty === "hard") hard++;
  }
  return { easy, medium, hard };
}

// ── Badges ──
export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  requirement: string;
  earned: boolean;
}

export function getBadges(): Badge[] {
  const solved = getSolvedSet();
  const count = solved.size;
  const byDiff = getSolvedByDifficulty();

  return [
    { id: "first_solve", name: "First Blood", icon: "🩸", description: "Solve your first problem", color: "#f87171", requirement: "1 problem", earned: count >= 1 },
    { id: "ten_club", name: "Getting Started", icon: "🌱", description: "Solve 10 problems", color: "#4ade80", requirement: "10 problems", earned: count >= 10 },
    { id: "fifty_club", name: "Problem Solver", icon: "⚡", description: "Solve 50 problems", color: "#fbbf24", requirement: "50 problems", earned: count >= 50 },
    { id: "century", name: "Century Club", icon: "💯", description: "Solve 100 problems", color: "#00ff88", requirement: "100 problems", earned: count >= 100 },
    { id: "five_hundred", name: "Elite Coder", icon: "🏆", description: "Solve 500 problems", color: "#a855f7", requirement: "500 problems", earned: count >= 500 },
    { id: "thousand", name: "Grandmaster", icon: "👑", description: "Solve 1000 problems", color: "#ffd700", requirement: "1000 problems", earned: count >= 1000 },
    { id: "easy_master", name: "Easy Peasy", icon: "🟢", description: "Solve 50 easy problems", color: "#4ade80", requirement: "50 easy", earned: byDiff.easy >= 50 },
    { id: "medium_master", name: "Medium Warrior", icon: "🟡", description: "Solve 100 medium problems", color: "#fbbf24", requirement: "100 medium", earned: byDiff.medium >= 100 },
    { id: "hard_master", name: "Hard Crusher", icon: "🔴", description: "Solve 50 hard problems", color: "#f87171", requirement: "50 hard", earned: byDiff.hard >= 50 },
    { id: "daily_streak_7", name: "Weekly Warrior", icon: "🔥", description: "7-day solving streak", color: "#f97316", requirement: "7 day streak", earned: false },
    { id: "daily_streak_30", name: "Monthly Master", icon: "🌟", description: "30-day solving streak", color: "#fbbf24", requirement: "30 day streak", earned: false },
    { id: "daily_streak_100", name: "Unstoppable", icon: "💎", description: "100-day solving streak", color: "#00d4ff", requirement: "100 day streak", earned: false },
    { id: "speed_demon", name: "Speed Demon", icon: "⚡", description: "Solve a hard problem in under 10 min", color: "#f87171", requirement: "Hard < 10min", earned: false },
    { id: "polyglot", name: "Polyglot", icon: "🌍", description: "Solve problems in 4+ languages", color: "#a855f7", requirement: "4 languages", earned: false },
    { id: "contest_winner", name: "Contest Champion", icon: "🏅", description: "Win a weekly contest", color: "#ffd700", requirement: "1st place", earned: false },
    { id: "top_100", name: "Top 100", icon: "🏆", description: "Reach top 100 global ranking", color: "#00ff88", requirement: "Top 100 rank", earned: false },
    { id: "night_owl", name: "Night Owl", icon: "🦉", description: "Solve a problem between 12AM-5AM", color: "#8b5cf6", requirement: "Solve midnight", earned: false },
    { id: "bug_hunter", name: "Bug Hunter", icon: "🐛", description: "Get accepted after 5+ wrong attempts", color: "#10b981", requirement: "5+ attempts", earned: false },
  ];
}

// Problem counts by difficulty
export const PROBLEM_COUNTS = {
  total: PROBLEMS.length,
  easy: PROBLEMS.filter(p => p.difficulty === "easy").length,
  medium: PROBLEMS.filter(p => p.difficulty === "medium").length,
  hard: PROBLEMS.filter(p => p.difficulty === "hard").length,
};
