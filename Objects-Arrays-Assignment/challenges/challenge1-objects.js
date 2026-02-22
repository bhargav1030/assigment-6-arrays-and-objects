// Task 1.1: Create a function mergeObjects(obj1, obj2) that merges two objects. If both
// have the same key, the value from obj2 should override obj1.

obj1={name:"bhargav",skill:"python",age:23,kj:"bjh"}
obj2 ={name:"bhargav kumar",skill:"java",age:23,status:"engineer"}
function mergeObjects(obj1, obj2){
    let newObj = {...obj1,...obj2}; //{name:"bhargav",skill:"python",age:23,kj:"bjh"},
    //in above line i used spread in that 
    console.log(newObj);
}

mergeObjects(obj1,obj2);



// Task 1.2: Create a function deepEqual(obj1, obj2) that checks if two objects are deeply
// equal (including nested objects).


function deepEqual(obj1, obj2) {

    // If both references are exactly same (primitive or same object)
    if (obj1 === obj2) return true;

    //  If either is null OR not an object → they can't be deeply equal
    // typeof null === "object" → so we must check null separately
    if (
        obj1 === null ||
        obj2 === null ||
        typeof obj1 !== "object" ||
        typeof obj2 !== "object"
    ) {
        return false;
    }

    //  Get all keys of both objects
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);

    //  If number of keys is different → objects not equal
    if (keys1.length !== keys2.length) return false;

    //  Check every key
    for (let key of keys1) {

        // If obj2 does not have same key → not equal
        if (!keys2.includes(key)) return false;

        // Recursively compare values (important for nested objects)
        if (!deepEqual(obj1[key], obj2[key])) {
            return false;
        }
    }

    // If all checks passed → deeply equal
    return true;
}


// Task 1.3: Create a function flattenObject(obj) that flattens a nested object.
// // Example:
// const nested = {
// a: 1,
// b: {
// c: 2,
// d: {
// e: 3
// }
// }
// };
// // Result: { a: 1, &quot;b.c&quot;: 2, &quot;b.d.e&quot;: 3 }


function flattenObject(obj, parentKey = "", result = {}) {

    // Loop through every key in the current object
    // We are traversing one level at a time
    for (let key in obj) {

        // Construct the new key path
        // If parentKey exists → add dot notation
        // Example:
        // parentKey = "b"
        // key = "c"
        // newKey = "b.c"
        //
        // If parentKey is empty (top level)
        // newKey = "a"
        const newKey = parentKey
            ? `${parentKey}.${key}`
            : key;

        /*
        Now we check:
        Is the current value another object?

        typeof obj[key] === "object"
            → because arrays & objects both return "object"

        obj[key] !== null
            → because typeof null === "object"
              so we must explicitly exclude null

        !Array.isArray(obj[key])
            → because we don't want to flatten arrays here
              (optional behavior depending on requirement)
        */
        if (
            typeof obj[key] === "object" &&
            obj[key] !== null &&
            !Array.isArray(obj[key])
        ) {

            // If it's a nested object,
            // we recursively call flattenObject
            // passing:
            // 1️⃣ current nested object
            // 2️⃣ updated key path
            // 3️⃣ same result object (important!)
            //
            // Why same result?
            // So all flattened values accumulate in one object.
            flattenObject(obj[key], newKey, result);

        } else {

            /*
            If value is:
            - primitive (number, string, boolean, undefined)
            - null
            - array (based on our condition)

            Then assign directly.
            */
            result[newKey] = obj[key];
        }
    }

    // After loop completes,
    // return accumulated flattened object
    return result;
}




// Task 1.4: Create a function groupBy(array, key) that groups an array of objects by a
// specific key.
// const users = [
// { name: &quot;John&quot;, age: 25 },
// { name: &quot;Jane&quot;, age: 30 },
// { name: &quot;Bob&quot;, age: 25 }
// ];
// // groupBy(users, &quot;age&quot;) should return:
// // {
// // 25: [{ name: &quot;John&quot;, age: 25 }, { name: &quot;Bob&quot;, age: 25 }],
// // 30: [{ name: &quot;Jane&quot;, age: 30 }]
// }



function groupBy(array, key) {
    // reduce() will transform array → object
    return array.reduce((acc, curr) => {

        // Step 1: Get the value of the key dynamically
        // Example: curr = { name: "John", age: 25 }
        // key = "age"
        // groupKey = 25
        const groupKey = curr[key];

        // Step 2: Check if this key already exists in accumulator
        // If not, initialize it with an empty array
        if (!acc[groupKey]) {
            acc[groupKey] = [];
        }

        // Step 3: Push current object into corresponding group
        acc[groupKey].push(curr);

        // Step 4: Return accumulator for next iteration
        return acc;

    }, {}); // Initial value of accumulator = empty object
}


// Task 1.5: Create a function objectDiff(obj1, obj2) that returns an object with only the
// properties that differ between two objects.

function objectDiff(obj1, obj2) {

    // This object will store all differences
    const result = {};

    // Loop through all keys of obj2
    // (we compare what has changed or added in obj2)
    for (let key in obj2) {

        // Get values from both objects for the same key
        const val1 = obj1[key]; // value in first object
        const val2 = obj2[key]; // value in second object

        // --------------------------------------------------
        // STEP 1: Check if both values are objects (for deep comparison)
        // --------------------------------------------------
        if (
            typeof val1 === "object" && val1 !== null &&   // val1 is object and not null
            typeof val2 === "object" && val2 !== null      // val2 is object and not null
        ) {

            // Recursively find differences inside nested objects
            const nestedDiff = objectDiff(val1, val2);

            // Only add to result if there are actual differences inside
            // Object.keys() gives number of changed keys
            if (Object.keys(nestedDiff).length > 0) {
                result[key] = nestedDiff;
            }
        } 
        // --------------------------------------------------
        // STEP 2: Primitive comparison (number, string, boolean, etc.)
        // --------------------------------------------------
        else if (val1 !== val2) {

            // If values are different OR key doesn't exist in obj1
            // store the value from obj2
            result[key] = val2;
        }

        // --------------------------------------------------
        // NOTE:
        // If values are equal → do nothing (skip)
        // --------------------------------------------------
    }

    // Return final object containing only differences
    return result;
}
