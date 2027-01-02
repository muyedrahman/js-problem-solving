// 1. Count Vowels
// Output: 3
function countVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;

  for (const char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("Programming"));

// 2. Remove Duplicate Numbers
// Method 1 (Set)
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
//  Method 2 (Loop)
function removeDuplicates(arr) {
  const result = [];

  for (const num of arr) {
    if (!result.includes(num)) {
      result.push(num);
    }
  }

  return result;
}

// 3. Find Second Largest Number

function secondLargest(arr) {
  const unique = [...new Set(arr)].sort((a, b) => b - a);
  return unique[1];
}

console.log(secondLargest([10, 5, 8, 20, 15]));

// 4. Check Palindrome
function isPalindrome(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

console.log(isPalindrome("madam"));

// 5. Reverse String
function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("JavaScript"));

// 6. Sum of Array
function sumArray(arr) {
  let sum = 0;

  for (const num of arr) {
    sum += num;
  }

  return sum;
}

console.log(sumArray([10, 20, 30, 40]));

// 7. Find Maximum Number

function findMax(arr) {
  return Math.max(...arr);
}

console.log(findMax([5, 12, 8, 25, 10]));

// 8. Find Minimum Number
function findMin(arr) {
  return Math.min(...arr);
}

console.log(findMin([5, 12, 8, 25, 10]));

// 9. Count Even Numbers
function countEven(arr) {
  let count = 0;

  for (const num of arr) {
    if (num % 2 === 0) {
      count++;
    }
  }

  return count;
}

console.log(countEven([1, 2, 3, 4, 5, 6]));

// 10. Check Prime Number
function isPrime(num) {
  if (num < 2) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

console.log(isPrime(17));

// 11. Find Factorial
function factorial(num) {
  let result = 1;

  for (let i = 2; i <= num; i++) {
    result *= i;
  }

  return result;
}

console.log(factorial(5));

// 12. Find Largest Word
function longestWord(sentence) {
  const words = sentence.split(" ");
  let longest = "";

  for (const word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  return longest;
}

console.log(longestWord("I love JavaScript programming"));

// 13. Count Positive Numbers

function countPositive(arr) {
  let count = 0;

  for (const num of arr) {
    if (num > 0) {
      count++;
    }
  }

  return count;
}

console.log(countPositive([-2, 5, 8, -1, 0, 10]));

// 14. Count Negative Numbers

function countNegative(arr) {
  let count = 0;

  for (const num of arr) {
    if (num < 0) {
      count++;
    }
  }

  return count;
}

console.log(countNegative([-2, 5, 8, -1, 0, -10]));

// 15. Find Average of Array

function findAverage(arr) {
  let sum = 0;

  for (const num of arr) {
    sum += num;
  }

  return sum / arr.length;
}

console.log(findAverage([10, 20, 30, 40]));

// 16. Check Palindrome

function isPalindrome(str) {
  const reversed = str.split("").reverse().join("");

  return str === reversed;
}

console.log(isPalindrome("madam"));

// 17. Reverse a String

function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("JavaScript"));

// 18. Count Words in a Sentence

function countWords(sentence) {
  return sentence.trim().split(" ").length;
}

console.log(countWords("I love JavaScript"));

// 19. Find the Longest Word

function findLongestWord(sentence) {
  const words = sentence.split(" ");
  let longestWord = "";

  for (const word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  return longestWord;
}

console.log(findLongestWord("I love JavaScript programming"));

// 20. Count Character Frequency

function countCharacter(str, char) {
  let count = 0;

  for (const currentChar of str) {
    if (currentChar === char) {
      count++;
    }
  }

  return count;
}

console.log(countCharacter("javascript", "a"));

// 20. Count Character Frequency

function countCharacter(str, char) {
  let count = 0;

  for (const currentChar of str) {
    if (currentChar === char) {
      count++;
    }
  }

  return count;
}

console.log(countCharacter("javascript", "a"));

// 21. Find Missing Number

function findMissingNumber(arr) {
  const n = arr.length + 1;
  const expectedSum = (n * (n + 1)) / 2;

  let actualSum = 0;

  for (const num of arr) {
    actualSum += num;
  }

  return expectedSum - actualSum;
}

console.log(findMissingNumber([1, 2, 3, 5]));

const x = 10;

if (x > 20) {
  console.log("A");
} else if (x > 5) {
  console.log("B");
} else {
  console.log("C");
}

function reverseString(str) {
  return str.split('').reverse().join('');
}

console.log(reverseString("javascript")); // আউটপুট: tpircsavaj

function factorial(num) {
  if (num === 0 || num === 1) return 1;
  let result = 1;
  for (let i = 2; i <= num; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(5)); 

// 30. Convert String to Uppercase

function toUpper(str) {
  return str.toUpperCase();
}

console.log(toUpper("javascript"));

// 31. Convert String to Lowercase

function toLower(str) {
  return str.toLowerCase();
}

console.log(toLower("JAVASCRIPT"));

// 32. Positive, Negative or Zero

function checkNumber(num) {
  if (num > 0) return "Positive";
  if (num < 0) return "Negative";
  return "Zero";
}

console.log(checkNumber(-15));

// 33. Fibonacci Series

function fibonacci(n) {
  const result = [0, 1];

  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }

  return result.slice(0, n);
}

console.log(fibonacci(8));

// 34. FizzBuzz

function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

fizzBuzz(15);

// 35. Find Second Smallest Number

function secondSmallest(arr) {
  const unique = [...new Set(arr)].sort((a, b) => a - b);

  return unique[1];
}

console.log(secondSmallest([10, 5, 8, 2, 15, 2]));

// 36. Count Duplicate Numbers

function countDuplicates(arr) {
  const frequency = {};

  for (const num of arr) {
    frequency[num] = (frequency[num] || 0) + 1;
  }

  let count = 0;

  for (const key in frequency) {
    if (frequency[key] > 1) {
      count++;
    }
  }

  return count;
}

console.log(countDuplicates([1, 2, 2, 3, 4, 4, 5, 5]));


// 37. Find Unique Characters

function findUniqueCharacters(str) {
  const result = [];

  for (const char of str) {
    if (!result.includes(char)) {
      result.push(char);
    }
  }

  return result.join("");
}

console.log(findUniqueCharacters("programming"));

// 43. Count Occurrences

function countOccurrences(arr, target) {
  let count = 0;

  for (const num of arr) {
    if (num === target) {
      count++;
    }
  }

  return count;
}

console.log(countOccurrences([1, 2, 2, 3, 2, 4], 2));

// 44. Find Duplicate Numbers

function findDuplicateNumbers(arr) {
  const duplicates = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
        duplicates.push(arr[i]);
      }
    }
  }

  return duplicates;
}

console.log(findDuplicateNumbers([1, 2, 3, 2, 4, 3, 5]));

// 45. Find Common Elements

function findCommonElements(arr1, arr2) {
  const common = [];

  for (const num of arr1) {
    if (arr2.includes(num) && !common.includes(num)) {
      common.push(num);
    }
  }

  return common;
}

console.log(
  findCommonElements([1, 2, 3, 4], [3, 4, 5, 6])
);

// 46. Find Sum of Even Numbers

function sumEvenNumbers(arr) {
  let sum = 0;

  for (const num of arr) {
    if (num % 2 === 0) {
      sum += num;
    }
  }

  return sum;
}

console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6]));

// 47. Find Sum of Odd Numbers

function sumOddNumbers(arr) {
  let sum = 0;

  for (const num of arr) {
    if (num % 2 !== 0) {
      sum += num;
    }
  }

  return sum;
}

console.log(sumOddNumbers([1, 2, 3, 4, 5, 6]));

// 48. First Non-Repeating Character

function firstNonRepeatingChar(str) {
  for (const char of str) {
    let count = 0;

    for (const item of str) {
      if (char === item) {
        count++;
      }
    }

    if (count === 1) {
      return char;
    }
  }

  return null;
}

console.log(firstNonRepeatingChar("aabbcdd"));

// 49. Find Missing Number

function findMissingNumber(arr, n) {
  let expectedSum = 0;
  let actualSum = 0;

  for (let i = 1; i <= n; i++) {
    expectedSum += i;
  }

  for (const num of arr) {
    actualSum += num;
  }

  return expectedSum - actualSum;
}

console.log(findMissingNumber([1, 2, 3, 5], 5));

// 50. Move Zeros to the End

function moveZerosToEnd(arr) {
  const result = [];
  let zeroCount = 0;

  for (const num of arr) {
    if (num === 0) {
      zeroCount++;
    } else {
      result.push(num);
    }
  }

  for (let i = 0; i < zeroCount; i++) {
    result.push(0);
  }

  return result;
}

console.log(moveZerosToEnd([0, 1, 0, 3, 12]));

// 51. Largest Difference

function findLargestDifference(arr) {
  let largest = arr[0];
  let smallest = arr[0];

  for (const num of arr) {
    if (num > largest) {
      largest = num;
    }

    if (num < smallest) {
      smallest = num;
    }
  }

  return largest - smallest;
}

console.log(findLargestDifference([10, 3, 25, 7, 15]));

// 52. Check if Array is Sorted

function isSorted(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      return false;
    }
  }

  return true;
}

console.log(isSorted([1, 2, 3, 4, 5]));
console.log(isSorted([1, 3, 2, 4, 5]));

// 53. Second Largest Unique Number

function findSecondLargest(arr) {
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (const num of arr) {
    if (num > largest) {
      secondLargest = largest;
      largest = num;
    } else if (num > secondLargest && num !== largest) {
      secondLargest = num;
    }
  }

  return secondLargest === -Infinity ? null : secondLargest;
}

console.log(findSecondLargest([10, 20, 5, 20, 15]));

// 54. Rotate Array to the Right

function rotateArray(arr, k) {
  if (arr.length === 0) return [];

  k = k % arr.length;

  return [
    ...arr.slice(-k),
    ...arr.slice(0, arr.length - k)
  ];
}

console.log(rotateArray([1, 2, 3, 4, 5], 2));

// 55. Find Two Numbers with Target Sum

function findPair(arr, target) {
  const seen = new Set();

  for (const num of arr) {
    const complement = target - num;

    if (seen.has(complement)) {
      return [complement, num];
    }

    seen.add(num);
  }

  return [];
}

console.log(findPair([2, 7, 11, 15], 9));

// 56. Longest Consecutive Sequence

function longestConsecutive(arr) {
  const numbers = new Set(arr);
  let longest = 0;

  for (const num of numbers) {
    if (!numbers.has(num - 1)) {
      let current = num;
      let count = 1;

      while (numbers.has(current + 1)) {
        current++;
        count++;
      }

      longest = Math.max(longest, count);
    }
  }

  return longest;
}

console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));

// 57. Check Balanced Parentheses

function isBalanced(str) {
  const stack = [];

  for (const char of str) {
    if (char === "(") {
      stack.push(char);
    } else if (char === ")") {
      if (stack.length === 0) {
        return false;
      }

      stack.pop();
    }
  }

  return stack.length === 0;
}

console.log(isBalanced("(())"));
console.log(isBalanced("(()"));
console.log(isBalanced("())"));


// 58. Two Sum

function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const current = nums[i];
    const complement = target - current;

    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    map.set(current, i);
  }

  return [];
}

console.log(twoSum([2, 7, 11, 15], 9));
// Output: [0, 1]

function containsDuplicate(nums) {
  const numbers = new Set();

  for (const num of nums) {
    if (numbers.has(num)) {
      return true;
    }

    numbers.add(num);
  }

  return false;
}

console.log(containsDuplicate([1, 2, 3, 1]));
console.log(containsDuplicate([1, 2, 3, 4]));

// 62. Reverse String

function reverseString(str) {
  const chars = str.split("");

  let left = 0;
  let right = chars.length - 1;

  while (left < right) {
    const temp = chars[left];

    chars[left] = chars[right];
    chars[right] = temp;

    left++;
    right--;
  }

  return chars.join("");
}

console.log(reverseString("hello"));

// 63. First Unique Character

function firstUniqueChar(str) {
  const count = {};

  for (const char of str) {
    count[char] = (count[char] || 0) + 1;
  }

  for (let i = 0; i < str.length; i++) {
    if (count[str[i]] === 1) {
      return i;
    }
  }

  return -1;
}

console.log(firstUniqueChar("leetcode"));
console.log(firstUniqueChar("aabb"));


// 64. Valid Palindrome

function isPalindrome(str) {
  const cleaned = str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  let left = 0;
  let right = cleaned.length - 1;

  while (left < right) {
    if (cleaned[left] !== cleaned[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

console.log(
  isPalindrome("A man, a plan, a canal: Panama")
);

console.log(isPalindrome("hello"));

git add .
git commit -m "Add two sum, valid anagram and move zeroes solutions"
git push
//  65. Maximum Subarray

function maxSubArray(nums) {
  let currentSum = nums[0];
  let maxSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(
      nums[i],
      currentSum + nums[i]
    );

    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}

console.log(
  maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])
);