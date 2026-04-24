// ============================================
// JAVASCRIPT DATA TYPES - COMPREHENSIVE GUIDE
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║       JAVASCRIPT DATA TYPES DEEP DIVE                      ║");
console.log("║     Everything a 5-Year Developer Must Know               ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

// ============================================
// 1. PRIMITIVE DATA TYPES (7 types)
// ============================================

console.log("█ PART 1: PRIMITIVE DATA TYPES █\n");
console.log("Primitives = Immutable, stored by VALUE, not reference\n");

// 1.1 STRING
console.log("--- 1. STRING ---");
const name = "John";
const age = "25";
const message = `Hello, I'm ${name}`;
console.log(typeof name);           // "string"
console.log(name);                  // "John"
console.log(name[0]);               // "J" (indexable)
console.log(name.length);           // 4
console.log(name.toUpperCase());    // "JOHN"
console.log("String immutability:");
const str = "hello";
// str[0] = "H"; // ❌ Won't change (strings are immutable)
console.log(str);                   // "hello" (unchanged)
console.log("Strings are compared by VALUE:");
console.log("hello" === "hello");   // true ✓
console.log("hello" === "Hello");   // false ✓

// 1.2 NUMBER
console.log("\n--- 2. NUMBER ---");
const integer = 42;
const decimal = 3.14;
const negative = -10;
const scientific = 1.5e2;           // 150
const zero = 0;
console.log(typeof integer);        // "number"
console.log(integer + decimal);     // 45.14
console.log(10 / 3);                // 3.3333... (no division by zero error in JS)
console.log(10 / 0);                // Infinity ⚠️
console.log(-10 / 0);               // -Infinity
console.log(0 / 0);                 // NaN (Not-a-Number)
console.log("Number methods:");
console.log((3.7).toFixed(1));      // "3.7"
console.log(parseInt("42abc"));     // 42
console.log(parseFloat("3.14abc")); // 3.14
console.log(Number.isNaN(NaN));     // true
console.log(Number.isFinite(100));  // true

// 1.3 BOOLEAN
console.log("\n--- 3. BOOLEAN ---");
const isActive = true;
const isDeleted = false;
console.log(typeof isActive);       // "boolean"
console.log(!isActive);             // false (NOT operator)
console.log(isActive && isDeleted); // false (AND operator)
console.log(isActive || isDeleted); // true (OR operator)
console.log("Truthy vs Falsy:");
console.log(Boolean(1));            // true (truthy)
console.log(Boolean(0));            // false (falsy)
console.log(Boolean(""));           // false (falsy)
console.log(Boolean("hello"));      // true (truthy)
console.log(Boolean(null));         // false (falsy)
console.log(Boolean(undefined));    // false (falsy)

// 1.4 UNDEFINED
console.log("\n--- 4. UNDEFINED ---");
let undeclaredVar;
console.log(undeclaredVar);         // undefined (no value assigned)
console.log(typeof undeclaredVar);  // "undefined"
function noReturn() {}
console.log(noReturn());            // undefined (function returns nothing)
console.log("undefined is:");
console.log(undefined == null);     // true (loose equality)
console.log(undefined === null);    // false (strict equality)

// 1.5 NULL
console.log("\n--- 5. NULL ---");
const empty = null;
console.log(empty);                 // null (intentional absence of value)
console.log(typeof null);           // "object" ⚠️ (known JS bug!)
console.log("null vs undefined:");
console.log(null == undefined);     // true
console.log(null === undefined);    // false
console.log("null is intentional, undefined is accidental");

// 1.6 SYMBOL
console.log("\n--- 6. SYMBOL ---");
const sym1 = Symbol("id");
const sym2 = Symbol("id");
console.log(typeof sym1);           // "symbol"
console.log(sym1);                  // Symbol(id)
console.log("Each symbol is unique:");
console.log(sym1 === sym2);         // false (even with same description)
const obj = {};
obj[sym1] = "value1";
obj[sym2] = "value2";
console.log(obj[sym1]);             // "value1"
console.log(obj[sym2]);             // "value2"
console.log("Use case: hidden object properties");

// 1.7 BIGINT
console.log("\n--- 7. BIGINT ---");
const bigNumber = 9007199254740991n; // Add 'n' suffix
const bigNum2 = BigInt("99999999999999999999");
console.log(typeof bigNumber);      // "bigint"
console.log(bigNumber);
console.log(bigNum2);
console.log("Number.MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);
console.log("⚠️ Cannot mix BigInt with regular numbers:");
// bigNumber + 5; // ❌ TypeError: Cannot mix BigInt and other types

console.log("\n" + "=".repeat(60) + "\n");

// ============================================
// 2. NON-PRIMITIVE DATA TYPES (Reference Types)
// ============================================

console.log("█ PART 2: NON-PRIMITIVE DATA TYPES █\n");
console.log("Non-Primitives = Mutable, stored by REFERENCE\n");

// 2.1 OBJECT
console.log("--- 1. OBJECT ---");
const person = {
    name: "Alice",
    age: 30,
    city: "New York",
    greet: function() {
        return `Hello, I'm ${this.name}`;
    }
};
console.log(typeof person);         // "object"
console.log(person.name);           // "Alice"
console.log(person["age"]);         // 30
console.log(person.greet());        // "Hello, I'm Alice"
console.log("Objects are compared by REFERENCE:");
const obj1 = { value: 10 };
const obj2 = { value: 10 };
const obj3 = obj1;
console.log(obj1 === obj2);         // false (different references)
console.log(obj1 === obj3);         // true (same reference)
console.log("Modifying objects:");
obj1.value = 20;
console.log(obj3.value);            // 20 (obj3 also changed!)
console.log("Object methods:");
console.log(Object.keys(person));   // ["name", "age", "city", "greet"]
console.log(Object.values(person)); // ["Alice", 30, "New York", ...]
console.log(Object.entries(person));// [["name", "Alice"], ...]

// 2.2 ARRAY
console.log("\n--- 2. ARRAY ---");
const fruits = ["apple", "banana", "orange"];
const numbers = [1, 2, 3, 4, 5];
const mixed = [1, "hello", true, null, { key: "value" }];
console.log(typeof fruits);         // "object" (arrays are objects!)
console.log(Array.isArray(fruits)); // true
console.log(fruits.length);         // 3
console.log(fruits[0]);             // "apple"
console.log("Array methods (non-mutating):");
console.log(fruits.includes("apple"));      // true
console.log(fruits.indexOf("banana"));      // 1
console.log(fruits.slice(0, 2));            // ["apple", "banana"]
console.log(numbers.map(n => n * 2));       // [2, 4, 6, 8, 10]
console.log(numbers.filter(n => n > 2));    // [3, 4, 5]
console.log(numbers.reduce((sum, n) => sum + n, 0)); // 15
console.log("Array methods (mutating - CAREFUL!):");
const arr = [1, 2, 3];
arr.push(4);
console.log(arr);                   // [1, 2, 3, 4]
arr.pop();
console.log(arr);                   // [1, 2, 3]
arr.shift();
console.log(arr);                   // [2, 3]
arr.unshift(0);
console.log(arr);                   // [0, 2, 3]
console.log("Arrays are compared by REFERENCE:");
const arr1 = [1, 2, 3];
const arr2 = [1, 2, 3];
const arr3 = arr1;
console.log(arr1 === arr2);         // false (different references)
console.log(arr1 === arr3);         // true (same reference)

// 2.3 FUNCTION
console.log("\n--- 3. FUNCTION ---");
function add(a, b) {
    return a + b;
}
const multiply = function(a, b) {
    return a * b;
};
const divide = (a, b) => a / b;
console.log(typeof add);            // "function"
console.log(typeof multiply);       // "function"
console.log(typeof divide);         // "function"
console.log(add(5, 3));             // 8
console.log(multiply(4, 5));        // 20
console.log(divide(20, 4));         // 5
console.log("Functions are objects too!");
add.custom = "property";
console.log(add.custom);            // "property"
console.log("Function hoisting:");
console.log(typeof hoistedFunc);    // "function" (hoisted)
function hoistedFunc() {
    return "I'm hoisted!";
}

// 2.4 DATE
console.log("\n--- 4. DATE ---");
const now = new Date();
console.log(typeof now);            // "object"
console.log(now);                   // Current date/time
const specificDate = new Date(2024, 0, 15); // Jan 15, 2024
console.log(specificDate);
console.log(now.getFullYear());     // 2026
console.log(now.getMonth());        // 3 (April, 0-indexed)
console.log(now.getDate());         // 23
console.log(now.getTime());         // Milliseconds since Jan 1, 1970

// 2.5 REGEXP
console.log("\n--- 5. REGEXP (Regular Expression) ---");
const regex = /hello/i;             // Case-insensitive
const regex2 = new RegExp("world", "g");
console.log(typeof regex);          // "object"
console.log(regex.test("Hello World")); // true
console.log("HELLO".match(/[a-z]/i));  // ["H"]
console.log("Use case: email validation, pattern matching");

// 2.6 MAP
console.log("\n--- 6. MAP ---");
const map = new Map();
map.set("key1", "value1");
map.set(2, "value2");
map.set({ id: 1 }, "value3");
console.log(typeof map);            // "object"
console.log(map.size);              // 3
console.log(map.get("key1"));       // "value1"
console.log(map.has("key1"));       // true
map.delete("key1");
console.log(map.size);              // 2
console.log("Map vs Object:");
console.log("Maps can use any type as key, Objects only strings/symbols");

// 2.7 SET
console.log("\n--- 7. SET ---");
const set = new Set([1, 2, 2, 3, 3, 3]);
console.log(typeof set);            // "object"
console.log(set.size);              // 3 (duplicates removed)
console.log(set.has(2));            // true
set.add(4);
console.log(set.size);              // 4
set.delete(2);
console.log(set.size);              // 3
console.log("Use case: Removing duplicates from array");
const uniqueNumbers = [...new Set([1, 2, 2, 3, 3])];
console.log(uniqueNumbers);         // [1, 2, 3]

// 2.8 WEAKMAP & WEAKSET
console.log("\n--- 8. WEAKMAP & WEAKSET ---");
const weakMap = new WeakMap();
const objKey = { id: 1 };
weakMap.set(objKey, "value");
console.log(weakMap.get(objKey));   // "value"
console.log("WeakMaps hold weak references (allow garbage collection)");

// 2.9 ERROR
console.log("\n--- 9. ERROR OBJECTS ---");
try {
    throw new Error("Something went wrong!");
} catch (e) {
    console.log(e.name);            // "Error"
    console.log(e.message);         // "Something went wrong!"
}
const typeErr = new TypeError("Expected number");
const refErr = new ReferenceError("Variable not found");

console.log("\n" + "=".repeat(60) + "\n");

// ============================================
// 3. TYPE CHECKING & CONVERSION
// ============================================

console.log("█ PART 3: TYPE CHECKING & CONVERSION █\n");

console.log("--- TYPE CHECKING ---");
console.log(typeof 42);             // "number"
console.log(typeof "hello");        // "string"
console.log(typeof true);           // "boolean"
console.log(typeof undefined);      // "undefined"
console.log(typeof Symbol("id"));   // "symbol"
console.log(typeof 42n);            // "bigint"
console.log(typeof {});             // "object"
console.log(typeof []);             // "object" (arrays are objects)
console.log(typeof null);           // "object" (JS bug!)
console.log(typeof function() {});  // "function"

console.log("\nBetter type checking:");
console.log(Array.isArray([]));     // true
console.log(Number.isFinite(42));   // true
console.log(Number.isNaN(NaN));     // true

console.log("\n--- TYPE CONVERSION ---");
console.log("String conversion:");
console.log(String(42));            // "42"
console.log(String(true));          // "true"
console.log(String(null));          // "null"
console.log(String(undefined));     // "undefined"
console.log((42).toString());       // "42"

console.log("\nNumber conversion:");
console.log(Number("42"));          // 42
console.log(Number("3.14"));        // 3.14
console.log(Number(true));          // 1
console.log(Number(false));         // 0
console.log(Number(null));          // 0
console.log(Number(undefined));     // NaN
console.log(Number("abc"));         // NaN

console.log("\nBoolean conversion:");
console.log(Boolean(0));            // false
console.log(Boolean(1));            // true
console.log(Boolean(""));           // false
console.log(Boolean("hello"));      // true
console.log(Boolean(null));         // false
console.log(Boolean(undefined));    // false
console.log(Boolean([]));           // true (arrays are truthy!)
console.log(Boolean({}));           // true (objects are truthy!)

console.log("\n--- TYPE COERCION (Implicit Conversion) ---");
console.log("JavaScript automatically converts types:");
console.log("5" + 5);               // "55" (string concatenation)
console.log(5 + 5);                 // 10 (numeric addition)
console.log("5" - 2);               // 3 (string to number)
console.log("5" * 2);               // 10 (string to number)
console.log("5" / 2);               // 2.5 (string to number)
console.log(true + 5);              // 6 (true → 1)
console.log(null + 5);              // 5 (null → 0)

console.log("\n" + "=".repeat(60) + "\n");

// ============================================
// 4. TRICKY CONCEPTS & GOTCHAS
// ============================================

console.log("█ PART 4: TRICKY CONCEPTS & GOTCHAS █\n");

console.log("--- GOTCHA 1: typeof null ---");
console.log(typeof null);           // "object" (incorrect!)
console.log("Reason: Known bug in JavaScript. null is primitive.");
console.log("Check: value === null  // not typeof\n");

console.log("--- GOTCHA 2: Array.isArray() vs instanceof ---");
const arr_test = [1, 2, 3];
console.log(arr_test instanceof Array);  // true
console.log(Array.isArray(arr_test));    // true
console.log("Use Array.isArray() - more reliable\n");

console.log("--- GOTCHA 3: String vs string ---");
const str1 = new String("hello");   // String object (wrapped)
const str2 = "hello";               // string primitive
console.log(typeof str1);           // "object"
console.log(typeof str2);           // "string"
console.log(str1 === str2);         // false
console.log(str1 == str2);          // true (loose equality coerces)\n");

console.log("--- GOTCHA 4: NaN is not NaN ---");
console.log(NaN === NaN);           // false (special case!)
console.log(isNaN(NaN));            // true
console.log(Number.isNaN(NaN));     // true (better)\n");

console.log("--- GOTCHA 5: Loose vs Strict Equality ---");
console.log(0 == false);            // true (loose equality, coerces)
console.log(0 === false);           // false (strict equality)
console.log("" == false);           // true (loose equality)
console.log("" === false);          // false (strict equality)
console.log(null == undefined);     // true (loose equality)
console.log(null === undefined);    // false (strict equality)\n");

console.log("--- GOTCHA 6: Object Reference ---");
const obj_a = { value: 10 };
const obj_b = obj_a;
obj_b.value = 20;
console.log(obj_a.value);           // 20 (both point to same object!)
console.log("Objects are passed by reference\n");

console.log("--- GOTCHA 7: Array Reference ---");
const array1 = [1, 2, 3];
const array2 = array1;
array2.push(4);
console.log(array1);                // [1, 2, 3, 4] (same reference!)\n");

console.log("--- GOTCHA 8: Shallow Copy ---");
const original = { name: "John", address: { city: "NY" } };
const shallowCopy = { ...original };
shallowCopy.name = "Jane";
shallowCopy.address.city = "LA";
console.log(original.name);         // "John" (primitive copied)
console.log(original.address.city); // "LA" (object reference copied!)\n");

console.log("--- GOTCHA 9: Deep Copy ---");
const original2 = { name: "John", address: { city: "NY" } };
const deepCopy = JSON.parse(JSON.stringify(original2));
deepCopy.name = "Jane";
deepCopy.address.city = "LA";
console.log(original2.name);        // "John"
console.log(original2.address.city); // "NY" (not affected!)\n");

console.log("--- GOTCHA 10: Array vs Object ---");
console.log(Array.isArray({}));     // false
console.log(Array.isArray([]));     // true
console.log({} instanceof Object);  // true
console.log([] instanceof Object);  // true (arrays are objects!)\n");

console.log("\n" + "=".repeat(60) + "\n");

// ============================================
// 5. PRACTICAL EXAMPLES
// ============================================

console.log("█ PART 5: PRACTICAL EXAMPLES █\n");

console.log("--- Example 1: User Profile (Mixed Types) ---");
const userProfile = {
    id: 12345,
    name: "Alice Johnson",
    email: "alice@example.com",
    age: 28,
    isActive: true,
    tags: ["developer", "javascript", "react"],
    address: {
        street: "123 Main St",
        city: "San Francisco",
        zipCode: 94102
    },
    joinDate: new Date(2020, 0, 15),
    profileViews: 1500n, // BigInt for large numbers
    isVerified: null     // Intentionally null
};

console.log(userProfile);
console.log(`${userProfile.name} from ${userProfile.address.city}\n`);

console.log("--- Example 2: Data Validation ---");
function validateUserInput(value, expectedType) {
    if (expectedType === "string") {
        return typeof value === "string" && value.length > 0;
    } else if (expectedType === "number") {
        return typeof value === "number" && !isNaN(value);
    } else if (expectedType === "array") {
        return Array.isArray(value);
    } else if (expectedType === "object") {
        return value !== null && typeof value === "object" && !Array.isArray(value);
    }
    return false;
}

console.log(validateUserInput("hello", "string"));  // true
console.log(validateUserInput(42, "number"));       // true
console.log(validateUserInput([1, 2], "array"));    // true
console.log(validateUserInput({}, "object"));       // true
console.log(validateUserInput(NaN, "number"));      // false\n");

console.log("--- Example 3: Removing Duplicates ---");
const items = [1, 2, 2, 3, 3, 3, "apple", "apple", "banana"];
const uniqueItems = [...new Set(items)];
console.log("Original:", items);
console.log("Unique:", uniqueItems, "\n");

console.log("--- Example 4: Type Guard Function ---");
function processData(data) {
    if (typeof data === "string") {
        return data.toUpperCase();
    } else if (typeof data === "number") {
        return data * 2;
    } else if (Array.isArray(data)) {
        return data.length;
    } else if (data !== null && typeof data === "object") {
        return Object.keys(data).length;
    }
    return "Unknown type";
}

console.log(processData("hello"));      // "HELLO"
console.log(processData(10));           // 20
console.log(processData([1, 2, 3]));    // 3
console.log(processData({ a: 1, b: 2 })); // 2\n");

console.log("\n" + "=".repeat(60) + "\n");

// ============================================
// 6. CHEAT SHEET
// ============================================

console.log("█ PART 6: DATA TYPES CHEAT SHEET █\n");

console.log(`
╔════════════════════════════════════════════════════════════════════════╗
║ PRIMITIVE TYPES (7)                                                    ║
├────────────────────────────────────────────────────────────────────────┤
║ 1. String      │ typeof returns "string"      │ "hello", "123"         ║
║ 2. Number      │ typeof returns "number"      │ 42, 3.14, NaN, Infinity║
║ 3. Boolean     │ typeof returns "boolean"     │ true, false            ║
║ 4. Undefined   │ typeof returns "undefined"   │ undefined (no value)   ║
║ 5. Null        │ typeof returns "object" ⚠️   │ null (intentional)     ║
║ 6. Symbol      │ typeof returns "symbol"      │ Symbol("id")           ║
║ 7. BigInt      │ typeof returns "bigint"      │ 42n                    ║
╠════════════════════════════════════════════════════════════════════════╣
║ NON-PRIMITIVE TYPES (Reference Types)                                  ║
├────────────────────────────────────────────────────────────────────────┤
║ 1. Object      │ typeof returns "object"      │ {}, { key: value }     ║
║ 2. Array       │ typeof returns "object"      │ [], [1, 2, 3]         ║
║ 3. Function    │ typeof returns "function"    │ function() {}, () =>   ║
║ 4. Date        │ typeof returns "object"      │ new Date()             ║
║ 5. RegExp      │ typeof returns "object"      │ /pattern/              ║
║ 6. Map         │ typeof returns "object"      │ new Map()              ║
║ 7. Set         │ typeof returns "object"      │ new Set()              ║
║ 8. Error       │ typeof returns "object"      │ new Error()            ║
╠════════════════════════════════════════════════════════════════════════╣
║ KEY DIFFERENCES                                                         ║
├────────────────────────────────────────────────────────────────────────┤
║ PRIMITIVES              │ NON-PRIMITIVES                               ║
║ • Immutable             │ • Mutable                                    ║
║ • Stored by VALUE       │ • Stored by REFERENCE                       ║
║ • Compared by VALUE     │ • Compared by REFERENCE                     ║
║ • Passed by VALUE       │ • Passed by REFERENCE                       ║
║ • Stack memory          │ • Heap memory                                ║
╚════════════════════════════════════════════════════════════════════════╝
`);

console.log("CONVERSION QUICK REFERENCE:");
console.log(`
String()    → Converts to string
Number()    → Converts to number
Boolean()   → Converts to boolean
JSON.stringify()  → Converts to JSON string
JSON.parse()      → Converts JSON string to object
parseInt()  → Parses string to integer
parseFloat() → Parses string to float
`);

console.log("\nCOMMON CHECKS:");
console.log(`
typeof value                    → Quick type check (watch out for null!)
Array.isArray(value)            → Check if array
Number.isFinite(value)          → Check if valid number
Number.isNaN(value)             → Check if NaN
value === null                  → Check if null
value === undefined             → Check if undefined
Object.keys(obj)                → Get object keys
Object.values(obj)              → Get object values
`);

console.log("\n" + "=".repeat(60) + "\n");

// ============================================
// 7. SUMMARY & BEST PRACTICES
// ============================================

console.log("█ PART 7: BEST PRACTICES █\n");

console.log("1. USE STRICT EQUALITY (===) ALWAYS");
console.log("   ✓ Good:  value === null");
console.log("   ✗ Bad:   value == null\n");

console.log("2. USE Array.isArray() FOR ARRAYS");
console.log("   ✓ Good:  Array.isArray(value)");
console.log("   ✗ Bad:   typeof value === 'object'\n");

console.log("3. WATCH OUT FOR REFERENCE vs VALUE");
console.log("   ✓ Good:  const copy = JSON.parse(JSON.stringify(obj))");
console.log("   ✗ Bad:   const copy = obj\n");

console.log("4. USE const BY DEFAULT");
console.log("   ✓ Good:  const name = 'John'");
console.log("   ✗ Bad:   var name = 'John'\n");

console.log("5. USE Number.isNaN() NOT isNaN()");
console.log("   ✓ Good:  Number.isNaN(value)");
console.log("   ✗ Bad:   isNaN(value)\n");

console.log("6. PREFER MAP/SET FOR COMPLEX KEYS");
console.log("   ✓ Good:  const map = new Map()");
console.log("   ✗ Bad:   const obj = {}\n");

console.log("7. ALWAYS CHECK FOR null AND undefined");
console.log("   ✓ Good:  if (value !== null && value !== undefined)");
console.log("   ✗ Bad:   if (value)\n");

console.log("=".repeat(60));
console.log("                   END OF DATA TYPES GUIDE");
console.log("=".repeat(60));
