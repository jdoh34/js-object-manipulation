const sculptureList = require('./data.js'); // import data.js

const sculptureListLengths = [];

sculptureList.forEach(
    sculpture => {const sculptureObj ={};
    for (const key in sculpture) {
        sculptureObj[key] = sculpture[key].length;
    }
    sculptureListLengths.push(sculptureObj)
});

console.log(sculptureListLengths)


//const element = sculptureList[0] // <---- comment out this line in your solution!


// this following snippet is just to show how to iterate an object's keys
// comment this out in your solution!
//for (const key in element){
//    console.log(`${key}: ${element[key].length}`)
//}



