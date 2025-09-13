let day='tuesday '
console.log(day.length)
let subday=day.slice(0,3)
console.log(subday)
console.log(day[1])
//need to split  tuesday to tue , day
let splitDay=day.split("s")
console.log(splitDay[1])
//to trim the white spaces
console.log(day.trim().length)

let date='23'
let nextdate='27'// we cannot do addition or substraction with the strings , so we need to convert into int
let diff=parseInt(nextdate)-parseInt(date)
console.log(diff)
diff.toString()

//to concat new string 
let joinString=day+"is Funday"
console.log(joinString)

//to get position of charecter in any string 

let val=joinString.indexOf("day")// gives the index of day 
//this sentence contains the another day also to get another day we need to specify from which index we  need to start the search

let val1=joinString.indexOf("day",5)
console.log(val)

//program ---// number of times day occurs in the string --Tuesday is the funday
let count=0
let str=joinString.indexOf("day")
while(str!==-1)
{
    count++
    str=joinString.indexOf("day",str+1)
}
console.log(count)
