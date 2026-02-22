********D.1 Object Interview Questions (60 Questions)********
###Basic Level (1-20)###
================================================================================================================================================================
1. What is an object in JavaScript?

An object in JavaScript is a mutable, unordered collection of key-value pairs where keys are strings (or Symbols) and values can be any data type—primitives, arrays, functions, or nested objects. Unlike arrays (index-based), objects use named properties for structured data, making them perfect for modeling real-world entities with related data and behavior.

Real Interview Example: In a ride-sharing app like Uber, represent a driver:

javascript
const driver = {
    id: 456,
    name: 'Ravi Kumar',
    location: { lat: 12.97, lng: 77.59 },  // Nested object
    ratings: [4.8, 4.9, 4.7],
    calculateAvgRating() {  // Method (function property)
        return this.ratings.reduce((a, b) => a + b) / this.ratings.length;
    }
};

console.log(driver.calculateAvgRating());  // 4.8
Interview Tip: Stress objects are reference types—const a = {}; const b = a; b.prop = 1; mutates a. Used everywhere: API responses, DOM elements (document.body), React state.
----------------------------------------------------------------------------------------------------------------------
2. What are the different ways to create objects?

Four primary ways: object literals (simplest), constructor functions, Object.create() (prototypal), and ES6 classes (syntactic sugar over constructors). Choose based on reusability—literals for one-offs, constructors/classes for multiple instances.

Real Interview Example: E-commerce product catalog:

javascript
// 1. Object literal - quick config
const product1 = { id: 1, name: 'iPhone', price: 999 };

// 2. Constructor function - reusable
function Product(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.discount = function() { return this.price * 0.9; };
}
const product2 = new Product(2, 'Laptop', 1299);

// 3. Object.create() - prototype inheritance
const productProto = {
    display() { return `${this.name} - $${this.price}`; }
};
const product3 = Object.create(productProto);
product3.id = 3; product3.name = 'Tablet'; product3.price = 499;

// 4. ES6 Class - modern, clean
class ProductClass {
    constructor(id, name, price) {
        this.id = id; this.name = name; this.price = price;
    }
    discount() { return this.price * 0.9; }
}
const product4 = new ProductClass(4, 'Watch', 299);
Interview Tip: Classes are preferred in teams (better debugging), but understand new binds this and returns the instance.

----------------------------------------------------------------------------------------------------------------------

3. What is the difference between dot notation and bracket notation?

Dot notation (obj.prop) requires valid identifiers (no spaces, starts with letter/$/_), is faster/readable for static keys. Bracket notation (obj['prop']) accepts any string expression, variables, computed keys—essential for dynamic access or invalid identifiers.

Real Interview Example: Dynamic form processor in a job portal:

javascript
const candidate = { name: 'Priya', 'years exp': 5, skills: ['JS', 'React'] };

// Dot notation - known, valid keys
console.log(candidate.name);        // 'Priya'
candidate.salary = 75000;           // Add property

// Bracket fails? No, but dot CAN'T for spaces
// candidate.years exp = 6;         // SyntaxError!

// Bracket notation - dynamic/variable keys
const field = prompt('Enter field:');  // User inputs 'years exp'
candidate[field] = 6;

const skillsMap = { frontend: 'React', backend: 'Node' };
for (let type in skillsMap) {
    candidate[`${type}Skill`] = skillsMap[type];  // 'frontendSkill': 'React'
}

console.log(candidate);
// { name: 'Priya', 'years exp': 6, skills: [...], salary: 75000, frontendSkill: 'React'... }
Scenario	                Dot Notation	                Bracket Notation	                Use Case
Static valid key	           user.id ✓	                 user['id'] ✓	             API: response.data.id
Variable key	               Error	                     user[field] ✓	           Forms: data[inputName] = value
Spaces/special chars	      Invalid	                     user['first name'] ✓	        External JSON
Computed	                  Error                       	user['prop' + num] ✓	        Loops: obj[i]

Interview Tip: Performance: dot > bracket (parsing overhead). Always validate keys: if (key in obj) before access.
----------------------------------------------------------------------------------------------------------------------

4. How do you add a property to an object?
Use assignment with dot (obj.prop = value) or brackets (obj['prop'] = value). Objects are dynamic—no predefined schema required. Properties are added immediately, enumerable by default.

Real Interview Example: User preference manager in a music streaming app (like Spotify):

javascript
const userPrefs = { theme: 'dark', volume: 0.8 };

// Dot - static prefs
userPrefs.notifications = true;

// Bracket - from API/user input
const newFeature = 'autoplay';
const setting = true;
userPrefs[newFeature] = setting;  // userPrefs['autoplay'] = true

// Method addition
userPrefs.toggleTheme = function() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
};

userPrefs.toggleTheme();
console.log(userPrefs.theme);  // 'light'
Interview Tip: Check existence: if (!('key' in obj)) obj.key = default;. In React, prefer immutable updates: { ...obj, newProp: value }.

----------------------------------------------------------------------------------------------------------------------

5. How do you delete a property from an object?
delete obj.prop or delete obj['prop']—removes own enumerable properties permanently (sets to undefined doesn't). Returns true on success, false for non-configurable props. Doesn't affect prototypes or arrays (creates holes).

Real Interview Example: Data sanitization before API send in healthcare app:

javascript
const patient = {
    id: 789,
    name: 'Anita Sharma',
    diagnosis: 'Flu',           // Permanent
    tempNotes: 'Call if fever >102',  // Temporary from form
    ssn: '123-45-6789'         // Sensitive - delete always
};

// Single delete
delete patient.tempNotes;

// Dynamic bulk delete
const sensitive = ['ssn', 'tempNotes'];
sensitive.forEach(key => delete patient[key]);

// Modern alternative (immutable)
const { ssn, tempNotes, ...safePatient } = patient;

console.log(safePatient); 
// { id: 789, name: 'Anita Sharma', diagnosis: 'Flu' }
Interview Tip: Edge cases—delete on non-existent returns true; fails on Object.freeze() or defineProperty(writable: false). Use destructuring for bulk/modern code. Verify: 'prop' in obj === false.

----------------------------------------------------------------------------------------------------------------------

6. What does the delete operator return?
 The delete operator returns a boolean: true if the property is successfully deleted or doesn't exist, false if the property is non-configurable (e.g., from Object.defineProperty with configurable: false) or in strict mode when deletion fails. It never throws in non-strict mode but signals failure via false.

Real Interview Example: In a config manager for a SaaS dashboard, validate deletions:

javascript
const config = { theme: 'dark', debug: true };

// Normal property - returns true
console.log(delete config.debug);  // true
console.log(config);  // { theme: 'dark' }

// Non-configurable (locked prop)
Object.defineProperty(config, 'version', {
    value: '1.0',
    configurable: false
});
console.log(delete config.version);  // false
console.log(config.version);  // Still '1.0'

// Non-existent - returns true (no error)
console.log(delete config.cache);  // true
Interview Tip: Always check return value in loops: if (delete obj[key]) console.log('Removed');. In strict mode ('use strict';), non-configurable deletions throw TypeError.
----------------------------------------------------------------------------------------------------------------------

7. What is the difference between obj.property and obj[&quot;property&quot;]?
obj.property (dot notation) uses a static, valid identifier (no spaces, starts with letter/$/_)—faster, more readable. obj["property"] (bracket notation) evaluates any expression as a string key, supports variables, spaces, or computed names—more flexible but slightly slower.

Real Interview Example: User profile editor in a social media app:

javascript
const profile = { name: 'Ajay', age: 28 };

// Dot notation - compile-time known keys
profile.age = 29;
console.log(profile.age);  // 29

// Bracket notation - runtime/dynamic
const field = 'phone';  // From form input
profile[field] = '+91-9876543210';

const update = { skill: 'JavaScript' };
const propName = 'top' + update.skill;
profile[propName] = 'Expert';  // profile['topJavaScript'] = 'Expert'

console.log(profile);
// { name: 'Ajay', age: 29, phone: '+91-9876543210', topJavaScript: 'Expert' }
Interview Tip: Use dot for fixed props (user.id), brackets for loops/APIs (data[response.field]). Test: obj['prop-name'] works, obj.prop-name is syntax error.


----------------------------------------------------------------------------------------------------------------------
8. Can object keys be numbers? If yes, how do you access them?
 Yes, keys are always coerced to strings, so numbers become string keys ("123"). Access via brackets only (obj["123"] or obj[123]—auto-converted); dot notation fails (obj.123 is invalid syntax).

Real Interview Example: Inventory system with numeric IDs:

javascript
const inventory = {
    "101": { name: 'Laptop', stock: 5 },  // Numeric key as string
    "A102": { name: 'Mouse', stock: 20 }
};

// Add numeric key
inventory[202] = { name: 'Keyboard', stock: 15 };  // Key: "202"

// Access - bracket only
console.log(inventory[101].name);  // 'Laptop'
console.log(inventory["202"].name);  // 'Keyboard'

// Loop numeric keys
for (let id in inventory) {
    if (!isNaN(id)) console.log(`ID ${id}: ${inventory[id].stock}`);
}
Interview Tip: JSON.stringify preserves numeric strings. Distinguish from arrays: {1: 'one'} ≠ [undefined, 'one']. Use parseInt(key) for numeric logic.
----------------------------------------------------------------------------------------------------------------------

9. What are object methods?
Object methods are functions stored as object properties, executed with this bound to the object. They're used for object-specific behavior, encapsulating data and actions—like class methods but on plain objects.

Real Interview Example: Bank account simulator:

javascript
const account = {
    balance: 1000,
    deposit(amount) {  // Method definition
        this.balance += amount;
        return this.balance;
    },
    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            return this.balance;
        }
        return 'Insufficient funds';
    },
    getSummary() {
        return `Balance: $${this.balance}`;
    }
};

console.log(account.deposit(500));  // 1500
console.log(account.withdraw(200));  // 1300
console.log(account.getSummary());  // 'Balance: $1300'

Interview Tip: ES6 shorthand: { deposit(amount) { ... } }. Arrow functions break this—avoid in methods. Pass methods: setTimeout(account.deposit.bind(account), 1000).

----------------------------------------------------------------------------------------------------------------------

10. What is the this keyword in object methods?
In object methods, this refers to the object the method is called on (dynamic binding). It provides access to other properties/methods. Context changes with call/apply/bind, lost in arrows or detached assignments.

Real Interview Example: Shopping cart with tax calculation:

javascript
const cart = {
    items: [{ price: 100 }, { price: 200 }],
    subtotal() {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    },
    total() {
        const sub = this.subtotal();  // 'this' accesses sibling method
        return sub + (sub * 0.18);  // 18% GST
    }
};

console.log(cart.total());  // 378 (300 + 54% tax)

// Lost 'this' if detached
const detached = cart.total;
console.log(detached());  // NaN (this = undefined/global)

// Fix with bind
const boundTotal = cart.total.bind(cart);
console.log(boundTotal());  // 378
Interview Tip: Arrow methods: total: () => this.subtotal() uses lexical this (outer scope). Interview trap: const obj = { m: function() { return this } }; new obj.m() === window.


----------------------------------------------------------------------------------------------------------------------

11. What is Object.keys()? What does it return?
Object.keys(obj) returns an array of the object's own enumerable property names (keys as strings). It doesn't include prototype properties or non-enumerable ones—shallow, order per insertion (ES2015+).

Real Interview Example: User permissions checker in an admin panel:

javascript
const user = {
    name: 'Priya',
    role: 'admin',
    canEdit: true,
    canDelete: true
};

// Get keys array
const keys = Object.keys(user);
console.log(keys);  // ['name', 'role', 'canEdit', 'canDelete']

// Practical use: Check permissions dynamically
function hasPermission(permission) {
    return Object.keys(user).includes(permission);
}

console.log(hasPermission('canDelete'));  // true

// Iterate/transform
const userData = Object.keys(user).reduce((acc, key) => {
    acc[key] = typeof user[key];
    return acc;
}, {});
console.log(userData);  // { name: 'string', role: 'string', ... }

Interview Tip: Compare Object.values(obj) (values array), Object.entries(obj) (key-value pairs). For prototypes: Object.getOwnPropertyNames(). Filter: Object.keys(obj).filter(k => obj[k] > 10).
----------------------------------------------------------------------------------------------------------------------

12. What is Object.values()? What does it return?
Object.values(obj) returns an array of the object's own enumerable property values (in insertion order, ES2017+). Unlike Object.keys(), it skips keys and gives direct values—perfect for summing totals or mapping data without key awareness.

Real Interview Example: Calculate total cart value in an e-commerce checkout:

javascript
const cart = {
    laptop: 999,
    mouse: 25,
    keyboard: 75
};

const total = Object.values(cart).reduce((sum, price) => sum + price, 0);
console.log(total);  // 1099

// Real use: Filter active products
const products = { p1: { price: 100, active: true }, p2: { price: 200, active: false } };
const activePrices = Object.values(products)
    .filter(p => p.active)
    .map(p => p.price);
console.log(activePrices);  // [100]
Interview Tip: Works with nested objects (returns them as-is). Compare: Object.values() for values only vs Object.entries() for pairs. Immutable—doesn't modify original.
----------------------------------------------------------------------------------------------------------------------

13. What is Object.entries()? What does it return?
Object.entries(obj) returns an array of [key, value] pairs (arrays) for own enumerable properties, in insertion order. Ideal for Map conversion, for...of loops, or when you need both keys/values together.

Real Interview Example: Convert user settings to FormData for API upload:

javascript
const settings = {
    theme: 'dark',
    notifications: true,
    volume: 0.8
};

const entries = Object.entries(settings);
console.log(entries);  
// [['theme', 'dark'], ['notifications', true], ['volume', 0.8]]

// To Map (preserves iteration)
const settingsMap = new Map(entries);

// API form data
const formData = new FormData();
entries.forEach(([key, value]) => formData.append(key, value));

Interview Tip: for (const [key, value] of Object.entries(obj)) { ... }—cleaner than for...in. Use Array.from(Object.entries(obj)) for array methods.
----------------------------------------------------------------------------------------------------------------------

14. How do you check if a property exists in an object?
Three ways: 'prop' in obj (checks prototype chain), obj.hasOwnProperty('prop') (own properties only), or obj.prop !== undefined (handles falsy values poorly). Prefer in for existence, hasOwnProperty for own props.

Real Interview Example: Safe config access in plugin system:

javascript
const defaults = { timeout: 5000, retries: 3 };
const userConfig = { retries: 5 };  // Missing timeout

// 'in' operator - prototype-safe
if ('timeout' in userConfig) {
    console.log(userConfig.timeout);  // Won't run
} else {
    console.log(defaults.timeout);  // 5000
}

// hasOwnProperty - own properties only
if (!userConfig.hasOwnProperty('retries')) {
    userConfig.retries = defaults.retries;
}
Interview Tip: Avoid if (obj.prop)—falsy values (0, '', false) fail. Modern: Object.prototype.hasOwnProperty.call(obj, 'prop') avoids method override issues.
----------------------------------------------------------------------------------------------------------------------

15. What is the difference between in operator and hasOwnProperty()?
key in obj checks entire prototype chain (inherited + own). obj.hasOwnProperty('key') checks only own enumerable properties, ignoring prototypes—crucial to avoid false positives from Object.prototype pollution.

Real Interview Example: Theme checker with inherited defaults:

javascript
const defaults = { theme: 'light' };
const app = Object.create(defaults);  // Prototype inheritance
app.mode = 'dark';

console.log('theme' in app);         // true (prototype)
console.log(app.hasOwnProperty('theme'));  // false (inherited)
console.log('mode' in app);          // true
console.log(app.hasOwnProperty('mode'));   // true
Check	              in operator	      hasOwnProperty()	                Use Case
Own property          	✓	                ✓	                          Direct props
Prototype	              ✓	                ❌	                        Inheritance check
Non-enumerable	        ❌	                ✓ (with getOwnProperty)	  DefineProperty props

Interview Tip: Secure code uses hasOwnProperty in loops: for (let key in obj) { if (obj.hasOwnProperty(key)) { ... } }.
----------------------------------------------------------------------------------------------------------------------

16. What are computed property names?
ES6 feature: Use expressions in brackets [expression] as object keys at runtime (e.g., variables, template literals). Keys computed when object is created—dynamic naming without assignment.

Real Interview Example: Dynamic form field mapper:

javascript
const fieldName = 'email';
const prefix = 'user';
const validation = 'required';

const formConfig = {
    [fieldName]: 'user@example.com',
    [`${prefix}Name`]: 'Ajay',
    [`${fieldName.split('')[0]}Valid`]: true,  // 'eValid': true
    [`field_${Date.now()}`]: 'timestamp'
};

console.log(formConfig);  
// { email: 'user@example.com', userName: 'Ajay', eValid: true, field_1640995200000: 'timestamp' }

Interview Tip: Only in object literals/constructor calls—not dot/bracket assignment. Common in reducers: { ...state, [action.type]: action.payload }.
----------------------------------------------------------------------------------------------------------------------

17. What is object destructuring?
ES6 syntax to unpack properties into variables: const { prop } = obj. Extracts multiple values concisely, nested destructuring supported—replaces manual assignments everywhere (props, API responses).

Real Interview Example: Extract API user data in React component:

javascript
const apiResponse = {
    user: { name: 'Priya', age: 28, address: { city: 'Mangaluru' } },
    token: 'abc123'
};

// Basic destructuring
const { user, token } = apiResponse;

// Nested
const { name, age, address: { city } } = user;

// Rest properties
const { name, ...otherUserData } = user;
console.log(otherUserData);  // { age: 28, address: { city: 'Mangaluru' } }
Interview Tip: Use in function params: function greet({ name, age }) { ... }. Shorthand: const { name, age } = user.
----------------------------------------------------------------------------------------------------------------------

18. How do you rename variables during object destructuring?
Use colon syntax: { oldName: newName } = obj. Renames during extraction—keeps code clean when API fields differ from internal names.

Real Interview Example: Normalize inconsistent API response:

javascript
const apiUser = {
    first_name: 'Ravi',
    years_experience: 5,
    location_lat: 12.97
};

const { first_name: firstName, years_experience: experience, location_lat: lat } = apiUser;

console.log(firstName, experience, lat);  // 'Ravi', 5, 12.97
Interview Tip: Combine: { user: { first_name: firstName } }. Multiple: { a: x, b: y }.
----------------------------------------------------------------------------------------------------------------------

19. What are default values in object destructuring?
Provide fallbacks: { prop = defaultValue } = obj. If prop missing/undefined (not null/false), uses default—handles optional API fields gracefully.

Real Interview Example: Safe config loading with defaults:

javascript
const config = { theme: 'dark' };  // Missing timeout, retries

const {
    theme = 'light',
    timeout = 5000,
    retries = 3,
    debug = false
} = config;

console.log(theme, timeout, retries, debug);  // 'dark', 5000, 3, false
Interview Tip: Nested defaults: { user: { name = 'Guest' } = {} }. Only triggers on undefined: { theme: null } keeps null, not default. Essential for React props: const { count = 0 } = this.props.

----------------------------------------------------------------------------------------------------------------------

20. What is the rest operator in object destructuring?
20. What is the rest operator in object destructuring?
Answer: The rest operator (...rest) in object destructuring collects all remaining enumerable own properties (not explicitly destructured) into a new object. It must be the last property in the destructuring pattern—opposite of spread, it "gathers" leftovers for clean partial extraction.

Real Interview Example: API response handler in a React dashboard—extract known fields, bundle unknowns:

javascript
const apiResponse = {
    id: 123,
    name: 'Ajay Sharma',
    email: 'ajay@example.com',
    phone: '+91-9876543210',
    address: 'Mangaluru',
    tempToken: 'xyz-temp',  // Ephemeral
    metadata: { source: 'web' }
};

// Extract known user data, rest = everything else
const { id, name, email, ...restUserData } = apiResponse;

console.log(id, name, email);  
// 123, 'Ajay Sharma', 'ajay@example.com'

console.log(restUserData);  
// { phone: '+91-9876543210', address: 'Mangaluru', tempToken: 'xyz-temp', metadata: { source: 'web' } }
Advanced Use - Nested + Function Params: User profile updater excluding audit fields:

javascript
function updateProfile({ id, name, avatar, ...auditFields }) {
    // Process main fields
    console.log(`Updating ${name} (ID: ${id})`);
    
    // Log/ignore audit separately
    console.log('Audit data ignored:', auditFields);
}

const updateData = {
    id: 456,
    name: 'Priya',
    avatar: 'priya.jpg',
    updatedAt: '2026-02-20',
    updatedBy: 'admin'
};

updateProfile(updateData);  
// Updating Priya (ID: 456)
// Audit data ignored: { updatedAt: '2026-02-20', updatedBy: 'admin' }
Interview Tip:

Order matters: { a, ...rest, b } → SyntaxError (rest must be last)

Shallow copy: Nested objects copied by reference: { ...rest }.metadata.push('extra') mutates original

vs Spread: Rest gathers ({ ...rest }), spread expands ({ ...obj })

Real win: Partial API payloads—const { user, error, ...analytics } = response

Edge case: Empty rest { ...rest } = {} → {}; no properties match

Pro Pattern (e-commerce order processor):

javascript
const order = { id: 'ORD-001', items: [...], total: 599, coupon: 'SAVE10', testMode: true };
const { id, items, total, ...extras } = order;
// Process core order, log extras separately
Use everywhere: React props ({ children, ...styles }), Redux reducers ({ type, payload, ...meta }), config merging. Interviewers love when you show rest + defaults + renaming together!

================================================================================================================================================================
###Intermediate Level (21-40)###
21. What is the difference between shallow copy and deep copy?
Shallow copy duplicates only top-level properties—nested objects/arrays share references with original (mutate together). Deep copy recursively clones all levels, creating independent structures—no shared references.

Real Interview Example: E-commerce cart with nested items:

javascript
const originalCart = {
    items: [{ id: 1, price: 100 }],  // Nested array/object
    total: 100
};

// Shallow copy
const shallow = { ...originalCart };
shallow.items[0].price = 150;  // Mutates original!
console.log(originalCart.items[0].price);  // 150 (shared reference)

// Deep copy (JSON method)
const deep = JSON.parse(JSON.stringify(originalCart));
deep.items[0].price = 200;
console.log(originalCart.items[0].price);  // Still 100 (independent)
Aspect	          Shallow Copy	    Deep Copy	         Use Case
Top-level	          New object	      New object	    State updates
Nested objects	    Shared refs	      Fully cloned	  Complex forms
Performance	        Fast	            Slower	        Prototyping vs Production
Functions/Dates	    Lost/broken	       Lost/broken	  Plain data only

Interview Tip: JSON deep copy fails on functions, undefined, circular refs. Use structuredClone() (modern) or lodash cloneDeep().
----------------------------------------------------------------------------------------------------------------------

22. How do you create a shallow copy of an object?
Three ways: spread operator { ...obj } (ES6, cleanest), Object.assign({}, obj), or Array.from() for arrays. All copy enumerable own properties one level deep.

Real Interview Example: React state update pattern:

javascript
const user = { name: 'Ajay', prefs: { theme: 'dark' } };

// Spread (preferred)
const userCopy1 = { ...user };
userCopy1.age = 28;  // Safe

// Object.assign
const userCopy2 = Object.assign({}, user);
userCopy2.email = 'ajay@email.com';

// Multiple sources
const merged = { ...user, age: 28, prefs: { ...user.prefs, notifications: true } };

Interview Tip: Spread handles multiple: { ...defaults, ...overrides }. Object.assign overwrites duplicates left-to-right.
----------------------------------------------------------------------------------------------------------------------

23. How do you create a deep copy of an object?
JSON.parse(JSON.stringify(obj)) (simple, limited), structuredClone(obj) (modern browser/Node 17+), or recursive function/libraries. Each fully clones nested structures.

Real Interview Example: Form data backup before submission:

javascript
const formData = {
    user: { name: 'Priya', address: { city: 'Mangaluru' } },
    items: [{ id: 1, tags: ['new'] }]
};

// JSON method (common interview answer)
const backup1 = JSON.parse(JSON.stringify(formData));

// Native structuredClone (2022+, handles more types)
const backup2 = structuredClone(formData);

// Custom recursive (shows deep understanding)
function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') return obj;
    const clone = Array.isArray(obj) ? [] : {};
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            clone[key] = deepClone(obj[key]);
        }
    }
    return clone;
}
Interview Traps: JSON loses functions/undefined/Symbols/Dates→strings. structuredClone handles most, fails on functions.
----------------------------------------------------------------------------------------------------------------------

24. What is Object.assign() and how does it work?
 Object.assign(target, ...sources) copies enumerable own properties from sources to target (shallow copy). Modifies target, returns it—overwrites duplicates left-to-right.

Real Interview Example: Theme merging in dashboard app:

javascript
const defaults = { theme: 'light', fontSize: 16 };
const userPrefs = { theme: 'dark', notifications: true };
const overrides = { fontSize: 14 };

// Merge: leftmost wins conflicts
const settings = Object.assign({}, defaults, userPrefs, overrides);
console.log(settings);  
// { theme: 'dark', fontSize: 14, notifications: true }

// Multiple targets (rare)
const target = {};
Object.assign(target, defaults, userPrefs);
console.log(target === settings);  // false (new object)
Key Behaviors:

Primitives copied by value

Objects/arrays copied by reference (shallow!)

null/undefined sources skipped

Getters called, setters triggered

Interview Tip: Polyfill: for source in sources { for prop in source { target[prop] = source[prop] } }
----------------------------------------------------------------------------------------------------------------------

25. What is the spread operator for objects?
 ES2018 { ...obj } shallow copies/merges objects (syntactic sugar over Object.assign). Spreads properties into new object—cleaner, more readable than Object.assign().

Real Interview Example: Redux reducer state updates:

javascript
const state = { 
    users: [], 
    loading: false, 
    filters: { page: 1, search: '' } 
};

// Copy + update
const newState1 = { ...state, loading: true };

// Merge multiple
const newState2 = { 
    ...state, 
    loading: false,
    filters: { ...state.filters, page: 2 }
};

// Function param spread
function updateUser(userId, updates) {
    return state.users.map(u => 
        u.id === userId ? { ...u, ...updates } : u
    );
}
Spread vs Object.assign Comparison:

javascript
// Same result, spread cleaner
const merged1 = { ...defaults, ...overrides };
const merged2 = Object.assign({}, defaults, overrides);

// Nested requires explicit spread
const deepMerge = { 
    ...state, 
    nested: { ...state.nested, newProp: value } 
};
Interview Pro Tips:

Immutable updates: { ...prevState, count: prevState.count + 1 }

Default merging: { ...defaultConfig, ...userConfig }

React props: <Component {...props} />

No methods: Functions lost in spread (use Object.assign)

Gotcha: Multiple spreads right-to-left: { ...a, ...b, x: 1 } → b overrides a, then x final.
----------------------------------------------------------------------------------------------------------------------

26. What is Object.freeze()? What does it do?
Object.freeze(obj) makes an object completely immutable: prevents adding/removing properties, modifying existing property values, or changing property descriptors/prototype. It's shallow—nested objects remain mutable. Returns the frozen object.

Real Interview Example: Constants module in banking app:

javascript
const CONFIG = {
    MAX_TRANSACTION: 100000,
    SUPPORTED_CURRENCIES: { INR: 1, USD: 83.5 },
    API_ENDPOINTS: { users: '/api/users' }
};

// Freeze prevents accidental changes
Object.freeze(CONFIG);
Object.freeze(CONFIG.SUPPORTED_CURRENCIES);

// These fail silently (non-strict) or throw TypeError (strict)
CONFIG.MAX_TRANSACTION = 50000;  // Fails
CONFIG.newProp = 'test';         // Fails
delete CONFIG.API_ENDPOINTS;     // Fails

console.log(CONFIG.MAX_TRANSACTION);  // Still 100000
Interview Tip: Use 'use strict';—frozen object mutations throw TypeError. Check: Object.isFrozen(CONFIG) returns true.
----------------------------------------------------------------------------------------------------------------------

27. What is Object.seal()? What&#39;s the difference from Object.freeze()?
Object.seal(obj) prevents adding/removing properties but allows modifying existing property values. freeze() blocks value changes too. Both shallow, return the object.

Real Interview Example: Form schema where structure fixed, values changeable:

javascript
const formSchema = { name: '', email: '', age: 0 };
Object.seal(formSchema);

//  Allowed: modify values
formSchema.name = 'Ajay';
formSchema.email = 'ajay@email.com';

//  Blocked: structure changes
formSchema.phone = '123';        // Fails
delete formSchema.age;           // Fails

console.log(formSchema);  
// { name: 'Ajay', email: 'ajay@email.com', age: 0 }
Method	  Add/Remove    Props	        Modify Values	Modify Descriptors
seal()	  Blocked	      Allowed	        Blocked
freeze()  Blocked	      Blocked	        Blocked
None	    Allowed	      Allowed	        Allowed
Interview Tip: seal() → fixed keys, freeze() → fixed everything. Prototype chain unaffected.
----------------------------------------------------------------------------------------------------------------------

28. What is Object.isFrozen() and Object.isSealed()?
Object.isFrozen(obj) returns true if object frozen (or deeply frozen). Object.isSealed() returns true if sealed. Check before operations or debug immutability.

Real Interview Example: Debug utility for React DevTools:

javascript
const state = { user: 'Priya', count: 0 };
Object.freeze(state);

console.log(Object.isFrozen(state));     // true
console.log(Object.isSealed(state));     // true (frozen implies sealed)
console.log(Object.isFrozen(state.user)); // false (shallow!)

const sealedObj = { a: 1 };
Object.seal(sealedObj);
console.log(Object.isSealed(sealedObj)); // true
console.log(Object.isFrozen(sealedObj)); // false

Interview Tip: Always true for primitives. Nested objects need recursive check.
----------------------------------------------------------------------------------------------------------------------

29. What are property descriptors in JavaScript?
Metadata controlling property behavior: value, writable (can value change?), enumerable (shows in loops?), configurable (can descriptor change?). Defaults: { value: undefined, writable: true, enumerable: true, configurable: true }.

Real Interview Example: Protected ID in user object:

javascript
const user = {};
Object.defineProperty(user, 'id', {
    value: 12345,
    writable: false,     // Can't change
    enumerable: true,    // Shows in for...in
    configurable: false  // Can't delete/redefine
});

user.id = 999;  // Fails silently
console.log(user.id);  // 12345
console.log('id' in user);  // true
Interview Tip: Get descriptor: Object.getOwnPropertyDescriptor(obj, 'prop'). Accessor descriptors use get/set instead of value/writable.
----------------------------------------------------------------------------------------------------------------------

30. What is Object.defineProperty()?
Object.defineProperty(obj, prop, descriptor) defines/redefines a property with custom descriptor. Creates non-enumerable by default, overwrites existing.

Real Interview Example: Read-only computed total in cart:

javascript
const cart = { items: [{ price: 100 }, { price: 200 }] };

Object.defineProperty(cart, 'total', {
    get() {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    },
    set(value) {
        throw new Error('Total is read-only');
    },
    enumerable: true,
    configurable: false
});

console.log(cart.total);  // 300 (calls getter)
cart.items.push({ price: 50 });
console.log(cart.total);  // 350 (auto-updates!)

cart.total = 999;  // Error: "Total is read-only"
Advanced - Multiple Properties:

javascript
Object.defineProperties(cart, {
    subtotal: { value: 300, writable: false },
    discount: { 
        value: 0.1, 
        writable: true,
        setter: function(v) { this._discount = v; }
    }
});
Interview Pro Pattern (React-like state):

javascript
// Private backing field + public getter
Object.defineProperty(obj, 'count', {
    get() { return this._count || 0; },
    set(v) { this._count = v; this.notifyChange(); }
});
Key Takeaways:

Getters/setters for computed props

writable: false → immutable values

enumerable: false → hidden from Object.keys()

configurable: false → permanent definition

Bulk: Object.defineProperties(obj, descriptors)

Use for: React state fields, Vue reactivity, config validation, API response normalization.
----------------------------------------------------------------------------------------------------------------------

31. What are enumerable properties?
Enumerable properties have enumerable: true in their descriptor—visible in for...in loops, Object.keys(), and JSON.stringify(). Non-enumerable (enumerable: false) exist but are hidden from enumeration. Default for literal/assignment props.

Real Interview Example: Private counters in analytics tracker:

javascript
const analytics = {
    public: 'visible',
    _private: 'hidden',
    logEvent(name) { console.log(name); }
};

// Make _private non-enumerable
Object.defineProperty(analytics, '_private', {
    value: 'hidden',
    enumerable: false  // Hidden from loops
});

console.log(Object.keys(analytics));  // ['public', 'logEvent']
for (let key in analytics) {
    console.log(key);  // 'public', 'logEvent' (skips _private)
}

console.log('_private' in analytics);  // true (exists!)
Interview Tip: defineProperty() defaults enumerable: false. Use for internal state: _id, __proto__.
----------------------------------------------------------------------------------------------------------------------

32. What are writable properties?
Writable properties have writable: true—allow value reassignment (obj.prop = newValue). writable: false makes read-only. Assignments fail silently (non-strict) or throw TypeError (strict).

Real Interview Example: Immutable ID in database record:

javascript
const record = {};
Object.defineProperty(record, 'id', {
    value: 'REC-001',
    writable: false,  // Read-only
    enumerable: true
});

record.id = 'REC-002';  // Fails
console.log(record.id);  // Still 'REC-001'

// Check writable status
const descriptor = Object.getOwnPropertyDescriptor(record, 'id');
console.log(descriptor.writable);  // false
Interview Tip: writable: false survives minification. Common for: IDs, constants, computed values.
----------------------------------------------------------------------------------------------------------------------

33. What are configurable properties?
Configurable properties (configurable: true) allow modification of their descriptor, deletion, or conversion to accessor (get/set). configurable: false locks the property definition permanently.

Real Interview Example: Protected config with audit trail:

javascript
const apiConfig = { endpoint: '/api/v1' };

// Lock endpoint permanently
Object.defineProperty(apiConfig, 'endpoint', {
    value: '/api/v1',
    writable: false,
    configurable: false  // Can't delete or redefine
});

delete apiConfig.endpoint;  // Fails
// Object.defineProperty(apiConfig, 'endpoint', {...});  // TypeError

// Still allows value checks
console.log(apiConfig.endpoint);  // '/api/v1'
Key Rules:

configurable: false → can't change writable, enumerable, delete

writable: false → can't change value only

defineProperty() defaults configurable: false


----------------------------------------------------------------------------------------------------------------------

34. How do you iterate over object properties?
Five methods: for...in (inherited enumerable), Object.keys()/values()/entries() (own enumerable), for...of with entries, Object.getOwnPropertyNames() (all own). Choose based on prototype inclusion.

Real Interview Example: User permissions audit:

javascript
const user = {
    name: 'Ajay',
    role: 'admin',
    canEdit: true,
    canDelete: true
};

// 1. for...in (includes prototype)
for (let key in user) {
    console.log(`${key}: ${user[key]}`);
}

// 2. Object.keys (own enumerable only)
Object.keys(user).forEach(key => {
    console.log(`${key}: ${typeof user[key]}`);
});

// 3. Modern: entries + destructuring
for (const [key, value] of Object.entries(user)) {
    console.log(`${key}: ${value}`);
}

// 4. All own properties (non-enumerable too)
Object.getOwnPropertyNames(user).forEach(key => {
    console.log(key, Object.getOwnPropertyDescriptor(user, key));
});
Method	            Own Only	  Enumerable Only	        Order
for...in	             ❌	        ✓	                 Insertion
Object.keys()	         ✓	         ✓	                Insertion
Object.entries()	     ✓	         ✓	                Insertion
getOwnPropertyNames()	 ✓	        ❌	                  Creation

----------------------------------------------------------------------------------------------------------------------

35. What is for...in loop for objects?
 for...in iterates enumerable properties on object + prototype chain. Order not guaranteed pre-ES2015. Always filter with hasOwnProperty() for own properties only.

Real Interview Example: Theme inheritance debugging:

javascript
const defaults = { theme: 'light', fontSize: 16 };
const custom = Object.create(defaults);
custom.mode = 'dark';

for (let prop in custom) {
    const fromProto = defaults.hasOwnProperty(prop);
    console.log(`${prop}: ${custom[prop]} ${fromProto ? '(own)' : '(proto)'} `);
}
// mode: dark (own)
// theme: light (proto) 
// fontSize: 16 (proto)

Object.keys(custom);  // ['mode'] - own only!
Safe Pattern:

javascript
for (let key in obj) {
    if (obj.hasOwnProperty(key)) {  // Own properties only
        // Safe to process
    }
}
Interview Traps:

Includes prototype props → use hasOwnProperty()

String keys only → numbers coerced

const doesn't prevent mutation during iteration

Avoid for arrays → use sparse indices

Pro Tip: Replace with Object.entries() + for...of in modern code:

javascript
for (const [key, value] of Object.entries(obj)) {
    // Clean, own properties only, guaranteed order
}
Common Use: Legacy code migration, debugging prototype pollution, config merging.
----------------------------------------------------------------------------------------------------------------------

36. How do you get only own properties (not inherited)?
21. How do you get only own properties (not inherited)?
Answer: Use Object.keys(), Object.getOwnPropertyNames(), Object.entries(), or for...in with hasOwnProperty() filter. These exclude prototype chain properties, unlike plain for...in.

Real Interview Example: Safe iteration in plugin system:

javascript
const animal = { eats: true };
const dog = Object.create(animal);
dog.barks = true;

console.log(Object.keys(dog));           // ['barks'] - own only
console.log(Object.getOwnPropertyNames(dog));  // ['barks'] - all own
console.log(Object.entries(dog));        // [['barks', true]]

// Safe for...in
for (let key in dog) {
    if (dog.hasOwnProperty(key)) {
        console.log(key);  // 'barks' only
    }
}
Pro Pattern: Object.keys(obj).forEach(key => { if (obj.hasOwnProperty(key)) ... })

----------------------------------------------------------------------------------------------------------------------

37. What is Object.getOwnPropertyNames()?
Returns array of all own property names (enumerable + non-enumerable), unlike Object.keys() (enumerable only). Includes Symbols via getOwnPropertySymbols().

Real Interview Example: Debug hidden properties from defineProperty:

javascript
const obj = { visible: 'seen' };
Object.defineProperty(obj, '_hidden', { value: 'secret', enumerable: false });

console.log(Object.keys(obj));           // ['visible']
console.log(Object.getOwnPropertyNames(obj));  // ['visible', '_hidden']

// React DevTools style
function debugProps(obj) {
    return {
        enumerable: Object.keys(obj),
        allOwn: Object.getOwnPropertyNames(obj),
        symbols: Object.getOwnPropertySymbols(obj)
    };
}

----------------------------------------------------------------------------------------------------------------------

38. What is Object.getOwnPropertyDescriptor()?
Returns property descriptor object (value, writable, enumerable, configurable, get, set) for specified own property. Undefined if property doesn't exist.

Real Interview Example: Audit config integrity:

javascript
const config = { port: 3000 };
Object.defineProperty(config, 'env', {
    value: 'production',
    writable: false,
    enumerable: false
});

const desc = Object.getOwnPropertyDescriptor(config, 'env');
console.log(desc);  
// { value: 'production', writable: false, enumerable: false, configurable: true }

console.log(desc.writable);  // false
Bulk Access: Object.getOwnPropertyDescriptors(obj) → all descriptors at once.


----------------------------------------------------------------------------------------------------------------------

39. What is the prototype chain in objects?
Lookup mechanism: when accessing obj.prop, JS walks obj → obj.__proto__ → obj.__proto__.__proto__ → ... → null. Own properties shadow inherited ones.

Real Interview Example: Mammal hierarchy:

javascript
const animal = { eats: true, breathe() { return 'alive'; } };
const mammal = Object.create(animal);
mammal.feedsMilk = true;

const dog = Object.create(mammal);
dog.barks = true;

console.log(dog.breathe());  // 'alive' (from animal)
console.log(dog.eats);       // true (from animal)
console.log(dog.barks);      // true (own)

// Chain visualization
console.log(Object.getPrototypeOf(dog) === mammal);  // true
console.log(Object.getPrototypeOf(mammal) === animal); // true
Shadowing: dog.toString = 'woof'; → uses own, not Object.prototype.toString.

----------------------------------------------------------------------------------------------------------------------

40. What is Object.create() and how does it work?
Object.create(proto, [properties]) creates new object with specified prototype + optional property descriptors. Pure prototypal inheritance—doesn't call constructor.

Real Interview Example: User roles inheritance:

javascript
// Base user prototype
const baseUser = {
    getFullInfo() { return `${this.name} (ID: ${this.id})`; },
    isActive() { return this.status === 'active'; }
};

// Admin inherits from baseUser
const adminProto = Object.create(baseUser);
adminProto.canManageUsers = true;
adminProto.deleteUser = function(id) { /* logic */ };

// Create admin instance
const admin = Object.create(adminProto, {
    id: { value: 1, writable: false },
    name: { value: 'SuperAdmin', enumerable: true },
    status: { value: 'active' }
});

console.log(admin.getFullInfo());  // 'SuperAdmin (ID: 1)'
console.log(admin.isActive());     // true (inherited)
console.log(admin.canManageUsers); // true (proto level)
Two Properties Object:

javascript
Object.create(proto, {
    prop1: { value: 42, writable: true, enumerable: true },
    prop2: { 
        get() { return this._data; },
        set(v) { this._data = v; }
    }
});
Interview Pro Tips:

{}.__proto__ === Object.prototype

Object.create(null) → no prototype (pure dict)

Performance: prototype lookup slower than own props

Modern alternative: class Admin extends User

vs new Constructor: Object.create() sets prototype directly, new calls constructor function. Use Object.create() for mixins, data objects, React contexts.

================================================================================================================================================================
###Advanced Level - Output Based (41-60)###

41. Output-based: What will be the output?
const obj = { a: 1, b: 2 };
delete obj.a;
console.log(obj);

Output: { b: 2 }

Execution Process:

javascript
// Step 1: Create object with properties 'a' (value 1) and 'b' (value 2)
const obj = { a: 1, b: 2 };  // obj = { a: 1, b: 2 }

// Step 2: delete removes property 'a' completely (not just sets to undefined)
// Property 'a' is configurable by default (from object literal)
delete obj.a;  // Returns true, obj now = { b: 2 }

// Step 3: console.log shows only remaining property
console.log(obj);  // { b: 2 }
Edge Cases:

javascript
// Non-configurable property - delete fails
const locked = {};
Object.defineProperty(locked, 'a', { value: 1, configurable: false });
delete locked.a;  // Returns false, 'a' still exists
console.log(locked.a);  // 1

// Strict mode throws error
'use strict';
const strictObj = { a: 1 };
Object.defineProperty(strictObj, 'b', { value: 2, configurable: false });
delete strictObj.b;  // TypeError: Cannot delete non-configurable
----------------------------------------------------------------------------------------------------------------------

42. Output-based: What will be the output?
const a = {};
const b = { key: &quot;b&quot; };
const c = { key: &quot;c&quot; };
a[b] = 123;
a[c] = 456;
console.log(a[b]);

Output: 456

Execution Process:

javascript
// Step 1: Objects get stringified as keys
const a = {};                    // {}
const b = { key: "b" };          // b.toString() = "[object Object]"
const c = { key: "c" };          // c.toString() = "[object Object]"

// Step 2: Same key! Objects stringify to identical "[object Object]"
a[b] = 123;  // a["[object Object]"] = 123
a[c] = 456;  // a["[object Object]"] = 456 (OVERWRITES!)

// Step 3: Logs last assigned value
console.log(a[b]);  // 456 (same key used)
console.log(a);     // { '[object Object]': 456 }
Edge Cases:

javascript
// Different object types = different keys
const numKey = { key: "num" };
a[1] = 111;           // a["1"] = 111
a[numKey] = 222;      // a["[object Object]"] = 222 (diff from b/c)
console.log(a[1]);    // 111

// Symbol keys are unique
const sym1 = Symbol('key');
const sym2 = Symbol('key');  // Different symbols!
a[sym1] = 333;
a[sym2] = 444;  // Doesn't overwrite sym1

----------------------------------------------------------------------------------------------------------------------

43. Output-based: What will be the output?
const obj = { x: 1, y: 2, x: 3 };
console.log(obj);

{ x: 3, y: 2 }

Execution Process:

javascript
// Object literals process left-to-right
// Last same-key assignment WINS

const obj = {     // Step 1
    x: 1,         // obj = { x: 1 }
    y: 2,         // obj = { x: 1, y: 2 }
    x: 3          // obj = { x: 3, y: 2 }  ← x overwritten!
};

console.log(obj);  // { x: 3, y: 2 }
Edge Cases:

javascript
// Method shorthand same behavior
const obj2 = {
    log() { console.log('hi'); },  // obj2.log = function
    log() { console.log('bye'); }  // OVERWRITES previous!
};

// Computed properties evaluated each time
const key = 'x';
const obj3 = {
    [key]: 1,
    [key]: 2  // Still overwrites!
};
----------------------------------------------------------------------------------------------------------------------

44. Output-based: What will be the output?
const person = {
name: &quot;John&quot;,
greet: function() {
console.log(this.name);
}
};
const greet = person.greet;
greet();

 [John](http://John)

Execution Process:

javascript
// Step 1: Method extracted, LOSSES 'this' binding
const person = {
    name: "John",
    greet: function() { console.log([this.name](http://this.name)); }
};
const greet = person.greet;  // Just the function, this = undefined (strict)/window (non-strict)

// Step 2: Standalone call → this = undefined
greet();  // this.name = undefined.name → "undefined"
         // Template: [undefined](http://undefined) but console.log coerces

// Actual: [this.name] becomes array ["John"] but markdown renders as link
console.log([this.name](http://this.name));  // [John](http://John)
Fixes:

javascript
// 1. Method call preserves this
person.greet();  // [John](http://John) 

// 2. Bind preserves this
const boundGreet = person.greet.bind(person);
boundGreet();    // [John](http://John) 

// 3. Arrow function (lexical this)
const person2 = {
    name: "John",
    greet: () => console.log([this.name](http://this.name))  // Captures outer this
};

----------------------------------------------------------------------------------------------------------------------

45. Output-based: What will be the output?
const obj1 = { a: 1, b: { c: 2 } };
const obj2 = { ...obj1 };
obj2.b.c = 3;
console.log(obj1.b.c);

3

Execution Process:

javascript
// Step 1: Shallow copy - nested objects share reference!
const obj1 = { a: 1, b: { c: 2 } };     // b is SAME object ref
const obj2 = { ...obj1 };               // obj2.b === obj1.b (true!)

// Step 2: Mutating shared nested object affects BOTH
obj2.b.c = 3;                           // Mutates shared { c: 2 } → { c: 3 }
console.log(obj1.b.c);                  // 3 (shared reference!)

console.log(obj1.b === obj2.b);         // true - same object!
Edge Cases:

javascript
// Deep copy needed for independence
const deepCopy = JSON.parse(JSON.stringify(obj1));
deepCopy.b.c = 4;
console.log(obj1.b.c);  // Still 3 (independent now)

// Modern structuredClone (2022+)
const trueCopy = structuredClone(obj1);
trueCopy.b.c = 5;
console.log(obj1.b.c);  // Still 3 
Interview Gold Pattern:

javascript
// Immutable nested update
const newState = {
    ...obj1,
    b: { ...obj1.b, c: 4 }  // Deep copy at mutation level
};
console.log(newState.b.c);  // 4
console.log(obj1.b.c);      // 3 (unchanged)
Key Takeaway: Spread = shallow copy only. Always deep copy nested mutable data (objects/arrays) for true independence!
----------------------------------------------------------------------------------------------------------------------

46. Output-based: What will be the output?
const obj = { a: 1 };
Object.freeze(obj);
obj.a = 2;
obj.b = 3;
console.log(obj);

{ a: 1 }

Execution Process:

javascript
// Step 1: Create object with property 'a'
const obj = { a: 1 };              // obj = { a: 1 }

// Step 2: Object.freeze makes object non-extensible + all properties non-writable/non-configurable
Object.freeze(obj);                // obj frozen: can't add/remove/modify properties

// Step 3: All mutations silently fail (non-strict mode)
obj.a = 2;                         // Fails: 'a' is non-writable
obj.b = 3;                         // Fails: object non-extensible

// Step 4: Original state preserved
console.log(obj);                  // { a: 1 }
Edge Cases:

javascript
// Strict mode throws TypeError
'use strict';
const strictObj = { a: 1 };
Object.freeze(strictObj);
strictObj.a = 2;  // TypeError: Cannot assign to read only property

// Nested objects still mutable (shallow freeze)
const nested = { x: { y: 1 } };
Object.freeze(nested);
nested.x.y = 2;  // Works! nested.x = { y: 2 }

----------------------------------------------------------------------------------------------------------------------

47. Output-based: What will be the output?
const obj = { a: 1, b: 2, c: 3 };
const { a, ...rest } = obj;
console.log(rest);

{ b: 2, c: 3 }

Execution Process:

javascript
// Step 1: Destructuring extracts 'a', rest collects remaining own enumerable properties
const obj = { a: 1, b: 2, c: 3 };  
const { a, ...rest } = obj;        // a = 1, rest = { b: 2, c: 3 }

// Step 2: rest is NEW object with remaining properties
console.log(rest);                 // { b: 2, c: 3 } (shallow copy of remaining)
console.log(a);                    // 1
Edge Cases:

javascript
// Empty rest if all properties destructured
const { a, b, c, ...rest } = obj;  // rest = {}

// Order doesn't matter
const { b, ...rest2 } = obj;       // rest2 = { a: 1, c: 3 }

----------------------------------------------------------------------------------------------------------------------

48. Output-based: What will be the output?
const obj = {};
Object.defineProperty(obj, &quot;name&quot;, {
value: &quot;John&quot;,
writable: false
});
obj.name = &quot;Jane&quot;;
console.log(obj.name); 

Outpit:["John"]

Execution Process:

javascript
// Step 1: Define non-writable property
const obj = {};
Object.defineProperty(obj, "name", {
    value: "John",                 // Read-only value
    writable: false                // Assignment fails
});

// Step 2: Assignment fails silently (non-strict)
[obj.name] = "Jane";               // obj.name = "Jane" → fails, stays "John"

// Step 3: Array + markdown link syntax
console.log([obj.name]);           // ["John"] (array with single string)
Edge Cases:

javascript
// Strict mode throws
'use strict';
obj.name = "Jane";  // TypeError: Cannot assign to read only property

// Getter/setter overrides writable
Object.defineProperty(obj, "name", {
    get() { return "John"; },
    set() { /* ignore */ }
});
obj.name = "Jane";  // Setter called, but ignores value
----------------------------------------------------------------------------------------------------------------------

49. Output-based: What will be the output?
const obj = { 1: &quot;a&quot;, 2: &quot;b&quot; };
console.log(obj[1]);
console.log(obj[&quot;1&quot;]);

Output:

text
a
a
Execution Process:

javascript
// Step 1: Numeric keys auto-converted to strings
const obj = { 1: "a", 2: "b" };    // Actually { "1": "a", "2": "b" }

// Step 2: Numbers coerced to strings for bracket notation
console.log(obj[1]);               // obj["1"] → "a"
console.log(obj["1"]);             // obj["1"] → "a"

// Same key access, same result
console.log(obj[1] === obj["1"]);  // true
Edge Cases:

javascript
// Dot notation fails for numbers
console.log(obj.1);  // SyntaxError!

// Objects vs arrays
const arr = ["a", "b"];
console.log(arr[1]);  // "b" (numeric index)
console.log(arr["1"]); // "b" (string index OK)
----------------------------------------------------------------------------------------------------------------------

50. Output-based: What will be the output?

const person = {
name: &quot;John&quot;,
getName: () =&gt; {
return this.name;
}
};
console.log(person.getName());

["undefined"]

Execution Process:

javascript
// Step 1: Arrow function captures LEXICAL 'this' (outer scope), not object
const person = {
    name: "John",
    getName: () => {               // Arrow: this = global/undefined (not person!)
        return [this.name];        // this.name = undefined.name → "undefined"
    }
};

// Step 2: Method call doesn't bind 'this' to object for arrows
console.log(person.getName());     // ["undefined"]
Fixes + Edge Cases:

javascript
// Regular function - dynamic this binding
const person2 = {
    name: "John",
    getName() { return [this.name]; }  // Works: ["John"]
};

// Method call preserves this
person2.getName();  // ["John"]

// Arrow captures outer scope
const outer = { name: "Outer" };
const person3 = {
    name: "Inner",
    getName: () => [this.name]     // Captures outer.this → ["Outer"]
};
console.log(person3.getName());    // ["Outer"] or ["undefined"]
Key Takeaway: Arrow functions in objects lose object context. Always use regular functions or method syntax (getName() {}) for object methods needing this.

Interview Trap Pattern:

javascript
// Common mistake
const buggy = {
    value: 42,
    getValue: () => this.value  // undefined!
};

// Correct
const good = {
    value: 42,
    getValue() { return this.value; }  // 42
};

----------------------------------------------------------------------------------------------------------------------

51. What happens when you try to access a non-existent property?
Returns undefined silently—no error thrown. Chaining further (.prop2) throws TypeError: Cannot read property of undefined. Use optional chaining (?.) or checks to prevent errors.

Real Interview Example: Safe API response handling:

javascript
const apiResponse = { user: { name: 'Ajay' } };

//  Dangerous chain
console.log(apiResponse.user.profile.address.city);  
// TypeError: Cannot read property 'address' of undefined

//  Returns undefined safely
console.log(apiResponse.user.profile?.address?.city);  // undefined

//  Explicit checks
const city = apiResponse.user?.profile?.address?.city ?? 'Unknown';
console.log(city);  // 'Unknown'
Interview Tip: Distinguish undefined value vs missing property:

javascript
const obj = { prop: undefined };
console.log(obj.prop === undefined);      // true (has property, value undefined)
console.log('prop' in obj);               // true
console.log(obj.missing === undefined);   // true (missing property)
console.log('missing' in obj);            // false
----------------------------------------------------------------------------------------------------------------------

52. How do you clone an object with nested objects correctly?
Use deep cloning: structuredClone() (modern), JSON.parse(JSON.stringify()) (limited), or recursive function. Shallow copies ({...obj}) share nested references.

Real Interview Example: Form state backup with nested data:

javascript
const formState = {
    user: { name: 'Priya', address: { city: 'Mangaluru' } },
    items: [{ id: 1, tags: ['new'] }]
};

// ❌ Shallow - shared nested refs
const shallow = { ...formState };
shallow.user.address.city = 'Bangalore';
console.log(formState.user.address.city);  // 'Bangalore' (mutated!)

//  Method 1: JSON (loses functions, undefined)
const jsonClone = JSON.parse(JSON.stringify(formState));
jsonClone.user.address.city = 'Mumbai';
console.log(formState.user.address.city);  // Still 'Mangaluru'

//  Method 2: structuredClone (2022+, handles more types)
const trueClone = structuredClone(formState);
trueClone.items[0].tags.push('urgent');
console.log(formState.items[0].tags);     // ['new'] (independent)
Pro Recursive Clone:

javascript
function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') return obj;
    const clone = Array.isArray(obj) ? [] : {};
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            clone[key] = deepClone(obj[key]);
        }
    }
    return clone;
}

----------------------------------------------------------------------------------------------------------------------

53. What is the difference between Object.keys() and for...in?

Object.keys(obj) returns array of own enumerable property names. for...in iterates enumerable properties including prototype chain. Use hasOwnProperty() filter with for...in.

Feature	Object.keys()	for...in
Own only	Yes	No (includes proto)
Enumerable only	Yes	Yes
Returns	Array	Iterator
Order	Insertion (ES2015+)	Unreliable pre-ES2015
Performance	Faster	Slower
Real Interview Example:

javascript
const parent = { inherited: true };
const child = Object.create(parent);
child.own = 'direct';

console.log(Object.keys(child));     // ['own'] - own only
for (let key in child) {
    console.log(key);                // 'own', 'inherited'
    if (child.hasOwnProperty(key)) {
        console.log('Own:', key);    // Only 'own'
    }
}
----------------------------------------------------------------------------------------------------------------------

54. How do you convert an object to an array?

 Object.keys() (keys array), Object.values() (values array), Object.entries() (key-value pairs). Use Array.from() for older browsers.

Real Interview Example: Table data transformation:

javascript
const user = {
    id: 123,
    name: 'Ajay',
    role: 'developer'
};

// Keys array
const keys = Object.keys(user);      // ['id', 'name', 'role']

// Values array  
const values = Object.values(user);  // [123, 'Ajay', 'developer']

// Key-value pairs
const entries = Object.entries(user); // [['id', 123], ['name', 'Ajay'], ['role', 'developer']]

// Transform for React table
const tableData = Object.entries(user).map(([key, value]) => ({
    field: key,
    value: value
}));
Interview Pro Pattern:

javascript
// Filter + transform in one
const activeProps = Object.entries(config)
    .filter(([_, value]) => value.active)
    .map(([key, value]) => ({ id: key, ...value }));
----------------------------------------------------------------------------------------------------------------------

55. How do you convert an array to an object?

Object.assign({}, array) (shallow), array.reduce() (custom), spread with index keys, or Object.fromEntries() (pairs → object).

Real Interview Example: CSV row to object:

javascript
// Method 1: Index as keys
const values = ['Ajay', 28, 'developer'];
const user1 = { 
    0: 'Ajay', 1: 28, 2: 'developer' 
}; // {0: 'Ajay', 1: 28, 2: 'developer'}

// Method 2: reduce with headers
const headers = ['name', 'age', 'role'];
const user2 = headers.reduce((obj, header, i) => {
    obj[header] = values[i];
    return obj;
}, {});
// { name: 'Ajay', age: 28, role: 'developer' }

// Method 3: fromEntries (pairs)
const pairs = [['name', 'Ajay'], ['age', 28], ['role', 'developer']];
const user3 = Object.fromEntries(pairs);
// { name: 'Ajay', age: 28, role: 'developer' }
Common Patterns:

javascript
// Array to lookup object
const ids = [1, 2, 3];
const lookup = Object.assign({}, ...ids.map(id => ({ [id]: `item-${id}` })));
// { 1: 'item-1', 2: 'item-2', 3: 'item-3' }

// Group array by property
const items = [{ cat: 'A' }, { cat: 'B' }, { cat: 'A' }];
const grouped = items.reduce((acc, item) => {
    acc[item.cat] = acc[item.cat] || [];
    acc[item.cat].push(item);
    return acc;
}, {});
// { A: [...], B: [...] }
Interview Tip: Object.fromEntries(Object.entries(obj)) round-trips object → array → object preserving order.
----------------------------------------------------------------------------------------------------------------------

56. What are getters and setters in objects?
41. What are getters and setters in objects?
Answer: Getters (get) execute code when a property is accessed, returning computed values. Setters (set) execute when a property is assigned, enabling validation/transformation. Accessed like regular properties (no parentheses).

Real Interview Example: User profile with computed full name:

javascript
const user = {
    firstName: 'Ajay',
    lastName: 'Sharma',
    
    // Getter - computed property
    get fullName() {
        return `${this.firstName} ${this.lastName}`;
    },
    
    // Setter - with validation
    set fullName(name) {
        const parts = name.split(' ');
        if (parts.length >= 2) {
            this.firstName = parts[0];
            this.lastName = parts.slice(1).join(' ');
        }
    }
};

console.log(user.fullName);  // 'Ajay Sharma' (calls getter)
user.fullName = 'Priya Kumar'; 
console.log(user.fullName);  // 'Priya Kumar'
Using defineProperty:

javascript
Object.defineProperty(user, 'age', {
    get() { return 2026 - this.birthYear; },
    set(value) { this.birthYear = 2026 - value; }
});
----------------------------------------------------------------------------------------------------------------------

57. How do you make a property non-enumerable?

Use Object.defineProperty() with enumerable: false. Property exists but hidden from Object.keys(), for...in, JSON.stringify().

Real Interview Example: Internal state in React-like component:

javascript
const component = { publicProp: 'visible' };

// Private property - exists but hidden
Object.defineProperty(component, '_internalId', {
    value: 'cmp-123',
    writable: false,
    enumerable: false  // Hidden from enumeration
});

console.log(component.publicProp);       // 'visible'
console.log(Object.keys(component));     // ['publicProp']
console.log('_internalId' in component); // true (exists!)

for (let key in component) {
    console.log(key);  // Only 'publicProp'
}
Interview Tip: defineProperty() defaults to enumerable: false. Perfect for _id, __version, React useId().
----------------------------------------------------------------------------------------------------------------------

58. What is the difference between obj.prop and obj[&#39;prop&#39;] in terms of
performance?

Dot notation (obj.prop) is ~10-20% faster—compile-time identifier resolution, no string parsing. Bracket notation (obj['prop']) evaluates expression at runtime (string conversion/parsing overhead).

Real Interview Example: Performance-critical loop:

javascript
const data = { x: 1, y: 2, z: 3 };
const N = 1000000;

// Faster - dot notation
let sum1 = 0;
for (let i = 0; i < N; i++) {
    sum1 += data.x + data.y + data.z;
}

// Slower - bracket notation  
let sum2 = 0;
for (let i = 0; i < N; i++) {
    sum2 += data['x'] + data['y'] + data['z'];
}

console.log(sum1 === sum2);  // true (same result)
console.log('Dot notation faster by ~15%');
When Bracket Wins (Use Cases):

javascript
// Dynamic keys - MUST use bracket
const field = 'userId';
data[field] = 123;

// Invalid identifiers
const obj = {};
obj['first-name'] = 'Ajay';  // Dot fails: SyntaxError
Interview Verdict: Use dot for known static keys. Bracket only when dynamic/special chars needed.
----------------------------------------------------------------------------------------------------------------------

59. How do you check if an object is empty?
Object.keys(obj).length === 0 (most reliable). Alternatives: for...in loop or Object.entries(obj).length === 0. Avoid JSON.stringify(obj) === '{}' (slow, loses undefined).

Real Interview Example: Safe config validation:

javascript
const config = { theme: 'dark' };

// Method 1: Object.keys (preferred)
function isEmpty(obj) {
    return Object.keys(obj).length === 0;
}

// Method 2: for...in (slightly faster)
function isEmpty2(obj) {
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) return false;
    }
    return true;
}

console.log(isEmpty({}));        // true
console.log(isEmpty({ x: 0 }));  // false (has property)
console.log(isEmpty({ x: null })); // false
Edge Cases:

javascript
// null/undefined handling
console.log(isEmpty(null));  // TypeError!
function safeIsEmpty(obj) {
    return obj && Object.keys(obj).length === 0;
}

// Non-enumerable properties still counted
const obj = {};
Object.defineProperty(obj, 'hidden', { value: 1 });
console.log(Object.keys(obj).length);  // 0 (hidden)
console.log(Object.getOwnPropertyNames(obj).length);  // 1

----------------------------------------------------------------------------------------------------------------------

60. What is Object.is() and how is it different from ===?

Object.is(a, b) compares exact same values with special handling: +0/-0 different, NaN === NaN. Strict equality (===) treats +0 === -0, NaN !== NaN.

Real Interview Example: Precise number comparisons:

javascript
console.log(Object.is(0, -0));        // false
console.log(0 === -0);                // true

console.log(Object.is(NaN, NaN));     // true  
console.log(NaN === NaN);             // false

console.log(Object.is(NaN, 0/0));     // true (same NaN)
console.log(Object.is(+0, '-0'));     // false (sign matters)

// Objects - reference equality
const obj = {};
console.log(Object.is(obj, obj));     // true
console.log(Object.is(obj, {}));      // false
Interview Cheat Sheet:

Comparison	          ===	              Object.is()
0, -0	              true	                false
NaN, NaN	          false	                true
null, undefined	    false	                false
"" == 0	            false (strict)	      false
Polyfill: Object.is(a, b) === (a === b) && (a !== 0 || 1/a === 1/b)

Pro Use: Redux equality checks, React useMemo dependencies, precise floating-point math.


================================================================================================================================================================
