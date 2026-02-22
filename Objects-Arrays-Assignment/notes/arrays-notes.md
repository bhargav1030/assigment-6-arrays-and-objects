# B.1 Arrays in JavaScript

## Definition

An **array** is an ordered collection of values stored in a single variable.  
Arrays allow you to store multiple values together and access them using **index positions**.

In JavaScript, arrays are:

- Ordered (elements keep insertion order)
- Zero-indexed (first element starts at index `0`)
- Dynamic (size can grow or shrink)
- Capable of storing values of any data type

---

## Basic Example

```js
const numbers = [1, 2, 3, 4, 5];

Index →   0   1   2   3   4
Value →   1   2   3   4   5
```
Arrays Can Store Mixed Data Types

JavaScript arrays are flexible and can contain different types of values.

const mixed = [
  1,
  "hello",
  true,
  { name: "John" },
  [1, 2]
];

## This includes:
Number
, String
, Boolean , Object , Nested array
```js
const arr = ["a", "b"];

Internally behaves like:

{
  0: "a",
  1: "b",
  length: 2
}

Because of this:

Arrays have properties

Arrays have methods

Indexes act like object keys
```

## Array Creation Methods
## Array Literal (Most Common Method)
```js
const arr1 = [1, 2, 3];
const fruits = ["apple", "banana", "orange"];
const emptyArray = [];
```

## 2.Using Array Constructor
```js
const arr2 = new Array(1, 2, 3);

Special behavior:

const arr = new Array(5);
console.log(arr); // empty array with length 5

Creates empty slots instead of [5].
```

## 3. Using Array.of()

Creates an array from given arguments.
```js
const arr3 = Array.of(1, 2, 3);
const singleValue = Array.of(5); // [5]

Difference:

Array(5);    // empty slots
Array.of(5); // [5]
```

## 4. Using Array.from()

Creates arrays from iterable or array-like objects.
```js
const arr4 = Array.from("hello");
// ["h", "e", "l", "l", "o"]
From Length Object
const arr5 = Array.from({ length: 4 });
// [undefined, undefined, undefined, undefined]
```
## B.3 Accessing Array Elements in JavaScript

Array elements are accessed using **index positions**.  
Each element in an array has a numeric index starting from 0.

---

## Basic Example

```js
const fruits = ["apple", "banana", "orange"];

console.log(fruits[0]); // "apple"
console.log(fruits[1]); // "banana"
console.log(fruits[fruits.length - 1]); // "orange" (last element)
```

Indexing Works

Index →   0        1         2

Value →  apple   banana   orange

First element → index 0

Second element → index 1

Third element → index 2

## Accessing Elements by Index
```js
console.log(fruits[0]); // apple
console.log(fruits[2]); // orange

If an index does not exist:

console.log(fruits[5]); // undefined

JavaScript returns undefined instead of throwing an error.
```
## Important Notes

Array indexing always starts at 0.

Accessing an invalid index returns undefined.

Bracket notation [] is required to access elements.

Arrays allow reading and updating values using indexes.

## B.4 Array Properties in JavaScript

Arrays have built-in properties that provide information and control over their behavior.  
The most important array property is **`length`**.

---

## length Property

The length property returns the total number of elements present in an array.

```js
const arr = [1, 2, 3, 4, 5]; // array with 5 elements

console.log(arr.length); // 5 → total number of elements

const arr = [1, 2, 3, 4, 5]; // create array

console.log(arr.length); // 5 → array contains 5 elements

arr.length = 3; // truncate array (remove extra elements)
console.log(arr); // [1, 2, 3]

arr.length = 5; // increase array size
console.log(arr); // [1, 2, 3, empty × 2]

console.log(arr[3]); // undefined → empty position
```
Important Notes

length always equals highest index + 1.

Changing length can remove elements permanently.

Increasing length does not add real values, only empty slots.

Arrays automatically update length when elements are added or removed.

## B.5 Array Methods – Complete Reference

Array methods allow you to add, remove, and modify elements easily.  
These methods directly operate on arrays and many of them **modify the original array**.

---

# B.5.1 Adding / Removing Elements

## 1. push() – Add Elements to the End

Adds one or more elements to the end of an array.

```js
const arr = [1, 2, 3];

arr.push(4); // adds element at the end
console.log(arr); // [1, 2, 3, 4]
```
## pop() – Remove Last Element

Removes the last element from an array.
```js
const arr = [1, 2, 3];

const removed = arr.pop();
console.log(removed); // 3
console.log(arr);     // [1, 2]

Returns: removed element.
```
## unshift() – Add Elements to the Beginning

Adds elements at the start of the array.
```js
const arr = [2, 3];

arr.unshift(1);
console.log(arr); // [1, 2, 3]
Adding multiple elements
arr.unshift(-1, 0);
console.log(arr); // [-1, 0, 1, 2, 3]
```

## 4. shift() – Remove First Element
Removes the first element of an array.
```js
const arr = [1, 2, 3];

const removed = arr.shift();
console.log(removed); // 1
console.log(arr);     // [2, 3]
```

## 5. splice() – Add or Remove Elements at Any Position

splice() is a powerful method used to insert, delete, or replace elements anywhere in an array.
```js
Syntax
array.splice(startIndex, deleteCount, item1, item2, ...)

startIndex → position to start

deleteCount → number of elements to remove

items → elements to add (optional)

Remove Elements
const arr = [1, 2, 3, 4, 5];

arr.splice(2, 2); // remove 2 elements starting from index 2
console.log(arr); // [1, 2, 5]
Add Elements
const arr = [1, 2, 5];

arr.splice(2, 0, 3, 4); // add elements without removing
console.log(arr); // [1, 2, 3, 4, 5]
Replace Elements
const arr = [1, 2, 3];

arr.splice(1, 1, 10);
console.log(arr); // [1, 10, 3]
Return Value

splice() returns an array containing removed elements.

const arr = [1, 2, 3, 4];

const removed = arr.splice(1, 2);
console.log(removed); // [2, 3]
```

## B.5.2 Searching Elements in Arrays

JavaScript provides several methods to search for elements inside an array.  
These methods help locate values, check existence, or test conditions.
---
## 1. indexOf() – Returns First Index of Element

Searches for a value and returns its **first occurrence index**.

```js
const arr = [10, 20, 30, 20];

console.log(arr.indexOf(20)); // 1
```
## 2. lastIndexOf() – Returns Last Index of Element

Returns the index of the last occurrence of a value.
```js
const arr = [10, 20, 30, 20];

console.log(arr.lastIndexOf(20)); // 3
```
## 3. includes() – Checks if Array Contains Element

Returns true or false depending on whether the value exists.
```js
const arr = [1, 2, 3, 4];

console.log(arr.includes(3)); // true
console.log(arr.includes(10)); // false
```
## 4. find() – Returns First Matching Element

Returns the first element that satisfies a condition.
```js
const arr = [5, 12, 8, 130, 44];

const result = arr.find(num => num > 10);
console.log(result); // 12
```
## 5. findIndex() – Returns Index of First Matching Element

Works like find() but returns the index instead of the value.
```js
const arr = [5, 12, 8, 130, 44];

const index = arr.findIndex(num => num > 10);
console.log(index); // 1
```
## 6. some() – Checks if At Least One Element Matches

Returns true if any element satisfies the condition.
```js
const arr = [2, 4, 6, 7];

const hasOdd = arr.some(num => num % 2 !== 0);
console.log(hasOdd); // true
```

## 7. every() – Checks if All Elements Match

Returns true only if all elements satisfy the condition.
```js
const arr = [2, 4, 6];

const allEven = arr.every(num => num % 2 === 0);
console.log(allEven); // true
```
 ## B.5.3 Transformation Methods in Arrays

Transformation methods are used to **process array elements** and create new results based on existing data.  
Most of these methods use **callback functions** to operate on each element.

---

## 1. map() – Create New Array with Transformed Elements

map() creates a **new array** by applying a function to every element.

### Syntax
```js
array.map((element, index, array) => {
  // return transformed value
});
```
## Example
```js
const nums = [1, 2, 3, 4];

const doubled = nums.map(num => num * 2);

console.log(doubled); // [2, 4, 6, 8]
```
## 2. filter() – Create Array Based on Condition

filter() returns a new array containing elements that satisfy a condition.
```js
Example
const nums = [1, 2, 3, 4, 5, 6];

const even = nums.filter(num => num % 2 === 0);

console.log(even); // [2, 4, 6]

Elements that return true are included.

Original array remains unchanged.
```

## 3. reduce() – Reduce Array to a Single Value

reduce() processes all elements and returns one final value.
```js
Syntax
array.reduce((accumulator, currentValue) => {
  return updatedValue;
}, initialValue);
Example: Sum of Elements
const nums = [1, 2, 3, 4];

const sum = nums.reduce((acc, curr) => acc + curr, 0);

console.log(sum); // 10

Explanation:

acc → accumulated result

curr → current element

Example: Counting Items
const words = ["apple", "banana", "apple"];

const count = words.reduce((acc, word) => {
  acc[word] = (acc[word] || 0) + 1;
  return acc;
}, {});

console.log(count);
// { apple: 2, banana: 1 }
```
## 4. reduceRight() – Reduce from Right to Left

Works like reduce() but processes elements starting from the end.
```js
Example
const nums = [1, 2, 3];

const result = nums.reduceRight((acc, curr) => acc - curr);

console.log(result); 

Execution order:

3 → 2 → 1
```

## 5. forEach() – Execute Function for Each Element

Runs a function once for each array element.
```js
Example
const nums = [1, 2, 3];

nums.forEach(num => {
  console.log(num * 2);
});

Output:

2
4
6

Important:

Does not return a new array.

Used mainly for side effects (logging, updating UI, etc.).
```
## B.5.4 Sorting and Reversing Arrays

JavaScript provides built-in methods to arrange array elements in order or reverse their sequence.  
Both sort() and reverse() **modify the original array** (they work in place).

---

## 1. sort() – Sorts Array in Place

The sort() method arranges elements of an array and returns the same array.
```js
Sorting Numbers (Ascending Order)

To correctly sort numbers, use a compare function.

const nums = [10, 2, 5, 1];

nums.sort((a, b) => a - b);
console.log(nums); // [1, 2, 5, 10]
How it works
a - b < 0 → a comes before b
a - b > 0 → b comes before a
Sorting Numbers (Descending Order)
const nums = [10, 2, 5, 1];

nums.sort((a, b) => b - a);
console.log(nums); // [10, 5, 2, 1]
Sorting Strings Alphabetically
const fruits = ["banana", "apple", "orange"];

fruits.sort();
console.log(fruits); // ["apple", "banana", "orange"]
Sorting Objects by Property

You can sort arrays of objects using a property value.

const users = [
  { name: "John", age: 30 },
  { name: "Alice", age: 22 },
  { name: "Bob", age: 25 }
];

users.sort((a, b) => a.age - b.age);

console.log(users);

Result (sorted by age ascending):

[
  { name: "Alice", age: 22 },
  { name: "Bob", age: 25 },
  { name: "John", age: 30 }
]
Important Notes About sort()

Modifies the original array.

Returns the same array reference.

Default sorting is string-based.

Always use a compare function for numbers.
```
## 2. reverse() – Reverse Array in Place

The reverse() method reverses the order of elements.
```js
Example
const arr = [1, 2, 3, 4];

arr.reverse();
console.log(arr); // [4, 3, 2, 1]
Using sort() and reverse() Together
const nums = [3, 1, 4, 2];

nums.sort((a, b) => a - b).reverse();

console.log(nums); // [4, 3, 2, 1]
```
## B.5.5 Extraction and Combination Methods

These array methods are used to **extract data**, **combine arrays**, or **convert arrays into other formats**.  
Most of these methods **do not modify the original array** and instead return a new result.

---

## 1. slice() – Extract Portion of Array

slice() returns a shallow copy of a portion of an array without changing the original array.

startIndex → starting position (included)

endIndex → ending position (excluded)
```js
Example
const arr = [1, 2, 3, 4, 5];

const result = arr.slice(1, 4);

console.log(result); // [2, 3, 4]
console.log(arr);    // [1, 2, 3, 4, 5] (unchanged)
Copy Entire Array
const copy = arr.slice();

Creates a shallow copy.

Using Negative Index
const lastTwo = arr.slice(-2);
console.log(lastTwo); // [4, 5]

Negative values count from the end.
```
## 2. concat() – Combine Arrays

concat() merges two or more arrays and returns a new array.
```js
const arr1 = [1, 2];
const arr2 = [3, 4];

const combined = arr1.concat(arr2);

console.log(combined); // [1, 2, 3, 4]

Original arrays remain unchanged.

Combining Multiple Arrays
const result = arr1.concat(arr2, [5, 6]);
console.log(result); // [1, 2, 3, 4, 5, 6]
```
## 3. join() – Convert Array to String

join() converts array elements into a single string.
```js
Syntax
array.join(separator);
Example
const fruits = ["apple", "banana", "orange"];

console.log(fruits.join());     // "apple,banana,orange"
console.log(fruits.join(" "));  // "apple banana orange"
console.log(fruits.join("-"));  // "apple-banana-orange"

Default separator is a comma.
```
## 4. flat() – Flatten Nested Arrays

flat() removes nesting and returns a new flattened array.
```js
Example
const arr = [1, 2, [3, 4], [5, 6]];

const flatArr = arr.flat();

console.log(flatArr); // [1, 2, 3, 4, 5, 6]
Flatten Multiple Levels
const nested = [1, [2, [3, [4]]]];

console.log(nested.flat(2)); 
// [1, 2, 3, [4]]

Parameter indicates depth level.

Fully Flatten
nested.flat(Infinity);
```
## 5. flatMap() – Map Then Flatten (One Level)

flatMap() first applies map() and then flattens the result by one level.
```js
Example
const arr = [1, 2, 3];

const result = arr.flatMap(num => [num, num * 2]);

console.log(result);
// [1, 2, 2, 4, 3, 6]

Equivalent to:

arr.map(x => [x, x * 2]).flat();
```
## B.5.6 String Conversion

## toString() – Converts Array to Comma-Separated String

The toString() method converts an array into a **string representation**.  
All elements are joined together using a **comma (,)** as the separator.

---

## Syntax

```js
array.toString();
Basic Example
const arr = [1, 2, 3, 4];

const result = arr.toString();

console.log(result); // "1,2,3,4"

Returns a string.

Original array remains unchanged.

Example with Strings
const fruits = ["apple", "banana", "orange"];

console.log(fruits.toString());
// "apple,banana,orange"
Example with Mixed Data Types
const mixed = [1, "hello", true];

console.log(mixed.toString());
// "1,hello,true"
```
## B.6 Array Destructuring in JavaScript

Array destructuring is a syntax that allows you to **extract values from an array** and assign them to variables in a clean and readable way.

Instead of accessing elements using indexes repeatedly, destructuring lets you unpack values directly.

---

## Basic Syntax

```js
const [var1, var2, var3] = array;
```
1. Basic Destructuring
const fruits = ["apple", "banana", "orange"];

const [a, b, c] = fruits;

console.log(a); // apple
console.log(b); // banana
console.log(c); // orange

Explanation:

a → fruits[0]
b → fruits[1]
c → fruits[2]
## 2. Skipping Elements

You can skip unwanted elements using commas.
```js
const numbers = [10, 20, 30, 40];

const [first, , third] = numbers;

console.log(first); // 10
console.log(third); // 30

The second element is skipped.
```
## 3. Rest Operator (...)

The rest operator collects remaining elements into a new array.
```js
const nums = [1, 2, 3, 4, 5];

const [first, second, ...rest] = nums;

console.log(first);  // 1
console.log(second); // 2
console.log(rest);   // [3, 4, 5]

Useful when you don't know how many elements remain.
```
## 4. Default Values

Default values are used when an element is missing or undefined.
```js
const arr = [1];

const [a, b = 10] = arr;

console.log(a); // 1
console.log(b); // 10 (default used)

If the value exists, default is ignored.

const arr2 = [1, 5];

const [x, y = 10] = arr2;
console.log(y); // 5
```
## 5. Swapping Variables Using Destructuring
```js
Destructuring allows swapping values without a temporary variable.

let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a); // 20
console.log(b); // 10
```
## Additional Examples
Destructuring Function Return Values
```js
function getCoordinates() {
  return [10, 20];
}

const [x, y] = getCoordinates();

console.log(x, y); // 10 20
```
## Nested Array Destructuring

```js
const data = [1, [2, 3]];

const [a, [b, c]] = data;

console.log(a); // 1
console.log(b); // 2
console.log(c); // 3
Important Notes

Order matters in array destructuring.

Variable names can be anything.

Missing values become undefined unless default values are provided.

Rest operator must be the last variable.
```
## # B.7 Spread Operator with Arrays

The **spread operator (...)** allows an array (or iterable) to be expanded into individual elements.  
It is commonly used for copying, combining, and passing array values in a clean and concise way.

---
## 1. Combining Arrays

You can merge multiple arrays into a new array.
```js
const arr1 = [1, 2];
const arr2 = [3, 4];

const combined = [...arr1, ...arr2];

console.log(combined); // [1, 2, 3, 4]
Combining Multiple Arrays
const a = [1];
const b = [2];
const c = [3];

const result = [...a, ...b, ...c];

console.log(result); // [1, 2, 3]
```
## 2. Copying Arrays

Spread operator creates a shallow copy of an array.
```js
const original = [1, 2, 3];

const copy = [...original];

console.log(copy); // [1, 2, 3]

Changing the copy does not affect the original.

copy.push(4);

console.log(original); // [1, 2, 3]
console.log(copy);     // [1, 2, 3, 4]
```
## 3. Adding Elements

You can add elements at the beginning, middle, or end.
```js
Add at Beginning
const arr = [2, 3];

const newArr = [1, ...arr];

console.log(newArr); // [1, 2, 3]
Add at End
const arr = [1, 2];

const newArr = [...arr, 3];

console.log(newArr); // [1, 2, 3]
Add in Middle
const arr = [1, 4];

const newArr = [1, 2, 3, ...arr.slice(1)];

console.log(newArr); // [1, 2, 3, 4]
```
## 4. Using Spread Operator in Function Arguments

Spread operator allows passing array elements as individual arguments.
```js
function sum(a, b, c) {
  return a + b + c;
}

const nums = [1, 2, 3];

console.log(sum(...nums)); // 6

Equivalent to:

sum(1, 2, 3);
Using with Math Functions
const numbers = [5, 10, 2, 8];

console.log(Math.max(...numbers)); // 10
console.log(Math.min(...numbers)); // 2
Important Notes

Spread operator creates a shallow copy (nested objects are still shared).

It does not modify the original array.

Works with arrays, strings, and other iterable objects.

Spread vs concat()
const result1 = arr1.concat(arr2);
const result2 = [...arr1, ...arr2];
```
## B.8 Multi-dimensional Arrays in JavaScript

A **multi-dimensional array** is an array that contains other arrays as its elements.  
The most common type is a **2D array (array of arrays)**, often used to represent tables, grids, or matrices.

---

## Example: 2D Array (Matrix)

```js
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
```
## Accessing Elements

To access values, use two indexes:
```js
matrix[rowIndex][columnIndex];
Examples
console.log(matrix[0][0]); // 1
console.log(matrix[1][2]); // 6

Explanation:

matrix[0] → [1,2,3]
matrix[0][0] → 1

matrix[1] → [4,5,6]
matrix[1][2] → 6
Iterating Through a Multi-dimensional Array

You typically use nested loops.

for (let i = 0; i < matrix.length; i++) {        // rows
  for (let j = 0; j < matrix[i].length; j++) {  // columns
    console.log(matrix[i][j]);
  }
}
How It Works

Outer loop (i) → moves through rows

Inner loop (j) → moves through columns

Output
1
2
3
4
5
6
7
8
9
Accessing Entire Rows
console.log(matrix[0]); // [1, 2, 3]
console.log(matrix[1]); // [4, 5, 6]
Accessing Entire Columns
```
## Using a loop:
```js
for (let i = 0; i < matrix.length; i++) {
  console.log(matrix[i][1]); // second column
}

Output:

2
5
8
Using for...of Loop (Cleaner Iteration)
for (const row of matrix) {
  for (const value of row) {
    console.log(value);
  }
}
Modifying Values
matrix[1][1] = 50;

console.log(matrix);
// [
//   [1, 2, 3],
//   [4, 50, 6],
//   [7, 8, 9]
// ]
```
## Common Use Cases

Game boards (tic-tac-toe, chess)

Mathematical matrices

Tables or grids

Image pixel data

Important Notes

Multi-dimensional arrays are simply arrays containing other arrays.

Each inner array can have different lengths (not required to be equal).

Access always follows array[row][column].

# B.9 Array Method Chaining

**Method chaining** means calling multiple array methods one after another in a single statement.  
Since many array methods return a **new array**, their results can be directly passed to the next method.

This leads to cleaner, more readable, and functional-style code.

---

## Basic Idea

Instead of writing:

```js
const nums = [1, 2, 3, 4, 5];

const filtered = nums.filter(n => n > 2);
const mapped = filtered.map(n => n * 2);

console.log(mapped);

You can chain methods:

const result = nums
  .filter(n => n > 2)
  .map(n => n * 2);

console.log(result);
```
## Important Rule

Each step passes its output to the next method.

Original Array
      ↓
filter()
      ↓
map()
      ↓
reduce()
      ↓
Final Result
Combining filter(), map(), and reduce()
Example: Sum of doubled even numbers
const numbers = [1, 2, 3, 4, 5, 6];
```js
const result = numbers
  .filter(num => num % 2 === 0) // keep even numbers → [2,4,6]
  .map(num => num * 2)          // double values → [4,8,12]
  .reduce((sum, num) => sum + num, 0); // sum → 24

console.log(result); // 24
Step-by-Step Flow
Original → [1,2,3,4,5,6]
filter   → [2,4,6]
map      → [4,8,12]
reduce   → 24
Order Matters

Changing order changes results.

Correct Order
numbers
  .filter(n => n > 2)
  .map(n => n * 2);
Different Result (Wrong Flow Example)
numbers
  .map(n => n * 2)
  .filter(n => n > 2);

Because transformation happens before filtering.

Example with Objects
const users = [
  { name: "A", age: 17 },
  { name: "B", age: 22 },
  { name: "C", age: 30 }
];

const result = users
  .filter(user => user.age >= 18)
  .map(user => user.name);

console.log(result); // ["B", "C"]
Using reduce() at the End

reduce() usually appears last because it returns a single value, not an array.

const total = numbers
  .filter(n => n > 2)
  .map(n => n * 3)
  .reduce((acc, n) => acc + n, 0);

After reduce(), chaining normally stops.

Key Characteristics

filter() → selects elements

map() → transforms elements

reduce() → produces one final value

Intermediate methods return new arrays

Original array remains unchanged

Methods That Return New Arrays

These support chaining:

map()

filter()

slice()

concat()

flat()

Methods That Break Chains

These do not return arrays:

reduce() (returns single value)

forEach() (returns undefined)

Example:

numbers.forEach(n => console.log(n)).map(n => n * 2);
// Error: cannot chain after forEach
```
## B.10 Array Performance Considerations

When working with arrays, understanding **time complexity** helps you write more efficient code.  
Time complexity describes how execution time grows as the number of elements (`n`) increases.

---

## Time Complexity Table

| Method | Time Complexity | Reason |
|--------|-----------------|--------|
| push() | O(1) | Adds element at the end (no shifting required) |
| pop() | O(1) | Removes last element directly |
| shift() | O(n) | All elements must move left after removal |
| unshift() | O(n) | All elements shift right to make space |
| splice() | O(n) | Elements may need shifting |
| indexOf() | O(n) | Linear search through array |
| includes() | O(n) | Checks elements one by one |
| find() | O(n) | Iterates until match is found |
| map() | O(n) | Visits every element once |
| filter() | O(n) | Checks each element |
| reduce() | O(n) | Processes all elements sequentially |
| sort() | O(n log n) | Uses comparison-based sorting algorithm |

---

## Understanding Why Complexities Differ

### O(1) — Constant Time

Operations happen instantly regardless of array size.

```js
arr.push(10);
arr.pop();

O(n) — Linear Time

Operation must visit or shift elements.
```
```js
Example:

arr.shift();

Why?

Before → [A, B, C, D]
After  → [B, C, D]

Every element moves one position.

O(n log n) — Sorting Complexity

Sorting compares elements multiple times.

arr.sort((a, b) => a - b);

Most JavaScript engines use optimized sorting algorithms (like Timsort or QuickSort variants).

Performance Tips
Prefer push() and pop() Over shift() and unshift()
// Faster
arr.push(value);

// Slower
arr.unshift(value);

Because beginning operations require re-indexing.

Avoid Repeated Searching in Large Arrays

Bad practice:

for (let item of arr) {
  if (arr.includes(item)) {
    // repeated O(n) search
  }
}

This may become O(n²).
```
```js
Use map() / filter() Carefully on Large Data

Each creates a new array:

const result = arr
  .filter(x => x > 10)
  .map(x => x * 2);

Two full iterations occur.

Combine Operations Using reduce() (When Needed)
const result = arr.reduce((acc, x) => {
  if (x > 10) acc.push(x * 2);
  return acc;
}, []);

Single iteration instead of multiple passes.

Memory Consideration

Methods like:

map()

filter()

slice()

concat()

create new arrays, increasing memory usage temporarily.

Mutating methods like:

push()

pop()

splice()

modify existing arrays without creating copies.

Big-O Summary
O(1)      → Instant operation
O(n)      → Scales linearly with size
O(n log n)→ Efficient sorting complexity
Key Takeaways
```
End operations (push, pop) are fastest.

Beginning operations (shift, unshift) are slower.

Most iteration methods are O(n).

Sorting is more expensive than simple iteration.

Understanding complexity helps optimize large-scale applications.