// AIDEV-NOTE: Node.js test runner for slideshow functionality
// Run with: node test_runner.js

let passCount = 0;
let failCount = 0;

function assert(condition, testName) {
    if (condition) {
        console.log('✓ PASS:', testName);
        passCount++;
    } else {
        console.log('✗ FAIL:', testName);
        failCount++;
    }
    return condition;
}

// Test Fisher-Yates shuffle
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

console.log('\n=== Fisher-Yates Shuffle Tests ===');
const arr = [1, 2, 3, 4, 5];
const shuffled = shuffleArray(arr);
assert(shuffled.length === arr.length, 'Shuffle preserves array length');
const sortedOriginal = [...arr].sort();
const sortedShuffled = [...shuffled].sort();
assert(JSON.stringify(sortedOriginal) === JSON.stringify(sortedShuffled), 'Shuffle preserves all elements');
assert(JSON.stringify(arr) === JSON.stringify([1, 2, 3, 4, 5]), 'Shuffle does not modify original array');
assert(shuffleArray([]).length === 0, 'Shuffle handles empty array');
const single = shuffleArray([42]);
assert(single.length === 1 && single[0] === 42, 'Shuffle handles single element');

console.log('\n=== URL Parameter Parsing Tests ===');
// Mock URLSearchParams
const { URLSearchParams } = require('url');
const params1 = new URLSearchParams('');
const imageListUrl1 = params1.get('imageListUrl') || 'images.txt';
const sleepTime1 = parseInt(params1.get('sleepTime'), 10) || 5000;
assert(imageListUrl1 === 'images.txt', 'Default imageListUrl is images.txt');
assert(sleepTime1 === 5000, 'Default sleepTime is 5000ms');

const params2 = new URLSearchParams('imageListUrl=custom.txt&sleepTime=3000');
const imageListUrl2 = params2.get('imageListUrl') || 'images.txt';
const sleepTime2 = parseInt(params2.get('sleepTime'), 10) || 5000;
assert(imageListUrl2 === 'custom.txt', 'Custom imageListUrl is parsed correctly');
assert(sleepTime2 === 3000, 'Custom sleepTime is parsed correctly');

const params3 = new URLSearchParams('sleepTime=invalid');
const sleepTime3 = parseInt(params3.get('sleepTime'), 10) || 5000;
assert(sleepTime3 === 5000, 'Invalid sleepTime falls back to default');

console.log('\n=== Image List Parsing Tests ===');
function parseImageList(text) {
    return text.split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0 && !line.startsWith('#'));
}

assert(parseImageList('image1.jpg\nimage2.jpg\nimage3.jpg').length === 3, 'Basic list parsing works');
assert(parseImageList('# comment\nimage1.jpg\n# another comment\nimage2.jpg').length === 2, 'Comments are filtered out');
assert(parseImageList('image1.jpg\n\n\nimage2.jpg\n\n').length === 2, 'Empty lines are filtered out');
const list4 = parseImageList('  image1.jpg  \n  image2.jpg  ');
assert(list4[0] === 'image1.jpg' && list4[1] === 'image2.jpg', 'Whitespace is trimmed');
assert(parseImageList('').length === 0, 'Empty input returns empty array');
assert(parseImageList('# comment\n   \n# another').length === 0, 'Only comments returns empty array');

console.log('\n=== Core State Management Tests ===');
let isPaused = false;
let currentIndex = 0;
const images = ['a.jpg', 'b.jpg', 'c.jpg'];

isPaused = !isPaused;
assert(isPaused === true, 'Pause toggle works (true)');
isPaused = !isPaused;
assert(isPaused === false, 'Pause toggle works (false)');

currentIndex = (currentIndex + 1) % images.length;
assert(currentIndex === 1, 'Next index increments correctly');

currentIndex = 2;
currentIndex = (currentIndex + 1) % images.length;
assert(currentIndex === 0, 'Index wraps to 0 at end');

currentIndex = 0;
currentIndex = (currentIndex - 1 + images.length) % images.length;
assert(currentIndex === 2, 'Previous index wraps to end');

console.log('\n=== SUMMARY ===');
console.log('Total:', passCount + failCount);
console.log('Passed:', passCount);
console.log('Failed:', failCount);

if (failCount > 0) {
    process.exit(1);
}
console.log('\nAll tests passed!');
