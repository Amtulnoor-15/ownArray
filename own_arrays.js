// Creating your own array data structure

class arrey{ 
    constructor(){
        this.length = 0;
        this.data = {};
    }
    push(ele){
        this.data[this.length]= ele;
        this.length++;
        return this.length;
    }
    get(index){
        return this.data[index];
    }
    pop(){
        const lastEle = this.data[this.length];
        delete this.data[this.length-1];
        this.length--;
        return lastEle;
    }
}

const arr = new arrey();
console.log(arr);
arr.push(45);
console.log(arr);
arr.pop();
console.log(arr);

const myArray = [1, 2, 3, 4, 5];
console.log(...myArray); 

const Array = [1, 2, 3, 4, 5];
console.log(Array.join(' ')); 
console.log(Array.join('['));
console.log(Array.join(', ')); 

let fruits = ["apple", "banana", "orange"];
let removedFruit = fruits.shift();

console.log(removedFruit); 
console.log(fruits);  
let colors = ["red", "green"];
let newLength = colors.unshift("blue", "yellow");

console.log(newLength);
console.log(colors);       
