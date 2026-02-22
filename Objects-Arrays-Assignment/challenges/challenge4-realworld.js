
// Task 4.1: Shopping Cart System 

// Create an object-oriented shopping cart with the following functionality:
//  Add items with name, price, quantity
//  Remove items
//  Update quantity
//  Calculate total price
//  Apply discount code
//  Get cart summary

class ShoppingCart {
  constructor() {
    this.items = [];
    this.discount = 0; // percentage discount (e.g., 10 for 10%)
  }

  // Add item to cart
  addItem(name, price, quantity = 1) {
    const existingItem = this.items.find(item => item.name === name);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({ name, price, quantity });
    }
  }

  // Remove item from cart
  removeItem(name) {
    this.items = this.items.filter(item => item.name !== name);
  }

  // Update item quantity
  updateQuantity(name, quantity) {
    const item = this.items.find(item => item.name === name);
    if (item) {
      item.quantity = quantity;
    }
  }

  // Calculate total price before discount
  calculateTotal() {
    const total = this.items.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    const discountAmount = (total * this.discount) / 100;
    return total - discountAmount;
  }

  // Apply discount code (simple example)
  applyDiscount(code) {
    const discountCodes = {
      SAVE10: 10,
      SAVE20: 20
    };

    if (discountCodes[code]) {
      this.discount = discountCodes[code];
      return `Discount of ${this.discount}% applied.`;
    } else {
      return "Invalid discount code.";
    }
  }

  // Get cart summary
  getSummary() {
    return {
      items: this.items,
      discount: this.discount,
      total: this.calculateTotal()
    };
  }
}

const cart = new ShoppingCart();

cart.addItem("Laptop", 1000, 1);
cart.addItem("Mouse", 50, 2);
cart.updateQuantity("Mouse", 3);

cart.applyDiscount("SAVE10");

console.log(cart.getSummary());



// Task 4.2: Student Grade Management

// Create a system that:
//  Stores students with their subject marks
//  Calculates average marks for each student
//  Finds topper in each subject
//  Generates report cards
//  Filters students based on pass/fail (passing marks: 40)


class Student {
  constructor(name, marks) {
    this.name = name;
    this.marks = marks; // { subject: score }
  }

  // Calculate average marks
  getAverage() {
    const scores = Object.values(this.marks);
    const total = scores.reduce((sum, mark) => sum + mark, 0);
    return total / scores.length;
  }

  // Check if student passed all subjects
  isPassed() {
    return Object.values(this.marks).every(mark => mark >= 40);
  }

  // Generate report card
  getReportCard() {
    return {
      name: this.name,
      marks: this.marks,
      average: this.getAverage().toFixed(2),
      result: this.isPassed() ? "Pass" : "Fail"
    };
  }
}

class StudentSystem {
  constructor() {
    this.students = [];
  }

  // Add student
  addStudent(name, marks) {
    this.students.push(new Student(name, marks));
  }

  // Find topper in each subject
  getSubjectToppers() {
    const toppers = {};

    if (this.students.length === 0) return toppers;

    const subjects = Object.keys(this.students[0].marks);

    for (let subject of subjects) {
      let topStudent = null;
      let highest = -1;

      for (let student of this.students) {
        if (student.marks[subject] > highest) {
          highest = student.marks[subject];
          topStudent = student.name;
        }
      }

      toppers[subject] = { name: topStudent, marks: highest };
    }

    return toppers;
  }

  // Get all report cards
  generateReportCards() {
    return this.students.map(student => student.getReportCard());
  }

  // Filter passed students
  getPassedStudents() {
    return this.students.filter(student => student.isPassed());
  }

  // Filter failed students
  getFailedStudents() {
    return this.students.filter(student => !student.isPassed());
  }
}

const system = new StudentSystem();

system.addStudent("John", { Math: 80, English: 70, Science: 60 });
system.addStudent("Jane", { Math: 90, English: 85, Science: 95 });
system.addStudent("Bob", { Math: 35, English: 50, Science: 40 });

console.log("Report Cards:");
console.log(system.generateReportCards());

console.log("Subject Toppers:");
console.log(system.getSubjectToppers());

console.log("Passed Students:");
console.log(system.getPassedStudents());

console.log("Failed Students:");
console.log(system.getFailedStudents());

// Task 4.3: Product Inventory System

// Create a product inventory with:
//  Add/remove/update products
//  Filter products by category, price range
//  Sort products by price, name, stock
//  Low stock alert (stock &lt; 10)
//  Calculate total inventory value


class Product {
  constructor(id, name, category, price, stock) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.price = price;
    this.stock = stock;
  }
}

class Inventory {
  constructor() {
    this.products = [];
  }

 
  addProduct(product) {
    this.products.push(product);
  }


  removeProduct(id) {
    this.products = this.products.filter(product => product.id !== id);
  }

  
  updateProduct(id, updatedData) {
    const product = this.products.find(product => product.id === id);
    if (product) {
      Object.assign(product, updatedData);
    }
  }

 
  filterByCategory(category) {
    return this.products.filter(product => product.category === category);
  }


  filterByPriceRange(min, max) {
    return this.products.filter(
      product => product.price >= min && product.price <= max
    );
  }

  
  sortBy(field) {
    return [...this.products].sort((a, b) => {
      if (typeof a[field] === "string") {
        return a[field].localeCompare(b[field]);
      }
      return a[field] - b[field];
    });
  }


  lowStockAlert() {
    return this.products.filter(product => product.stock < 10);
  }

  
  getTotalInventoryValue() {
    return this.products.reduce(
      (total, product) => total + product.price * product.stock,
      0
    );
  }

  
  getAllProducts() {
    return this.products;
  }
}


const inventory = new Inventory();

inventory.addProduct(new Product(1, "Laptop", "Electronics", 1000, 5));
inventory.addProduct(new Product(2, "Phone", "Electronics", 500, 15));
inventory.addProduct(new Product(3, "Shirt", "Clothing", 40, 8));

console.log("All Products:", inventory.getAllProducts());

console.log("Electronics:", inventory.filterByCategory("Electronics"));

console.log("Price Range 100-800:", inventory.filterByPriceRange(100, 800));

console.log("Sorted by Price:", inventory.sortBy("price"));

console.log("Low Stock:", inventory.lowStockAlert());

console.log("Total Inventory Value:", inventory.getTotalInventoryValue());

// Task 4.4: Data Transformation Pipeline

// Given an array of user objects with nested address and orders:
//  Extract all unique cities
//  Calculate total order value per user
//  Find users with orders &gt; specified amount
//  Group users by city
//  Generate summary report

const users = [
  {
    id: 1,
    name: "John",
    address: { city: "New York", state: "NY" },
    orders: [
      { id: 101, amount: 200 },
      { id: 102, amount: 150 }
    ]
  },
  {
    id: 2,
    name: "Jane",
    address: { city: "Los Angeles", state: "CA" },
    orders: [
      { id: 103, amount: 500 }
    ]
  },
  {
    id: 3,
    name: "Bob",
    address: { city: "New York", state: "NY" },
    orders: [
      { id: 104, amount: 50 },
      { id: 105, amount: 70 }
    ]
  }
];

// Extract All Unique Cities

function getUniqueCities(users) {
  const cities = users.map(user => user.address.city);
  return [...new Set(cities)];
}

console.log(getUniqueCities(users));
// ["New York", "Los Angeles"]

// Calculate Total Order Value Per User

function getTotalOrderValuePerUser(users) {
  return users.map(user => {
    const total = user.orders.reduce((sum, order) => sum + order.amount, 0);
    return {
      name: user.name,
      totalOrderValue: total
    };
  });
}

console.log(getTotalOrderValuePerUser(users));

output:
[
  { name: "John", totalOrderValue: 350 },
  { name: "Jane", totalOrderValue: 500 },
  { name: "Bob", totalOrderValue: 120 }
]


// Find Users With Orders Greater Than Specified Amount 

function getUsersWithOrdersAbove(users, minAmount) {
  return users.filter(user =>
    user.orders.some(order => order.amount > minAmount)
  );
}

console.log(getUsersWithOrdersAbove(users, 300));

// Group Users By City

function groupUsersByCity(users) {
  return users.reduce((grouped, user) => {
    const city = user.address.city;

    if (!grouped[city]) {
      grouped[city] = [];
    }

    grouped[city].push(user);
    return grouped;
  }, {});
}

console.log(groupUsersByCity(users));


// output:

// {
//   "New York": [John, Bob],
//   "Los Angeles": [Jane]
// }

// Generate Summary Report

function generateSummaryReport(users) {
  const totalUsers = users.length;

  const totalRevenue = users.reduce((sum, user) => {
    return sum + user.orders.reduce((s, order) => s + order.amount, 0);
  }, 0);

  const uniqueCities = getUniqueCities(users);

  return {
    totalUsers,
    totalRevenue,
    uniqueCities,
    groupedByCity: groupUsersByCity(users),
    userTotals: getTotalOrderValuePerUser(users)
  };
}

console.log(generateSummaryReport(users));


// Task 4.5: Array of Objects - Complex Operations

// Given array of employees:
// const employees = [

// { id: 1, name: &quot;John&quot;, dept: &quot;IT&quot;, salary: 50000 },
// { id: 2, name: &quot;Jane&quot;, dept: &quot;HR&quot;, salary: 45000 },
// { id: 3, name: &quot;Bob&quot;, dept: &quot;IT&quot;, salary: 55000 },
// // ... more employees
// ];
// Implement:
//  Calculate average salary by department
//  Find highest paid employee in each department
//  Get department-wise employee count
//  Calculate total salary expense
//  Find employees earning above average


const employees = [
  { id: 1, name: "John", dept: "IT", salary: 50000 },
  { id: 2, name: "Jane", dept: "HR", salary: 45000 },
  { id: 3, name: "Bob", dept: "IT", salary: 55000 },
  { id: 4, name: "Alice", dept: "HR", salary: 60000 },
  { id: 5, name: "Mark", dept: "Finance", salary: 70000 }
];

// Calculate Average Salary by Department

function getAverageSalaryByDept(employees) {
  const deptData = {};

  employees.forEach(emp => {
    if (!deptData[emp.dept]) {
      deptData[emp.dept] = { total: 0, count: 0 };
    }

    deptData[emp.dept].total += emp.salary;
    deptData[emp.dept].count++;
  });

  const result = {};

  for (let dept in deptData) {
    result[dept] = deptData[dept].total / deptData[dept].count;
  }

  return result;
}

console.log(getAverageSalaryByDept(employees));

// Find Highest Paid Employee in Each Department

function getHighestPaidByDept(employees) {
  return employees.reduce((result, emp) => {
    if (!result[emp.dept] || emp.salary > result[emp.dept].salary) {
      result[emp.dept] = emp;
    }
    return result;
  }, {});
}

console.log(getHighestPaidByDept(employees));

// Get Department-wise Employee Count

function getEmployeeCountByDept(employees) {
  return employees.reduce((count, emp) => {
    count[emp.dept] = (count[emp.dept] || 0) + 1;
    return count;
  }, {});
}

console.log(getEmployeeCountByDept(employees));

// Calculate Total Salary Expense/

function getTotalSalaryExpense(employees) {
  return employees.reduce((total, emp) => total + emp.salary, 0);
}

console.log(getTotalSalaryExpense(employees));

// Find Employees Earning Above Average

function getEmployeesAboveAverage(employees) {
  const total = getTotalSalaryExpense(employees);
  const average = total / employees.length;

  return employees.filter(emp => emp.salary > average);
}

console.log(getEmployeesAboveAverage(employees));


// Average Salary by Dept:

// {
//   IT: 52500,
//   HR: 52500,
//   Finance: 70000
// }

// Highest Paid by Dept:

// {
//   IT: { id: 3, name: "Bob", salary: 55000 },
//   HR: { id: 4, name: "Alice", salary: 60000 },
//   Finance: { id: 5, name: "Mark", salary: 70000 }
// }

// Employee Count:

// {
//   IT: 2,
//   HR: 2,
//   Finance: 1
// }

// Total Salary Expense:

// 280000

// Employees Above Average:
// (average = 56000)

// [
//   { id: 4, name: "Alice", salary: 60000 },
//   { id: 5, name: "Mark", salary: 70000 }
// ]

