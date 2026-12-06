const fs = require('fs');

const file = fs.readFileSync(`${__dirname}/input.txt`, { encoding: 'utf-8'});

const lines = file.split('\r\n');

let result = 0;

lines.forEach(line => {
    const uniqueCharacters = [];
    line.split('').forEach(char => {
        if (uniqueCharacters.indexOf(char) === -1 && char !== '?') {
            uniqueCharacters.push(char);
        }
    });

    if (uniqueCharacters.length === 0) {
        result++;
        return;
    }

    for (let maxLength = uniqueCharacters.length; maxLength <= line.length; maxLength++) {
        let conflictFound = false;
        let chain = [];
        for (let index = 0; index < maxLength; index++) chain = chain.concat('?');
        
        for (let index = 0; index < line.length; index += maxLength) {
            // console.log({ index, ll: line.length });
            const section = line.slice(index, index + maxLength > line.length ? line.length : index + maxLength);
            // console.log({maxLength, section});
            section.split('').forEach((char, i) => {
                if (char !== '?') {
                    if (chain[i] === '?') chain[i] = char;
                    else if (chain[i] !== char) conflictFound = true
                }
            });

            if (conflictFound) break;
        }
        
        if (!conflictFound) {
            // console.log(chain);
            result += maxLength;
            break;
        }
    }
});

console.log(result);