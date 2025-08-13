const fs = require('fs');


fs.readFile('index.html', 'utf8', (err, contenido) => {
    if (err) {
        console.error('Error reading file:', err);
    }else{
        console.log(contenido);
    }
});