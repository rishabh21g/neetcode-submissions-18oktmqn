class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
    const map = new Map()
    for (let i =0 ; i < nums.length; i++){
      const  needed = target - nums[i]
        if(map.has(needed)){
            const j = map.get(needed)
            return j > i ? [i , j] : [j , i]
        }
        map.set(nums[i] , i)
    }
    }
}
