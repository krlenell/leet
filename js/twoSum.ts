// function twoSum(nums: number[], target: number): number[] {
//   for (let i = 0; i < nums.length; i++) {
//     const add = target - nums[i];
//     for (let j = i + 1; j < nums.length; j++) {
//       if (nums[j] == add) {
//         console.log(add);
//         console.log(i, nums[i]);
//         console.log(j, nums[j]);
//         return [i, j];
//       }
//     }
//   }
//   return [0, 0];
// }

function twoSum(nums: number[], target: number): number[] {
  const hash = {};
  for (let i = 0; i < nums.length; i++) {
    const t = target - nums[i];
    if (hash[t] != null) {
      return [i, hash[t]];
    }
    hash[nums[i]] = i;
  }
  return [99, 99];
}

console.log(twoSum([2, 7, 11, 15], 9));
