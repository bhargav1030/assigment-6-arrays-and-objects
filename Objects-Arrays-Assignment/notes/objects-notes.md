# JavaScript Objects — Complete Explanation

## A.1 What Are Objects?

### Definition

In JavaScript, an **object** is a collection of **key–value pairs**.

- **Key (Property name)** → always a **string** (or Symbol)
- **Value** → can be **any data type**
  - number
  - string
  - boolean
  - array
  - function
  - another object

## Objects are used to represent **real-world entities**.

### Basic Object Syntax

```js
const person = {
  name: "John",
  age: 30,
  city: "Bangalore"
};

-> How it works

Key	Value
name	"John"
age	30
city	"Bangalore"

Here:

name, age, city → properties (keys)

"John", 30, "Bangalore" → values

 -> Advantages

Stores related data together

Easy to read and manage

Real-world data modeling

Flexible structure (can add/remove properties anytime)

Disadvantages

Memory usage slightly higher than primitives

Deeply nested objects become hard to maintain

-> Use Cases

User profiles

API responses

Configuration settings

Database-like structures
```

---

# A.2 Object Creation Methods

### JavaScript provides multiple ways to create objects.

```
 Method 1: Object Literal (Most Common)

const student = {
  name: "Alice",
  age: 22,
  course: "MERN Stack"
};
```

## Explanation

The simplest and most readable way to create objects.

## Advantages

Short syntax

Easy to understand

Best performance

Most commonly used

## Disadvantages

Not ideal when creating many similar objects

Use Cases

Static data

Configuration objects

Small applications

## Method 2: Object Constructor (new Object())

```js
const person = new Object();
person.name = "Bob";
person.age = 25;
```

## Explanation

The Object Constructor method creates an object using JavaScript’s built-in Object constructor.

Step-by-step:

new Object() creates an empty object.

Properties are added later using dot notation (or bracket notation).

The object grows dynamically as properties are assigned.

So internally this is similar to:

const person = {};

but written in constructor form.

## How It Works

```
const person = new Object(); // empty object created

person.name = "Bob"; // property added
person.age = 25;     // another property added

Final object becomes:

{
  name: "Bob",
  age: 25
}
```

## Advantages

Allows dynamic property addition

Useful when properties are added step-by-step

Can be created programmatically inside conditions or loops

Built-in JavaScript approach

## Disadvantages

More verbose compared to object literal

Less readable

No performance benefit over {} syntax

Rarely used in modern JavaScript

## Use Cases

When properties are not known initially

Building objects dynamically

Conditional property assignment

## Example:

const user = new Object();

if (true) {
user.name = "John";
}

if (true) {
user.age = 30;
}

## Method 3: Object.create()

```
const prototype = {
  greet: function() {
    console.log("Hello!");
  }
};

const obj = Object.create(prototype);
obj.name = "Charlie";
```

## Explanation

Object.create() is used to create a new object by using another object as its prototype.

Instead of copying properties, JavaScript links the new object to the given prototype object.

This means the new object can access properties and methods from the prototype through the prototype chain.

## How It Works (Step-by-Step)

A prototype object is created containing a method greet.

Object.create(prototype) creates a new empty object.

The new object internally links to prototype.

Even though obj does not have greet directly, it can still use it.

obj.greet(); // Hello!

JavaScript searches like this:

obj → prototype → Object.prototype

If a property is not found in obj, it looks inside its prototype.

Final Object Structure
obj = {
name: "Charlie"
}

But internally:

obj.**proto** === prototype

So obj inherits:

greet()

## Advantages

Enables prototype-based inheritance

Methods are shared (memory efficient)

Avoids duplicating functions for every object

Gives full control over object inheritance

## Disadvantages

Harder to understand for beginners

Prototype chain can be confusing

Debugging inheritance issues may be difficult

## Use Cases

Creating objects that share common behavior

Implementing inheritance manually

Performance optimization when many objects share methods

Advanced JavaScript patterns

## Example (Shared Method)

const animal = {
speak() {
console.log("Animal makes sound");
}
};

const dog = Object.create(animal);
dog.name = "Rocky";

dog.speak(); // Animal makes sound

Here :

dog does not own speak

It inherits it from animal

## Method 4: Constructor Function

```js
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const person1 = new Person("David", 28);
```

## Explanation

A Constructor Function is a normal JavaScript function used as a blueprint to create multiple objects with the same structure.

When the new keyword is used:

A new empty object is created.

this points to that new object.

Properties are assigned to the object.

The object is automatically returned.

## How It Works (Behind the Scenes)

const person1 = new Person("David", 28);

JavaScript internally does:

const person1 = {};
person1.**proto** = Person.prototype;
Person.call(person1, "David", 28);
return person1;

### Final object:

{
name: "David",
age: 28
}

## Advantages

Reusable object structure

Ideal for creating many similar objects

Supports prototype methods (memory efficient)

Foundation of JavaScript OOP (before ES6)

## Disadvantages

Older syntax (pre-ES6)

this keyword can confuse beginners

Requires remembering to use new

## Use Cases

Creating multiple similar objects

Legacy JavaScript applications

Understanding prototype-based OOP

## Example (Adding Shared Method)

Person.prototype.greet = function () {
console.log("Hello " + this.name);
};

person1.greet(); // Hello David

Here, greet is shared by all Person objects.

## Important Rule

Constructor function names usually start with a capital letter:

function Person() {}

This helps developers recognize it should be used with new.

## Method 5: ES6 Class Syntax (Modern Way)

class Person {
constructor(name, age) {
this.name = name;
this.age = age;
}
}

## const person2 = new Person("Eve", 30);

## Explanation

ES6 introduced class syntax, which provides a cleaner and more readable way to create objects using Object-Oriented Programming concepts.

Although it looks different, classes internally still use prototypes.

## How It Works

class defines a blueprint.

constructor() runs automatically when new is used.

Properties are assigned using this.

const person2 = new Person("Eve", 30);

Creates:

{
name: "Eve",
age: 30
}

## Advantages

Cleaner and modern syntax

Easier to understand than constructor functions

Supports OOP concepts (encapsulation, inheritance)

Industry standard in modern JavaScript

## Disadvantages

Prototype behavior is hidden internally

Slight abstraction for beginners learning internals

## Use Cases

Large-scale applications

React / Node.js development

Object-Oriented programming designs

Modern JavaScript projects

## Example (Class Method)

class Person {
constructor(name, age) {
this.name = name;
this.age = age;
}

greet() {
console.log("Hello " + this.name);
}
}

person2.greet(); // Hello Eve

## Methods inside classes automatically go to the prototype.

# A.3 Accessing Object Properties

In JavaScript, object properties can be accessed using **two main methods**:

1. **Dot Notation**
2. **Bracket Notation**

---

## Dot Notation

```js
const user = { name: "John", age: 30 };

console.log(user.name); // "John"
```

✔ Explanation

Dot notation accesses a property using a dot (.) followed by the property name.

Here:

user → object

name → property key

JavaScript directly looks for the name property inside the object.

## Advantages

Simple and clean syntax

Easy to read

Faster to write

Most commonly used method

## Disadvantages

Property name must be known beforehand

Cannot access properties with spaces

Cannot use dynamic property names (variables)

## Use Cases

Accessing fixed properties

Regular object usage

Everyday JavaScript coding

## Bracket Notation

const user = { name: "John", age: 30 };

console.log(user["name"]); // "John"
✔ Explanation

Bracket notation accesses properties using square brackets [].

The property name is written as a string or provided through a variable.

## Dynamic Property Access

const prop = "age";
console.log(user[prop]); // 30

Here:

JavaScript first evaluates prop

Then accesses user["age"]

## Advantages

Supports dynamic property names

Works with variables

Allows spaces or special characters

Supports numeric property names

## Disadvantages

Slightly less readable than dot notation

Requires quotes for property names

## When to Use Bracket Notation

-> Property name has spaces or special characters

const obj = { "full name": "John" };
console.log(obj["full name"]);

-> Property name is stored in a variable

const key = "age";
console.log(user[key]);

-> Property name is a number

const obj = { 1: "One" };
console.log(obj[1]);

## A.4 Adding, Modifying, and Deleting Properties

In JavaScript, objects are **dynamic**, meaning properties can be added, updated, or removed even after the object is created.

---

### Example

```js
const person = { name: "John" };

// Adding
person.age = 30;
person["city"] = "Mumbai";

// Modifying
person.name = "Jane";

// Deleting
delete person.age;
```

## 1. Adding Properties

## Explanation

New properties can be added to an object using dot notation or bracket notation.

person.age = 30;
person["city"] = "Mumbai";

If the property does not exist, JavaScript automatically creates it.

## Advantages

Objects are flexible and expandable

Properties can be added anytime

Useful for dynamic data handling

## Use Cases

Adding user details after login

Building objects step-by-step

Storing API response data dynamically

## 2. Modifying (Updating) Properties

-> Explanation

If a property already exists, assigning a new value will update it.

person.name = "Jane";

JavaScript replaces the old value with the new one.

Before:

{ name: "John" }

After:

{ name: "Jane" }

## Advantages

Easy data updates

No special method required

Direct reassignment

## Use Cases

Updating profile information

Changing application state

Editing stored data

## 3. Deleting Properties

-> Explanation

The delete operator removes a property from an object.

delete person.age;

After deletion, the property no longer exists in the object.

## Advantages

Removes unnecessary data

Helps clean objects dynamically

## Disadvantages

Can affect performance if overused

May break logic if property is expected elsewhere

## Use Cases

Removing temporary data

Cleaning API payloads

Resetting object structure

## Object State After Each Step

Initial Object
{ name: "John" }
After Adding
{ name: "John", age: 30, city: "Mumbai" }
After Modifying
{ name: "Jane", age: 30, city: "Mumbai" }
After Deleting
{ name: "Jane", city: "Mumbai" }

## Important Notes

Objects in JavaScript are mutable (can be changed after creation).

Adding and modifying use assignment (=).

Deleting uses the delete keyword.

## A.5 Object Methods

In JavaScript, objects can store **functions as properties**.  
These functions are called **methods**.

A method allows an object to perform actions or behaviors.

---

### Example

```js
const calculator = {
  add: function (a, b) {
    return a + b;
  },

  subtract(a, b) {
    // ES6 shorthand method
    return a - b;
  },
};

console.log(calculator.add(5, 3)); // 8
```

calculator → object

add → method

(5, 3) → arguments passed to the method

## Ways to Define Object Methods

1️. Traditional Function Syntax
add: function(a, b) {
return a + b;
}

Older and explicit way of defining methods.

## 2️. ES6 Shorthand Method Syntax

subtract(a, b) {
return a - b;
}

Modern and cleaner syntax introduced in ES6.

Both versions work the same way.

## Advantages

Groups data and behavior together

Improves code organization

Makes objects more powerful

Helps implement Object-Oriented Programming concepts

## Disadvantages

Overusing large methods inside objects can reduce readability

this keyword inside methods may confuse beginners

## Use Cases

Utility objects (calculator, formatter, validator)

User actions (login, logout)

Game characters with actions

API handling objects

## Example Using this Keyword

Methods often use this to access object properties.

const user = {
name: "John",
greet() {
console.log("Hello " + this.name);
}
};

user.greet(); // Hello John

Here:

this.name refers to the current object's property.

## A.6 The this Keyword in Objects

In JavaScript, the **this keyword** refers to the **object that is executing the current function**.

It allows object methods to access and work with the object's own properties.

---

### Example

```js
const person = {
  name: "John",
  greet: function () {
    console.log("Hello, I am " + this.name);
  },
};

person.greet(); // "Hello, I am John"
```

## Explanation

greet is a method of the person object.

Inside the method, this refers to the object that called the method.

Since person.greet() is called, this points to person.

## Explanation

greet is a method of the person object.

Inside the method, this refers to the object that called the method.

Since person.greet() is called, this points to person.

So :
this.name === person.name

---

## How JavaScript Decides this

this depends on how a function is called, not where it is written.

Function Call Value of this
obj.method() obj
Normal function call Global object / undefined (strict mode)
Event handler Element triggering event
Class method Instance of class

## Why this Is Useful

Without this, methods cannot access object properties dynamically.

Example without this (bad practice):

console.log(person.name);

This tightly couples code to one object.

Using this makes methods reusable.

## Advantages

Access object properties easily

Enables reusable methods

Essential for Object-Oriented Programming

Keeps data and behavior connected

## Common Confusion

this changes depending on how the function is invoked.

Beginners often assume this always refers to the object where it is written — which is incorrect.

## Important: Arrow Functions and this

Arrow functions do NOT have their own this.

They inherit this from their surrounding (lexical) scope.

## Example (Arrow Function Problem)

const person = {
name: "John",
greet: () => {
console.log(this.name);
}
};

person.greet(); // undefined

### Why It Happens

Arrow functions do not bind their own this.

this refers to the outer scope (usually the global object or undefined in strict mode).

Therefore, this.name is not found inside the object.

## Correct Way (Use Regular Function)

const person = {
name: "John",
greet() {
console.log(this.name);
}
};

person.greet(); // John

## Best Practice

-> Use regular functions for object methods.

-> Avoid arrow functions when you need this inside objects.

## Summary

this refers to the object executing the current function.

It allows methods to access object properties.

Arrow functions do not create their own this.

Always use regular functions for object methods that depend on this.

## A.7 Object Built-in Methods

JavaScript provides several **built-in Object methods** that help us inspect, copy, protect, and manage object properties efficiently.

---

## 1. Object.keys()

Returns an array containing all **property names (keys)** of an object.

```js
const person = { name: "John", age: 30, city: "Delhi" };

console.log(Object.keys(person));
// ["name", "age", "city"]
```

## Explanation

Extracts only the keys from an object.

## Advantages

Useful for looping through object properties

Helps when keys are needed dynamically

## Use Cases

Iterating over object properties

Validation checks

Dynamic UI rendering

## 2. Object.values()

```
Returns an array containing all property values.

const person = { name: "John", age: 30, city: "Delhi" };

console.log(Object.values(person));
// ["John", 30, "Delhi"]
```

## Explanation

Extracts values from the object while ignoring keys.

## Advantages

Easy access to all stored values

Useful for calculations and transformations

## Use Cases

Summing numeric values

Displaying object data lists

## 3. Object.entries()

Returns an array of [key, value] pairs.

const person = { name: "John", age: 30 };

console.log(Object.entries(person));
// [["name", "John"], ["age", 30]]

## Explanation

Converts an object into an array format.

## Advantages

Perfect for loops using destructuring

Easy object-to-array conversion

## Use Cases

for (const [key, value] of Object.entries(person)) {
console.log(key, value);
}

## 4. Object.assign()

Copies properties from one or more source objects into a target object.

const target = { a: 1 };
const source = { b: 2, c: 3 };

Object.assign(target, source);

console.log(target);
// { a: 1, b: 2, c: 3 }

-> Explanation :

Merges objects by copying properties.

## Advantages

Combines multiple objects

Creates shallow copies

Useful for object cloning

## Note

Performs a shallow copy, not deep copy.

## Use Cases

Merging configuration objects

Updating state objects

## Object.freeze()

Prevents any modification to an object.

```js
const obj = { name: "John" };

Object.freeze(obj);

obj.name = "Jane"; // No effect
console.log(obj.name); // "John"
```

## Explanation

After freezing an object:

New properties cannot be added

Existing properties cannot be deleted

Existing properties cannot be modified

The object becomes completely immutable.

## Advantages

Protects object data from accidental changes

Ensures immutability

Useful for constant or fixed data

## Use Cases

Configuration objects

Application constants

Preventing unintended state changes

Object.seal()

Prevents adding or deleting properties but allows modification of existing ones.

const obj = { name: "John" };

Object.seal(obj);

obj.name = "Jane"; // Works
obj.age = 30; // No effect
delete obj.name; // No effect
Explanation

## After sealing:

Cannot add new properties

Cannot delete properties

Existing property values can still be updated

The structure of the object becomes fixed.

## Advantages

Maintains object structure

Allows controlled updates

## Use Cases

Objects with fixed schema

Controlled data updates

## Object.hasOwnProperty()

Checks whether an object directly contains a specific property.

const person = { name: "John" };

console.log(person.hasOwnProperty("name")); // true
console.log(person.hasOwnProperty("age")); // false
Explanation

Returns true only if the property exists directly inside the object, not in its prototype chain.

## Advantages

Reliable property checking

Avoids prototype inheritance confusion

Use Cases

Property validation

Safe object iteration

## Object.getOwnPropertyNames()

Returns an array of all property names, including non-enumerable properties.

const obj = { a: 1, b: 2 };

console.log(Object.getOwnPropertyNames(obj));
// ["a", "b"]
Explanation

Similar to Object.keys(), but also includes properties that are not enumerable.

## Advantages

Complete inspection of object properties

Helpful for debugging and advanced operations

Use Cases

Deep object inspection

Library or framework development

## A.8 Checking Property Existence

In JavaScript, there are multiple ways to check whether a property exists inside an object.

---

### Example Object

```js
const person = { name: "John", age: 30 };
```

## Method 1: hasOwnProperty()

console.log(person.hasOwnProperty("name")); // true
Explanation

## Checks whether the object directly owns the specified property.

It returns:

true → if the property exists in the object itself

false → if the property does not exist

It does not check properties inherited from the prototype.

## Advantages

Reliable and safe property checking

Avoids prototype chain confusion

## Disadvantages

Slightly longer syntax

## Use Cases

Validating object data

Safe iteration over object properties

## Method 2: in Operator

console.log("name" in person); // true
Explanation

Checks whether a property exists anywhere in the object, including its prototype chain.

Returns:

true if property exists (own or inherited)

false otherwise

## Example:

console.log("toString" in person); // true (inherited from prototype)
Advantages

Simple syntax

Checks both own and inherited properties

## Disadvantages

May return true for inherited properties when not desired

## Use Cases

Checking general property availability

Prototype-based objects

## Method 3: undefined Check

console.log(person.name !== undefined); // true
Explanation

Checks if accessing a property returns something other than undefined.

If property does not exist, JavaScript returns undefined.

## Advantages

Very simple and quick check

Easy to write

Disadvantages

Not fully reliable

## Example problem:

const obj = { name: undefined };

console.log(obj.name !== undefined); // false

Here property exists but value is undefined, causing incorrect result.

## Use Cases

Quick checks when value is guaranteed not to be undefined

## A.9 Object Destructuring

Object destructuring is a JavaScript feature that allows you to **extract properties from objects** and store them directly into variables.

It makes code shorter, cleaner, and easier to read.

---

### Example Object

```js
const person = { name: "John", age: 30, city: "Mumbai" };
```

```js
const { name, age } = person;

console.log(name); // "John"
console.log(age); // 30
```

## Explanation

Variable names must match the object property names.

JavaScript automatically extracts values based on matching keys.

Equivalent traditional code:

const name = person.name;
const age = person.age;
Advantages

Cleaner syntax

Reduces repetitive code

Improves readability

## Use Cases

Extracting API response data

Function parameters

Working with large objects

Renaming During Destructuring
const { name: fullName, age: years } = person;

console.log(fullName); // "John"
Explanation

### You can rename variables while extracting values.

Format:

{ originalProperty: newVariableName }

Here:

name → property

fullName → new variable name

Advantages

Avoids variable name conflicts

Improves clarity in large programs

## Use Cases

When variable names already exist

Better semantic naming

Default Values
const { name, country = "India" } = person;

console.log(country); // "India"
Explanation

If a property does not exist in the object, a default value is assigned.

Since country is not present in person, "India" is used.

## Advantages

Prevents undefined values

Makes code safer

## Use Cases

Optional API fields

Configuration settings

Rest Operator (...rest)
const { name, ...rest } = person;

console.log(rest);
// { age: 30, city: "Mumbai" }
Explanation

The rest operator collects the remaining properties into a new object.

Here:

name is extracted separately

Remaining properties go into rest

Advantages

Easy object splitting

Cleaner data manipulation

## Use Cases

Removing specific properties

Passing remaining data forward

State management (React)

## Important Rules

Variable names must match property names unless renamed.

Order does not matter in object destructuring.

Default values work only when property is undefined.

## A.10 Nested Objects

A **nested object** is an object that contains another object as one of its property values.

This allows us to organize complex or related data in a structured way.

---

### Example

```js
const user = {
  name: "John",
  address: {
    street: "123 Main St",
    city: "Bangalore",
    pincode: 560001,
  },
};
```

## Explanation

1. user is the main object.

2. address is another object stored inside user.

3. This creates a parent → child relationship.

## Accessing Nested Properties

console.log(user.address.city); // "Bangalore"

## Explanation

JavaScript accesses nested values step-by-step:

user.address → retrieves the inner object

.city → accesses the property inside that object

## Advantages

Organizes related data together

Represents real-world hierarchical data

Improves data structure clarity

## Disadvantages

Deep nesting can reduce readability

Accessing deeply nested values can become lengthy

Use Cases

User profiles

API responses

Address or location data

Complex application state

## Nested Destructuring

You can extract values directly from nested objects using destructuring.

```js
const {
  address: { city, pincode },
} = user;

console.log(city); // "Bangalore"
console.log(pincode); // 560001
```

## Explanation :

First accesses address

Then extracts city and pincode from it

## Creates variables directly without multiple dot accesses

Equivalent traditional code:

const city = user.address.city;
const pincode = user.address.pincode;
Important Notes

## Property names must match during destructuring.

Nested destructuring does not create a variable named address unless explicitly declared.

Be careful when nested properties may not exist (can cause errors).

Example safer access (optional chaining):

console.log(user.address?.city);

## A.11 Shallow Copy vs Deep Copy

When copying objects in JavaScript, there are two main types of copying:

1. **Shallow Copy**
2. **Deep Copy**

Understanding the difference is important because objects store **references** for nested data.

---

## Shallow Copy

A **shallow copy** copies only the **first level** of an object.

Nested objects are **not copied** — instead, their references are shared between the original and the copy.

---

### Example

```js
const original = { a: 1, b: { c: 2 } };

// Method 1: Object.assign()
const copy1 = Object.assign({}, original);

// Method 2: Spread operator
const copy2 = { ...original };
```

## Both copy1 and copy2 are shallow copies.

What Happens Internally
original.b -> { c: 2 }

copy1.b ─> same reference

copy2.b ─> same reference

Proof (Shared Reference)

copy1.b.c = 3;

console.log(original.b.c); // 3 (affected!)

Changing the nested object in the copy also changes the original.

## Advantages

Fast and memory efficient

Easy to create

Suitable for flat objects

Disadvantages

Nested objects remain linked

Can cause unexpected data changes

## Use Cases

Simple objects without nesting

Performance-sensitive operations

Temporary object duplication

## Deep Copy

A deep copy creates a completely independent copy of an object.

All nested objects are also copied, so no references are shared.

## Method 1: JSON Methods

```js
const original = { a: 1, b: { c: 2 } };

const deepCopy = JSON.parse(JSON.stringify(original));
Explanation

JSON.stringify() converts object → string

JSON.parse() converts string → new object
```

This creates a fully independent copy.

Limitation

JSON method does not work correctly with:

Functions

Date objects

undefined

Map, Set

Circular references

## Advantages

Simple deep copy solution

Creates independent objects

## Method 2: Manual Recursive Function

```js
function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;

  const clone = Array.isArray(obj) ? [] : {};

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = deepClone(obj[key]);
    }
  }

  return clone;
}
```

## Explanation

Checks if value is primitive → return directly

Creates array/object clone

Recursively copies each property

Ensures nested objects are fully duplicated

## Advantages

Works for nested structures

Fully independent copy

Customizable logic

Disadvantages

More complex implementation

Slightly slower for very large objects

## Shallow Copy vs Deep Copy Comparison

Feature Shallow Copy Deep Copy
Copies first level Yes Yes
Copies nested objects No (reference shared) Yes
Independent objects No Yes
Performance Faster Slower
Memory usage Low Higher
Visual Understanding
Shallow Copy

original.b -> { c: 2 }

copy.b -> same object

Deep Copy

original.b -> { c: 2 }

copy.b -> new separate object

## A.12 Computed Property Names

Computed property names allow you to **dynamically create object property names** using expressions.

Instead of writing fixed keys, JavaScript evaluates an expression inside square brackets `[]` and uses the result as the property name.

---

### Example

```js
const propName = "age";

const person = {
  name: "John",
  [propName]: 30,
  ["full" + "Name"]: "John Doe",
};

console.log(person.age); // 30
console.log(person.fullName); // "John Doe"
```

## Explanation

[propName] → JavaScript evaluates the variable propName.

Since propName = "age", the property becomes:

age: 30

["full" + "Name"] → expression is evaluated first.

## Result becomes:

fullName: "John Doe"

So the final object looks like:

{
name: "John",
age: 30,
fullName: "John Doe"
}
Why Square Brackets?

Square brackets tell JavaScript:

"Evaluate this expression first, then use the result as the property name."

Without brackets:

propName: 30

This would create a literal key named "propName" instead of "age".

## Advantages

Dynamic property creation

Reduces repetitive code

Useful for configurable objects

Supports expressions and variables

## Disadvantages

Can reduce readability if overused

Harder to debug complex expressions

## Use Cases

Dynamic Keys from Variables

```js
const key = "score";

const obj = {
  [key]: 100
};
Creating Properties Based on Conditions
const type = "admin";

const user = {
  ["is" + type]: true
};

console.log(user.isadmin); // true
Loop-Based Object Creation
const fields = ["name", "age"];

const obj = {};

fields.forEach(field => {
  obj[field] = "value";
});
```

(Computed property names are often used in similar dynamic scenarios.)

# Object.defineProperty() in JavaScript

## What is Object.defineProperty() ?

Object.defineProperty() is used to **create or modify an object property** with full control over how that property behaves.

Normal property creation:

```js
obj.name = "John";
```

This creates a property with default behavior.

But Object.defineProperty() allows you to control:

Whether the value can change

Whether the property appears in loops

Whether the property can be deleted or reconfigured

## Syntax

Object.defineProperty(object, propertyName, descriptor);

object → target object

propertyName → property to add or modify

descriptor → configuration settings

## Example Code

```js
const obj = {};

Object.defineProperty(obj, "name", {
  value: "John",
  writable: false, // Cannot be changed
  enumerable: true, // Shows in loops
  configurable: false, // Cannot be deleted or redefined
});

obj.name = "Jane"; // No effect
console.log(obj.name); // "John"
```

# A.14 Iterating Over Objects in JavaScript

## Iterating Objects using for...in Loop

The for...in loop is used to **iterate over the enumerable properties (keys)** of an object.

---

## Example

```js
const person = { name: "John", age: 30, city: "Delhi" };

for (let key in person) {
  console.log(key + ": " + person[key]);
}
```

### Alternative Ways to Iterate Objects

```js
Using Object.keys()
Object.keys(person).forEach(key => {
  console.log(key, person[key]);
});
Using Object.entries()
Object.entries(person).forEach(([key, value]) => {
  console.log(key, value);
});
```
