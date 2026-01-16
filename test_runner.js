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

console.log('\n=== Sleep Time Validation Tests ===');
// AIDEV-NOTE: Test sleep time clamping to safe range (500ms - 60000ms)
const MIN_SLEEP_TIME = 500;
const MAX_SLEEP_TIME = 60000;

function validateSleepTime(value) {
    const parsed = parseInt(value, 10);
    if (!Number.isFinite(parsed) || parsed <= 0) {
        return 5000;
    }
    return Math.max(MIN_SLEEP_TIME, Math.min(MAX_SLEEP_TIME, parsed));
}

assert(validateSleepTime('5000') === 5000, 'Normal sleepTime passes through');
assert(validateSleepTime('100') === 500, 'Too small sleepTime is clamped to minimum');
assert(validateSleepTime('100000') === 60000, 'Too large sleepTime is clamped to maximum');
assert(validateSleepTime('-1000') === 5000, 'Negative sleepTime falls back to default');
assert(validateSleepTime('0') === 5000, 'Zero sleepTime falls back to default');
assert(validateSleepTime('invalid') === 5000, 'Non-numeric sleepTime falls back to default');
assert(validateSleepTime(null) === 5000, 'Null sleepTime falls back to default');

console.log('\n=== Image Prefix Tests ===');
// AIDEV-NOTE: Test image prefix application
function applyImagePrefix(prefix, path) {
    if (!prefix) {
        return path;
    }
    if (prefix.endsWith('/')) {
        return prefix + path;
    }
    return prefix + '/' + path;
}

assert(applyImagePrefix('', 'foo.jpg') === 'foo.jpg', 'Empty prefix returns path as-is');
assert(applyImagePrefix('.', 'foo.jpg') === './foo.jpg', 'Dot prefix adds slash');
assert(applyImagePrefix('/images', 'foo.jpg') === '/images/foo.jpg', 'Path prefix adds slash');
assert(applyImagePrefix('/images/', 'foo.jpg') === '/images/foo.jpg', 'Trailing slash prefix does not double slash');
assert(applyImagePrefix('https://example.com/photos', 'foo.jpg') === 'https://example.com/photos/foo.jpg', 'URL prefix works');
assert(applyImagePrefix('https://example.com/photos/', 'foo.jpg') === 'https://example.com/photos/foo.jpg', 'URL prefix with trailing slash works');
assert(applyImagePrefix(null, 'foo.jpg') === 'foo.jpg', 'Null prefix returns path as-is');
assert(applyImagePrefix(undefined, 'foo.jpg') === 'foo.jpg', 'Undefined prefix returns path as-is');

console.log('\n=== Failed Image Tracking Tests ===');
// AIDEV-NOTE: Test failed image tracking and skipping logic
function findNextValidIndex(images, failedImages, currentIndex, direction = 1) {
    const validImages = images.length - failedImages.size;
    if (validImages <= 0) return -1;

    let index = currentIndex;
    let attempts = 0;

    while (attempts < images.length) {
        index = (index + direction + images.length) % images.length;
        if (!failedImages.has(images[index])) {
            return index;
        }
        attempts++;
    }
    return -1;
}

const testImages = ['a.jpg', 'b.jpg', 'c.jpg', 'd.jpg'];
let testFailedImages = new Set();

assert(findNextValidIndex(testImages, testFailedImages, 0, 1) === 1, 'Finds next image when none failed');
assert(findNextValidIndex(testImages, testFailedImages, 3, 1) === 0, 'Wraps around to start');
assert(findNextValidIndex(testImages, testFailedImages, 0, -1) === 3, 'Finds previous image');

testFailedImages.add('b.jpg');
assert(findNextValidIndex(testImages, testFailedImages, 0, 1) === 2, 'Skips failed image');

testFailedImages.add('c.jpg');
testFailedImages.add('d.jpg');
assert(findNextValidIndex(testImages, testFailedImages, 0, 1) === 0, 'Returns to current if only valid one');

testFailedImages.add('a.jpg');
assert(findNextValidIndex(testImages, testFailedImages, 0, 1) === -1, 'Returns -1 when all images failed');

console.log('\n=== Touch/Click Double-Fire Prevention Tests ===');
// AIDEV-NOTE: Conceptual test for touch/click double-fire prevention
let lastTouchEndTime = 0;

function shouldIgnoreClick(clickTime, lastTouchTime) {
    return clickTime - lastTouchTime < 300;
}

lastTouchEndTime = 1000;
assert(shouldIgnoreClick(1100, lastTouchEndTime) === true, 'Ignores click within 300ms of touch');
assert(shouldIgnoreClick(1400, lastTouchEndTime) === false, 'Allows click after 300ms of touch');
assert(shouldIgnoreClick(500, lastTouchEndTime) === true, 'Handles edge case of time wrapping');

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
