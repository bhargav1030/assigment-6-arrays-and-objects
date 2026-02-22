// Task 2.1: Write a function chunk(array, size) that splits an array into chunks of
// specified size.

// chunk([1, 2, 3, 4, 5, 6, 7], 3);
// // Result: [[1, 2, 3], [4, 5, 6], [7]]

function chunk(array, size) {

    // Final result array (will store all chunks)
    let result = [];

    // Pointer to track position in original array
    let index = 0;

    // Loop until all elements are processed
    while (index < array.length) {

        // Create a new chunk (sub-array)
        let chunk = [];

        // Fill chunk with 'size' elements
        // i → controls chunk size
        // index → tracks original array position
        for (
            let i = 0;
            i < size && index < array.length;
            i++, index++ // increment both together after each iteration
        ) {

            // Assign current array element into chunk
            // i → position inside chunk
            // index → position in original array
            chunk[i] = array[index];

            //  IMPORTANT:
            // Do NOT use index++ here again
            // because it's already handled in for-loop increment
        }

        // Push the completed chunk into result
        result.push(chunk);
    }

    // Return final grouped array
    return result;
}



// Task 2.2: Write a function unique(array) that returns array with duplicate values
// removed.

function unique(array) {
  return array.filter((value, index) => {
    return array.indexOf(value) === index;
  });
}

console.log(unique([1, 2, 2, 3, 4, 4, 5]));

// Output
[1, 2, 3, 4, 5]


// Explanation

// indexOf(value) returns the first occurrence of a value.

// If the current index matches the first occurrence, keep it.

// Otherwise, it is a duplicate and gets removed.


// Task 2.3: Write a function difference(arr1, arr2) that returns elements in arr1 that
// are not in arr2.

function difference(arr1, arr2) {
  return arr1.filter(item => !arr2.includes(item));
}
console.log(difference([1, 2, 3, 4], [2, 4]));

// Output
[1, 3]


// Task 2.4: Write a function intersection(arr1, arr2) that returns common elements
// between two arrays.
function intersection(arr1, arr2) {
  return arr1.filter(item => arr2.includes(item));
}
console.log(intersection([1, 2, 3, 4], [3, 4, 5, 6]));

// Output
[3, 4]



// / Task 2.5: Write a function flatten(array, depth) that flattens nested arrays to specified
// // depth (write your own implementation, don&#39;t use built-in flat()).

function flatten(array, depth = 1) {
  const result = [];

  for (let item of array) {
    if (Array.isArray(item) && depth > 0) {
      result.push(...flatten(item, depth - 1));
    } else {
      result.push(item);
    }
  }

  return result;
}

Example
console.log(flatten([1, [2, [3, [4]]]], 1));
// [1, 2, [3, [4]]]

console.log(flatten([1, [2, [3, [4]]]], 2));
// [1, 2, 3, [4]]

console.log(flatten([1, [2, [3, [4]]]], 3));
// [1, 2, 3, 4]