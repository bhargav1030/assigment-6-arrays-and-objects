// Challenge 3: Array Methods - Polyfill
// Implementation

// Task 3.1: Implement your own
 Array.prototype.myMap()
Array.prototype.myMap = function(callback) {
// Your implementation
};


Array.prototype.myMap = function(callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
 
    if (i in this) {
      result.push(callback(this[i], i, this));
    }
  }

  return result;
};


// Task 3.2: Implement your own Array.prototype.myFilter()
Array.prototype.myFilter = function(callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    // Handle sparse arrays
    if (i in this) {
      if (callback(this[i], i, this)) {
        result.push(this[i]);
      }
    }
  }

  return result;
};

// Task 3.3: Implement your own Array.prototype.myReduce()

Array.prototype.myReduce = function(callback, initialValue) {
  let accumulator;
  let startIndex = 0;

  // If initialValue is provided
  if (initialValue !== undefined) {
    accumulator = initialValue;
  } else {
    // If no initialValue, use first element
    if (this.length === 0) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    accumulator = this[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < this.length; i++) {
    if (i in this) { // Handle sparse arrays
      accumulator = callback(accumulator, this[i], i, this);
    }
  }

  return accumulator;
};


// Task 3.4: Implement your own Array.prototype.myForEach()

Array.prototype.myForEach = function(callback, thisArg) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }

  for (let i = 0; i < this.length; i++) {
    if (i in this) { // Handle sparse arrays
      callback.call(thisArg, this[i], i, this);
    }
  }
};

// Task 3.5: Implement your own Array.prototype.myFind()

Array.prototype.myFind = function(callback, thisArg) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }

  for (let i = 0; i < this.length; i++) {
    if (i in this) { // Handle sparse arrays
      if (callback.call(thisArg, this[i], i, this)) {
        return this[i]; // Return first match
      }
    }
  }

  return undefined; // If no match found
};