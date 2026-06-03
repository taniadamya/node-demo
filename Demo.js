const fs = require('fs');

const content = `Hello from Node.js!
This file was generated automatically using the fs module.
Date: ${new Date().toLocaleString('id-ID')}
Author: Tania Damya
`;

fs.writeFile('message.txt', content, (err) => {
  if (err) {
    console.error('Failed to write file:', err);
    return;
  }
  console.log('message.txt created successfully!');
});

fs.readFile('message.txt', 'utf8', (err, data) => {
  if (err) return;
  console.log('\nFile contents:');
  console.log(data);
});