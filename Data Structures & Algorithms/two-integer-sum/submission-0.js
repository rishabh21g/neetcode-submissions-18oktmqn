class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
    //   sortednums = nums.sort((a,b)=> a-b)

    // brute force approach O(n sq)
    for (let i = 0 ; i<nums.length; i++){
        for (let j = i +1 ; j<nums.length; j++){
            if(nums[i] + nums [j]=== target){
                return [i , j] // automatically i < j
            }
        }
    }

    }
}
