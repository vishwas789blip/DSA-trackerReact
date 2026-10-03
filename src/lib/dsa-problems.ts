// Auto-generated 387 Curated Problems Curriculum
export interface Problem {
  id: string;
  n: string;
  d: string;
  s: string;
  lc?: string;
}

export interface Month {
  id: string;
  num: string;
  name: string;
  badge: string;
  bc: string;
  bt: string;
  bar: string;
  weeks: {
    name: string;
    day: string;
    topics: string[];
    probs: Problem[];
  }[];
}

export const DSA_MONTHS: Month[] = [
  {
    "id": "m1",
    "num": "01",
    "name": "Part 1 — Basics, Patterns, Maths & Arrays",
    "badge": "Foundations",
    "bc": "rgba(124,111,247,.15)",
    "bt": "#a78bfa",
    "bar": "#7c6ff7",
    "weeks": [
      {
        "name": "Section 1: Basic Programming",
        "day": "Problems 1–20",
        "topics": [
          "Conditionals",
          "Loops",
          "Basic Arithmetic"
        ],
        "probs": [
          {
            "id": "1",
            "n": "Read and Print an Integer",
            "d": "easy",
            "s": "Basic"
          },
          {
            "id": "2",
            "n": "Print Half of an Integer",
            "d": "easy",
            "s": "Basic"
          },
          {
            "id": "3",
            "n": "Sum of Two Integers",
            "d": "easy",
            "s": "Basic",
            "lc": "sum-of-two-integers"
          },
          {
            "id": "4",
            "n": "Average of Three Integers",
            "d": "easy",
            "s": "Basic"
          },
          {
            "id": "5",
            "n": "Calculate the Area of a Rectangle",
            "d": "easy",
            "s": "Basic"
          },
          {
            "id": "6",
            "n": "Calculate the Percentage",
            "d": "easy",
            "s": "Basic"
          },
          {
            "id": "7",
            "n": "Voting Eligibility Checker",
            "d": "easy",
            "s": "Basic"
          },
          {
            "id": "8",
            "n": "Check Number Sign",
            "d": "easy",
            "s": "Basic"
          },
          {
            "id": "9",
            "n": "Determine Day Type",
            "d": "easy",
            "s": "Basic"
          },
          {
            "id": "10",
            "n": "Determine Month Name",
            "d": "easy",
            "s": "Basic"
          },
          {
            "id": "11",
            "n": "Print Number Multiple Times",
            "d": "easy",
            "s": "Loops"
          },
          {
            "id": "12",
            "n": "Print Counting from 1 to N",
            "d": "easy",
            "s": "Loops"
          },
          {
            "id": "13",
            "n": "Print Counting from N to 1",
            "d": "easy",
            "s": "Loops"
          },
          {
            "id": "14",
            "n": "Sum of N Numbers",
            "d": "easy",
            "s": "Loops"
          },
          {
            "id": "15",
            "n": "Print Even Numbers from 1 to N",
            "d": "easy",
            "s": "Loops"
          },
          {
            "id": "16",
            "n": "Print Maximum of Three Numbers",
            "d": "easy",
            "s": "Conditionals"
          },
          {
            "id": "17",
            "n": "Check Given Triangle is Valid or Not",
            "d": "easy",
            "s": "Geometry"
          },
          {
            "id": "18",
            "n": "Check a Number is Prime or Not",
            "d": "easy",
            "s": "Maths"
          },
          {
            "id": "19",
            "n": "Find Simple Interest",
            "d": "easy",
            "s": "Maths"
          },
          {
            "id": "20",
            "n": "Find Perimeter of a Triangle",
            "d": "easy",
            "s": "Geometry"
          }
        ]
      },
      {
        "name": "Section 2: Patterns",
        "day": "Problems 21–56",
        "topics": [
          "Nested Loops",
          "Pyramids",
          "Diamonds",
          "Matrix Patterns"
        ],
        "probs": [
          {
            "id": "21",
            "n": "Solid Square Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "22",
            "n": "Hollow Square Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "23",
            "n": "Solid Rectangle Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "24",
            "n": "Hollow Rectangle Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "25",
            "n": "Right-Angle Triangle Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "26",
            "n": "Inverted Right-Angle Triangle Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "27",
            "n": "Hollow Right-Angle Triangle Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "28",
            "n": "Solid Pyramid Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "29",
            "n": "Inverted Solid Pyramid Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "30",
            "n": "Hollow Pyramid Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "31",
            "n": "Solid Diamond Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "32",
            "n": "Hollow Diamond Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "33",
            "n": "Butterfly Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "34",
            "n": "Rhombus Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "35",
            "n": "Number Triangle Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "36",
            "n": "Symmetric Number Pyramid",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "37",
            "n": "Number Pyramid Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "38",
            "n": "Floyd's Triangle Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "39",
            "n": "Alphabet Triangle Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "40",
            "n": "Inverted Alphabet Triangle Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "41",
            "n": "Symmetric Alphabet Pyramid Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "42",
            "n": "Reverse Alphabet Right Triangle Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "43",
            "n": "Pascal's Triangle Pattern",
            "d": "easy",
            "s": "Patterns",
            "lc": "pascals-triangle"
          },
          {
            "id": "44",
            "n": "Hourglass Shape Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "45",
            "n": "Zig-Zag Pattern",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "46",
            "n": "Spiral Matrix Pattern",
            "d": "med",
            "s": "Patterns",
            "lc": "spiral-matrix"
          },
          {
            "id": "47",
            "n": "Fancy Pattern-1",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "48",
            "n": "Fancy Pattern-2",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "49",
            "n": "Fancy Pattern-3",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "50",
            "n": "Numeric Hollow Half Pyramid",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "51",
            "n": "L1 Pattern Printing",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "52",
            "n": "L2 Pattern Printing",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "53",
            "n": "L3 Pattern Printing",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "54",
            "n": "MS Pattern Printing",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "55",
            "n": "Practice Problems – Patterns",
            "d": "easy",
            "s": "Patterns"
          },
          {
            "id": "56",
            "n": "Debug Exercise-2",
            "d": "easy",
            "s": "Patterns"
          }
        ]
      },
      {
        "name": "Section 3: Maths & Number Problems",
        "day": "Problems 57–79",
        "topics": [
          "Digits",
          "Primes",
          "Bitwise",
          "GCD/LCM"
        ],
        "probs": [
          {
            "id": "57",
            "n": "Sum of Digits",
            "d": "easy",
            "s": "Maths",
            "lc": "add-digits"
          },
          {
            "id": "58",
            "n": "Smallest Digit",
            "d": "easy",
            "s": "Maths"
          },
          {
            "id": "59",
            "n": "Check if a Number is Even or Odd",
            "d": "easy",
            "s": "Maths"
          },
          {
            "id": "60",
            "n": "Reverse a Number",
            "d": "easy",
            "s": "Maths",
            "lc": "reverse-integer"
          },
          {
            "id": "61",
            "n": "Palindrome Number",
            "d": "easy",
            "s": "Maths",
            "lc": "palindrome-number"
          },
          {
            "id": "62",
            "n": "Check if a Number is Power of 2",
            "d": "easy",
            "s": "Bitwise",
            "lc": "power-of-two"
          },
          {
            "id": "63",
            "n": "Check Prime Number",
            "d": "easy",
            "s": "Maths"
          },
          {
            "id": "64",
            "n": "Find Factorial of a Number",
            "d": "easy",
            "s": "Maths"
          },
          {
            "id": "65",
            "n": "Find 2's Complement of a Number",
            "d": "easy",
            "s": "Bitwise"
          },
          {
            "id": "66",
            "n": "LCM of Two Numbers",
            "d": "easy",
            "s": "Maths"
          },
          {
            "id": "67",
            "n": "GCD of Two Numbers",
            "d": "easy",
            "s": "Maths",
            "lc": "find-greatest-common-divisor-of-array"
          },
          {
            "id": "68",
            "n": "Check if a Number is a Narcissistic Number",
            "d": "easy",
            "s": "Maths"
          },
          {
            "id": "69",
            "n": "Count Divisors of a Number",
            "d": "easy",
            "s": "Maths"
          },
          {
            "id": "70",
            "n": "KM to Miles",
            "d": "easy",
            "s": "Maths"
          },
          {
            "id": "71",
            "n": "Area of Circle",
            "d": "easy",
            "s": "Geometry"
          },
          {
            "id": "72",
            "n": "Check if a Given Number is Prime",
            "d": "easy",
            "s": "Maths"
          },
          {
            "id": "73",
            "n": "Reverse an Integer",
            "d": "easy",
            "s": "Maths",
            "lc": "reverse-integer"
          },
          {
            "id": "74",
            "n": "Print All Prime Numbers from 1 to N",
            "d": "easy",
            "s": "Maths",
            "lc": "count-primes"
          },
          {
            "id": "75",
            "n": "Set the Kth Bit",
            "d": "easy",
            "s": "Bitwise"
          },
          {
            "id": "76",
            "n": "Convert Temperature Between Celsius and Fahrenheit",
            "d": "easy",
            "s": "Maths",
            "lc": "convert-the-temperature"
          },
          {
            "id": "77",
            "n": "Count Total Set Bits in a Number",
            "d": "easy",
            "s": "Bitwise",
            "lc": "number-of-1-bits"
          },
          {
            "id": "78",
            "n": "Create a Number Using Given Digits",
            "d": "easy",
            "s": "Maths"
          },
          {
            "id": "79",
            "n": "Print All Digits of an Integer",
            "d": "easy",
            "s": "Maths"
          }
        ]
      },
      {
        "name": "Section 4: Arrays Fundamentals",
        "day": "Problems 80–100",
        "topics": [
          "Traversal",
          "Rotation",
          "Hashing Basics",
          "Two Pointer"
        ],
        "probs": [
          {
            "id": "80",
            "n": "Find the Average of Array Elements",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "81",
            "n": "Multiply Each Element of an Array by 10",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "82",
            "n": "Search for an Element in an Array",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "83",
            "n": "Find the Maximum Element in an Array",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "84",
            "n": "Count the Number of Zeros and Ones in an Array",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "85",
            "n": "Reverse a Vector",
            "d": "easy",
            "s": "Arrays",
            "lc": "reverse-string"
          },
          {
            "id": "86",
            "n": "Shift Array Elements by One Position",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "87",
            "n": "Rotate an Array",
            "d": "med",
            "s": "Arrays",
            "lc": "rotate-array"
          },
          {
            "id": "88",
            "n": "Print Extreme Elements Alternately",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "89",
            "n": "Find the Unique Element in an Array",
            "d": "easy",
            "s": "Arrays",
            "lc": "single-number"
          },
          {
            "id": "90",
            "n": "Sort an Array of 0s and 1s",
            "d": "easy",
            "s": "Arrays",
            "lc": "sort-colors"
          },
          {
            "id": "91",
            "n": "Return Sum of Positive and Negative Elements in Array Using Pair",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "92",
            "n": "Find First Unsorted Element in Array",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "93",
            "n": "Find the Mode of the Array",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "94",
            "n": "Identify Elements with Highest and Lowest Frequency Separately",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "95",
            "n": "Find the kth Most Frequent Element",
            "d": "med",
            "s": "Arrays",
            "lc": "top-k-frequent-elements"
          },
          {
            "id": "96",
            "n": "Three Sum",
            "d": "med",
            "s": "Arrays",
            "lc": "3sum"
          },
          {
            "id": "97",
            "n": "Two Sum",
            "d": "easy",
            "s": "Arrays",
            "lc": "two-sum"
          },
          {
            "id": "98",
            "n": "Find Pivot Index",
            "d": "easy",
            "s": "Arrays",
            "lc": "find-pivot-index"
          },
          {
            "id": "99",
            "n": "Missing Number",
            "d": "easy",
            "s": "Arrays",
            "lc": "missing-number"
          },
          {
            "id": "100",
            "n": "Remove Duplicates From Sorted Array",
            "d": "easy",
            "s": "Arrays",
            "lc": "remove-duplicates-from-sorted-array"
          }
        ]
      }
    ]
  },
  {
    "id": "m2",
    "num": "02",
    "name": "Part 2 — Arrays, Binary Search, Strings & Recursion",
    "badge": "Core DS & Algorithms",
    "bc": "rgba(56,189,248,.15)",
    "bt": "#38bdf8",
    "bar": "#0284c7",
    "weeks": [
      {
        "name": "Section 5: Advanced Arrays & 2D Matrices",
        "day": "Problems 101–115",
        "topics": [
          "Matrix Traversal",
          "Subarrays",
          "2D Arrays"
        ],
        "probs": [
          {
            "id": "101",
            "n": "Maximum Average Subarray",
            "d": "easy",
            "s": "Sliding Window",
            "lc": "maximum-average-subarray-i"
          },
          {
            "id": "102",
            "n": "Find Duplicate Number",
            "d": "med",
            "s": "Arrays",
            "lc": "find-the-duplicate-number"
          },
          {
            "id": "103",
            "n": "Missing Elements From an Array With Duplicates",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "104",
            "n": "Find First Repeating Element",
            "d": "easy",
            "s": "Arrays",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/first-repeating-element4038/1"
          },
          {
            "id": "105",
            "n": "Common Elements in 3 Sorted Arrays",
            "d": "easy",
            "s": "Arrays",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/common-elements1132/1"
          },
          {
            "id": "106",
            "n": "Wave Print a Matrix",
            "d": "med",
            "s": "2D Arrays"
          },
          {
            "id": "107",
            "n": "Spiral Print a Matrix",
            "d": "med",
            "s": "2D Arrays",
            "lc": "spiral-matrix"
          },
          {
            "id": "108",
            "n": "Factorial of a Large Number",
            "d": "med",
            "s": "Maths",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/factorials-of-large-numbers2505/1"
          },
          {
            "id": "109",
            "n": "Add Two Numbers Represented By Two Arrays",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "110",
            "n": "Print the Sum of Each Row in a 2D Array",
            "d": "easy",
            "s": "2D Arrays"
          },
          {
            "id": "111",
            "n": "Print the Sum of Each Column in a 2D Array",
            "d": "easy",
            "s": "2D Arrays"
          },
          {
            "id": "112",
            "n": "Transpose of a Matrix",
            "d": "easy",
            "s": "2D Arrays",
            "lc": "transpose-matrix"
          },
          {
            "id": "113",
            "n": "Rotate Image",
            "d": "med",
            "s": "2D Arrays",
            "lc": "rotate-image"
          },
          {
            "id": "114",
            "n": "Kth Largest Element in an Array",
            "d": "med",
            "s": "Arrays",
            "lc": "kth-largest-element-in-an-array"
          },
          {
            "id": "115",
            "n": "Kth Smallest Element in an Array",
            "d": "med",
            "s": "Arrays",
            "lc": "kth-largest-element-in-an-array"
          }
        ]
      },
      {
        "name": "Section 6: Binary Search Mastery",
        "day": "Problems 116–134",
        "topics": [
          "Binary Search",
          "Search on Answer",
          "Rotated Arrays"
        ],
        "probs": [
          {
            "id": "116",
            "n": "Binary Search Implementation",
            "d": "easy",
            "s": "Binary Search",
            "lc": "binary-search"
          },
          {
            "id": "117",
            "n": "Find First and Last Occurrence of an Element in a Sorted Array",
            "d": "med",
            "s": "Binary Search",
            "lc": "find-first-and-last-position-of-element-in-sorted-array"
          },
          {
            "id": "118",
            "n": "Find Peak Index in a Mountain Array",
            "d": "med",
            "s": "Binary Search",
            "lc": "peak-index-in-a-mountain-array"
          },
          {
            "id": "119",
            "n": "Find Square Root using Binary Search",
            "d": "easy",
            "s": "Binary Search",
            "lc": "sqrtx"
          },
          {
            "id": "120",
            "n": "Search an Element in a 2D Matrix",
            "d": "med",
            "s": "Binary Search",
            "lc": "search-a-2d-matrix"
          },
          {
            "id": "121",
            "n": "Find the Pivot Index of a Rotated Array",
            "d": "med",
            "s": "Binary Search",
            "lc": "find-minimum-in-rotated-sorted-array"
          },
          {
            "id": "122",
            "n": "Find Quotient Without Using Division and Modulus Operators",
            "d": "med",
            "s": "Binary Search",
            "lc": "divide-two-integers"
          },
          {
            "id": "123",
            "n": "Find an Element in a Nearly Sorted Array",
            "d": "med",
            "s": "Binary Search",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/search-in-an-almost-sorted-array/1"
          },
          {
            "id": "124",
            "n": "Find Single Non-Duplicate Element using Binary Search",
            "d": "med",
            "s": "Binary Search",
            "lc": "single-element-in-a-sorted-array"
          },
          {
            "id": "125",
            "n": "K-diff Pairs in an Array",
            "d": "med",
            "s": "Binary Search",
            "lc": "k-diff-pairs-in-an-array"
          },
          {
            "id": "126",
            "n": "Find K Closest Elements",
            "d": "med",
            "s": "Binary Search",
            "lc": "find-k-closest-elements"
          },
          {
            "id": "127",
            "n": "Exponential Search",
            "d": "med",
            "s": "Binary Search"
          },
          {
            "id": "128",
            "n": "Unbounded Search",
            "d": "med",
            "s": "Binary Search"
          },
          {
            "id": "129",
            "n": "Allocate Minimum Pages",
            "d": "hard",
            "s": "Binary Search",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1"
          },
          {
            "id": "130",
            "n": "Painter's Partition Problem",
            "d": "hard",
            "s": "Binary Search",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/the-painters-partition-problem1535/1"
          },
          {
            "id": "131",
            "n": "Aggressive Cows",
            "d": "hard",
            "s": "Binary Search",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/aggressive-cows/1"
          },
          {
            "id": "132",
            "n": "EKO – Eko",
            "d": "med",
            "s": "Binary Search"
          },
          {
            "id": "133",
            "n": "Roti Prata Problem",
            "d": "med",
            "s": "Binary Search"
          },
          {
            "id": "134",
            "n": "Row with Maximum 1's",
            "d": "med",
            "s": "Binary Search",
            "lc": "row-with-maximum-ones"
          }
        ]
      },
      {
        "name": "Section 7: Sorting & Backtracking",
        "day": "Problems 135–143",
        "topics": [
          "Merge Sort",
          "Quick Sort",
          "Backtracking"
        ],
        "probs": [
          {
            "id": "135",
            "n": "Implement Quick Sort Algorithm on Array",
            "d": "med",
            "s": "Sorting",
            "lc": "sort-an-array"
          },
          {
            "id": "136",
            "n": "In-place Merge Sort",
            "d": "hard",
            "s": "Sorting"
          },
          {
            "id": "137",
            "n": "Counting Inversions",
            "d": "hard",
            "s": "Sorting",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1"
          },
          {
            "id": "138",
            "n": "Maximum SubArray",
            "d": "med",
            "s": "Arrays",
            "lc": "maximum-subarray"
          },
          {
            "id": "139",
            "n": "Combination Sum",
            "d": "med",
            "s": "Backtracking",
            "lc": "combination-sum"
          },
          {
            "id": "140",
            "n": "Combination Sum II",
            "d": "med",
            "s": "Backtracking",
            "lc": "combination-sum-ii"
          },
          {
            "id": "141",
            "n": "Permutations II",
            "d": "med",
            "s": "Backtracking",
            "lc": "permutations-ii"
          },
          {
            "id": "142",
            "n": "Beautiful Arrangement",
            "d": "med",
            "s": "Backtracking",
            "lc": "beautiful-arrangement"
          },
          {
            "id": "143",
            "n": "Distribute Repeating Integers",
            "d": "hard",
            "s": "Backtracking",
            "lc": "distribute-repeating-integers"
          }
        ]
      },
      {
        "name": "Section 8: Strings In-Depth",
        "day": "Problems 144–176",
        "topics": [
          "Palindrome",
          "Anagrams",
          "Two Pointers",
          "String Matching"
        ],
        "probs": [
          {
            "id": "144",
            "n": "Valid Anagram",
            "d": "easy",
            "s": "Strings",
            "lc": "valid-anagram"
          },
          {
            "id": "145",
            "n": "Reverse Only Letters",
            "d": "easy",
            "s": "Strings",
            "lc": "reverse-only-letters"
          },
          {
            "id": "146",
            "n": "Longest Common Prefix in a String",
            "d": "easy",
            "s": "Strings",
            "lc": "longest-common-prefix"
          },
          {
            "id": "147",
            "n": "Reverse Vowels of a String",
            "d": "easy",
            "s": "Strings",
            "lc": "reverse-vowels-of-a-string"
          },
          {
            "id": "148",
            "n": "Isomorphic String",
            "d": "easy",
            "s": "Strings",
            "lc": "isomorphic-strings"
          },
          {
            "id": "149",
            "n": "Reorganize String",
            "d": "med",
            "s": "Strings",
            "lc": "reorganize-string"
          },
          {
            "id": "150",
            "n": "Group Anagrams",
            "d": "med",
            "s": "Strings",
            "lc": "group-anagrams"
          },
          {
            "id": "151",
            "n": "Longest Palindromic Substrings",
            "d": "med",
            "s": "Strings",
            "lc": "longest-palindromic-substring"
          },
          {
            "id": "152",
            "n": "Find the Index of the First Occurrence in a String",
            "d": "easy",
            "s": "Strings",
            "lc": "find-the-index-of-the-first-occurrence-in-a-string"
          },
          {
            "id": "153",
            "n": "String to Integer (atoi)",
            "d": "med",
            "s": "Strings",
            "lc": "string-to-integer-atoi"
          },
          {
            "id": "154",
            "n": "String Compression",
            "d": "med",
            "s": "Strings",
            "lc": "string-compression"
          },
          {
            "id": "155",
            "n": "Integers to Romans",
            "d": "med",
            "s": "Strings",
            "lc": "integer-to-roman"
          },
          {
            "id": "156",
            "n": "Number of Laser Beams in a Bank",
            "d": "med",
            "s": "Strings",
            "lc": "number-of-laser-beams-in-a-bank"
          },
          {
            "id": "157",
            "n": "Remove All Adjacent Duplicates in String II",
            "d": "med",
            "s": "Strings",
            "lc": "remove-all-adjacent-duplicates-in-string-ii"
          },
          {
            "id": "158",
            "n": "Add Strings",
            "d": "easy",
            "s": "Strings",
            "lc": "add-strings"
          },
          {
            "id": "159",
            "n": "Valid Palindrome",
            "d": "easy",
            "s": "Strings",
            "lc": "valid-palindrome"
          },
          {
            "id": "160",
            "n": "Remove All Occurrences of a Substring",
            "d": "med",
            "s": "Strings",
            "lc": "remove-all-occurrences-of-a-substring"
          },
          {
            "id": "161",
            "n": "Find Length of a String",
            "d": "easy",
            "s": "Strings"
          },
          {
            "id": "162",
            "n": "Reverse a Character Array",
            "d": "easy",
            "s": "Strings",
            "lc": "reverse-string"
          },
          {
            "id": "163",
            "n": "Check if a String is a Palindrome",
            "d": "easy",
            "s": "Strings",
            "lc": "valid-palindrome"
          },
          {
            "id": "164",
            "n": "Convert a String to Uppercase",
            "d": "easy",
            "s": "Strings",
            "lc": "to-lower-case"
          },
          {
            "id": "165",
            "n": "Convert a String to Lowercase",
            "d": "easy",
            "s": "Strings",
            "lc": "to-lower-case"
          },
          {
            "id": "166",
            "n": "Replace a Character in a String",
            "d": "easy",
            "s": "Strings"
          },
          {
            "id": "167",
            "n": "Decode a Message",
            "d": "easy",
            "s": "Strings",
            "lc": "decode-the-message"
          },
          {
            "id": "168",
            "n": "Garbage Collection Problem",
            "d": "med",
            "s": "Strings",
            "lc": "minimum-amount-of-time-to-collect-garbage"
          },
          {
            "id": "169",
            "n": "Custom Comparator Based String Sorting",
            "d": "med",
            "s": "Strings",
            "lc": "custom-sort-string"
          },
          {
            "id": "170",
            "n": "Find and Replace Pattern in Strings",
            "d": "med",
            "s": "Strings",
            "lc": "find-and-replace-pattern"
          },
          {
            "id": "171",
            "n": "Minimum Time Difference",
            "d": "med",
            "s": "Strings",
            "lc": "minimum-time-difference"
          },
          {
            "id": "172",
            "n": "LC 179 – Largest Number",
            "d": "med",
            "s": "Strings",
            "lc": "largest-number"
          },
          {
            "id": "173",
            "n": "LC 6 – Zigzag Conversion",
            "d": "med",
            "s": "Strings",
            "lc": "zigzag-conversion"
          },
          {
            "id": "174",
            "n": "Valid Palindrome II",
            "d": "easy",
            "s": "Strings",
            "lc": "valid-palindrome-ii"
          },
          {
            "id": "175",
            "n": "Repeated DNA Sequences",
            "d": "med",
            "s": "Strings",
            "lc": "repeated-dna-sequences"
          },
          {
            "id": "176",
            "n": "Implement Magic Dictionary",
            "d": "med",
            "s": "Trie",
            "lc": "implement-magic-dictionary"
          }
        ]
      },
      {
        "name": "Section 9: Recursion & Backtracking",
        "day": "Problems 177–200",
        "topics": [
          "Recursion Trees",
          "Subsequences",
          "Divide and Conquer"
        ],
        "probs": [
          {
            "id": "177",
            "n": "Last Index of a Character in a String",
            "d": "easy",
            "s": "Recursion"
          },
          {
            "id": "178",
            "n": "Reverse String Using Recursion",
            "d": "easy",
            "s": "Recursion",
            "lc": "reverse-string"
          },
          {
            "id": "179",
            "n": "Add Strings Using Recursion",
            "d": "easy",
            "s": "Recursion",
            "lc": "add-strings"
          },
          {
            "id": "180",
            "n": "Valid Palindrome Using Recursion",
            "d": "easy",
            "s": "Recursion",
            "lc": "valid-palindrome"
          },
          {
            "id": "181",
            "n": "Print All Substrings of a String Using Recursion",
            "d": "easy",
            "s": "Recursion"
          },
          {
            "id": "182",
            "n": "Remove All Occurrences of a Substring Using Recursion",
            "d": "med",
            "s": "Recursion",
            "lc": "remove-all-occurrences-of-a-substring"
          },
          {
            "id": "183",
            "n": "Best Time to Buy and Sell Stock Using Recursion",
            "d": "easy",
            "s": "Recursion",
            "lc": "best-time-to-buy-and-sell-stock"
          },
          {
            "id": "184",
            "n": "House Robber",
            "d": "med",
            "s": "Recursion",
            "lc": "house-robber"
          },
          {
            "id": "185",
            "n": "Integer to English Words Using Recursion",
            "d": "hard",
            "s": "Recursion",
            "lc": "integer-to-english-words"
          },
          {
            "id": "186",
            "n": "Wildcard Matching",
            "d": "hard",
            "s": "Recursion",
            "lc": "wildcard-matching"
          },
          {
            "id": "187",
            "n": "Number of Dice Rolls With Target Sum",
            "d": "med",
            "s": "Recursion",
            "lc": "number-of-dice-rolls-with-target-sum"
          },
          {
            "id": "188",
            "n": "Perfect Squares",
            "d": "med",
            "s": "Recursion",
            "lc": "perfect-squares"
          },
          {
            "id": "189",
            "n": "Minimum Cost For Tickets",
            "d": "med",
            "s": "Recursion",
            "lc": "minimum-cost-for-tickets"
          },
          {
            "id": "190",
            "n": "Compute Fibonacci Numbers Recursively",
            "d": "easy",
            "s": "Recursion",
            "lc": "fibonacci-number"
          },
          {
            "id": "191",
            "n": "Compute Power of a Number Recursively",
            "d": "med",
            "s": "Recursion",
            "lc": "powx-n"
          },
          {
            "id": "192",
            "n": "Compute Factorial of a Number Recursively",
            "d": "easy",
            "s": "Recursion"
          },
          {
            "id": "193",
            "n": "Compute the Sum of an Array Using Recursion",
            "d": "easy",
            "s": "Recursion"
          },
          {
            "id": "194",
            "n": "Print All Even Numbers in an Array Using Recursion",
            "d": "easy",
            "s": "Recursion"
          },
          {
            "id": "195",
            "n": "Print All Odd Numbers in an Array Using Recursion",
            "d": "easy",
            "s": "Recursion"
          },
          {
            "id": "196",
            "n": "Find Minimum Element in an Array Using Recursion",
            "d": "easy",
            "s": "Recursion"
          },
          {
            "id": "197",
            "n": "Find Maximum Element in an Array Using Recursion",
            "d": "easy",
            "s": "Recursion"
          },
          {
            "id": "198",
            "n": "Search for an Element in an Array Using Recursion",
            "d": "easy",
            "s": "Recursion"
          },
          {
            "id": "199",
            "n": "Print Digits of a Number Recursively",
            "d": "easy",
            "s": "Recursion"
          },
          {
            "id": "200",
            "n": "Coin Change II",
            "d": "med",
            "s": "Recursion",
            "lc": "coin-change-ii"
          }
        ]
      }
    ]
  },
  {
    "id": "m3",
    "num": "03",
    "name": "Part 3 — Linked List, Stack, Queue & Trees",
    "badge": "Linear & Hierarchical DS",
    "bc": "rgba(244,114,182,.15)",
    "bt": "#f472b6",
    "bar": "#db2777",
    "weeks": [
      {
        "name": "Section 10: Linked List Mastery",
        "day": "Problems 201–227",
        "topics": [
          "Pointers",
          "Fast & Slow Pointers",
          "Reversal",
          "Doubly Linked List"
        ],
        "probs": [
          {
            "id": "201",
            "n": "Reverse a Linked List",
            "d": "easy",
            "s": "Linked List",
            "lc": "reverse-linked-list"
          },
          {
            "id": "202",
            "n": "Find the Mid Node of a Linked List",
            "d": "easy",
            "s": "Linked List",
            "lc": "middle-of-the-linked-list"
          },
          {
            "id": "203",
            "n": "Check Palindrome in a Linked List",
            "d": "easy",
            "s": "Linked List",
            "lc": "palindrome-linked-list"
          },
          {
            "id": "204",
            "n": "Linked List Cycle",
            "d": "easy",
            "s": "Linked List",
            "lc": "linked-list-cycle"
          },
          {
            "id": "205",
            "n": "Merge Two Sorted Lists",
            "d": "easy",
            "s": "Linked List",
            "lc": "merge-two-sorted-lists"
          },
          {
            "id": "206",
            "n": "Remove Duplicates from Sorted List",
            "d": "easy",
            "s": "Linked List",
            "lc": "remove-duplicates-from-sorted-list"
          },
          {
            "id": "207",
            "n": "Print Kth Node from the End of a Linked List",
            "d": "easy",
            "s": "Linked List",
            "lc": "remove-nth-node-from-end-of-list"
          },
          {
            "id": "208",
            "n": "Odd-Even Linked List",
            "d": "med",
            "s": "Linked List",
            "lc": "odd-even-linked-list"
          },
          {
            "id": "209",
            "n": "Merge Nodes in Between Zeros",
            "d": "med",
            "s": "Linked List",
            "lc": "merge-nodes-in-between-zeros"
          },
          {
            "id": "210",
            "n": "Add 1 to a Linked List Number",
            "d": "med",
            "s": "Linked List",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/add-1-to-a-number-represented-as-linked-list/1"
          },
          {
            "id": "211",
            "n": "Intersection of Two Linked Lists",
            "d": "easy",
            "s": "Linked List",
            "lc": "intersection-of-two-linked-lists"
          },
          {
            "id": "212",
            "n": "Rotate List to the Right",
            "d": "med",
            "s": "Linked List",
            "lc": "rotate-list"
          },
          {
            "id": "213",
            "n": "Sort Linked List of 0s, 1s, and 2s",
            "d": "easy",
            "s": "Linked List",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/given-a-linked-list-of-0s-1s-and-2s-sort-it/1"
          },
          {
            "id": "214",
            "n": "Swap Nodes in Linked List",
            "d": "med",
            "s": "Linked List",
            "lc": "swapping-nodes-in-a-linked-list"
          },
          {
            "id": "215",
            "n": "Delete N Nodes After M Nodes of a Linked List",
            "d": "easy",
            "s": "Linked List",
            "lc": "delete-n-nodes-after-m-nodes-of-a-linked-list"
          },
          {
            "id": "216",
            "n": "Add Two Numbers",
            "d": "med",
            "s": "Linked List",
            "lc": "add-two-numbers"
          },
          {
            "id": "217",
            "n": "Linked List Cycle II",
            "d": "med",
            "s": "Linked List",
            "lc": "linked-list-cycle-ii"
          },
          {
            "id": "218",
            "n": "Partition List",
            "d": "med",
            "s": "Linked List",
            "lc": "partition-list"
          },
          {
            "id": "219",
            "n": "Split Linked List in Parts",
            "d": "med",
            "s": "Linked List",
            "lc": "split-linked-list-in-parts"
          },
          {
            "id": "220",
            "n": "Reverse Linked List in Groups of K",
            "d": "hard",
            "s": "Linked List",
            "lc": "reverse-nodes-in-k-group"
          },
          {
            "id": "221",
            "n": "Flatten a Multilevel Doubly Linked List",
            "d": "med",
            "s": "Linked List",
            "lc": "flatten-a-multilevel-doubly-linked-list"
          },
          {
            "id": "222",
            "n": "Nodes Between Critical Points",
            "d": "med",
            "s": "Linked List",
            "lc": "find-the-minimum-and-maximum-number-of-nodes-between-critical-points"
          },
          {
            "id": "223",
            "n": "Double a Linked List Integer Representation",
            "d": "med",
            "s": "Linked List",
            "lc": "double-a-number-represented-as-a-linked-list"
          },
          {
            "id": "224",
            "n": "Deep Copy of a Linked List with Random Pointer",
            "d": "med",
            "s": "Linked List",
            "lc": "copy-list-with-random-pointer"
          },
          {
            "id": "225",
            "n": "Flatten Linked List",
            "d": "med",
            "s": "Linked List",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/flattening-a-linked-list/1"
          },
          {
            "id": "226",
            "n": "Sort Linked List",
            "d": "med",
            "s": "Linked List",
            "lc": "sort-list"
          },
          {
            "id": "227",
            "n": "Remove Zero Sum Consecutive Nodes",
            "d": "med",
            "s": "Linked List",
            "lc": "remove-zero-sum-consecutive-nodes-from-linked-list"
          }
        ]
      },
      {
        "name": "Section 11: Stack Operations & Patterns",
        "day": "Problems 228–247",
        "topics": [
          "Monotonic Stack",
          "Parentheses",
          "Evaluation"
        ],
        "probs": [
          {
            "id": "228",
            "n": "Determine if a String is Valid",
            "d": "easy",
            "s": "Stack",
            "lc": "valid-parentheses"
          },
          {
            "id": "229",
            "n": "Minimum Add to Make Parentheses Valid",
            "d": "med",
            "s": "Stack",
            "lc": "minimum-add-to-make-parentheses-valid"
          },
          {
            "id": "230",
            "n": "Minimum Bracket Reversal",
            "d": "med",
            "s": "Stack",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/count-the-reversals0401/1"
          },
          {
            "id": "231",
            "n": "Remove All Adjacent Duplicates in String",
            "d": "easy",
            "s": "Stack",
            "lc": "remove-all-adjacent-duplicates-in-string"
          },
          {
            "id": "232",
            "n": "Simplify Path",
            "d": "med",
            "s": "Stack",
            "lc": "simplify-path"
          },
          {
            "id": "233",
            "n": "Decode String",
            "d": "med",
            "s": "Stack",
            "lc": "decode-string"
          },
          {
            "id": "234",
            "n": "Longest Valid Parentheses",
            "d": "hard",
            "s": "Stack",
            "lc": "longest-valid-parentheses"
          },
          {
            "id": "235",
            "n": "Remove K Digits",
            "d": "med",
            "s": "Stack",
            "lc": "remove-k-digits"
          },
          {
            "id": "236",
            "n": "Stock Span Problem",
            "d": "med",
            "s": "Stack",
            "lc": "online-stock-span"
          },
          {
            "id": "237",
            "n": "Daily Temperatures",
            "d": "med",
            "s": "Stack",
            "lc": "daily-temperatures"
          },
          {
            "id": "238",
            "n": "Next Greater Node in Linked List",
            "d": "med",
            "s": "Stack",
            "lc": "next-greater-node-in-linked-list"
          },
          {
            "id": "239",
            "n": "Asteroid Collision",
            "d": "med",
            "s": "Stack",
            "lc": "asteroid-collision"
          },
          {
            "id": "240",
            "n": "The Celebrity Problem",
            "d": "med",
            "s": "Stack",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/the-celebrity-problem/1"
          },
          {
            "id": "241",
            "n": "Car Collision Times I",
            "d": "med",
            "s": "Stack",
            "lc": "car-fleet"
          },
          {
            "id": "242",
            "n": "Car Collision Times II",
            "d": "hard",
            "s": "Stack",
            "lc": "car-fleet-ii"
          },
          {
            "id": "243",
            "n": "Maximal Rectangle",
            "d": "hard",
            "s": "Stack",
            "lc": "maximal-rectangle"
          },
          {
            "id": "244",
            "n": "N Stacks in an Array",
            "d": "hard",
            "s": "Stack",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/n-stacks-in-an-array/1"
          },
          {
            "id": "245",
            "n": "Design Browser History",
            "d": "med",
            "s": "Stack",
            "lc": "design-browser-history"
          },
          {
            "id": "246",
            "n": "Sorted Insert",
            "d": "easy",
            "s": "Stack"
          },
          {
            "id": "247",
            "n": "Check Sorted Stack",
            "d": "easy",
            "s": "Stack"
          }
        ]
      },
      {
        "name": "Section 12: Queue Applications",
        "day": "Problems 248–254",
        "topics": [
          "Queue Implementation",
          "Sliding Window",
          "Deque"
        ],
        "probs": [
          {
            "id": "248",
            "n": "Implement Stack Using Queues",
            "d": "easy",
            "s": "Queue",
            "lc": "implement-stack-using-queues"
          },
          {
            "id": "249",
            "n": "Implement Queue Using Stack",
            "d": "easy",
            "s": "Queue",
            "lc": "implement-queue-using-stacks"
          },
          {
            "id": "250",
            "n": "K Queues in an Array",
            "d": "hard",
            "s": "Queue",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/k-queues-in-a-single-array/1"
          },
          {
            "id": "251",
            "n": "Recent Counter",
            "d": "easy",
            "s": "Queue",
            "lc": "number-of-recent-calls"
          },
          {
            "id": "252",
            "n": "People Aware of a Secret",
            "d": "med",
            "s": "Queue",
            "lc": "number-of-people-aware-of-a-secret"
          },
          {
            "id": "253",
            "n": "Sum of Minimum and Maximum Elements of All Subarrays",
            "d": "hard",
            "s": "Queue",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/sum-of-minimum-and-maximum-elements-of-all-subarrays/1"
          },
          {
            "id": "254",
            "n": "First Non-Repeating Character",
            "d": "med",
            "s": "Queue",
            "lc": "first-unique-character-in-a-string"
          }
        ]
      },
      {
        "name": "Section 13: Binary Tree Foundations & Traversals",
        "day": "Problems 255–281",
        "topics": [
          "Tree Traversals",
          "LCA",
          "Views",
          "Tree Construction"
        ],
        "probs": [
          {
            "id": "255",
            "n": "Maximum Depth of Binary Tree",
            "d": "easy",
            "s": "Binary Tree",
            "lc": "maximum-depth-of-binary-tree"
          },
          {
            "id": "256",
            "n": "Diameter of Binary Tree",
            "d": "easy",
            "s": "Binary Tree",
            "lc": "diameter-of-binary-tree"
          },
          {
            "id": "257",
            "n": "Binary Tree Level Order Traversal",
            "d": "med",
            "s": "Binary Tree",
            "lc": "binary-tree-level-order-traversal"
          },
          {
            "id": "258",
            "n": "Lowest Common Ancestor of a Binary Tree",
            "d": "med",
            "s": "Binary Tree",
            "lc": "lowest-common-ancestor-of-a-binary-tree"
          },
          {
            "id": "259",
            "n": "Path Sum",
            "d": "easy",
            "s": "Binary Tree",
            "lc": "path-sum"
          },
          {
            "id": "260",
            "n": "Construct Binary Tree from Preorder and Inorder Traversal",
            "d": "med",
            "s": "Binary Tree",
            "lc": "construct-binary-tree-from-preorder-and-inorder-traversal"
          },
          {
            "id": "261",
            "n": "Boundary Traversal of a Binary Tree",
            "d": "med",
            "s": "Binary Tree",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1"
          },
          {
            "id": "262",
            "n": "Top View of Binary Tree",
            "d": "med",
            "s": "Binary Tree",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1"
          },
          {
            "id": "263",
            "n": "Binary Tree Right Side View",
            "d": "med",
            "s": "Binary Tree",
            "lc": "binary-tree-right-side-view"
          },
          {
            "id": "264",
            "n": "Find Duplicate Subtrees",
            "d": "med",
            "s": "Binary Tree",
            "lc": "find-duplicate-subtrees"
          },
          {
            "id": "265",
            "n": "Burning Tree",
            "d": "hard",
            "s": "Binary Tree",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/burning-tree/1"
          },
          {
            "id": "266",
            "n": "Max Sum of Non-Adjacent Nodes",
            "d": "med",
            "s": "Binary Tree",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/maximum-sum-of-non-adjacent-nodes/1"
          },
          {
            "id": "267",
            "n": "Sum of the Longest Bloodline of the Tree",
            "d": "med",
            "s": "Binary Tree",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/sum-of-the-longest-bloodline-of-a-tree/1"
          },
          {
            "id": "268",
            "n": "Flatten Binary Tree to Linked List",
            "d": "med",
            "s": "Binary Tree",
            "lc": "flatten-binary-tree-to-linked-list"
          },
          {
            "id": "269",
            "n": "Binary Tree Morris Traversal",
            "d": "med",
            "s": "Binary Tree"
          },
          {
            "id": "270",
            "n": "Path Sum III",
            "d": "med",
            "s": "Binary Tree",
            "lc": "path-sum-iii"
          },
          {
            "id": "271",
            "n": "Vertical Order Traversal of a Binary Tree",
            "d": "hard",
            "s": "Binary Tree",
            "lc": "vertical-order-traversal-of-a-binary-tree"
          },
          {
            "id": "272",
            "n": "Diagonal Traversal in a Binary Tree",
            "d": "med",
            "s": "Binary Tree",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/diagonal-traversal-of-binary-tree/1"
          },
          {
            "id": "273",
            "n": "Transform to Sum Tree",
            "d": "easy",
            "s": "Binary Tree",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/transform-to-sum-tree/1"
          },
          {
            "id": "274",
            "n": "Zigzag Level Order Traversal",
            "d": "med",
            "s": "Binary Tree",
            "lc": "binary-tree-zigzag-level-order-traversal"
          },
          {
            "id": "275",
            "n": "Same Tree",
            "d": "easy",
            "s": "Binary Tree",
            "lc": "same-tree"
          },
          {
            "id": "276",
            "n": "Height-Balanced Binary Tree",
            "d": "easy",
            "s": "Binary Tree",
            "lc": "balanced-binary-tree"
          },
          {
            "id": "277",
            "n": "Construct Binary Tree from Pre-Order and Post-Order Traversal",
            "d": "med",
            "s": "Binary Tree",
            "lc": "construct-binary-tree-from-preorder-and-postorder-traversal"
          },
          {
            "id": "278",
            "n": "Find the Depth of Tree",
            "d": "easy",
            "s": "Binary Tree",
            "lc": "maximum-depth-of-binary-tree"
          },
          {
            "id": "279",
            "n": "In-Order and Post-Order Traversal",
            "d": "med",
            "s": "Binary Tree",
            "lc": "construct-binary-tree-from-inorder-and-postorder-traversal"
          },
          {
            "id": "280",
            "n": "N-ary Tree Pre-Order Traversal",
            "d": "easy",
            "s": "Binary Tree",
            "lc": "n-ary-tree-preorder-traversal"
          },
          {
            "id": "281",
            "n": "Binary Tree to Doubly Linked List",
            "d": "hard",
            "s": "Binary Tree",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/binary-tree-to-dll/1"
          }
        ]
      },
      {
        "name": "Section 14: Binary Search Tree (BST)",
        "day": "Problems 282–300",
        "topics": [
          "BST Properties",
          "Inorder Traversal",
          "Balancing",
          "BST Search"
        ],
        "probs": [
          {
            "id": "282",
            "n": "BST Basics",
            "d": "easy",
            "s": "BST"
          },
          {
            "id": "283",
            "n": "Convert Sorted Array to Binary Search Tree",
            "d": "easy",
            "s": "BST",
            "lc": "convert-sorted-array-to-binary-search-tree"
          },
          {
            "id": "284",
            "n": "Convert Sorted List to Binary Search Tree",
            "d": "med",
            "s": "BST",
            "lc": "convert-sorted-list-to-binary-search-tree"
          },
          {
            "id": "285",
            "n": "Construct Binary Search Tree from Preorder Traversal",
            "d": "med",
            "s": "BST",
            "lc": "construct-binary-search-tree-from-preorder-traversal"
          },
          {
            "id": "286",
            "n": "Valid BST from Preorder",
            "d": "med",
            "s": "BST",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/preorder-to-postorder4423/1"
          },
          {
            "id": "287",
            "n": "Lowest Common Ancestor of a Binary Search Tree",
            "d": "med",
            "s": "BST",
            "lc": "lowest-common-ancestor-of-a-binary-search-tree"
          },
          {
            "id": "288",
            "n": "Inorder Successor of Node in BST",
            "d": "med",
            "s": "BST",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/inorder-successor-in-bst/1"
          },
          {
            "id": "289",
            "n": "Inorder Predecessor of Node in BST",
            "d": "med",
            "s": "BST",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/predecessor-and-successor/1"
          },
          {
            "id": "290",
            "n": "Kth Smallest Element in a BST",
            "d": "med",
            "s": "BST",
            "lc": "kth-smallest-element-in-a-bst"
          },
          {
            "id": "291",
            "n": "Range Sum of BST",
            "d": "easy",
            "s": "BST",
            "lc": "range-sum-of-bst"
          },
          {
            "id": "292",
            "n": "Two Sum IV – Input is a BST",
            "d": "easy",
            "s": "BST",
            "lc": "two-sum-iv-input-is-a-bst"
          },
          {
            "id": "293",
            "n": "Find the Median of BST",
            "d": "med",
            "s": "BST",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/median-of-bst/1"
          },
          {
            "id": "294",
            "n": "Check Whether the BST Contains Dead End",
            "d": "easy",
            "s": "BST",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/check-whether-bst-contains-dead-end/1"
          },
          {
            "id": "295",
            "n": "Merge Two BSTs",
            "d": "med",
            "s": "BST",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/merge-two-bst-s/1"
          },
          {
            "id": "296",
            "n": "Brothers from Different Roots",
            "d": "med",
            "s": "BST",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/brothers-from-different-root/1"
          },
          {
            "id": "297",
            "n": "Binary Search Tree to Greater Sum Tree",
            "d": "med",
            "s": "BST",
            "lc": "binary-search-tree-to-greater-sum-tree"
          },
          {
            "id": "298",
            "n": "Replace Every Element with Least Greater Element on Its Right",
            "d": "med",
            "s": "BST",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/replace-every-element-with-the-least-greater-element-on-its-right/1"
          },
          {
            "id": "299",
            "n": "Flatten BST to Sorted Linked List",
            "d": "med",
            "s": "BST",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/flatten-bst-to-sorted-list--111950/1"
          },
          {
            "id": "300",
            "n": "Balanced Binary Search Tree",
            "d": "med",
            "s": "BST",
            "lc": "balance-a-binary-search-tree"
          }
        ]
      }
    ]
  },
  {
    "id": "m4",
    "num": "04",
    "name": "Part 4 — Heap, Hashing, DP & Graphs",
    "badge": "Advanced Problem Solving",
    "bc": "rgba(251,146,60,.15)",
    "bt": "#fb923c",
    "bar": "#ea580c",
    "weeks": [
      {
        "name": "Section 15: Heap & Priority Queue",
        "day": "Problems 301–309",
        "topics": [
          "Min/Max Heap",
          "Sliding Window",
          "Greedy Heaps"
        ],
        "probs": [
          {
            "id": "301",
            "n": "Check if Binary Tree is Heap or Not",
            "d": "easy",
            "s": "Heap",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/is-binary-tree-heap/1"
          },
          {
            "id": "302",
            "n": "Merge Two Binary Max Heap",
            "d": "easy",
            "s": "Heap",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/merge-two-binary-max-heap0144/1"
          },
          {
            "id": "303",
            "n": "Max Sliding Window",
            "d": "hard",
            "s": "Heap",
            "lc": "sliding-window-maximum"
          },
          {
            "id": "304",
            "n": "K-Closest Points to Origin",
            "d": "med",
            "s": "Heap",
            "lc": "k-closest-points-to-origin"
          },
          {
            "id": "305",
            "n": "Get Biggest Three Distinct Rhombus Sums in a Matrix",
            "d": "med",
            "s": "Heap",
            "lc": "get-biggest-three-distinct-rhombus-sums-in-a-matrix"
          },
          {
            "id": "306",
            "n": "Minimum Difference After Removing N Elements",
            "d": "hard",
            "s": "Heap",
            "lc": "minimum-difference-in-sums-after-removal-of-elements"
          },
          {
            "id": "307",
            "n": "Minimum Number of Refueling Stops",
            "d": "hard",
            "s": "Heap",
            "lc": "minimum-number-of-refueling-stops"
          },
          {
            "id": "308",
            "n": "Minimum Cost of Ropes",
            "d": "easy",
            "s": "Heap",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1"
          },
          {
            "id": "309",
            "n": "Last Stone Weight",
            "d": "easy",
            "s": "Heap",
            "lc": "last-stone-weight"
          }
        ]
      },
      {
        "name": "Section 16: Hashing & Trie",
        "day": "Problems 310–317",
        "topics": [
          "Prefix Trees",
          "Hash Maps",
          "Subarray Sums"
        ],
        "probs": [
          {
            "id": "310",
            "n": "Palindrome Pairs",
            "d": "hard",
            "s": "Trie",
            "lc": "palindrome-pairs"
          },
          {
            "id": "311",
            "n": "Camelcase Matching",
            "d": "med",
            "s": "Trie",
            "lc": "camelcase-matching"
          },
          {
            "id": "312",
            "n": "Top K Frequent Words",
            "d": "med",
            "s": "Trie",
            "lc": "top-k-frequent-words"
          },
          {
            "id": "313",
            "n": "Replace Words",
            "d": "med",
            "s": "Trie",
            "lc": "replace-words"
          },
          {
            "id": "314",
            "n": "Sum Equals to Sum",
            "d": "easy",
            "s": "Hashing",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/sum-equals-to-sum4005/1"
          },
          {
            "id": "315",
            "n": "Largest Subarray with 0 Sum",
            "d": "med",
            "s": "Hashing",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/largest-subarray-with-0-sum/1"
          },
          {
            "id": "316",
            "n": "Array Subset of Another Array",
            "d": "easy",
            "s": "Hashing",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/array-subset-of-another-array2317/1"
          },
          {
            "id": "317",
            "n": "Union of Two Linked Lists",
            "d": "easy",
            "s": "Hashing",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/union-of-two-linked-list/1"
          }
        ]
      },
      {
        "name": "Section 17: Dynamic Programming",
        "day": "Problems 318–350",
        "topics": [
          "1D/2D DP",
          "Knapsack",
          "Subsequences",
          "Game DP"
        ],
        "probs": [
          {
            "id": "318",
            "n": "Perfect Squares",
            "d": "med",
            "s": "DP",
            "lc": "perfect-squares"
          },
          {
            "id": "319",
            "n": "Minimum Cost For Tickets",
            "d": "med",
            "s": "DP",
            "lc": "minimum-cost-for-tickets"
          },
          {
            "id": "320",
            "n": "Best Time to Buy and Sell Stock",
            "d": "easy",
            "s": "DP",
            "lc": "best-time-to-buy-and-sell-stock"
          },
          {
            "id": "321",
            "n": "Best Time to Buy and Sell Stock II",
            "d": "med",
            "s": "DP",
            "lc": "best-time-to-buy-and-sell-stock-ii"
          },
          {
            "id": "322",
            "n": "Best Time to Buy and Sell Stock III",
            "d": "hard",
            "s": "DP",
            "lc": "best-time-to-buy-and-sell-stock-iii"
          },
          {
            "id": "323",
            "n": "Best Time to Buy and Sell Stock IV",
            "d": "hard",
            "s": "DP",
            "lc": "best-time-to-buy-and-sell-stock-iv"
          },
          {
            "id": "324",
            "n": "House Robber III",
            "d": "med",
            "s": "DP",
            "lc": "house-robber-iii"
          },
          {
            "id": "325",
            "n": "Burst Balloons",
            "d": "hard",
            "s": "DP",
            "lc": "burst-balloons"
          },
          {
            "id": "326",
            "n": "Predict the Winner",
            "d": "med",
            "s": "DP",
            "lc": "predict-the-winner"
          },
          {
            "id": "327",
            "n": "Stone Game",
            "d": "med",
            "s": "DP",
            "lc": "stone-game"
          },
          {
            "id": "328",
            "n": "Stone Game II",
            "d": "med",
            "s": "DP",
            "lc": "stone-game-ii"
          },
          {
            "id": "329",
            "n": "Stone Game III",
            "d": "hard",
            "s": "DP",
            "lc": "stone-game-iii"
          },
          {
            "id": "330",
            "n": "Target Sum",
            "d": "med",
            "s": "DP",
            "lc": "target-sum"
          },
          {
            "id": "331",
            "n": "Ones and Zeroes",
            "d": "med",
            "s": "DP",
            "lc": "ones-and-zeroes"
          },
          {
            "id": "332",
            "n": "Reducing Dishes",
            "d": "hard",
            "s": "DP",
            "lc": "reducing-dishes"
          },
          {
            "id": "333",
            "n": "Distinct Subsequences",
            "d": "hard",
            "s": "DP",
            "lc": "distinct-subsequences"
          },
          {
            "id": "334",
            "n": "Interleaving String",
            "d": "med",
            "s": "DP",
            "lc": "interleaving-string"
          },
          {
            "id": "335",
            "n": "Minimum ASCII Delete Sum for Two Strings",
            "d": "med",
            "s": "DP",
            "lc": "minimum-ascii-delete-sum-for-two-strings"
          },
          {
            "id": "336",
            "n": "Minimum Insertion Steps to Make a String Palindrome",
            "d": "med",
            "s": "DP",
            "lc": "minimum-insertion-steps-to-make-a-string-palindrome"
          },
          {
            "id": "337",
            "n": "Longest Palindromic Substring",
            "d": "med",
            "s": "DP",
            "lc": "longest-palindromic-substring"
          },
          {
            "id": "338",
            "n": "Word Break",
            "d": "med",
            "s": "DP",
            "lc": "word-break"
          },
          {
            "id": "339",
            "n": "Word Break II",
            "d": "hard",
            "s": "DP",
            "lc": "word-break-ii"
          },
          {
            "id": "340",
            "n": "Unique Binary Search Trees II",
            "d": "med",
            "s": "DP",
            "lc": "unique-binary-search-trees-ii"
          },
          {
            "id": "341",
            "n": "Minimum Swaps to Make Sequences Increasing",
            "d": "hard",
            "s": "DP",
            "lc": "minimum-swaps-to-make-sequences-increasing"
          },
          {
            "id": "342",
            "n": "Make Array Strictly Increasing",
            "d": "hard",
            "s": "DP",
            "lc": "make-array-strictly-increasing"
          },
          {
            "id": "343",
            "n": "Minimum Number of Removals to Make Mountain Array",
            "d": "hard",
            "s": "DP",
            "lc": "minimum-number-of-removals-to-make-mountain-array"
          },
          {
            "id": "344",
            "n": "Russian Doll Envelopes",
            "d": "hard",
            "s": "DP",
            "lc": "russian-doll-envelopes"
          },
          {
            "id": "345",
            "n": "Best Time to Buy and Sell Stock – 5",
            "d": "med",
            "s": "DP",
            "lc": "best-time-to-buy-and-sell-stock-with-cooldown"
          },
          {
            "id": "346",
            "n": "Coin Change",
            "d": "med",
            "s": "DP",
            "lc": "coin-change"
          },
          {
            "id": "347",
            "n": "Knapsack Problem",
            "d": "med",
            "s": "DP",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1"
          },
          {
            "id": "348",
            "n": "Longest Increasing Subsequence",
            "d": "med",
            "s": "DP",
            "lc": "longest-increasing-subsequence"
          },
          {
            "id": "349",
            "n": "Painting the Fence",
            "d": "med",
            "s": "DP",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/painting-the-fence3727/1"
          },
          {
            "id": "350",
            "n": "Decode Ways",
            "d": "med",
            "s": "DP",
            "lc": "decode-ways"
          }
        ]
      },
      {
        "name": "Section 18: Graphs & Advanced Traversal",
        "day": "Problems 351–378",
        "topics": [
          "BFS/DFS",
          "Topological Sort",
          "Shortest Path",
          "Bipartite"
        ],
        "probs": [
          {
            "id": "351",
            "n": "Word Ladder II",
            "d": "hard",
            "s": "Graphs",
            "lc": "word-ladder-ii"
          },
          {
            "id": "352",
            "n": "Minimum Moves to Reach Target Score",
            "d": "med",
            "s": "Graphs",
            "lc": "minimum-moves-to-reach-target-score"
          },
          {
            "id": "353",
            "n": "Number of Operations to Make Network Connected",
            "d": "med",
            "s": "Graphs",
            "lc": "number-of-operations-to-make-network-connected"
          },
          {
            "id": "354",
            "n": "Find the City With the Smallest Number of Neighbors at a Threshold Distance",
            "d": "med",
            "s": "Graphs",
            "lc": "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance"
          },
          {
            "id": "355",
            "n": "Accounts Merge",
            "d": "med",
            "s": "Graphs",
            "lc": "accounts-merge"
          },
          {
            "id": "356",
            "n": "Minimum Spanning Tree",
            "d": "med",
            "s": "Graphs",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1"
          },
          {
            "id": "357",
            "n": "Course Schedule",
            "d": "med",
            "s": "Graphs",
            "lc": "course-schedule"
          },
          {
            "id": "358",
            "n": "Largest Subarray with Equal Number of 0s and 1s",
            "d": "med",
            "s": "Hashing",
            "lc": "contiguous-array"
          },
          {
            "id": "359",
            "n": "Number of Islands",
            "d": "med",
            "s": "Graphs",
            "lc": "number-of-islands"
          },
          {
            "id": "360",
            "n": "Minimum Height Trees",
            "d": "med",
            "s": "Graphs",
            "lc": "minimum-height-trees"
          },
          {
            "id": "361",
            "n": "Network Delay Time",
            "d": "med",
            "s": "Graphs",
            "lc": "network-delay-time"
          },
          {
            "id": "362",
            "n": "Reorder Routes to Make All Paths Lead to the City Zero",
            "d": "med",
            "s": "Graphs",
            "lc": "reorder-routes-to-make-all-paths-lead-to-the-city-zero"
          },
          {
            "id": "363",
            "n": "Pacific Atlantic Water Flow",
            "d": "med",
            "s": "Graphs",
            "lc": "pacific-atlantic-water-flow"
          },
          {
            "id": "364",
            "n": "Find Eventual Safe States",
            "d": "med",
            "s": "Graphs",
            "lc": "find-eventual-safe-states"
          },
          {
            "id": "365",
            "n": "Keys and Rooms",
            "d": "med",
            "s": "Graphs",
            "lc": "keys-and-rooms"
          },
          {
            "id": "366",
            "n": "Rotting Oranges",
            "d": "med",
            "s": "Graphs",
            "lc": "rotting-oranges"
          },
          {
            "id": "367",
            "n": "Jump Game III",
            "d": "med",
            "s": "Graphs",
            "lc": "jump-game-iii"
          },
          {
            "id": "368",
            "n": "Find the Town Judge",
            "d": "easy",
            "s": "Graphs",
            "lc": "find-the-town-judge"
          },
          {
            "id": "369",
            "n": "Is Graph Bipartite?",
            "d": "med",
            "s": "Graphs",
            "lc": "is-graph-bipartite"
          },
          {
            "id": "370",
            "n": "All Paths From Source to Target",
            "d": "med",
            "s": "Graphs",
            "lc": "all-paths-from-source-to-target"
          },
          {
            "id": "371",
            "n": "Redundant Connection",
            "d": "med",
            "s": "Graphs",
            "lc": "redundant-connection"
          },
          {
            "id": "372",
            "n": "Critical Connections in a Network",
            "d": "hard",
            "s": "Graphs",
            "lc": "critical-connections-in-a-network"
          },
          {
            "id": "373",
            "n": "Word Ladder",
            "d": "hard",
            "s": "Graphs",
            "lc": "word-ladder"
          },
          {
            "id": "374",
            "n": "Alien Dictionary",
            "d": "hard",
            "s": "Graphs",
            "lc": "alien-dictionary"
          },
          {
            "id": "375",
            "n": "Course Schedule II",
            "d": "med",
            "s": "Graphs",
            "lc": "course-schedule-ii"
          },
          {
            "id": "376",
            "n": "Longest Cycle in a Graph",
            "d": "hard",
            "s": "Graphs",
            "lc": "longest-cycle-in-a-graph"
          },
          {
            "id": "377",
            "n": "Minimum Multiplication to Reach End",
            "d": "med",
            "s": "Graphs",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/minimum-multiplications-to-reach-end/1"
          },
          {
            "id": "378",
            "n": "Number of Provinces",
            "d": "med",
            "s": "Graphs",
            "lc": "number-of-provinces"
          }
        ]
      },
      {
        "name": "Section 19: Trees & Advanced Revision",
        "day": "Problems 379–387",
        "topics": [
          "Tree Views",
          "BST Validation",
          "Graph/Tree Revisions"
        ],
        "probs": [
          {
            "id": "379",
            "n": "Maximum Sum BST in Binary Tree",
            "d": "hard",
            "s": "BST",
            "lc": "maximum-sum-bst-in-binary-tree"
          },
          {
            "id": "380",
            "n": "Count Complete Binary Tree Nodes",
            "d": "easy",
            "s": "Binary Tree",
            "lc": "count-complete-tree-nodes"
          },
          {
            "id": "381",
            "n": "Is Binary Tree a Heap?",
            "d": "easy",
            "s": "Heap",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/is-binary-tree-heap/1"
          },
          {
            "id": "382",
            "n": "Left View of a Binary Tree",
            "d": "easy",
            "s": "Binary Tree",
            "lc": "EXT:https://www.geeksforgeeks.org/problems/left-view-of-binary-tree/1"
          },
          {
            "id": "383",
            "n": "Maximum Width of Binary Tree",
            "d": "med",
            "s": "Binary Tree",
            "lc": "maximum-width-of-binary-tree"
          },
          {
            "id": "384",
            "n": "Generate All Subsequences of a String",
            "d": "med",
            "s": "Recursion",
            "lc": "subsets"
          },
          {
            "id": "385",
            "n": "Search in an Array",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "386",
            "n": "Print an Array",
            "d": "easy",
            "s": "Arrays"
          },
          {
            "id": "387",
            "n": "Minimum Jumps to Reach End",
            "d": "med",
            "s": "Greedy / DP",
            "lc": "jump-game-ii"
          }
        ]
      }
    ]
  }
];
