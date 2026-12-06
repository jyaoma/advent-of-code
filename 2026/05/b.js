const fs = require('fs');

const file = fs.readFileSync(`${__dirname}/input.txt`, { encoding: 'utf-8'});

const lines = file.split('\r\n');
const line = lines[0];

const segments = line.split(' ');

const press = (num, operand) => num >= 1000 ? num : parseInt(`${num}${operand}`);
const mult = (num, operand) => num * operand > 9999 ? num : num * operand;
const div = (num, operand) => Math.floor(num / operand);
const replace = (num, from, to) => parseInt(num.toString().replaceAll(from, to));
const toOctal = num => num.toString(8).length > 4 ? num : parseInt(num.toString(8), 10);
const bksp = num => num.toString().length <= 1 ? 0 : parseInt(num.toString().slice(0, num.toString().length - 1));

const parsedSegments = [];

segments.forEach(segment => {
    if (segment === '[oct]') parsedSegments.push(toOctal);
    else if (segment === '[bksp]') parsedSegments.push(bksp);
    else if (/\[(\d)\]/.test(segment))
        parsedSegments.push(num => press(num, /\[(\d)\]/.exec(segment)[1]));
    else if (/\[\*(\d)\]/.test(segment))
        parsedSegments.push(num => mult(num, /\[\*(\d)\]/.exec(segment)[1]));
    else if (/\[\/(\d)\]/.test(segment))
        parsedSegments.push(num => div(num, /\[\/(\d)\]/.exec(segment)[1]));
    else if (/\[(\d)\-\>(\d)\]/.test(segment))
        parsedSegments.push(num => replace(num, /\[(\d)\-\>(\d)\]/.exec(segment)[1], /\[(\d)\-\>(\d)\]/.exec(segment)[2]));
});

const results = [0];
let lastResultsLength = 0;

do {
    lastResultsLength = results.length;
    results.forEach(val => {
        parsedSegments.forEach(parsedSegment => {
            const computed = parsedSegment(val);
            if (!results.includes(computed)) {
                results.push(computed);
            }
        });
    })
} while(results.length !== lastResultsLength)

const setResults = new Set(results);

let result = 0;
setResults.forEach(val => { result += val });

console.log(result);