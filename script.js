// Write a program to reverse an Array
//  1 . brute force technique

// function reverseArray(arr){

//   let rev = [];
//   for(i=arr.length-1;i>=0;i--){
//     rev.push(arr[i]);
//   }
//      return rev;
// }
// let arr = [1,2,3,4,5,6,7];
// console.log(reverseArray(arr));

// // 2 . Optimized approach
//    console.log(arr.reverse());


// ---------------------------------------------------------------------------------------------------------

// Write a program to find max element form the array
//  1 . brute force technique

// function maxElement(arr){
//       let max= arr[0];
//     for(let i=1;i<arr.length;i++)
//      {
//        if(arr[i]>max){
//         max = arr[i];
//        }
//     }
//         return  max;
// }
// let arr = [23,45,67,4,38,65];
// console.log(maxElement(arr));

 // 2 . Optimized approach
//   let max = Math.max(...arr);
//   console.log(max);


// ----------------------------------------------------------------------------------------------------------

// Write a program to remove duplicate element form the array
//  1 . brute force technique


// function removeDuplcate(arr){
//     let unique= [];
//     for(let i=0;i<arr.length;i++){
//         if(!unique.includes(arr[i])){
//             unique.push(arr[i]);
//         }
//     }
//         return unique;
// }
// let ar = [1,2,2,3,4,4];
// console.log(removeDuplcate(ar));

 // 2 . Optimized approach
//  let unique = [...new Set(ar)];
//  console.log(unique);


// -----------------------------------------------------------------------------------------------------

// Write a program to calculate the sum of array  element 
//  1 . brute force technique

// function sumOfArrayElements(arr){
   
// let sum = 0;

// for (let i = 0; i < arr.length; i++) {
//   sum = sum+arr[i];
// }
// return sum
// }
//  let arr = [1, 2, 3, 4];
//  console.log(sumOfArrayElements(arr));

 // 2 . Optimized approach
//  let sum = arr.reduce((acc,curr)=>acc+curr,0)
//  console.log(sum)

// -----------------------------------------------------------------------------------------------------

// Write a program to find even number from an array 
//  1 . brute force technique

// function findEven(arr){
//     let even = [];
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]%2==0){
//             even.push(arr[i]);
//         }
//     }
//     return even;
// }
// let ar= [2,1,4,45,67,88,99,44];
// console.log(findEven(ar));

 // 2 . Optimized approach
//  let even = ar.filter((ele)=>ele%2===0);
//  console.log(even);

// -------------------------------------------------------------------------------------

// Write a program to check element exists in array or not
//  1 . brute force technique

// function isElementExists(arr, ele){
//     let found = false;
//     for(let i=0; i<arr.length;i++){
//         if(arr[i]==ele){
//              found= true;
//              break;
//         }     
        
//     }
//         return found;
// }
// let arr = [12,34,56,7,4,7,3];
// let ele = Number(prompt("Enter the element"));
// console.log(isElementExists(arr, ele))

// Optimized approach
// console.log(arr.includes(ele));

// -----------------------------------------------------------------------------------------------

// WAP to sort an array in Ascending order
// 1. Brute force technique
function ascending(arr){
let temp;
for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] > arr[j]) {
      temp = arr[i];
      arr[i]= arr[j];
      arr[j]= temp;
    }
  }
}
 return arr;
}
 let arr = [10, 3, 5, 1,12,456,8];
 console.log(ascending(arr));

// 2. Optimized technique
//console.log(arr.sort((a, b) => a - b));

// For every pair of elements, JavaScript:
// Takes two values → a and b
// Runs the compare function
// Decides their order based on the return value

// < 0	a comes before b
// > 0	b comes before a
//   0	Order stays same





