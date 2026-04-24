// ============================================
// CLOSURES WITH VAR, LET, AND CONST
// ============================================

console.log("=== CLOSURE WITH VAR ===");

function makeCounterWithVar() {
    var count = 0; // Using var
    
    return function() {
        count++;
        console.log("Var Count:", count);
        return count;
    };
}

const counterVar = makeCounterWithVar();
counterVar(); // Var Count: 1
counterVar(); // Var Count: 2
counterVar(); // Var Count: 3

console.log("\n=== CLOSURE WITH LET ===");

function makeCounterWithLet() {
    let count = 0; // Using let
    
    return function() {
        count++;
        console.log("Let Count:", count);
        return count;
    };
}

const counterLet = makeCounterWithLet();
counterLet(); // Let Count: 1
counterLet(); // Let Count: 2
counterLet(); // Let Count: 3

console.log("\n=== CLOSURE WITH CONST ===");

function makeCounterWithConst() {
    const count = 0; // Using const (object example works better)
    
    // Return an object with methods that modify shared state
    return {
        increment: function() {
            // ❌ This won't work: can't reassign const
            // count++;
            console.log("Can't increment const directly");
        },
        getCount: function() {
            return count;
        }
    };
}

const counterConst = makeCounterWithConst();
counterConst.getCount(); // Returns 0

console.log("\n=== CLOSURE WITH CONST (BETTER EXAMPLE) ===");

function makeBetterCounterWithConst() {
    const state = { count: 0 }; // Object stored in const
    
    return {
        increment: function() {
            state.count++; // ✓ Can modify object properties
            console.log("Const Object Count:", state.count);
        },
        decrement: function() {
            state.count--;
            console.log("Const Object Count:", state.count);
        },
        getCount: function() {
            return state.count;
        }
    };
}

const counterConstObj = makeBetterCounterWithConst();
counterConstObj.increment(); // Const Object Count: 1
counterConstObj.increment(); // Const Object Count: 2
counterConstObj.decrement(); // Const Object Count: 1

console.log("\n=== CLOSURE WITH VAR IN LOOP (TRICKY!) ===");

console.log("Creating functions in a loop with VAR:");
var funcsVar = [];

for (var i = 0; i < 3; i++) {
    funcsVar.push(function() {
        console.log("Var - i is:", i); // ⚠️ All reference the SAME i
    });
}

console.log("Calling var loop functions:");
funcsVar[0](); // Var - i is: 3
funcsVar[1](); // Var - i is: 3
funcsVar[2](); // Var - i is: 3
// Problem: All functions share the same 'i' variable!

console.log("\n=== CLOSURE WITH LET IN LOOP (CORRECT!) ===");

console.log("Creating functions in a loop with LET:");
let funcsLet = [];

for (let j = 0; j < 3; j++) {
    funcsLet.push(function() {
        console.log("Let - j is:", j); // ✓ Each has its own j
    });
}

console.log("Calling let loop functions:");
funcsLet[0](); // Let - j is: 0
funcsLet[1](); // Let - j is: 1
funcsLet[2](); // Let - j is: 2
// Solution: Each iteration gets its own 'j' variable!

console.log("\n=== WHY THE DIFFERENCE? ===");

console.log("VAR is function-scoped:");
console.log("  - All loop iterations share the SAME 'i'");
console.log("  - After loop ends, i = 3");
console.log("  - All closures reference i = 3");

console.log("\nLET is block-scoped:");
console.log("  - Each loop iteration gets its OWN 'j'");
console.log("  - Each closure captures its own j value");
console.log("  - First function captures j=0, second captures j=1, etc.");

console.log("\n=== FIXING THE VAR LOOP PROBLEM ===");

console.log("Solution: Use an IIFE (Immediately Invoked Function Expression)");
var funcsVarFixed = [];

for (var k = 0; k < 3; k++) {
    (function(index) {
        funcsVarFixed.push(function() {
            console.log("Fixed Var - index is:", index); // ✓ Captures current index
        });
    })(k); // Pass current k as argument
}

console.log("Calling fixed var loop functions:");
funcsVarFixed[0](); // Fixed Var - index is: 0
funcsVarFixed[1](); // Fixed Var - index is: 1
funcsVarFixed[2](); // Fixed Var - index is: 2

console.log("\n=== SUMMARY TABLE ===");
console.log(`
┌────────┬─────────────┬──────────────────────┬─────────────────────┐
│ Type   │ Can Closure │ Block-scoped in Loop │ Notes               │
├────────┼─────────────┼──────────────────────┼─────────────────────┤
│ var    │ Yes ✓       │ No ✗                 │ All share same var  │
│ let    │ Yes ✓       │ Yes ✓                │ Each iteration own  │
│ const  │ Yes ✓       │ Yes ✓                │ Use for objects     │
└────────┴─────────────┴──────────────────────┴─────────────────────┘
`);

console.log("\n=== PRACTICAL EXAMPLE: BANK ACCOUNT ===");

function createBankAccount(initialBalance) {
    let balance = initialBalance; // Using let for closure
    
    return {
        deposit: function(amount) {
            balance += amount;
            console.log(`Deposited: $${amount}, New balance: $${balance}`);
            return balance;
        },
        withdraw: function(amount) {
            if (amount <= balance) {
                balance -= amount;
                console.log(`Withdrew: $${amount}, New balance: $${balance}`);
                return balance;
            } else {
                console.log("Insufficient funds!");
                return balance;
            }
        },
        getBalance: function() {
            console.log(`Current balance: $${balance}`);
            return balance;
        }
    };
}

const myAccount = createBankAccount(1000);
myAccount.getBalance();     // Current balance: $1000
myAccount.deposit(500);     // Deposited: $500, New balance: $1500
myAccount.withdraw(200);    // Withdrew: $200, New balance: $1300
myAccount.withdraw(2000);   // Insufficient funds!
myAccount.getBalance();     // Current balance: $1300
