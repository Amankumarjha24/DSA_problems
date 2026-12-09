function bubblesortOnce(a) {
 
  let newArr = [...a] // i took a backpu of original arry
 for(let i =0 ; i < a.length-1; i++) { // this loop helps me to identify and filter the array's values | i < a.length - 1 because in if condition i am compearing newArr[i] with newArr[i+1] so
   // if i didn't write a.length - 1 then loop will corssed the total index of array and through an error or undefined 
   if(newArr[i] > newArr[i + 1]) { // compearing if first value of array grater then second value if yes 
     let temp = newArr[i] // i made a temp varible to store first ith value 

     
      newArr[i] = newArr[i + 1] // replace it but bot of the value now same what should we do now that time we have our backup temp which stores the real value of i 
     newArr[i + 1] = temp // replace the i+1 value with temp value 
   } 
 }
  return newArr // return it 
}
