*********D.2 Array Interview Questions (60 Questions)********
###Basic Level (1-20)###

1.What is an array in JavaScript?
An array is a special type of object that stores ordered collections of values (any data type) using numeric indices starting from 0. Arrays maintain insertion order, are dynamic in size, and provide built-in methods for manipulation—unlike objects with string keys.

Real Interview Example: Shopping cart items:

javascript
const cart = [
    { id: 1, name: 'iPhone', price: 999 },
    { id: 2, name: 'Laptop', price: 1299 },
    { id: 3, name: 'Mouse', price: 25 }
];

console.log(cart[0]);  // First item (index 0)
console.log(cart.length);  // 3 items
Interview Tip: Arrays are objects (Array.isArray(cart) === true), but typeof [] === 'object'.
----------------------------------------------------------------------------------------------------------------------

2.How do you create an array?

Three ways: array literal [] (preferred), new Array() constructor, Array.of() (handles single numbers correctly). Literal is fastest and most readable.

Real Interview Example: User list initialization:

javascript
// 1. Array literal (recommended)
const users = ['Ajay', 'Priya', 'Ravi'];

// 2. Constructor with elements
const scores = new Array(95, 87, 92);

// 3. Empty array with length (sparse)
const slots = new Array(5);  // [undefined × 5]

// 4. Array.of handles edge cases
const mixed = Array.of(1, 'one', true);  // [1, 'one', true]
const wrong = new Array(1);              // [1] vs Array.of(1) = [1]
Edge Cases:

javascript
new Array(3);        // [empty × 3] - sparse array
Array(3);            // Same as above
[1, 2, 3];           // Dense array
Array.of(3);         // [3] - single element
----------------------------------------------------------------------------------------------------------------------

3.How do you access array elements?

Bracket notation array[index] (0-based). Negative indices don't wrap (return undefined). Use at() method (ES2022+) for negative indexing.

Real Interview Example: E-commerce order processing:

javascript
const orders = ['pending', 'shipped', 'delivered', 'cancelled'];

console.log(orders[1]);        // 'shipped'
console.log(orders[10]);       // undefined (out of bounds)

// ES2022+ negative indexing
console.log(orders.at(-1));    // 'cancelled' (last)
console.log(orders.at(-2));    // 'delivered'

// Safe access patterns
const status = orders[2] ?? 'unknown';  // 'delivered'
Interview Tip: No orders.length access—orders[orders.length] is undefined.
----------------------------------------------------------------------------------------------------------------------

4.What is the length property of an array?

length returns number of elements (highest index + 1). Writable—setting truncates/extends array with undefined. Updates automatically on mutations.

Real Interview Example: Dynamic form fields:

javascript
const formData = ['name', 'email'];
console.log(formData.length);  // 2

formData.push('phone');
console.log(formData.length);  // 3

// Truncate
formData.length = 1;
console.log(formData);  // ['name']

// Extend with undefined
formData.length = 5;
console.log(formData);  // ['name', undefined, undefined, undefined, undefined]
Pro Tip: Sparse arrays:

javascript
const sparse = [];
sparse[100] = 'last';
console.log(sparse.length);  // 101 (highest index + 1)
console.log(sparse[50]);     // undefined
----------------------------------------------------------------------------------------------------------------------

5.What is the difference between push() and unshift()?

push() adds to end (faster), returns new length. unshift() adds to beginning (slower, shifts indices), returns new length.

Method	                    Position	            Speed	                Returns         	    Use Case
push(...items)	               End	                O(1)	              newLength	        Stack, queue
unshift(...items)	           Start	            O(n)	              newLength	        Priority queue
Real Interview Example: Chat message history:

javascript
const messages = ['Hello', 'How are you?'];

// Add to end (newest messages)
messages.push('Good thanks!');
console.log(messages);  // ['Hello', 'How are you?', 'Good thanks!']

// Add to start (newest first)
messages.unshift('New message first!');
console.log(messages);  // ['New message first!', 'Hello', ...]
console.log(messages.length);  // 4 (both return length)
Performance Demo:

javascript
const arr = new Array(1000000).fill('x');

// push - fast
console.time('push');
for (let i = 0; i < 1000; i++) arr.push('end');
console.timeEnd('push');  // ~0.5ms

// unshift - slow  
console.time('unshift');
const slowArr = new Array(1000000).fill('x');
for (let i = 0; i < 1000; i++) slowArr.unshift('start');
console.timeEnd('unshift');  // ~50ms (100x slower!)
Interview Alternatives:

javascript
// Efficient prepend: reverse + push + reverse
arr.reverse().push(newItem).reverse();

// Or use deque libraries for heavy unshift operations
Pro Pattern: Use push() 99% of time. Reserve unshift() for priority queues or small arrays.
----------------------------------------------------------------------------------------------------------------------

6.What is the difference between pop() and shift()?

pop() removes from end (O(1) fast), shift() removes from start (O(n) slow due to re-indexing). Both return removed element, reduce length by 1.

Real Interview Example: Queue vs Stack processing:

javascript
const tasks = ['task1', 'task2', 'task3', 'task4'];

// Stack - LIFO (pop from end)
const lastTask = tasks.pop();      // 'task4'
console.log(tasks);                // ['task1', 'task2', 'task3']

// Queue - FIFO (shift from start)  
const firstTask = tasks.shift();   // 'task1'
console.log(tasks);                // ['task2', 'task3']
Performance:

javascript
const large = new Array(1000000).fill('x');
console.time('pop');
for (let i = 0; i < 1000; i++) large.pop();
console.timeEnd('pop');  // ~1ms

console.time('shift');
const copy = new Array(1000000).fill('x');
for (let i = 0; i < 1000; i++) copy.shift();
console.timeEnd('shift');  // ~500ms (500x slower!)
----------------------------------------------------------------------------------------------------------------------

7.What does splice() do?

splice(start, deleteCount, ...items) mutates array: removes deleteCount elements at start, inserts items. Returns removed elements array.

Real Interview Example: Shopping cart item management:

javascript
const cart = ['iPhone', 'Laptop', 'Mouse', 'Keyboard'];

// Remove 1 item at index 1, add replacement
const removed = cart.splice(1, 1, 'MacBook');
console.log(removed);     // ['Laptop']
console.log(cart);        // ['iPhone', 'MacBook', 'Mouse', 'Keyboard']

// Delete multiple
cart.splice(1, 2);        // Removes 'MacBook', 'Mouse'
console.log(cart);        // ['iPhone', 'Keyboard']

// Replace range
cart.splice(1, 1, 'Tablet', 'Charger');
console.log(cart);        // ['iPhone', 'Tablet', 'Charger']
----------------------------------------------------------------------------------------------------------------------

8.What is the difference between slice() and splice()?

slice() returns copy (non-mutating), splice() mutates original. slice(begin, end) extracts portion.

Method	                        Mutates Original	        Returns	            Use Case
slice(start, end)	                 No	            Copy of portion	        Extract without modify
splice(start, count, ...items)	     Yes	            Removed elements	    Replace/delete/insert
Real Interview Example:

javascript
const fruits = ['apple', 'banana', 'orange', 'grape'];

// slice - safe copy
const someFruits = fruits.slice(1, 3);  // ['banana', 'orange']
console.log(fruits);                    // Unchanged

// splice - modifies original
const removed = fruits.splice(1, 2);    // ['banana', 'orange']
console.log(fruits);                    // ['apple', 'grape']
console.log(removed);                   // ['banana', 'orange']

----------------------------------------------------------------------------------------------------------------------

9.What does concat() do?

concat(...arrays) merges arrays without mutating original, returns new array. Flattens one level by default.

Real Interview Example: User lists merging:

javascript
const admins = ['Ajay', 'Priya'];
const users = ['Ravi', 'Sneha'];
const guests = [['Guest1'], ['Guest2']];

// Basic concat
const allUsers = admins.concat(users);
console.log(allUsers);  // ['Ajay', 'Priya', 'Ravi', 'Sneha']

// Multiple arrays
const everyone = admins.concat(users, guests);
console.log(everyone);  // ['Ajay', 'Priya', 'Ravi', 'Sneha', ['Guest1'], ['Guest2']]

// Modern spread alternative (flatter)
const modern = [...admins, ...users];  // Same as concat
Interview Tip: Use spread (...) over concat() in modern code—same result, cleaner syntax.
----------------------------------------------------------------------------------------------------------------------

10.What does join() do?

join(separator) converts array elements to strings, joins with separator, returns single string. Default separator: ','.

Real Interview Example: CSV export and URL params:

javascript
const products = ['iPhone', 'Laptop', 'Mouse'];
const scores = [95, 87, 92];

// CSV export
const csv = products.join(', ');    
console.log(csv);  // 'iPhone, Laptop, Mouse'

// No separator
const noSep = scores.join('');
console.log(noSep);  // '958792'

// Custom separator
const urlParams = ['id=123', 'name=Ajay', 'role=dev'].join('&');
console.log(urlParams);  // 'id=123&name=Ajay&role=dev'
Edge Cases:

javascript
// Handles non-strings
console.log([1, true, null].join('|'));  // '1|true|'

// Empty array
console.log([].join('hi'));  // ''

// Objects call toString()
console.log([{x:1}].join(','));  // '[object Object]'
Interview Pro Pattern:

javascript
// Path joining
const parts = ['users', '123', 'profile'].join('/');
console.log(parts);  // 'users/123/profile'

// MongoDB $in queries
const ids = [1,2,3].join(',');  // '1,2,3'
Performance Note: join('') faster than reduce() for string concatenation in most engines.
----------------------------------------------------------------------------------------------------------------------

11.What is indexOf()?

indexOf(searchElement, fromIndex) returns first index where searchElement is found, or -1 if not found. Uses strict equality (===). Optional fromIndex specifies search start (default 0).

Real Interview Example: Product ID lookup:

javascript
const products = ['iPhone', 'Laptop', 'iPhone 15', 'MacBook'];
const index = products.indexOf('iPhone');  // 0 (first occurrence)
const later = products.indexOf('iPhone', 1);  // 2 (skip first)

console.log(products[-1]);  // undefined (no wrap-around)
console.log(products.indexOf('Tablet'));  // -1 (not found)

----------------------------------------------------------------------------------------------------------------------

12.What is includes()?

includes(searchElement, fromIndex) returns boolean—true if element exists, false otherwise. ES2016+, uses strict equality. fromIndex defaults to 0.

Real Interview Example: Permission check:

javascript
const userRoles = ['admin', 'editor', 'viewer'];
console.log(userRoles.includes('admin'));    // true
console.log(userRoles.includes('guest'));    // false
console.log(userRoles.includes('editor', 2)); // false (search from index 2)
----------------------------------------------------------------------------------------------------------------------

13.What is the difference between indexOf() and includes()?

Feature	            indexOf()	                includes()
Returns	            Index (number) or -1	boolean (true/false)
Use Case	        Need position	        Need existence only
Check exists	    indexOf() !== -1	    includes()
Performance	        Slightly faster	        Slightly slower
ES Version	           ES1	                ES2016
Real Interview Example:

javascript
const tags = ['js', 'react', 'css', 'html'];

// Need index (for removal)
const jsIndex = tags.indexOf('js');  // 0
if (jsIndex !== -1) tags.splice(jsIndex, 1);

// Need existence (permission)
if (tags.includes('admin')) {
    console.log('Admin access granted');
}
----------------------------------------------------------------------------------------------------------------------

14.What does reverse() do? Does it modify the original array?
reverse() reverses elements in place (mutates original), returns reference to same array. First becomes last, last becomes first.

Real Interview Example: Recently played tracks:

javascript
const tracks = ['Song1', 'Song2', 'Song3', 'Song4'];
const reversed = tracks.reverse();

console.log(reversed === tracks);  // true (same array!)
console.log(tracks);               // ['Song4', 'Song3', 'Song2', 'Song1']

// Wrong - doesn't copy
const copy1 = tracks.reverse();    // Still mutates original

// Copy first
const copy2 = [...tracks].reverse();
Interview Trap:

javascript
const arr1 = [1, 2];
const arr2 = arr1.reverse();
console.log(arr1);  // [-2, -1]? No: [2, 1] (mutated!)
----------------------------------------------------------------------------------------------------------------------

15.What does sort() do? Does it modify the original array?

sort([compareFn]) sorts in place (mutates original), converts elements to strings by default (numeric sort fails!). Returns same array reference.

Real Interview Example: Product sorting:

javascript
const products = [
    { name: 'iPhone', price: 999 },
    { name: 'Mouse', price: 25 },
    { name: 'Laptop', price: 1299 }
];

//  Default string sort (wrong!)
products.sort();
console.log(products[0].name);  // 'iPhone' (I before L before M alphabetically)

//  Numeric sort
products.sort((a, b) => a.price - b.price);
console.log(products[0].name);  // 'Mouse' ($25)

//  Alphabetical
products.sort((a, b) => a.name.localeCompare(b.name));
Common Compare Functions:

javascript
// Ascending numbers
(a, b) => a - b

// Descending numbers  
(a, b) => b - a

// Objects by property
(a, b) => a.age - b.age

// Strings case-insensitive
(a, b) => a.toLowerCase().localeCompare(b.toLowerCase())
Immutable Sort Pattern:

javascript
// Copy before sorting
const sorted = [...original].sort((a, b) => a - b);
// original unchanged
Interview Gotchas:

javascript
[10, 2].sort();  // [10, 2] → ['10', '2'] → ['10', '2'] (wrong numeric!)
[10, 2].sort((a,b) => a-b);  // [2, 10] (correct)
Pro Tip: Always provide compareFn for non-string data. Use localeCompare() for proper string sorting.


----------------------------------------------------------------------------------------------------------------------

16.What is array destructuring?

Answer: Array destructuring extracts elements into individual variables using [] syntax, based on position/index. Maps array indices to variable names sequentially—skips with commas, uses rest (...) for remaining elements.

Real Interview Example: API response processing:

javascript
const apiResponse = ['Ajay', 28, 'developer', 'Mangaluru'];

// Basic destructuring
const [name, age, role, city] = apiResponse;
console.log(name, age);  // 'Ajay', 28

// Skip middle values
const [first, , , last] = apiResponse;  // 'Ajay', 'Mangaluru'

// Rest operator - collect remaining
const [head, ...tail] = apiResponse;
console.log(head, tail);  // 'Ajay', ['28', 'developer', 'Mangaluru']

----------------------------------------------------------------------------------------------------------------------

17.How do you swap two variables using array destructuring?

[a, b] = [b, a] creates temporary array with swapped positions. Single line, no temp variable needed—purely positional destructuring.

Real Interview Example: Efficient coordinate swap:

javascript
let x = 10, y = 20;
console.log(x, y);  // 10, 20

// Traditional (verbose)
const temp = x;
x = y;
y = temp;

// Destructuring (clean)
[x, y] = [y, x];
console.log(x, y);  // 20, 10
Multiple swaps:

javascript
let a = 1, b = 2, c = 3;
[a, b, c] = [c, a, b];  // Rotate left
console.log(a, b, c);   // 3, 1, 2
----------------------------------------------------------------------------------------------------------------------

18.What is the spread operator for arrays?
...array expands array elements into individual positions. Used for copying, merging, function arguments, or converting iterables to arrays.

Real Interview Example: Array merging and function calls:

javascript
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Merge arrays
const merged = [...arr1, ...arr2];  // [1, 2, 3, 4, 5, 6]

// Copy array
const copy = [...arr1];  

// Function arguments
const sum = (a, b, c) => a + b + c;
console.log(sum(...arr1));  // 6

// With non-arrays
const mixed = [...arr1, 'x', ...arr2];  // [1, 2, 3, 'x', 4, 5, 6]
----------------------------------------------------------------------------------------------------------------------

19.How do you copy an array?
Shallow copy methods: [...arr] (spread), slice(), concat(), Array.from(). All create new array with element references copied.

Real Interview Example: React state update pattern:

javascript
const original = [{ id: 1 }, { id: 2 }];

// Error Reference copy (shallow mutation)
const bad = original;
bad[0].id = 99;  // Mutates original!

//  Spread (preferred)
const copy1 = [...original];

//  slice()
const copy2 = original.slice();

//  Array.from
const copy3 = Array.from(original);

//  concat
const copy4 = original.concat([]);

copy1[0].id = 99;  // original unchanged!
Performance Ranking: slice() fastest → spread → Array.from() → concat().
----------------------------------------------------------------------------------------------------------------------

20.What are multi-dimensional arrays?

Arrays containing other arrays, creating matrix/grid structure. Accessed via multiple indices: arr[row][col]. No native support—arrays of arrays.

Real Interview Example: Game board (Tic-Tac-Toe):

javascript
// 3x3 game board
const board = [
    ['X', null, 'O'],
    [null, 'X', null],
    ['O', null, 'X']
];

// Access cell
console.log(board[0][1]);  // null (row 0, col 1)

// Update cell
board[1][0] = 'X';

// Pretty print
board.forEach(row => console.log(row.join('|')));
Real-World Uses:

javascript
// Excel-like data
const spreadsheet = [
    [2026, 1, 1000],
    [2026, 2, 1200],
    [2026, 3, 950]
];

// Image pixels (RGBA)
const image = [
    [255, 0, 0, 255],   // Red pixel
    [0, 255, 0, 255]    // Green pixel
];
Helper Functions:

javascript
// Initialize NxM matrix
function createMatrix(rows, cols, fill = 0) {
    return Array(rows).fill().map(() => Array(cols).fill(fill));
}

const matrix = createMatrix(3, 3);  // 3x3 zero matrix
Interview Pro Tips:

Flattening: matrix.flat(2) or matrix.flatMap(row => row)

Transpose: matrix[0].map((_, col) => matrix.map(row => row[col]))

Memory: Large matrices expensive—consider typed arrays (Float32Array) for performance
================================================================================================================================================================

###Intermediate Level (21-40)###

21.What is map() and how does it work?

Answer: map(callback) creates new array by applying callback to every element. Returns transformed array, never mutates original. Callback gets (element, index, array).

Real Interview Example: Format user list for display:

javascript
const users = [
    { name: 'Ajay', score: 95 },
    { name: 'Priya', score: 88 },
    { name: 'Ravi', score: 92 }
];

// Transform to display format
const displayUsers = users.map(user => ({
    label: `${user.name} (${user.score}%)`,
    value: user.score
}));

console.log(displayUsers);
// [
//   { label: 'Ajay (95%)', value: 95 },
//   { label: 'Priya (88%)', value: 88 },
//   { label: 'Ravi (92%)', value: 92 }
// ]
Callback Args:

javascript
const numbers = [1, 2, 3];
numbers.map((num, index, arr) => 
    `${index}: ${num} of ${arr.length}`
);  // ['0: 1 of 3', '1: 2 of 3', '2: 3 of 3']
----------------------------------------------------------------------------------------------------------------------

22.What is filter() and how does it work?

filter(callback) creates new array with elements where callback returns truthy. Non-mutating, perfect for conditional selection.

Real Interview Example: Active products only:

javascript
const products = [
    { name: 'iPhone', stock: 0, price: 999 },
    { name: 'Laptop', stock: 5, price: 1299 },
    { name: 'Mouse', stock: 25, price: 25 }
];

const available = products.filter(p => p.stock > 0);
console.log(available);  
// [{ name: 'Laptop', stock: 5, price: 1299 }, { name: 'Mouse', ... }]
Multiple Conditions:

javascript
const premium = products.filter(p => p.stock > 0 && p.price > 100);
----------------------------------------------------------------------------------------------------------------------

23.What is reduce() and how does it work?

reduce(callback, initialValue) reduces array to single value by applying callback cumulatively. Callback: (accumulator, current, index, array).

Real Interview Example: Shopping cart totals:

javascript
const cart = [
    { name: 'iPhone', price: 999, qty: 1 },
    { name: 'Laptop', price: 1299, qty: 1 },
    { name: 'Mouse', price: 25, qty: 2 }
];

// Total cost
const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
console.log(total);  // 2348

// Group by category
const byCategory = cart.reduce((groups, item) => {
    const cat = item.category || 'other';
    groups[cat] = groups[cat] || [];
    groups[cat].push(item);
    return groups;
}, {});
----------------------------------------------------------------------------------------------------------------------

24.What is forEach()? How is it different from map()?

Method	            Returns	            Mutates Original	            Use Case
forEach(callback)	undefined	    No (unless callback mutates)	Side effects (logging, DOM)
map(callback)	    New array	    No	Transform data
Real Interview Example:

javascript
const numbers = [1, 2, 3, 4, 5];

//  Wrong: forEach doesn't return array
const doubled1 = numbers.forEach(n => n * 2);  // undefined!

// Correct: map returns new array
const doubled2 = numbers.map(n => n * 2);  // [2, 4, 6, 8, 10]

// forEach for side effects
numbers.forEach((n, i) => {
    console.log(`Item ${i}: ${n}`);
});
Chain Pattern:

javascript
// Good: filter → map → reduce
const result = numbers
    .filter(n => n % 2 === 0)
    .map(n => n * 10)
    .reduce((a, b) => a + b, 0);  // 80
----------------------------------------------------------------------------------------------------------------------

25.What does find() return?

find(callback) returns first element where callback is truthy, or undefined if none found. Stops at first match—more efficient than filter() for single item.

Real Interview Example: User authentication:

javascript
const users = [
    { id: 1, name: 'Ajay', role: 'admin' },
    { id: 2, name: 'Priya', role: 'user' },
    { id: 3, name: 'Ravi', role: 'admin' }
];

// Find first admin
const admin = users.find(user => user.role === 'admin');
console.log(admin);  // { id: 1, name: 'Ajay', role: 'admin' }

// Find by ID
const user = users.find(u => u.id === 2);
console.log(user?.name);  // 'Priya'
vs filter():

javascript
// find - first match only
const firstAdmin = users.find(u => u.role === 'admin');  // 1 result

// filter - ALL matches
const allAdmins = users.filter(u => u.role === 'admin');  // [admin1, admin3]
Interview Pro Pattern:

javascript
// Complex search with early exit
const order = orders.find(o => 
    o.status === 'pending' && o.userId === currentUser.id
);
Key Differences Summary:

Method	        Return Value	    Stops Early	        Mutates	        Chaining
map()	    New array (same length)	    No	               No	            Yes
filter()	New array (filtered)	    No                 No	            Yes
reduce()	Single value	            No	               No	            No
forEach()	undefined	                No	               No*	            No
find()	    First match or undefined	Yes            	   No	            Yes

----------------------------------------------------------------------------------------------------------------------

26.What does findIndex() return?

21. What does findIndex() return?
Answer: findIndex(callback) returns index of first element where callback returns truthy value, or -1 if none found. Stops at first match—returns position, not element.

Real Interview Example: Duplicate ID validation:

javascript
const users = [
    { id: 1, name: 'Ajay' },
    { id: 3, name: 'Priya' },
    { id: 5, name: 'Ravi' }
];

const index = users.findIndex(user => user.id === 3);
console.log(index);  // 1 (position of id: 3)

const notFound = users.findIndex(user => user.id === 999);
console.log(notFound);  // -1
----------------------------------------------------------------------------------------------------------------------

27.What is the difference between find() and filter()?

Feature	            find()	                                    filter()
Returns	        First matching element or undefined	        All matching elements array
Stops Early	    Yes (first match)	                        No (full iteration)
Performance	    Faster (early exit)	                        Slower (complete scan)
Use Case	    Single item lookup	                        Multiple items collection

Real Interview Example:

javascript
const products = [
    { id: 1, stock: 0 },
    { id: 2, stock: 5 },
    { id: 3, stock: 0 },
    { id: 4, stock: 10 }
];

// find first in-stock
const firstStocked = products.find(p => p.stock > 0);  
// { id: 2, stock: 5 }

// filter ALL in-stock
const allStocked = products.filter(p => p.stock > 0);  
// [{ id: 2, stock: 5 }, { id: 4, stock: 10 }]

----------------------------------------------------------------------------------------------------------------------

28.What does some() do?

    Answer: some(callback) returns true if at least one element satisfies callback, false otherwise. Short-circuits on first truthy result.

Real Interview Example: Permission validation:

javascript
const userPermissions = ['read', 'write', 'delete'];
const hasAdmin = userPermissions.some(p => p === 'admin');  // false
const canWrite = userPermissions.some(p => p === 'write');  // true

const orders = [{ status: 'pending' }, { status: 'shipped' }];
const hasPending = orders.some(o => o.status === 'pending');  // true
----------------------------------------------------------------------------------------------------------------------

29.What does every() do?

every(callback) returns true if all elements satisfy callback, false otherwise. Short-circuits on first falsy result.

Real Interview Example: Form validation:

javascript
const scores = [95, 88, 92, 100];
const allPass = scores.every(score => score >= 80);  // true

const users = [
    { name: 'Ajay', verified: true },
    { name: 'Priya', verified: false }
];
const allVerified = users.every(u => u.verified);  // false
----------------------------------------------------------------------------------------------------------------------

30.What is the difference between some() and every()?

Method	                Logic	        Short-circuit	        Returns	Use Case
some(callback)	    ANY true → true	        First true	    boolean	Exists check
every(callback)	    ALL true → true	        First false	    boolean	All valid check
Real Interview Example: Product validation pipeline:

javascript
const products = [
    { name: 'iPhone', price: 999, stock: 0 },
    { name: 'Laptop', price: 1299, stock: 5 },
    { name: 'Mouse', price: -25, stock: 10 }
];

// Any in stock?
const anyAvailable = products.some(p => p.stock > 0);  // true

// All valid prices?
const allValidPrices = products.every(p => p.price > 0);  // false

// Perfect pipeline
if (products.some(p => p.stock === 0)) {
    console.log('Out of stock items exist');
}
if (!products.every(p => p.price > 0)) {
    console.log('Invalid pricing found');
}
Performance Edge Cases:

javascript
const large = new Array(1000000).fill(true);

// some() - fast exit
console.time('some');
large.some((v, i) => i === 5);  // Stops at index 5
console.timeEnd('some');  // ~0.1ms

// every() - full scan  
console.time('every');
large.every((v, i) => i < 999999);  // Scans entire array
console.timeEnd('every');  // ~10ms
Interview Pro Pattern:

javascript
// Form field validation
const isFormValid = fields.every(field => 
    field.value.trim() && field.isValid()
);

// Feature flags
const canAccessPremium = user.flags.some(flag => flag === 'premium');
Golden Rule: Use some() for existence (any?), every() for completeness (all?). Both short-circuit for performance wins!

----------------------------------------------------------------------------------------------------------------------

31.How does sort() work for numbers?

Answer: sort() converts numbers to strings lexicographically by default ([40, 100, 1] → [1, 100, 40]). Use compare function (a, b) => a - b (ascending) or b - a (descending) for numeric sort.

Real Interview Example:

javascript
const numbers = [40, 100, 1, 5, 25, 10];

//  Wrong - string sort
numbers.sort();
console.log(numbers);  // [1, 10, 100, 25, 40, 5]

//  Numeric ascending
numbers.sort((a, b) => a - b);
console.log(numbers);  // [1, 5, 10, 25, 40, 100]

//  Numeric descending
numbers.sort((a, b) => b - a);
console.log(numbers);  // [100, 40, 25, 10, 5, 1]
Compare Function Rules:

< 0: a before b

> 0: b before a

= 0: No change


----------------------------------------------------------------------------------------------------------------------

32.How do you sort an array of objects?

Use compare function accessing specific properties: (a, b) => a.property - b.property. Chain multiple criteria with || or nested logic.

Real Interview Example: E-commerce product sorting:

javascript
const products = [
    { name: 'iPhone', price: 999, stock: 0 },
    { name: 'Mouse', price: 25, stock: 25 },
    { name: 'Laptop', price: 1299, stock: 5 }
];

// Sort by price (ascending)
products.sort((a, b) => a.price - b.price);
console.log(products[0].name);  // 'Mouse'

// Sort by stock descending, then price ascending
products.sort((a, b) => b.stock - a.stock || a.price - b.price);
console.log(products[0].name);  // 'Mouse' (highest stock)

// Sort by name (alphabetical)
products.sort((a, b) => a.name.localeCompare(b.name));
Multi-criteria Sort:

javascript
// Priority: status, then date, then name
orders.sort((a, b) => {
    if (a.status !== b.status) return a.status.localeCompare(b.status);
    if (a.date !== b.date) return new Date(a.date) - new Date(b.date);
    return a.name.localeCompare(b.name);
});
----------------------------------------------------------------------------------------------------------------------

33.What is flat() and what does it do?

flat(depth) flattens nested arrays by specified depth (default 1). Creates new array, non-mutating.

Real Interview Example: Nested categories:

javascript
const nested = [1, [2, 3], [4, [5, 6]], 7];

// Flatten 1 level
console.log(nested.flat());        // [1, 2, 3, 4, [5, 6], 7]

// Flatten all levels
console.log(nested.flat(Infinity)); // [1, 2, 3, 4, 5, 6, 7]

// Real API response
const users = [
    [{ name: 'Ajay' }, { name: 'Priya' }],
    [{ name: 'Ravi' }]
];
const flatUsers = users.flat().map(u => u.name);  // ['Ajay', 'Priya', 'Ravi']

----------------------------------------------------------------------------------------------------------------------

34.What is flatMap()?

flatMap(callback) applies callback then flattens result one level (map().flat() equivalent). Single operation, more efficient.

Real Interview Example: Expand user tags:

javascript
const users = [
    { name: 'Ajay', tags: ['js', 'react'] },
    { name: 'Priya', tags: ['node', 'mongo'] },
    { name: 'Ravi', tags: ['vue'] }
];

// map + flat (verbose)
const tags1 = users.map(u => u.tags).flat();  // ['js', 'react', 'node', 'mongo', 'vue']

// flatMap (clean)
const tags2 = users.flatMap(u => u.tags);  // Same result

// Complex transformation
const expanded = users.flatMap(u => 
    u.tags.map(tag => ({ user: u.name, skill: tag }))
);
Difference Between flat() and flatMap()
Method	Input	Operation	Depth	Use Case
flat(depth)	Array	Flatten only	Configurable	Un-nest structure
flatMap(callback)	Array	Transform + flatten 1 level	Fixed (1)	Map → flatten chain
Performance Test:

javascript
const arr = [1, [2, 3], [4, 5]];
console.time('flatMap');
arr.flatMap(x => [x]);  // 0.1ms
console.timeEnd('flatMap');
console.time('map+flat');
arr.map(x => [x]).flat();  // 0.3ms  
console.timeEnd('map+flat');
Interview Golden Pattern:

javascript
// API response normalization
const nestedData = apiResponse.flatMap(item => 
    item.variants.map(variant => ({ ...item, ...variant }))
);
Pro Tips:

flatMap() cannot flatten deeper than 1 level

map().flat() = flatMap() performance-wise

flat(Infinity) for unknown nesting depth

Chain: data.filter(valid).flatMap(expand).sort(order)

Common Mistake:

javascript
//  Wrong - expects callback
arr.flatMap();  // TypeError

//  Correct
arr.flatMap(x => [x * 2]);  // Doubles + flattens
----------------------------------------------------------------------------------------------------------------------

35.What is the difference between flat() and flatMap()?

Use Set with spread ([...new Set(arr)])—fastest, preserves order. Alternatives: filter() with indexOf() or reduce() with lookup object.

Real Interview Example:

javascript
const numbers = [1, 2, 2, 3, 1, 4];

//  Set (preferred - O(n))
const unique1 = [...new Set(numbers)];  
console.log(unique1);  // [1, 2, 3, 4]

//  Filter with indexOf
const unique2 = numbers.filter((num, index) => 
    numbers.indexOf(num) === index
);
console.log(unique2);  // [1, 2, 3, 4]

// Objects (for complex types)
const uniqueObjects = arr.reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
}, {});
const uniqueArray = Object.values(uniqueObjects);
Performance: Set > filter > reduce. Set handles objects by reference.
----------------------------------------------------------------------------------------------------------------------

36.How do you remove duplicates from an array?

Spread ([...arr1, ...arr2]), concat(), or push(...arr2). Spread/concat create new array, push() mutates.

Real Interview Example:

javascript
const users1 = ['Ajay', 'Priya'];
const users2 = ['Ravi', 'Sneha'];

// Spread (preferred)
const merged1 = [...users1, ...users2];

//  concat (classic)
const merged2 = users1.concat(users2);

// No Mutates original
users1.push(...users2);
console.log(users1);  // ['Ajay', 'Priya', 'Ravi', 'Sneha']

// Multiple arrays
const all = [...users1, ...users2, ['guest']];
----------------------------------------------------------------------------------------------------------------------

37.How do you merge two arrays?

Array.from(arrayLike, mapFn?) converts array-like or iterable to array. Applies optional mapFn during conversion.

Real Interview Example:

javascript
// Convert NodeList
const nodes = document.querySelectorAll('div');
const divs = Array.from(nodes);  // Now real array

// Convert arguments object
function sum() {
    return Array.from(arguments).reduce((a, b) => a + b, 0);
}
sum(1, 2, 3, 4);  // 10

// With mapping
const doubled = Array.from([1, 2, 3], x => x * 2);  // [2, 4, 6]

// Strings to character arrays
const chars = Array.from('hello');  // ['h', 'e', 'l', 'l', 'o']
Key Use Cases: DOM collections, arguments, strings, custom iterables.
----------------------------------------------------------------------------------------------------------------------

38.What is Array.from() and when would you use it?

Array.from(arrayLike, mapFn?) converts array-like or iterable to array. Applies optional mapFn during conversion.

Real Interview Example:

javascript
// Convert NodeList
const nodes = document.querySelectorAll('div');
const divs = Array.from(nodes);  // Now real array

// Convert arguments object
function sum() {
    return Array.from(arguments).reduce((a, b) => a + b, 0);
}
sum(1, 2, 3, 4);  // 10

// With mapping
const doubled = Array.from([1, 2, 3], x => x * 2);  // [2, 4, 6]

// Strings to character arrays
const chars = Array.from('hello');  // ['h', 'e', 'l', 'l', 'o']
----------------------------------------------------------------------------------------------------------------------

39.What is Array.of()?

Array.of(...items) creates array from any number of arguments. Unlike new Array(), handles single numeric argument correctly.

Real Interview Example:

javascript
// Array.of handles single numbers
Array.of(5);       // [5]
new Array(5);      // [empty × 5] (sparse!)

Array.of(1, 2, 3);  // [1, 2, 3]
Array.of('a', 'b'); // ['a', 'b']

// Edge cases
Array.of();         // []
Array.of(undefined); // [undefined]
Interview Trap:

javascript
new Array(1, 2);    // [1, 2] ✓
new Array(3);       // [empty × 3] ✗
Array.of(3);        // [3] ✓
----------------------------------------------------------------------------------------------------------------------

40.How do you create an array of specific length with default values?
Array(length).fill(value) or Array.from({length}, () => value). fill() is faster but shallow-copies reference for objects.

Real Interview Example:

javascript
// Primitives - fill() perfect
const zeros = Array(5).fill(0);  // [0, 0, 0, 0, 0]

// Objects - Array.from prevents shared reference
const users = Array.from({ length: 3 }, () => ({ name: 'Guest' }));
users[0].name = 'Ajay';  // Others unchanged

// fill() objects - shared reference!
const bad = Array(3).fill({ name: 'Guest' });
bad[0].name = 'Ajay';  // All become 'Ajay'!

// Game board
const board = Array(9).fill(null);  // 3x3 Tic-Tac-Toe
Matrix Pattern:

javascript
// 3x3 matrix of zeros
const matrix = Array(3).fill().map(() => Array(3).fill(0));
Performance Comparison:

javascript
console.time('fill');
Array(1000000).fill(0);
console.timeEnd('fill');  // ~1ms

console.time('from');
Array.from({ length: 1000000 }, () => 0);
console.timeEnd('from');  // ~10ms
Interview Pro Patterns:

javascript
// Initialize with index
Array.from({ length: 5 }, (_, i) => i);  // [0, 1, 2, 3, 4]

// Range helper
const range = (start, end) => 
    Array.from({ length: end - start }, (_, i) => start + i);
range(5, 10);  // [5, 6, 7, 8, 9]
Golden Rule: fill() for primitives, Array.from() for objects/functions!


================================================================================================================================================================

###Advanced Level - Output Based (41-60)###

41.Output-based: What will be the output?
const arr = [1, 2, 3];
arr.push(4);
console.log(arr);

Output:[1, 2, 3, 4]

Execution Process:

javascript
// Step 1: Create array
const arr = [1, 2, 3];  // arr = [1, 2, 3]

// Step 2: push() adds 4 to end, mutates original array
arr.push(4);            // arr = [1, 2, 3, 4], returns 4 (new length)

// Step 3: Logs mutated array
console.log(arr);       // [1, 2, 3, 4]
Note: push() mutates original, returns new length (not used here).

----------------------------------------------------------------------------------------------------------------------

42.Output-based: What will be the output?
const arr = [1, 2, 3, 4, 5];
const result = arr.map(x => x * 2);
console.log(result);
console.log(arr);

Output:

text
[2, 4, 6, 8, 10]
[1, 2, 3, 4, 5]
Execution Process:

javascript
// Step 1: Original array unchanged
const arr = [1, 2, 3, 4, 5];

// Step 2: map() creates NEW array with transformed values
const result = arr.map(x => x * 2);  // [2, 4, 6, 8, 10]

// Step 3: result is new array, arr unchanged
console.log(result);  // [2, 4, 6, 8, 10]
console.log(arr);     // [1, 2, 3, 4, 5] (original!)
Key Point: map() never mutates original—always returns new array.

----------------------------------------------------------------------------------------------------------------------

43.Output-based: What will be the output?
const arr = [1, 2, 3, 4, 5];
const result = arr.filter(x => x % 2 === 0);
console.log(result);

Output: [2, 4]

Execution Process:

javascript
// Step 1: filter elements where x % 2 === 0 (even numbers)
const arr = [1, 2, 3, 4, 5];
const result = arr.filter(x => x % 2 === 0);
// 1 % 2 = 1 (false)
// 2 % 2 = 0 (true)  ← keep
// 3 % 2 = 1 (false)  
// 4 % 2 = 0 (true)  ← keep
// 5 % 2 = 1 (false)

console.log(result);  // [2, 4] (new array with even numbers only)
----------------------------------------------------------------------------------------------------------------------

44.Output-based: What will be the output?
const arr = [1, 2, 3, 4, 5];
const result = arr.reduce((acc, curr) => acc + curr, 0);
console.log(result);

Output: 15

Execution Process:

javascript
const arr = [1, 2, 3, 4, 5];

// reduce step-by-step:
// acc=0, curr=1  → 0 + 1 = 1
// acc=1, curr=2  → 1 + 2 = 3  
// acc=3, curr=3  → 3 + 3 = 6
// acc=6, curr=4  → 6 + 4 = 10
// acc=10, curr=5 → 10 + 5 = 15

const result = arr.reduce((acc, curr) => acc + curr, 0);
console.log(result);  // 15
----------------------------------------------------------------------------------------------------------------------

45.Output-based: What will be the output?
const arr = [1, 2, 3];
arr[10] = 10;
console.log(arr.length);
console.log(arr[5]);

Output:

text
11
undefined
Execution Process:

javascript
// Step 1: Create sparse array
const arr = [1, 2, 3];  // arr = [1, 2, 3]

// Step 2: Assign at index 10 → length becomes highest index + 1
arr[10] = 10;           // arr.length = 11 (0-10)
// arr = [1, 2, 3, undefined × 7, 10]

// Step 3: Log length
console.log(arr.length); // 11

// Step 4: Access middle gap
console.log(arr[5]);     // undefined (sparse gap)
Visual Representation:

text
Index:  0  1  2  3  4  5  6  7  8  9 10
Value:  1  2  3 und und und und und und und 10
Length:                ↑--------11-------↑
Edge Cases:

javascript
arr[100] = 'last';     // length = 101
console.log(arr[50]);  // undefined
console.log(50 in arr); // false (no property at 50)
Object.keys(arr).length; // 3 (only defined indices)
Interview Key Points:

push() mutates original array

map/filter/reduce return new arrays (non-mutating)

Sparse arrays have undefined gaps

length = highest index + 1, not element count
----------------------------------------------------------------------------------------------------------------------

46.Output-based: What will be the output?
const arr = [10, 5, 40, 25, 100];
arr.sort();
console.log(arr);

Output: [100, 10, 25, 40, 5]

Execution Process:

javascript
// Step 1: Default sort converts numbers to strings, sorts lexicographically
const arr = [10, 5, 40, 25, 100];

// Step 2: String comparison: '100' < '10' < '25' < '40' < '5'
arr.sort();  // Mutates original: [100, 10, 25, 40, 5]

// Step 3: Logs mutated array
console.log(arr);  // [100, 10, 25, 40, 5]
Key Point: sort() without compare function does string sorting, not numeric!
----------------------------------------------------------------------------------------------------------------------

47.Output-based: What will be the output?
const arr = [1, 2, 3, 4, 5];
const result = arr
.map(x => x * 2)
.filter(x => x > 5)
.reduce((acc, curr) => acc + curr, 0);
console.log(result);

Output: 22

Execution Process (Step-by-step):

javascript
const arr = [1, 2, 3, 4, 5];

// Step 1: map(x => x * 2) → [2, 4, 6, 8, 10]

// Step 2: filter(x => x > 5) → [6, 8, 10] (only numbers > 5)

// Step 3: reduce((acc, curr) => acc + curr, 0)
// 0 + 6 = 6
// 6 + 8 = 14  
// 14 + 10 = 24? Wait, 22!

const result = 6 + 8 + 10;  // 24? No: 6+8=14, 14+10=24
// Correction: 6 + 8 + 10 = 24

console.log(result);  // 24 (correct sum)

----------------------------------------------------------------------------------------------------------------------

48.Output-based: What will be the output?
const arr1 = [1, 2, 3];
const arr2 = arr1;
arr2.push(4);
console.log(arr1);

Output: [1, 2, 3, 4]

Execution Process:

javascript
// Step 1: arr2 references SAME array object as arr1
const arr1 = [1, 2, 3];
const arr2 = arr1;  // Reference copy, not value copy!

// Step 2: push() mutates THE SAME array
arr2.push(4);       // Modifies arr1 (same reference)

// Step 3: Both point to mutated array
console.log(arr1);  // [1, 2, 3, 4]
console.log(arr2 === arr1);  // true (same object)
Fix for Copy:

javascript
const arr2 = [...arr1];  // Shallow copy
arr2.push(4);
console.log(arr1);  // [1, 2, 3] (unchanged)

----------------------------------------------------------------------------------------------------------------------

49.Output-based: What will be the output?
const arr = [1, [2, [3, [4]]]];
console.log(arr.flat());
console.log(arr.flat(2));

Output:

text
[1, [2, [3, [4]]]]
[1, 2, [3, [4]]]
Execution Process:

javascript
const arr = [1, [2, [3, [4]]]];  // Nesting: 1→2→3→4 (4 levels deep)

// Step 1: flat() defaults to depth=1
console.log(arr.flat());         // [1, [2, [3, [4]]]] (only outermost)

// Step 2: flat(2) flattens 2 levels  
console.log(arr.flat(2));        // [1, 2, [3, [4]]] (3→4 still nested)

// Full flatten
// arr.flat(Infinity) → [1, 2, 3, 4]
Depth Visualization:

text
Original:   [1, [2, [3, [4]]]]
flat(1):    [1,  [2, [3, [4]]] ] ← 1 level
flat(2):    [1,  2,  [3, [4]] ] ← 2 levels  
flat(∞):    [1,  2,   3,  4  ] ← All levels
----------------------------------------------------------------------------------------------------------------------

50.Output-based: What will be the output?
const users = [
{ name: "John", age: 25 },
{ name: "Jane", age: 30 }
];
const result = users.reduce((acc, curr) => {
acc[curr.age] = curr.name;
return acc;
}, {});
console.log(result);

Output: { '25': ['John'], '30': ['Jane'] }

Execution Process:

javascript
const users = [
    { name: "John", age: 25 },
    { name: "Jane", age: 30 }
];

// reduce creates object grouped by age
const result = users.reduce((acc, curr) => {
    // [curr.name] creates ARRAY with single name string
    acc[curr.age] = [curr.name];  // Array destructuring syntax!
    return acc;
}, {});

// Step-by-step:
// 1st: acc = { 25: ['John'] }
// 2nd: acc = { 25: ['John'], 30: ['Jane'] }

console.log(result);  // { '25': ['John'], '30': ['Jane'] }
Array Syntax Explanation:

javascript
[curr.name]  // Creates array: ['John']
// Same as: [curr.name] or Array(curr.name)

acc[25] = ['John'];  // Property assignment
Alternative Interpretations:

javascript
// If meant object: acc[curr.age] = curr.name
// Result: { 25: 'John', 30: 'Jane' }

// If meant concatenation: acc[curr.age] = acc[curr.age] + curr.name
Key Takeaways:

sort() mutates with string comparison by default

Method chaining creates intermediate arrays (non-mutating)

Reference equality means shared mutation

flat(depth) controls nesting level precisely

[curr.name] = array with one element
----------------------------------------------------------------------------------------------------------------------

51.Write a polyfill for map().

41. Write a polyfill for map().
Answer: Polyfill recreates Array.prototype.map() behavior: iterates elements, applies callback, returns new array with transformed values.

javascript
// Polyfill - add to Array.prototype (use myMap to avoid conflicts)
if (!Array.prototype.myMap) {
    Array.prototype.myMap = function(callback, thisArg) {
        const result = [];  // New array for transformed values
        
        for (let i = 0; i < this.length; i++) {
            // Skip non-existent indices (sparse arrays)
            if (i in this) {
                // Apply callback with (element, index, array)
                const mappedValue = callback.call(thisArg, this[i], i, this);
                result[i] = mappedValue;
            }
        }
        
        return result;
    };
}

// Test it
const numbers = [1, 2, 3, 4];
const doubled = numbers.myMap(x => x * 2);
console.log(doubled);  // [2, 4, 6, 8]
console.log(numbers);  // [1, 2, 3, 4] (unchanged)
Key Features:

Handles sparse arrays (if (i in this))

Supports thisArg context binding

Preserves index positions

Returns new array (non-mutating)
----------------------------------------------------------------------------------------------------------------------

52.Write a polyfill for filter().

Creates new array with elements where callback returns truthy.

javascript
if (!Array.prototype.myFilter) {
    Array.prototype.myFilter = function(callback, thisArg) {
        const result = [];
        
        for (let i = 0; i < this.length; i++) {
            if (i in this) {
                // Include if callback returns truthy
                if (callback.call(thisArg, this[i], i, this)) {
                    result.push(this[i]);
                }
            }
        }
        
        return result;
    };
}

// Test
const numbers = [1, 2, 3, 4, 5];
const evens = numbers.myFilter(x => x % 2 === 0);
console.log(evens);  // [2, 4]

----------------------------------------------------------------------------------------------------------------------

53.Write a polyfill for reduce().

Reduces array to single value via accumulator.

javascript
if (!Array.prototype.myReduce) {
    Array.prototype.myReduce = function(callback, initialValue) {
        let accumulator = initialValue;
        let startIndex = 0;
        
        // If no initialValue, use first element
        if (arguments.length < 2) {
            if (this.length === 0) {
                throw new TypeError('Reduce of empty array with no initial value');
            }
            accumulator = this[0];
            startIndex = 1;
        }
        
        for (let i = startIndex; i < this.length; i++) {
            if (i in this) {
                accumulator = callback(accumulator, this[i], i, this);
            }
        }
        
        return accumulator;
    };
}

// Test
const numbers = [1, 2, 3, 4];
const sum = numbers.myReduce((acc, curr) => acc + curr, 0);
console.log(sum);  // 10

const max = numbers.myReduce((max, curr) => curr > max ? curr : max);
console.log(max);  // 4
----------------------------------------------------------------------------------------------------------------------

54.What is the time complexity of array methods like map, filter, reduce?

All O(n) single-pass operations where n = array length. Space complexity O(n) for new arrays returned.

Method	Time	Space	Passes
map()	O(n)	O(n)	1
filter()	O(n)	O(n)	1
reduce()	O(n)	O(1)	1
forEach()	O(n)	O(1)	1
find()/some()	O(n) worst, O(1) best	O(1)	Early exit
Interview Pro Example:

javascript
// Chaining - still O(n) total
const result = arr
    .map(x => x * 2)     // O(n)
    .filter(x => x > 5)  // O(n)  
    .reduce((a, b) => a + b);  // O(n)
// Total: O(3n) = O(n)
----------------------------------------------------------------------------------------------------------------------

55.How do you flatten a deeply nested array without using flat()?

Recursive function or reduce() with concatenation. Handles unknown nesting depth.

Real Interview Example:

javascript
// Method 1: Recursive (clean)
function flattenDeep(arr) {
    return arr.reduce((acc, val) => Array.isArray(val) 
        ? acc.concat(flattenDeep(val))
        : acc.concat(val), 
    []);
}

// Method 2: Iterative stack (faster for deep nesting)
function flattenIterative(arr) {
    const stack = arr.slice();
    const result = [];
    
    while (stack.length) {
        const item = stack.pop();
        if (Array.isArray(item)) {
            stack.push(...item);
        } else {
            result.unshift(item);
        }
    }
    
    return result;
}

// Test deeply nested
const nested = [1, [2, [3, [4, [5]]]]];
console.log(flattenDeep(nested));  // [1, 2, 3, 4, 5]
Performance Comparison:

javascript
const deep = Array(1000).fill().map((_, i) => [i]);

console.time('recursive');
flattenDeep(deep);
console.timeEnd('recursive');  // ~5ms

console.time('iterative');  
flattenIterative(deep);
console.timeEnd('iterative');  // ~1ms (faster, no recursion)
Pro Patterns:

javascript
// One-liner recursive
const flatten = arr => arr.reduce((a, b) => a.concat(Array.isArray(b) ? flatten(b) : b), []);

// With depth limit
function flattenDepth(arr, depth = 1) {
    return depth > 0 ? arr.reduce((acc, val) => 
        acc.concat(Array.isArray(val) ? flattenDepth(val, depth - 1) : val), []) 
        : arr.slice();
}
Interview Gold: Iterative version avoids recursion depth limits, recursive cleaner for readability. Choose based on depth constraints!
----------------------------------------------------------------------------------------------------------------------

56.How do you find the maximum value in an array of numbers?

Three methods: Math.max(...arr) (spread), reduce() comparison, or for loop. Math.max() fastest for small arrays, reduce() safer for large arrays.

Real Interview Example:

javascript
const numbers = [3, 7, 2, 8, 5];

// Method 1: Math.max with spread (cleanest)
const max1 = Math.max(...numbers);  // 8

// Method 2: reduce (handles large arrays)
const max2 = numbers.reduce((max, curr) => curr > max ? curr : max, -Infinity);

// Method 3: Manual loop
let max3 = numbers[0];
for (let num of numbers) {
    if (num > max3) max3 = num;
}
Edge Cases:

javascript
Math.max(...[]);  // -Infinity
numbers.reduce((max, curr) => Math.max(max, curr), -Infinity);  // Safe
----------------------------------------------------------------------------------------------------------------------

57.How do you find the minimum value in an array of numbers?

 Same pattern: Math.min(...arr), reduce() with Math.min(), or loop. Symmetric to maximum.

Real Interview Example:

javascript
const numbers = [3, 7, 2, 8, 5];

// Method 1: Math.min
const min1 = Math.min(...numbers);  // 2

// Method 2: reduce
const min2 = numbers.reduce((min, curr) => curr < min ? curr : min, Infinity);

// Method 3: Loop
let min3 = numbers[0];
for (let num of numbers) {
    if (num < min3) min3 = num;
}
----------------------------------------------------------------------------------------------------------------------

58.How do you sum all numbers in an array using reduce()?

reduce((sum, num) => sum + num, 0)—standard accumulator pattern.

Real Interview Example:

javascript
const prices = [999, 1299, 25, 150];
const total = prices.reduce((sum, price) => sum + price, 0);
console.log(total);  // 2473

// With quantity
const cart = [{ price: 999, qty: 1 }, { price: 25, qty: 2 }];
const subtotal = cart.reduce((sum, item) => 
    sum + (item.price * item.qty), 0
);  // 1049
Edge Case: Empty array safe with initial value.

javascript
[].reduce((sum, n) => sum + n, 0);  // 0 (safe)
----------------------------------------------------------------------------------------------------------------------

59.How do you count occurrences of each element in an array?

reduce() with object accumulator or Map. Object for primitives, Map for complex keys.

Real Interview Example:

javascript
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana'];

// Method 1: Object (primitive keys)
const count1 = fruits.reduce((acc, fruit) => {
    acc[fruit] = (acc[fruit] || 0) + 1;
    return acc;
}, {});
console.log(count1);  // { apple: 2, banana: 2, orange: 1 }

// Method 2: Map (handles objects)
const count2 = fruits.reduce((map, fruit) => {
    map.set(fruit, (map.get(fruit) || 0) + 1);
    return map;
}, new Map());
console.log(count2.get('apple'));  // 2
Modern One-liner:

javascript
const counts = Object.fromEntries(
    fruits.map(fruit => [fruit, (counts[fruit] || 0) + 1])
);

----------------------------------------------------------------------------------------------------------------------

60.How do you remove falsy values from an array?

filter() with truthiness check: arr.filter(Boolean) or arr.filter(x => x).

Real Interview Example:

javascript
const mixed = [0, 1, false, 'hello', null, 'world', undefined, 42, ''];

// Method 1: filter(Boolean) (shortest)
const truthy1 = mixed.filter(Boolean);  
// ['hello', 'world', 42]

// Method 2: Explicit check
const truthy2 = mixed.filter(x => x);  // Same result

// Method 3: Specific falsy values
const noNulls = mixed.filter(x => x !== null && x !== undefined);
Falsy Values Reference:

text
false, 0, '', null, undefined, NaN
Interview Pro Pattern:

javascript
// API response cleanup
const cleanData = response.filter(Boolean)
    .map(item => item.trim())
    .filter(item => item.length > 0);
Performance Note:

javascript
// filter(Boolean) fastest
mixed.filter(Boolean);     // ~0.1ms
mixed.filter(x => x);      // ~0.1ms  
mixed.filter(x => !!x);    // ~0.15ms (slower)
Key Takeaways:

Max/Min: Math.max(...arr) or reduce() with Infinity/-Infinity

Sum: reduce((acc, curr) => acc + curr, 0)—always provide initial value

Counting: reduce() builds frequency objects/Maps

Truthy filter: filter(Boolean)—interview favorite shorthand

All O(n) single-pass operations
================================================================================================================================================================
