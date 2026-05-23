console.log("This is a rendom text for the node.js filex");

const fs = require ('fs');
fs.writeFile("output.text", "writting File", (err) =>{
  if(err) console.log("Error occured");
  else console.log("File written successfully");
})