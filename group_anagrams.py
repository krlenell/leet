from collections import defaultdict
from typing import List


class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        res = defaultdict(list)
        for str in strs:
            count = [0] * 26
            for c in str:
                val = ord(c) - ord("a")
                count[val] += 1
            res[tuple(count)].append(str)
        return list(res.values())

s = Solution()
print(s.groupAnagrams(["act", "pots", "tops", "cat", "stop", "hat"]))
