const https = require('https');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../src/assets/products');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

const totalImages = 60;
let downloaded = 0;

const download = (url, dest, cb) => {
  const file = fs.createWriteStream(dest);
  https.get(url, (response) => {
    // loremflickr returns a 302 redirect, so we need to follow it
    if (response.statusCode === 301 || response.statusCode === 302) {
      let redirectUrl = response.headers.location;
      if (redirectUrl.startsWith('/')) {
        redirectUrl = 'https://loremflickr.com' + redirectUrl;
      }
      https.get(redirectUrl, (redirectResponse) => {
        redirectResponse.pipe(file);
        file.on('finish', () => {
          file.close(cb);
        });
      }).on('error', (err) => {
        fs.unlink(dest, () => {});
        if (cb) cb(err.message);
      });
    } else {
      response.pipe(file);
      file.on('finish', () => {
        file.close(cb);
      });
    }
  }).on('error', (err) => {
    fs.unlink(dest, () => {});
    if (cb) cb(err.message);
  });
};

console.log('Starting image downloads...');
for (let i = 1; i <= totalImages; i++) {
  const url = `https://loremflickr.com/600/800/streetwear,fashion?lock=${i}`;
  const dest = path.join(dir, `p${i}.jpg`);
  
  download(url, dest, (err) => {
    if (err) {
      console.error(`Error downloading p${i}.jpg: ${err}`);
    } else {
      downloaded++;
      if (downloaded % 10 === 0 || downloaded === totalImages) {
        console.log(`Downloaded ${downloaded}/${totalImages} images`);
      }
      if (downloaded === totalImages) {
        console.log('All images downloaded successfully.');
      }
    }
  });
}
