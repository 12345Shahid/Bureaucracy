const fs = require('fs');
const path = require('path');

// Helper to read file
const readFile = (filePath) => {
  return fs.readFileSync(path.join(process.cwd(), filePath), 'utf8');
};

console.log("RUNNING WEIRDNESS COMPLIANCE TEST...");

let passed = true;

// CHECK 1: Brutalist CSS
try {
  const css = readFile('app/globals.css');
  if (css.includes('.brutal-border') && css.includes('color: red;')) {
    console.log("✅ Brutalist CSS found.");
  } else {
    console.log("❌ Brutalist CSS missing.");
    passed = false;
  }
} catch (e) {
  console.log("❌ CSS Check Failed: " + e.message);
  passed = false;
}

// CHECK 2: Weird Validation Names
try {
  const validations = readFile('app/lib/validations.ts');
  if (validations.includes('porikkha_e_ache_kina') && validations.includes('shonibar_naki')) {
    console.log("✅ Weird Multilingual Function Names found.");
  } else {
    console.log("❌ Weird Function Names missing.");
    passed = false;
  }
} catch (e) {
    console.log("❌ Validation Check Failed: " + e.message);
    passed = false;
}

// CHECK 3: Backwards Progress Bar Code
try {
    const component = readFile('app/components/FormStep.tsx');
    if (component.includes('flexDirection: \'row-reverse\'') || component.includes('DISTANCE TO DOOM')) {
        console.log("✅ Backwards Progress Bar logic found.");
    } else {
        console.log("❌ Backwards Progress Bar logic missing.");
        passed = false;
    }
} catch (e) {
    console.log("❌ Component Check Failed: " + e.message);
    passed = false;
}

if (passed) {
    console.log("\n>>> ALL WEIRD SYSTEMS OPERATIONAL <<<");
} else {
    console.log("\n>>> WEIRDNESS LEVEL INSUFFICIENT <<<");
    process.exit(1);
}
