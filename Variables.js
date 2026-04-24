// ============================================
// 0. VARIABLE NAMING RULES & CONVENTIONS
// ============================================

console.log("--- VARIABLE NAMING RULES ---");

// ✅ VALID NAMES
let firstName = "John";
let _privateVar = "private";
let $dollarVar = "allowed";
let camelCaseVar = "standard";
let CONSTANT_VAR = "ALL_CAPS";

// ❌ INVALID NAMES - KEYWORDS (Cannot use these)
// let var = "error";          // Error: Unexpected token 'var'
// let let = "error";          // Error: Unexpected token 'let'
// let const = "error";        // Error: Unexpected token 'const'
// let function = "error";     // Error: Unexpected token 'function'
// let class = "error";        // Error: Unexpected token 'class'
// let if = "error";           // Error: Unexpected token 'if'
// let return = "error";       // Error: Unexpected token 'return'

console.log("Valid names created successfully!");

// ❌ INVALID NAMES - CANNOT START WITH NUMBERS
// let 123var = "error";       // Error: Invalid or unexpected token

// ❌ INVALID NAMES - SPACES NOT ALLOWED
// let my var = "error";       // Error: Invalid or unexpected token

// ✅ NAMING CONVENTIONS
let userName = "Alice";           // camelCase (preferred in JavaScript)
let user_name = "Bob";            // snake_case (not preferred in JS)
let UserName = "Charlie";         // PascalCase (for classes/constructors)
let ENVIRONMENT_VAR = "production"; // UPPER_SNAKE_CASE (for constants)

console.log("Naming conventions: userName=" + userName);

// ============================================
// 1. VARIABLE DECLARATION RULES
// ============================================

// Rule 1: var - Function scoped, can be redeclared
var name = "John";
var name = "Jane"; // No error - redeclaration allowed
console.log(name); // Jane

// Rule 2: let - Block scoped, cannot be redeclared
let age = 25;
// let age = 30; // ❌ Error: Identifier 'age' has already been declared
age = 30; // OK - reassignment allowed
console.log(age); // 30

// Rule 3: const - Block scoped, cannot be redeclared or reassigned
const city = "New York";
// const city = "Boston"; // ❌ Error: Assignment to constant variable
// city = "Boston"; // ❌ Error: Assignment to constant variable
console.log(city); // New York

// ============================================
// 2. HOISTING - var (MORE EXAMPLES)
// ============================================

console.log("--- VAR HOISTING EXAMPLE 1 ---");
console.log(x); // undefined (hoisted but not initialized)
var x = 5;
console.log(x); // 5

// Behind the scenes (how JS interprets it):
// var x;
// console.log(x); // undefined
// x = 5;
// console.log(x); // 5

console.log("--- VAR HOISTING EXAMPLE 2 (MULTIPLE DECLARATIONS) ---");
console.log(score); // undefined
for (var score = 1; score <= 2; score++) {
    console.log("Score in loop:", score);
}
console.log("Score after loop:", score); // 2 (leaked from loop)

console.log("--- VAR HOISTING EXAMPLE 3 (FUNCTION SCOPE) ---");
function testVarHoisting() {
    console.log(hoistedVar); // undefined (hoisted to function top)
    var hoistedVar = "initialized";
    console.log(hoistedVar); // "initialized"
}
testVarHoisting();

// ============================================
// 3. HOISTING - let & const (Temporal Dead Zone - MORE EXAMPLES)
// ============================================

console.log("--- LET & CONST HOISTING (TEMPORAL DEAD ZONE) ---");
// ❌ UNCOMMENT TO SEE ERROR
// console.log(z); // ReferenceError: Cannot access 'z' before initialization
let z = 10; // Now it's safe to use
console.log(z); // 10

console.log("--- CONST TEMPORAL DEAD ZONE ---");
// ❌ UNCOMMENT TO SEE ERROR
// console.log(PI); // ReferenceError: Cannot access 'PI' before initialization
const PI = 3.14;
console.log(PI); // 3.14

console.log("--- COMPARING HOISTING BEHAVIORS ---");
try {
    console.log("Attempting var hoisting...");
    console.log(testVar); // undefined (no error)
    var testVar = "var works";
} catch (e) {
    console.log("ERROR:", e.message);
}

// ============================================
// 4. FUNCTION HOISTING (MORE EXAMPLES)
// ============================================

console.log("--- FUNCTION HOISTING ---");

// Function Declaration - FULLY HOISTED
console.log(greet("Alice")); // "Hello Alice" - works fine

function greet(name) {
    return "Hello " + name;
}

// ❌ UNCOMMENT TO SEE ERROR - Function Expression NOT HOISTED
// console.log(sayGoodbye("Bob")); // TypeError: sayGoodbye is not a function

var sayGoodbye = function(name) {
    return "Goodbye " + name;
};
console.log(sayGoodbye("Bob")); // "Goodbye Bob"

// ❌ UNCOMMENT TO SEE ERROR - Arrow Function NOT HOISTED
// console.log(introduce("Charlie")); // TypeError: introduce is not a function

const introduce = (name) => {
    return "I am " + name;
};
console.log(introduce("Charlie")); // "I am Charlie"

console.log("--- FUNCTION HOISTING WITH SAME NAME ---");
function displayMessage() {
    console.log("First definition");
}
function displayMessage() {
    console.log("Second definition (overwrites first)");
}
displayMessage(); // "Second definition (overwrites first)"

// ============================================
// 5. SCOPE EXAMPLES (COMPREHENSIVE)
// ============================================

console.log("--- SCOPE EXAMPLE 1: FUNCTION SCOPE (VAR) ---");

function functionScope1() {
    var funcVar = "I'm function scoped";
    console.log(funcVar); // "I'm function scoped"
}
functionScope1();
// console.log(funcVar); // ❌ ReferenceError: funcVar is not defined

console.log("--- SCOPE EXAMPLE 2: BLOCK SCOPE (LET/CONST) ---");

function blockScope1() {
    if (true) {
        let blockLet = "I'm block scoped";
        const blockConst = "I'm also block scoped";
        console.log(blockLet);   // "I'm block scoped"
        console.log(blockConst); // "I'm also block scoped"
    }
    // ❌ UNCOMMENT TO SEE ERROR
    // console.log(blockLet);   // ReferenceError: blockLet is not defined
    // console.log(blockConst); // ReferenceError: blockConst is not defined
}
blockScope1();

console.log("--- SCOPE EXAMPLE 3: VAR LEAKS FROM BLOCKS ---");

function varLeaking() {
    if (true) {
        var leakedVar = "I leak out of the block!";
    }
    console.log(leakedVar); // "I leak out of the block!" (var is function-scoped, not block-scoped)
}
varLeaking();

console.log("--- SCOPE EXAMPLE 4: NESTED SCOPES ---");

const globalVar = "I'm global";

function outerFunction() {
    const outerVar = "I'm in outer function";
    
    function innerFunction() {
        const innerVar = "I'm in inner function";
        console.log(innerVar);    // "I'm in inner function" ✓
        console.log(outerVar);    // "I'm in outer function" ✓ (from parent scope)
        console.log(globalVar);   // "I'm global" ✓ (from global scope)
    }
    
    innerFunction();
    // ❌ UNCOMMENT TO SEE ERROR
    // console.log(innerVar);    // ReferenceError: innerVar is not defined
}
outerFunction();

console.log("--- SCOPE EXAMPLE 5: LOOP SCOPE DIFFERENCES ---");

console.log("Using VAR in loop:");
for (var i = 0; i < 3; i++) {
    // var is function-scoped
}
console.log("i after var loop:", i); // 3 (i is accessible - leaked from loop)

console.log("Using LET in loop:");
for (let j = 0; j < 3; j++) {
    // let is block-scoped
}
// ❌ UNCOMMENT TO SEE ERROR
// console.log("j after let loop:", j); // ReferenceError: j is not defined

console.log("--- SCOPE EXAMPLE 6: GLOBAL VS LOCAL SCOPE ---");

const globalVariable = "I'm global";

function testGlobalScope() {
    const localVariable = "I'm local";
    console.log(globalVariable); // ✓ Can access global
    console.log(localVariable);  // ✓ Can access local
}

testGlobalScope();
console.log(globalVariable);     // ✓ Can access global
// ❌ UNCOMMENT TO SEE ERROR
// console.log(localVariable);  // ReferenceError: localVariable is not defined

console.log("--- SCOPE EXAMPLE 7: CLOSURE SCOPE ---");

function makeCounter() {
    let count = 0; // This variable is captured in closure
    
    return function() {
        count++;
        console.log("Count:", count);
        return count;
    };
}

const counter = makeCounter();
console.log("1st call:", counter()); // Count: 1
console.log("2nd call:", counter()); // Count: 2
console.log("3rd call:", counter()); // Count: 3
// Each call remembers the count variable from outer scope

console.log("--- CLOSURE EXPLANATION ---");
console.log("WHY IT REMEMBERS:");
console.log("1. makeCounter() is called ONCE");
console.log("2. It creates count = 0");
console.log("3. Returns a function that 'captures' this count variable");
console.log("4. Every time we call counter(), it uses the SAME count variable");
console.log("5. count is NOT reset - it persists in memory (CLOSURE)");

console.log("\n--- CREATING SEPARATE COUNTERS ---");
const counter1 = makeCounter(); // New count variable for counter1
const counter2 = makeCounter(); // Separate count variable for counter2

console.log("Counter1 first call:", counter1()); // 1
console.log("Counter1 second call:", counter1()); // 2
console.log("Counter2 first call:", counter2()); // 1 (separate counter!)
console.log("Counter2 second call:", counter2()); // 2 (separate counter!)
console.log("Counter1 third call:", counter1()); // 3 (still remembers its own count)

// ============================================
// 6. SUMMARY TABLE
// ============================================

/*
┌─────────┬──────────────┬──────────────┬─────────────┐
│ Keyword │ Scope        │ Redeclare    │ Reassign    │
├─────────┼──────────────┼──────────────┼─────────────┤
│ var     │ Function     │ Yes          │ Yes         │
│ let     │ Block        │ No           │ Yes         │
│ const   │ Block        │ No           │ No          │
└─────────┴──────────────┴──────────────┴─────────────┘
*/