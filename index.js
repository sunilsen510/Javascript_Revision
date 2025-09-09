console.log("Hello Js");

// assignment-1 skip this 


// ex-1 solution 

let sum = 0;
const a = 5;
const b = 3;
sum = a + b;    

console.log(sum);

// ex-2 solution 

function subtract(a, b) {
   return a - b;
}

function stringify(num) {
   return `Result: ${num}`;
}

const result = subtract(10, 4);
console.log(stringify(result));

// shadowing variables 

// Shadowed Variable क्या होता है?

// जब किसी बाहरी स्कोप (outer scope) में एक variable हो और फिर उसी नाम का एक अंदरूनी स्कोप (inner scope) में भी variable बना दिया जाए, 
// तो अंदर वाला variable, बाहर वाले variable को छुपा (shadow) देता है। इसको ही "variable shadowing" कहते हैं।

let userName = 'Max'; // 🔹 यह global (बाहर) variable है

function greetUser(name) {
  let userName = name; // 🔸 यह अंदर function के अंदर नया variable है — यह बाहर वाले userName को shadow कर रहा है
//   alert(userName);     // यहां पर 'name' की value alert होगी, यानी 'Max'
}

userName = 'Manu';       // 🔹 global variable को update किया गया
greetUser('Max');        // 🔸 function को call किया — alert में 'Max' दिखेगा


// जब एक ही नाम का variable बाहर और अंदर दोनों जगह हो, तो अंदर वाला बाहर वाले को छुपा देता है, और बाहर वाला value उस scope में दिखाई नहीं देती।


// ex-3 

function double(a) {
    return a * 2;
}
function transform(num, fun) {
    return fun(num);
} 

const fresult = transform(10, double);
console.log(fresult);
console.log(double(10));

// ex-4  arrays

let numbers = [10, 3, -2];
numbers.push(8);
numbers.push(12);

console.log(numbers);

// ex-5 objects

let courseData = {
    title : "Javascrippt is good language",
    duration: 50,
    levels : ["Beginer", "Advanced"]
}

console.log(courseData);