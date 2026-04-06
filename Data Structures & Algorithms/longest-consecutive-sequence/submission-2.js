class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
     linearSearch(nums , target){

        for(let i = 0; i< nums.length; i++){
            if(nums[i]=== target){
                return true
            }
        }
        return false
    }

    longestConsecutive(nums) {
        if (nums.length===0) {
          return 0
        }
        let longest = 1

        for( let i =0 ; i<nums.length; i++){
            let val = nums[i]
            let count = 1
            while(this.linearSearch(nums , val + 1)){
                count++
                val++
            }
            longest = Math.max(longest , count)
        }

        return longest
    }


}
