class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
       let start = 0
       let  end = nums.length -1 // wamts to access index 
       while(start <= end){
        const middle = start + Math.floor((end - start)/2)

        if ( nums[middle]=== target){
            return middle // found the target
        }
         
        if(nums[middle]<target){
            start = middle + 1 
        } else{
            end = middle - 1
        }
       }

       return -1

       
    }
}
