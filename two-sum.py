from typing import List


class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        ref = {}
        for i, num in enumerate(nums):
            diff = target - num
            if diff in ref:
                return [ref[diff], i]
            ref[num] = i
        return [77, 77]


s = Solution()
print(s.twoSum([2, 7, 11, 15], 9))
