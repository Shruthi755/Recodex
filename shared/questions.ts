import { Question } from "./schema";

export const questions: Question[] = [
  {
    id: 1,
    question: "A farmer must cross a river with a wolf, a goat, and a cabbage. The boat can only carry the farmer and one item. If left alone, the wolf will eat the goat, and the goat will eat the cabbage. Which algorithmic approach best models this problem?",
    options: ["Backtracking", "Greedy Algorithm", "Depth-First Search", "Dynamic Programming"],
    answer: "Backtracking",
    hint: "Think recursive choices and constraints - you need to explore different orderings and undo bad choices.",
  },
  {
    id: 2,
    question: "You need to find the shortest path in a weighted graph where all edge weights are non-negative. Which algorithm is most efficient?",
    options: ["Dijkstra's Algorithm", "Depth-First Search", "Bellman-Ford", "Breadth-First Search"],
    answer: "Dijkstra's Algorithm",
    hint: "Greedy approach with a priority queue - always pick the node with minimum distance.",
  },
  {
    id: 3,
    question: "Given an array of integers, you need to find the maximum sum of a contiguous subarray. Which technique is optimal?",
    options: ["Kadane's Algorithm", "Two Pointers", "Sliding Window", "Divide and Conquer"],
    answer: "Kadane's Algorithm",
    hint: "Dynamic programming approach - track the maximum ending at each position.",
  },
  {
    id: 4,
    question: "You have n coins of different denominations and need to make change for amount M using the minimum number of coins. What's the best approach?",
    options: ["Dynamic Programming", "Greedy Algorithm", "Backtracking", "Branch and Bound"],
    answer: "Dynamic Programming",
    hint: "Build up solutions for smaller amounts - optimal substructure property applies here.",
  },
  {
    id: 5,
    question: "To detect a cycle in a linked list efficiently with O(1) space complexity, which technique works best?",
    options: ["Floyd's Cycle Detection", "Hash Table", "Recursion", "Two Stacks"],
    answer: "Floyd's Cycle Detection",
    hint: "Use two pointers moving at different speeds - the tortoise and the hare.",
  },
  {
    id: 6,
    question: "You need to sort a nearly sorted array where each element is at most k positions away from its target. Which algorithm is most efficient?",
    options: ["Insertion Sort with Min Heap", "Quick Sort", "Merge Sort", "Bubble Sort"],
    answer: "Insertion Sort with Min Heap",
    hint: "Use a heap of size k+1 to efficiently handle the small displacement.",
  },
  {
    id: 7,
    question: "Given a binary tree, you need to find the lowest common ancestor of two nodes. What's the optimal approach for a Binary Search Tree?",
    options: ["Traverse from root comparing values", "Level Order Traversal", "Post-Order Traversal", "Pre-Order Traversal"],
    answer: "Traverse from root comparing values",
    hint: "In a BST, use the ordering property - the LCA is where paths diverge.",
  },
  {
    id: 8,
    question: "You have a string and need to find the longest palindromic substring. Which approach balances time and space complexity well?",
    options: ["Expand Around Centers", "Brute Force", "Suffix Array", "KMP Algorithm"],
    answer: "Expand Around Centers",
    hint: "Consider each position as a potential center and expand outward - O(n²) time, O(1) space.",
  },
  {
    id: 9,
    question: "To find the kth largest element in an unsorted array with average O(n) time, which method is best?",
    options: ["QuickSelect", "Sorting the array", "Max Heap", "Linear Search"],
    answer: "QuickSelect",
    hint: "Partition-based approach similar to QuickSort but only recurse on one side.",
  },
  {
    id: 10,
    question: "You need to implement an autocomplete feature that suggests words as users type. Which data structure is most suitable?",
    options: ["Trie (Prefix Tree)", "Hash Table", "Binary Search Tree", "Array"],
    answer: "Trie (Prefix Tree)",
    hint: "Efficient for prefix-based searches - each node represents a character.",
  },
];
