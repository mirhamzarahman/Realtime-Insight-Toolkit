
import {
    getMinimumParitySwaps,
    findRepeatedDnaSequences,
    DnaSequenceMonitor
} from "../src/index.js";

// 1. Data alignment
const records = [3, 2, 7, 6];

console.log("Data Alignment:");
console.log(getMinimumParitySwaps(records));
// Output: 2


// 2. DNA pattern detection
const dna = "AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT";

console.log("\nRepeated DNA Patterns:");
console.log(findRepeatedDnaSequences(dna));
// Output: [ 'AAAAACCCCC', 'CCCCCAAAAA' ]


// 3. Streaming DNA monitoring
const monitor = new DnaSequenceMonitor();

console.log("\nStreaming DNA Monitoring:");

console.log(monitor.append("AAAAACCCCC"));
// Output: []

console.log(monitor.append("AAAAACCCCCCAAAAAGGGTTT"));
// Output: Newly discovered repeated patterns
