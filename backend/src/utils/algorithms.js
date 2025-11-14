/**
 * Sorting and Searching Algorithms Utility
 * Implements efficient algorithms for data manipulation
 */

/**
 * Quick Sort Algorithm - Time Complexity: O(n log n)
 * Used for sorting students by grades
 * @param {Array} students - Array of student objects with grades
 * @param {String} field - Field to sort by ('grade', 'name', 'average_grade')
 * @param {String} order - 'asc' or 'desc'
 */
function quickSort(students, field, order = 'desc') {
  if (students.length <= 1) return students;

  const pivot = students[Math.floor(students.length / 2)];
  const left = [];
  const middle = [];
  const right = [];

  students.forEach(student => {
    const value = typeof pivot[field] === 'string' 
      ? student[field].toLowerCase() 
      : student[field];
    const pivotValue = typeof pivot[field] === 'string' 
      ? pivot[field].toLowerCase() 
      : pivot[field];

    if (value < pivotValue) left.push(student);
    else if (value > pivotValue) right.push(student);
    else middle.push(student);
  });

  const sorted = [...quickSort(left, field, order), ...middle, ...quickSort(right, field, order)];
  return order === 'asc' ? sorted : sorted.reverse();
}

/**
 * Binary Search Algorithm - Time Complexity: O(log n)
 * Used for searching in sorted arrays
 * @param {Array} sortedArray - Sorted array of elements
 * @param {*} target - Value to search for
 * @param {String} field - Field to search in
 */
function binarySearch(sortedArray, target, field = null) {
  let left = 0;
  let right = sortedArray.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const midValue = field ? sortedArray[mid][field] : sortedArray[mid];

    if (midValue === target) {
      return { found: true, index: mid, element: sortedArray[mid] };
    } else if (midValue < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return { found: false, index: -1, element: null };
}

/**
 * Linear Search with Filter - Time Complexity: O(n)
 * Used for flexible searching with multiple criteria
 * @param {Array} array - Array to search
 * @param {Function} predicate - Filter function
 */
function linearSearch(array, predicate) {
  const results = [];
  for (let i = 0; i < array.length; i++) {
    if (predicate(array[i], i, array)) {
      results.push(array[i]);
    }
  }
  return results;
}

/**
 * Merge Sort Algorithm - Time Complexity: O(n log n)
 * Stable sort, useful for maintaining order of equal elements
 * @param {Array} array - Array to sort
 * @param {String} field - Field to sort by
 * @param {String} order - 'asc' or 'desc'
 */
function mergeSort(array, field, order = 'asc') {
  if (array.length <= 1) return array;

  const mid = Math.floor(array.length / 2);
  const left = mergeSort(array.slice(0, mid), field, order);
  const right = mergeSort(array.slice(mid), field, order);

  return merge(left, right, field, order);
}

function merge(left, right, field, order) {
  const result = [];
  let i = 0, j = 0;

  while (i < left.length && j < right.length) {
    const leftValue = typeof left[i][field] === 'string' 
      ? left[i][field].toLowerCase() 
      : left[i][field];
    const rightValue = typeof right[j][field] === 'string' 
      ? right[j][field].toLowerCase() 
      : right[j][field];

    const comparison = leftValue <= rightValue ? -1 : 1;
    const shouldTakeLeft = order === 'asc' ? comparison <= 0 : comparison > 0;

    if (shouldTakeLeft) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }

  return [...result, ...left.slice(i), ...right.slice(j)];
}

/**
 * Filter students by multiple criteria
 * @param {Array} students - Array of students
 * @param {Object} criteria - Filter criteria { minGrade, maxGrade, subject, name }
 */
function filterStudents(students, criteria) {
  return students.filter(student => {
    if (criteria.minGrade && student.average_grade < criteria.minGrade) return false;
    if (criteria.maxGrade && student.average_grade > criteria.maxGrade) return false;
    if (criteria.name && !student.name.toLowerCase().includes(criteria.name.toLowerCase())) return false;
    if (criteria.subject && !student.subjects.includes(criteria.subject)) return false;
    return true;
  });
}

/**
 * Calculate statistics for array of numbers
 * @param {Array} numbers - Array of grades/numbers
 */
function calculateStatistics(numbers) {
  if (numbers.length === 0) return null;

  const sum = numbers.reduce((a, b) => a + b, 0);
  const mean = sum / numbers.length;
  const sorted = [...numbers].sort((a, b) => a - b);
  const median = sorted.length % 2 === 0
    ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
    : sorted[Math.floor(sorted.length / 2)];

  const variance = numbers.reduce((sum, num) => sum + Math.pow(num - mean, 2), 0) / numbers.length;
  const stdDev = Math.sqrt(variance);

  return {
    min: Math.min(...numbers),
    max: Math.max(...numbers),
    mean: parseFloat(mean.toFixed(2)),
    median: parseFloat(median.toFixed(2)),
    stdDev: parseFloat(stdDev.toFixed(2)),
    count: numbers.length,
    sum: parseFloat(sum.toFixed(2))
  };
}

/**
 * Hash Map for fast lookups
 */
class HashMap {
  constructor() {
    this.data = {};
  }

  set(key, value) {
    this.data[key] = value;
  }

  get(key) {
    return this.data[key];
  }

  has(key) {
    return key in this.data;
  }

  delete(key) {
    delete this.data[key];
  }

  keys() {
    return Object.keys(this.data);
  }

  values() {
    return Object.values(this.data);
  }

  entries() {
    return Object.entries(this.data);
  }

  size() {
    return Object.keys(this.data).length;
  }

  clear() {
    this.data = {};
  }
}

module.exports = {
  quickSort,
  binarySearch,
  linearSearch,
  mergeSort,
  filterStudents,
  calculateStatistics,
  HashMap
};
