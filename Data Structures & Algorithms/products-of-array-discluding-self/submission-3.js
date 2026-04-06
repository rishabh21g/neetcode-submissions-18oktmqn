class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
      if (nums.length ===0 ){
        return []
      }
      const result = new Array(nums.length).fill(1)

      //Now calculate the left side of the picked element in the array

      let prefix = 1
      for( let i = 0 ; i < nums.length; i++){
      result[i] = prefix
      prefix = prefix * nums[i]
      }
      
       // Calculate suffix products and multiply with prefix
      let suffix = 1 
      for (let j = nums.length -1; j >=0 ; j--){
      result[j] *=  suffix
      suffix = suffix * nums[j]
      }

      return result
    }
}
