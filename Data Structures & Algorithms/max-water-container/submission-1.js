class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
       let max = 0
        for (let i = 0 ; i < heights.length; i++){
            for (let j = i + 1 ; j < heights.length ; j++){
                let width = j - i
                let ht = heights[i]> heights[j] ? heights[j] : heights[i]
                let currentVol = width * ht
                if (max < currentVol){
                    max = currentVol
                }
            }
            
        }
        return max
    }
}
