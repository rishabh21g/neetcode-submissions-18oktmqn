class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

        // we can iterate for each char at in s and t loop over the other string and check whether it
        // is present or not so here is the time complexity is O(n sq)

        // first have to check has same length or not 
        if ( s.length != t.length){
            return false
        }
        const hasAnagramArr = new Array(26).fill(0)  // constant space complexity due  to its not growing O(1)
        // time complexity O(n)
        for (let i =0 ; i<s.length; i++){
            hasAnagramArr[s.charCodeAt(i)-97]++
             hasAnagramArr[t.charCodeAt(i)-97]--
        }

      return  hasAnagramArr.every((val)=>val===0)


    }
}
