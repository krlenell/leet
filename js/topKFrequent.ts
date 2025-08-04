function topKFrequent(nums: number[], k: number): number[] {
  const min = 0;
  const count = {};
  for (const num of nums) {
    count[num] = (count[num] || 0) + 1;
  }
  console.log(count);
}

console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));
