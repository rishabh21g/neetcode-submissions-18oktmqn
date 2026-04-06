class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map()
        for( const num of nums){
            map.set(num , (map.get(num)|| 0 )+1 )
        }

        const pairs = Array.from(map.entries());
        pairs.sort((a,b)=>b[1] -a[1])

        return pairs.slice(0 , k).map(pair=>pair[0])
    }
}
