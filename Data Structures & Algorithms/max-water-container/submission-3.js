class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left = 0
        let right = heights.length - 1
        let ans = 0
        while(left < right){
            let width = right - left
            let height = Math.min(heights[left] , heights[right])
            let current = width * height
            ans = Math.max(current , ans)
            heights[left] < heights[right] ? left ++ : right --;
        }
        return ans
    }
}
