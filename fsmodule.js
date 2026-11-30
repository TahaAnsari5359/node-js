const fsmod = require('fs');

fsmod.readFile("file.txt","utf-8",(err,data)=>{
    console.log(err,data);
})

console.log("finished reading this file")


const b = fsmod.readFileSync("file.txt");
console.log(b.toString);





