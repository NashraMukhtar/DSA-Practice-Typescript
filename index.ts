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


// Pair Sum Problem: Return pair in sorted array with target sum
// Time Complexity: O(n)
// const findPairSum = (arr:number[], size:number, target:number) => {
//     let i=0;
//     let j=size-1;
//     let sum = 0;
//     while(i<j){
//         sum = arr[i]+arr[j];
//         if(sum>target){
//             j--;
//         } else if(sum<target){
//             i++;
//         } else if(sum==target){
//             return `sum of [${arr[i]}, ${arr[j]}] = ${target}`;
//         } else{
//             return "Invalid target";
//         }
//     }
// }
// const array = [2, 7, 11, 15];
// const target = 18;
// console.log(findPairSum(array, array.length, target));



// Binary search using Recursion
// Time complexity: O(logn); Space complexity: O(1)
// function search(nums: number[], target: number, start: number=0, end:number=nums.length-1): number {
//     let mid = Math.floor(start + (end-start)/2);
//     if(start>end) return -1;
//     if(target>nums[mid]){
//         return search(nums, target, mid+1, end);
//     }else if(target<nums[mid]){
//         return search(nums, target, start, mid-1);
//     }else{
//         return mid;
//     }
// };
// const array = [-1,0,3,5,9,12];
// const target = 9;
// console.log(search(array, target));



// Bubble Sort
// Brute Force: O(n^2)
// function bubbleSort(nums:number[]){
//     let n = nums.length;
//     let swap = false; // optimisation. if array is already sorted, it will return the array after running 1 loop
//     for(let i=0; i<n-1; i++){
//         for(let j=0; j<n-i-1; j++){
//             if(nums[j]>nums[j+1]){
//                 [nums[j],nums[j+1]] = [nums[j+1],nums[j]];
//                 swap = true;
//             }
//         }
//         if(swap==false) return nums;
//     }
//     return nums;
// }
// const array = [5, 2, 4, 1, 3];
// const array1 = [1, 2, 3, 4, 5];
// console.log(bubbleSort(array));
// console.log(bubbleSort(array1));



// Selection Sort O(n^2)
// function selectionSort(nums:number[], n:number){
//     for(let i=0; i<n-1; i++){
//         let smallestIndex = i;
//         for(let j=i+1; j<n; j++){
//             if(nums[smallestIndex]>nums[j]){
//                 smallestIndex = j;
//             }
//         }
//         [nums[smallestIndex], nums[i]] = [nums[i], nums[smallestIndex]];
//     }
//     return nums;
// }
// const array = [4, 1, 5, 2, 3];
// const array1 = [5, 4, 3, 2, 1];
// const array2 = [1, 2, 3, 4, 5];
// console.log(selectionSort(array, array.length));
// console.log(selectionSort(array1, array.length));
// console.log(selectionSort(array2, array.length));



// Insertion Sort O(n^2)
function InsertionSort(arr: Number[], n:number){
    for(let i=0; i<n; i++){
        for(let j=1; j<n; j++){
            if(arr[j]<arr[j-1]){
                [arr[j], arr[j-1]] = [arr[j-1], arr[j]];
            }
        }
    }
    return arr;
}

const array = [4, 1, 5, 2, 3];
const array1 = [5, 4, 3, 2, 1];
const array2 = [1, 2, 3, 4, 5];
console.log(InsertionSort(array, array.length));
console.log(InsertionSort(array1, array.length));
console.log(InsertionSort(array2, array.length));