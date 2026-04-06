class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
    // brute force approach and the time complexity is O(n sq) and space complexity is O(n)
      if (nums.length === 0) {
        return []
      }
      const result = []
      for (let i = 0 ; i < nums.length; i++){
            
            let product = 1
            for (let j =0 ; j<nums.length; j++){
                if (i != j){
                    product = product * nums[j]
                }
            }
            result.push(product)
      }
      return result
    }
}
