//let marks=Array(6)//to declare the size of the array
let marks=new Array(20,40,35,12,37,100) // to initialize the values
// let arr=[20,30,40.50]
console.log(marks[2])
marks[2]=14
console.log(marks[2])
console.log(marks)
console.log(marks.length)
marks.push(65)//to add an element in end
console.log(marks)
marks.pop()
console.log(marks)
// add element at starting of the array
marks.unshift(12)
console.log(marks)

// to get index of an element

console.log(marks.indexOf(40))

//to check an element present in the arrsy or not 
console.log(marks.includes(37))

//to break the array into subarray
let marks_sub=marks.slice(0,3)
console.log(marks_sub)

//Sum of the array
let sum=0
for(let i=0;i<marks.length;i++){
    sum=sum+sum[i];
}

console.log(sum)

//without using for loop
let total=marks.reduce((sum,mark)=>sum+mark,0)
//sum is accumulator, 0 value we initialized to sum, reduce method takes each value from array and assign to 
//mark value and perform addition and after done it stores the value to the totaln

let scores=[12,13,14,16]

// to get even number array
let evenScores=[]
for(let i=0;i<scores.length;i++){
    if(scores[i]%2==0)
    {
        evenScores.push(scores[i])
    }
}
console.log(evenScores)
// here we are filtering based on some condition
let newFilterEvenScores= scores.filter(score=>score%2==0)
console.log(newFilterEvenScores)

//when to use reduce and when to use filter-- reduce -when we want iterate array and update values or var accumulating continuosly with new valu

//map---maparraY FUNCTION--mapping is all about mapping from one value to new value ex: we need to multiply by 3 [1.2.3]=[3,6,9]---each value is mapping to new value

let mapArray=newFilterEvenScores.map(score=>score*3)
console.log(mapArray)
//sum of all elements of mapArray
let totalVal=mappedArray.reduce((sum,val)=>sum+val,0)
console.log(totalVal)

//let do at all once create arrray , filter even num and multiply by 3 and calculate sum
let scores1=[12,13,14,16]
let sumvalue=scores1.filter(score=>score%2==0).map(score=score*3).reduce((sum,val)=>sum+val,0)
console.log(sumvalue)

//sorting of arrays
//sorting strings

let fruits=["Banana","mango","pomogranate","apple"]
fruits.sort()
console.log(fruits)
//sort for number -- refer other
fruits.reverse()//to print reverse array