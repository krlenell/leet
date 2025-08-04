// function isAnagram(s: string, t: string): boolean {
//   if (s.length != t.length) {
//     return false;
//   }
//   const sArr = s.split("").sort();
//   const tArr = t.split("").sort();
//   for (let i = 0; i < s.length; i++) {
//     if (sArr[i] != tArr[i]) {
//       return false;
//     }
//   }
//   return true;
// }
function isAnagram(s: string, t: string): boolean {
  if (s.length != t.length) {
    return false;
  }
  const sHash = {};
  const tHash = {};

  for (let i = 0; i < s.length; i++) {
    sHash[s[i]] ? (sHash[s[i]] = sHash[s[i]] + 1) : (sHash[s[i]] = 1);
    tHash[t[i]] ? (tHash[t[i]] = tHash[t[i]] + 1) : (tHash[t[i]] = 1);
  }
  console.log(sHash);
  console.log(tHash);

  for (const letter in sHash) {
    const count = sHash[letter];
    if (count !== tHash[letter]) {
      return false;
    }
  }
  return true;
}

console.log(isAnagram("car", "rac"));
console.log(isAnagram("car", "rat"));
console.log(isAnagram("aaba", "aaba"));
console.log(isAnagram("aaaba", "aaba"));
//https://leetcode.com/problems/valid-anagram/submissions/1718868817/
//https://neetcode.io/solutions/valid-anagram
