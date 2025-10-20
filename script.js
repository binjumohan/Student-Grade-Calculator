//function to calculate Total of  marks
function getTotalOfMarks(mark1,mark2,mark3,mark4,mark5){
let total=mark1+mark2+mark3+mark4+mark5
return total
}

//function for average
 function getAverageOfMarks(total){
    let average=total/5
    return average
 }

 
let name=prompt("Enter Name of student")
let mark1=parseInt(prompt("Enter Mark of Data Structures"))
let mark2=parseInt(prompt("Enter Mark of C++"))
let mark3=parseInt(prompt("Enter Mark of Computer Networks"))
let mark4=parseInt(prompt("Enter Mark of Artificial Intellegence"))
let mark5=parseInt(prompt("Enter Mark of Operating System"))
let total=getTotalOfMarks(mark1,mark2,mark3,mark4,mark5)
let average=getAverageOfMarks(total)

if(average>=90){
    alert(`Grade of ${name} is: A+`)
}
else if(average<=89 && average >=80){
    alert(`Grade of ${name} is: A`)
}
else if(average<79 && average >=70){
   alert(`Grade of ${name} is: B`)
} 
else if(average<69 && average >=60){
   alert(`Grade of ${name} is: C`)
} 
else if(average<59 && average >=50){
   alert(`Grade of ${name} is: D`)
} 
else if(average<50){
    alert(`Grade of ${name} is: E`)
} 
 
else{
    alert("Please input proper values")
}




