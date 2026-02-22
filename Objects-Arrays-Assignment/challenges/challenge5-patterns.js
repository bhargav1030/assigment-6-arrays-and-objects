// Challenge 5: Advanced Object Patterns

// Task 5.1: Implement a private variable pattern using closures.

function createCounter() {
    // Private variable
    let count = 0;

    // Public methods (privileged methods)
    return {
        increment: function () {
            count++;
            return count;
        },
        decrement: function () {
            count--;
            return count;
        },
        getCount: function () {
            return count;
        }
    };
}

// Usage
const counter = createCounter();

console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.getCount());  // 2
console.log(counter.count);       // undefined (not accessible)


// Task 5.2: Create a singleton object pattern.
const Singleton = (function () {
    let instance;

    function createInstance() {
        return {
            timestamp: new Date(),
            sayHello() {
                return "Hello from Singleton!";
            }
        };
    }

    return {
        getInstance() {
            if (!instance) {
                instance = createInstance();
            }
            return instance;
        }
    };
})();

// Usage
const instance1 = Singleton.getInstance();
const instance2 = Singleton.getInstance();

console.log(instance1 === instance2); // true


// Task 5.3: Implement object inheritance using Object.create().

// Basic Inheritance with Object.create()

// Parent object
const animal = {
    type: "Unknown",
    speak() {
        return `${this.type} makes a sound.`;
    }
};

// Create child object inheriting from animal
const dog = Object.create(animal);

dog.type = "Dog";
dog.bark = function () {
    return "Woof!";
};

console.log(dog.speak()); // "Dog makes a sound."
console.log(dog.bark());  // "Woof!"

// 2. Overriding Parent Methods

const person = {
    greet() {
        return `Hi, I'm ${this.name}`;
    }
};

const student = Object.create(person, {
    name: {
        value: "Alice",
        writable: true,
        enumerable: true,
        configurable: true
    },
    grade: {
        value: "A",
        writable: true,
        enumerable: true,
        configurable: true
    }
});

console.log(student.greet()); // "Hi, I'm Alice"
console.log(student.grade);   // "A"