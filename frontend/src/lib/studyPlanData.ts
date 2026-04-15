// ── SnetchCode Study Plans Data ──

export interface StudyPlanProblem {
  problemId: number;
  title: string;
  difficulty: "easy" | "medium" | "hard";
}

export interface StudyPlanCategory {
  name: string;
  problems: StudyPlanProblem[];
}

export interface StudyPlan {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  totalProblems: number;
  categories: StudyPlanCategory[];
  isFeatured: boolean;
}

export interface CustomStudyPlan {
  id: string;
  name: string;
  description: string;
  problems: StudyPlanProblem[];
  createdAt: string;
  deadline?: string;
}

const PLAN_PROGRESS_KEY = "snetchcode_plan_progress";
const CUSTOM_PLANS_KEY = "snetchcode_custom_plans";

export function getPlanProgress(planId: string): Set<number> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(PLAN_PROGRESS_KEY) || "{}");
    return new Set(raw[planId] || []);
  } catch { return new Set(); }
}

export function markPlanProblemDone(planId: string, problemId: number) {
  const all = getAllPlanProgress();
  if (!all[planId]) all[planId] = [];
  if (!all[planId].includes(problemId)) all[planId].push(problemId);
  localStorage.setItem(PLAN_PROGRESS_KEY, JSON.stringify(all));
}

export function unmarkPlanProblem(planId: string, problemId: number) {
  const all = getAllPlanProgress();
  if (all[planId]) all[planId] = all[planId].filter((id: number) => id !== problemId);
  localStorage.setItem(PLAN_PROGRESS_KEY, JSON.stringify(all));
}

function getAllPlanProgress(): Record<string, number[]> {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem(PLAN_PROGRESS_KEY) || "{}"); } catch { return {}; }
}

// Custom plans
export function getCustomPlans(): CustomStudyPlan[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(CUSTOM_PLANS_KEY) || "[]"); } catch { return []; }
}

export function saveCustomPlan(plan: CustomStudyPlan) {
  const plans = getCustomPlans();
  const idx = plans.findIndex(p => p.id === plan.id);
  if (idx >= 0) plans[idx] = plan;
  else plans.push(plan);
  localStorage.setItem(CUSTOM_PLANS_KEY, JSON.stringify(plans));
}

export function deleteCustomPlan(planId: string) {
  const plans = getCustomPlans().filter(p => p.id !== planId);
  localStorage.setItem(CUSTOM_PLANS_KEY, JSON.stringify(plans));
}

// Pre-built study plans
export const STUDY_PLANS: StudyPlan[] = [
  {
    id: "top-interview-150",
    name: "Top Interview 150",
    description: "Must-do List for Interview Prep. The definitive list of interview problems.",
    icon: "🎯",
    gradient: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    totalProblems: 150,
    isFeatured: true,
    categories: [
      {
        name: "Array / String",
        problems: [
          { problemId: 1, title: "Two Sum", difficulty: "easy" },
          { problemId: 8, title: "Maximum Subarray", difficulty: "medium" },
          { problemId: 11, title: "Contains Duplicate", difficulty: "easy" },
          { problemId: 16, title: "Best Time to Buy and Sell Stock", difficulty: "easy" },
          { problemId: 20, title: "Majority Element", difficulty: "easy" },
          { problemId: 35, title: "Product of Array Except Self", difficulty: "medium" },
          { problemId: 27, title: "Sort Colors", difficulty: "medium" },
          { problemId: 70, title: "Reverse String", difficulty: "easy" },
          { problemId: 78, title: "Longest Common Prefix", difficulty: "easy" },
          { problemId: 3, title: "Longest Substring Without Repeating Characters", difficulty: "medium" },
        ],
      },
      {
        name: "Two Pointers",
        problems: [
          { problemId: 250, title: "Valid Palindrome", difficulty: "easy" },
          { problemId: 251, title: "Two Sum II", difficulty: "medium" },
          { problemId: 252, title: "Three Sum", difficulty: "medium" },
          { problemId: 55, title: "Container With Most Water", difficulty: "medium" },
          { problemId: 55, title: "Trapping Rain Water", difficulty: "hard" },
        ],
      },
      {
        name: "Sliding Window",
        problems: [
          { problemId: 3, title: "Longest Substring Without Repeating Characters", difficulty: "medium" },
          { problemId: 82, title: "Minimum Window Substring", difficulty: "hard" },
          { problemId: 85, title: "Permutation in String", difficulty: "medium" },
        ],
      },
      {
        name: "Stack",
        problems: [
          { problemId: 6, title: "Valid Parentheses", difficulty: "easy" },
          { problemId: 200, title: "Min Stack", difficulty: "medium" },
          { problemId: 205, title: "Evaluate Reverse Polish Notation", difficulty: "medium" },
          { problemId: 210, title: "Daily Temperatures", difficulty: "medium" },
        ],
      },
      {
        name: "Binary Search",
        problems: [
          { problemId: 180, title: "Binary Search", difficulty: "easy" },
          { problemId: 181, title: "Search Insert Position", difficulty: "easy" },
          { problemId: 183, title: "Search in Rotated Sorted Array", difficulty: "medium" },
          { problemId: 4, title: "Median of Two Sorted Arrays", difficulty: "hard" },
        ],
      },
      {
        name: "Linked List",
        problems: [
          { problemId: 2, title: "Add Two Numbers", difficulty: "medium" },
          { problemId: 7, title: "Merge Two Sorted Lists", difficulty: "easy" },
          { problemId: 140, title: "Reverse Linked List", difficulty: "easy" },
          { problemId: 142, title: "Linked List Cycle", difficulty: "easy" },
        ],
      },
      {
        name: "Trees",
        problems: [
          { problemId: 125, title: "Maximum Depth of Binary Tree", difficulty: "easy" },
          { problemId: 130, title: "Invert Binary Tree", difficulty: "easy" },
          { problemId: 135, title: "Validate BST", difficulty: "medium" },
          { problemId: 137, title: "Binary Tree Level Order Traversal", difficulty: "medium" },
        ],
      },
      {
        name: "Dynamic Programming",
        problems: [
          { problemId: 100, title: "Climbing Stairs", difficulty: "easy" },
          { problemId: 102, title: "House Robber", difficulty: "medium" },
          { problemId: 104, title: "Coin Change", difficulty: "medium" },
          { problemId: 110, title: "Longest Increasing Subsequence", difficulty: "medium" },
          { problemId: 112, title: "Unique Paths", difficulty: "medium" },
          { problemId: 108, title: "Word Break", difficulty: "medium" },
        ],
      },
    ],
  },
  {
    id: "leetcode-75",
    name: "SnetchCode 75",
    description: "Ace Coding Interviews with 75 Qs. Streamlined study plan for efficient prep.",
    icon: "⚡",
    gradient: "linear-gradient(135deg, #00ff88, #06b6d4)",
    totalProblems: 75,
    isFeatured: true,
    categories: [
      {
        name: "Array / String",
        problems: [
          { problemId: 1, title: "Two Sum", difficulty: "easy" },
          { problemId: 8, title: "Maximum Subarray", difficulty: "medium" },
          { problemId: 16, title: "Best Time to Buy and Sell Stock", difficulty: "easy" },
          { problemId: 35, title: "Product of Array Except Self", difficulty: "medium" },
        ],
      },
      {
        name: "Two Pointers",
        problems: [
          { problemId: 252, title: "Three Sum", difficulty: "medium" },
          { problemId: 55, title: "Container With Most Water", difficulty: "medium" },
        ],
      },
      {
        name: "Dynamic Programming",
        problems: [
          { problemId: 100, title: "Climbing Stairs", difficulty: "easy" },
          { problemId: 102, title: "House Robber", difficulty: "medium" },
          { problemId: 104, title: "Coin Change", difficulty: "medium" },
        ],
      },
    ],
  },
  {
    id: "sql-50",
    name: "SQL 50",
    description: "Crack SQL Interview in 50 Qs. Master database queries for interviews.",
    icon: "🗄️",
    gradient: "linear-gradient(135deg, #8b5cf6, #a855f7)",
    totalProblems: 50,
    isFeatured: true,
    categories: [
      {
        name: "Select",
        problems: [
          { problemId: 3001, title: "Recyclable & Low Fat Products", difficulty: "easy" },
          { problemId: 3002, title: "Find Customer Referee", difficulty: "easy" },
          { problemId: 3003, title: "Big Countries", difficulty: "easy" },
        ],
      },
      {
        name: "Joins",
        problems: [
          { problemId: 3010, title: "Replace Employee ID With Unique", difficulty: "easy" },
          { problemId: 3011, title: "Students and Examinations", difficulty: "easy" },
        ],
      },
    ],
  },
  {
    id: "binary-search",
    name: "Binary Search",
    description: "8 Patterns, 42 Qs = Master BS. The complete binary search study guide.",
    icon: "🔍",
    gradient: "linear-gradient(135deg, #ec4899, #f43f5e)",
    totalProblems: 42,
    isFeatured: true,
    categories: [
      {
        name: "Basic Binary Search",
        problems: [
          { problemId: 180, title: "Binary Search", difficulty: "easy" },
          { problemId: 181, title: "Search Insert Position", difficulty: "easy" },
          { problemId: 182, title: "Find First and Last Position", difficulty: "medium" },
        ],
      },
      {
        name: "Search on Answer",
        problems: [
          { problemId: 186, title: "Koko Eating Bananas", difficulty: "medium" },
          { problemId: 187, title: "Capacity To Ship Packages", difficulty: "medium" },
        ],
      },
    ],
  },
  {
    id: "dp-patterns",
    name: "Dynamic Programming",
    description: "Master DP with curated patterns. From basics to advanced optimization.",
    icon: "🧠",
    gradient: "linear-gradient(135deg, #f97316, #fbbf24)",
    totalProblems: 60,
    isFeatured: false,
    categories: [
      {
        name: "1D DP",
        problems: [
          { problemId: 100, title: "Climbing Stairs", difficulty: "easy" },
          { problemId: 101, title: "Min Cost Climbing Stairs", difficulty: "easy" },
          { problemId: 102, title: "House Robber", difficulty: "medium" },
        ],
      },
      {
        name: "2D DP",
        problems: [
          { problemId: 112, title: "Unique Paths", difficulty: "medium" },
          { problemId: 114, title: "Minimum Path Sum", difficulty: "medium" },
        ],
      },
      {
        name: "Subsequence",
        problems: [
          { problemId: 110, title: "Longest Increasing Subsequence", difficulty: "medium" },
          { problemId: 111, title: "Longest Common Subsequence", difficulty: "medium" },
        ],
      },
    ],
  },
];
