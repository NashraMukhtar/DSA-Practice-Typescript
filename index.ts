// find smallest in array
// const findSmallest = (arr: number[]) => {
//     let smallest = arr[0];
//     for (let index = 0; index < arr.length; index++) {
//         const currentElement = arr[index];
//         if (currentElement<smallest){
//             smallest = currentElement;
//         }
//     }
//     return smallest;
// }

// const arrary1 = [2, 3, 5, 1, 6]
// const arrary2 = [2, 3, 5, 12, 6]
// const arrary3 = [2, 3, 5, -12, 6]
// console.log(`smallest in ${arrary1} is ${findSmallest(arrary1)}`);
// console.log(`smallest in ${arrary2} is ${findSmallest(arrary2)}`);
// console.log(`smallest in ${arrary3} is ${findSmallest(arrary3)}`);



// Reverse an array using 2 pointers
// const reverseArray = (arr: number[], size: number) => {
//     let start = 0;
//     let end = size-1;
//     while (start < end){
//         [arr[start], arr[end]] = [arr[end], arr[start]];
//         start++;
//         end--;
//     }
//     return arr;
// }
// const arr = [1, 2, 3, 4, 5]
// console.log(reverseArray(arr, arr.length))


// Max subarray sum
// Brute Force Solution
// Time complexity: O(n^2)
// const arr = [3, -4, 5, 4, -1, 7, -8];
// const findMaxSubarraySum = (arr: number[], size:number) => {
//     let maxSum = -Infinity;
//     let maxSumSubArray:number[] = [];
//     for (let start=0; start<size; start++){
//         let currentSum = 0;
//         let subarray = [];
//         for (let end=start; end<size; end++){
//             currentSum += arr[end];
//             subarray.push(arr[end]);
//             if(currentSum>maxSum){
//                 maxSum = currentSum;
//                 maxSumSubArray = [...subarray];
//             }
//         }
//     }
//     return `maxSubarray = ${maxSumSubArray} and maxSum = ${maxSum}`;
// }
// console.log(findMaxSubarraySum(arr, arr.length));

// Optimal Solution
// Kadane's Algorithm
// function maxSubArray(nums: number[]): number {
//     let currSum = 0;
//     let maxSum = -Infinity;
//     for(let i=0; i<nums.length; i++){
//         currSum += nums[i];
//         maxSum = Math.max(currSum, maxSum);
//         if(currSum<0){
//             currSum = 0;
//         }
//     }
//     return maxSum;
// };

// const nums: number[] = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
// console.log(maxSubArray(nums));