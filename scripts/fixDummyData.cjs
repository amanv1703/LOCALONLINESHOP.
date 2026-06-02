const fs = require('fs');
const path = require('path');

const dummyDataPath = path.join(__dirname, '../src/data/dummyData.js');
let content = fs.readFileSync(dummyDataPath, 'utf8');

// Replace product images with local paths p1 to p60 randomly or sequentially
// Since we have 60 images, we can just replace every source.unsplash.com with a random local image
// However, to keep it stable, we can just assign p${i}.jpg.

let imgCounter = 1;
content = content.replace(/"image": "https:\/\/[^"]+"/g, () => {
    const p = `"image": "/src/assets/products/p${imgCounter}.jpg"`;
    imgCounter = imgCounter >= 60 ? 1 : imgCounter + 1;
    return p;
});

let galCounter = 1;
content = content.replace(/"https:\/\/[^"]+"/g, (match) => {
    if (match.includes('unsplash') || match.includes('loremflickr')) {
        const p = `"/src/assets/products/p${galCounter}.jpg"`;
        galCounter = galCounter >= 60 ? 1 : galCounter + 1;
        return p;
    }
    return match;
});

fs.writeFileSync(dummyDataPath, content, 'utf8');
console.log('dummyData.js updated to use local assets.');
