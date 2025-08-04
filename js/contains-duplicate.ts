function containsDuplicate(nums: number[]): boolean {
  const checker = {};
  for (const item of nums) {
    if (checker[item] == true) {
      return true;
    }
    checker[item] = true;
  }
  return false;
}
