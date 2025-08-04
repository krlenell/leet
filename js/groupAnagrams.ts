//O(m * logn)
// function groupAnagrams(strs: string[]): string[][] {
//   const gramHolder: Record<string, string[]> = {};
//   for (const str of strs) {
//     const sortedStr = str.split("").sort().join("");
//     if (gramHolder[sortedStr]) {
//       gramHolder[sortedStr].push(str);
//     } else {
//       gramHolder[sortedStr] = [str];
//     }
//   }
//   return Object.values(gramHolder);
// }
//
// function isAnagram(s: string, t: string): boolean {
//   if (s.length != t.length) {
//     return false;
//   }
//   const sHash = {};
//   const tHash = {};
//   for (let i = 0; i < s.length; i++) {
//     sHash[s[i]] = (sHash[s[i]] || 0) + 1;
//     tHash[t[i]] = (tHash[t[i]] || 0) + 1;
//   }
//
//   for (const key in sHash) {
//     if (sHash[key] !== tHash[key]) {
//       return false;
//     }
//   }
//   return true;
// }
//

function groupAnagrams(strs: string[]): string[][] {
  const hash: Record<string, string[]> = {};
  for (const word of strs) {
    const count = new Array(26).fill(0);
    for (const c of word) {
      count[c.charCodeAt(0) - "a".charCodeAt(0)] += 1;
    }
    const key = count.join(",");
    if (!hash[key]) {
      hash[key] = [];
    }
    hash[key].push(word);
  }
  return Object.values(hash);
}
console.log("a".charCodeAt(0));
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
