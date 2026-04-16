class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const myMap = new  Map()
        for(let i= 0 ; i< nums.length ; i++){
            let curr = nums[i]
            if(myMap.has(curr)){
                return true
            }else{
                myMap.set(curr , i)
            }
        }
        return false
    }
}
