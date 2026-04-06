class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        const result = []
        for ( let i = 0 ; i < nums.length ; i++){
            let sorted_nums = nums.sort((a , b)=> a -b)
            if ( sorted_nums [i] === sorted_nums[i-1] && i >0) continue
            let j = i + 1
            let k = sorted_nums.length -1
            while ( j < k ){
               let sum = sorted_nums[i] + sorted_nums[j] + sorted_nums[k]
               if (sum < 0){
                j++
               }else if (sum > 0){
                k--
               }else{
                result.push([sorted_nums[i] , sorted_nums[j] , sorted_nums[k]])
                j++; k--;

                while(j < k && sorted_nums[j] === sorted_nums[j - 1]){
                    j++
                }
               }
                
            }
        }


        return result
    }
}
