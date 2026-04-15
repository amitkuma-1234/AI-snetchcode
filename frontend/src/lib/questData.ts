// ── SnetchCode Quest / Adventures Data ──

export interface QuestLevel {
  id: number;
  problemId: number;
  title: string;
  isBoss: boolean;
  xp: number;
}

export interface Adventure {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  levels: QuestLevel[];
  totalXP: number;
}

const QUEST_PROGRESS_KEY = "snetchcode_quest_progress";

export function getQuestProgress(): Record<string, Set<number>> {
  if (typeof window === "undefined") return {};
  try {
    const raw = JSON.parse(localStorage.getItem(QUEST_PROGRESS_KEY) || "{}");
    const result: Record<string, Set<number>> = {};
    for (const [k, v] of Object.entries(raw)) {
      result[k] = new Set(v as number[]);
    }
    return result;
  } catch { return {}; }
}

export function markQuestLevelComplete(adventureId: string, levelId: number) {
  const progress = getQuestProgress();
  if (!progress[adventureId]) progress[adventureId] = new Set();
  progress[adventureId].add(levelId);
  const serialized: Record<string, number[]> = {};
  for (const [k, v] of Object.entries(progress)) {
    serialized[k] = [...v];
  }
  localStorage.setItem(QUEST_PROGRESS_KEY, JSON.stringify(serialized));
}

export function getAdventureProgress(adventureId: string): number {
  const progress = getQuestProgress();
  const completed = progress[adventureId]?.size || 0;
  const adventure = ADVENTURES.find(a => a.id === adventureId);
  if (!adventure) return 0;
  return Math.round((completed / adventure.levels.length) * 100);
}

export const ADVENTURES: Adventure[] = [
  {
    id: "array-odyssey",
    name: "Array Odyssey",
    description: "Master arrays from basics to advanced techniques. Conquer sorting, searching, and manipulation challenges.",
    icon: "🗡️",
    gradient: "linear-gradient(135deg, #00ff88, #00d4ff)",
    levels: [
      { id: 1, problemId: 1, title: "Two Sum", isBoss: false, xp: 20 },
      { id: 2, problemId: 8, title: "Maximum Subarray", isBoss: false, xp: 25 },
      { id: 3, problemId: 11, title: "Contains Duplicate", isBoss: false, xp: 20 },
      { id: 4, problemId: 13, title: "Move Zeroes", isBoss: false, xp: 20 },
      { id: 5, problemId: 16, title: "Best Time to Buy and Sell Stock", isBoss: true, xp: 50 },
      { id: 6, problemId: 20, title: "Majority Element", isBoss: false, xp: 20 },
      { id: 7, problemId: 27, title: "Sort Colors", isBoss: false, xp: 25 },
      { id: 8, problemId: 35, title: "Product of Array Except Self", isBoss: false, xp: 30 },
      { id: 9, problemId: 40, title: "Subarray Sum Equals K", isBoss: false, xp: 30 },
      { id: 10, problemId: 55, title: "Trapping Rain Water", isBoss: true, xp: 75 },
    ],
    totalXP: 315,
  },
  {
    id: "string-chronicles",
    name: "String Chronicles",
    description: "Unravel string mysteries. From palindromes to pattern matching, become a string manipulation expert.",
    icon: "📜",
    gradient: "linear-gradient(135deg, #a855f7, #ec4899)",
    levels: [
      { id: 1, problemId: 3, title: "Longest Substring Without Repeating Characters", isBoss: false, xp: 25 },
      { id: 2, problemId: 5, title: "Longest Palindromic Substring", isBoss: false, xp: 25 },
      { id: 3, problemId: 70, title: "Reverse String", isBoss: false, xp: 15 },
      { id: 4, problemId: 72, title: "Valid Anagram", isBoss: false, xp: 20 },
      { id: 5, problemId: 75, title: "Group Anagrams", isBoss: true, xp: 50 },
      { id: 6, problemId: 78, title: "Longest Common Prefix", isBoss: false, xp: 20 },
      { id: 7, problemId: 82, title: "Minimum Window Substring", isBoss: false, xp: 35 },
      { id: 8, problemId: 85, title: "Permutation in String", isBoss: false, xp: 25 },
      { id: 9, problemId: 90, title: "Edit Distance", isBoss: false, xp: 35 },
      { id: 10, problemId: 92, title: "Regular Expression Matching", isBoss: true, xp: 75 },
    ],
    totalXP: 325,
  },
  {
    id: "dp-dungeon",
    name: "DP Dungeon",
    description: "Descend into the dungeon of Dynamic Programming. Solve increasingly complex optimization challenges.",
    icon: "🏰",
    gradient: "linear-gradient(135deg, #f97316, #fbbf24)",
    levels: [
      { id: 1, problemId: 100, title: "Climbing Stairs", isBoss: false, xp: 20 },
      { id: 2, problemId: 101, title: "Min Cost Climbing Stairs", isBoss: false, xp: 20 },
      { id: 3, problemId: 102, title: "House Robber", isBoss: false, xp: 25 },
      { id: 4, problemId: 104, title: "Coin Change", isBoss: false, xp: 30 },
      { id: 5, problemId: 106, title: "Perfect Squares", isBoss: true, xp: 50 },
      { id: 6, problemId: 108, title: "Word Break", isBoss: false, xp: 30 },
      { id: 7, problemId: 110, title: "Longest Increasing Subsequence", isBoss: false, xp: 30 },
      { id: 8, problemId: 112, title: "Unique Paths", isBoss: false, xp: 25 },
      { id: 9, problemId: 119, title: "Burst Balloons", isBoss: false, xp: 40 },
      { id: 10, problemId: 125, title: "Cherry Pickup II", isBoss: true, xp: 75 },
    ],
    totalXP: 345,
  },
  {
    id: "graph-galaxy",
    name: "Graph Galaxy",
    description: "Explore the graph galaxy. Navigate through islands, networks, and complex connections.",
    icon: "🌌",
    gradient: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    levels: [
      { id: 1, problemId: 150, title: "Number of Islands", isBoss: false, xp: 25 },
      { id: 2, problemId: 151, title: "Clone Graph", isBoss: false, xp: 25 },
      { id: 3, problemId: 152, title: "Course Schedule", isBoss: false, xp: 30 },
      { id: 4, problemId: 155, title: "Number of Provinces", isBoss: false, xp: 25 },
      { id: 5, problemId: 158, title: "Network Delay Time", isBoss: true, xp: 50 },
      { id: 6, problemId: 162, title: "Word Ladder", isBoss: false, xp: 35 },
      { id: 7, problemId: 164, title: "Shortest Path in Binary Matrix", isBoss: false, xp: 30 },
      { id: 8, problemId: 170, title: "Is Graph Bipartite?", isBoss: false, xp: 30 },
      { id: 9, problemId: 175, title: "Critical Connections", isBoss: false, xp: 40 },
      { id: 10, problemId: 157, title: "Alien Dictionary", isBoss: true, xp: 75 },
    ],
    totalXP: 365,
  },
  {
    id: "random-quest",
    name: "Random Quest",
    description: "Face the unknown! Random problems from all categories — test your versatility and adaptability.",
    icon: "🎲",
    gradient: "linear-gradient(135deg, #ef4444, #f97316)",
    levels: [
      { id: 1, problemId: 6, title: "Valid Parentheses", isBoss: false, xp: 20 },
      { id: 2, problemId: 7, title: "Merge Two Sorted Lists", isBoss: false, xp: 20 },
      { id: 3, problemId: 4, title: "Median of Two Sorted Arrays", isBoss: false, xp: 40 },
      { id: 4, problemId: 200, title: "Design LRU Cache", isBoss: false, xp: 30 },
      { id: 5, problemId: 250, title: "Implement Trie", isBoss: true, xp: 50 },
      { id: 6, problemId: 300, title: "Kth Largest Element", isBoss: false, xp: 25 },
      { id: 7, problemId: 350, title: "Serialize and Deserialize Binary Tree", isBoss: false, xp: 35 },
      { id: 8, problemId: 400, title: "Sliding Window Maximum", isBoss: false, xp: 30 },
      { id: 9, problemId: 450, title: "N-Queens", isBoss: false, xp: 40 },
      { id: 10, problemId: 500, title: "Sudoku Solver", isBoss: true, xp: 75 },
    ],
    totalXP: 365,
  },
];
