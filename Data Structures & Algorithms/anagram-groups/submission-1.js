class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
	 if (!strs || strs.length === 0) {
        return [];
    }
    
    const map = new Map();
    
    for (const str of strs) {
        // Ensure str is a string
        if (typeof str !== 'string') continue;
        
        // Create count array of 26 zeros
        const count = new Array(26).fill(0);
        
        // Count frequency of each character
        for (let i = 0; i < str.length; i++) {
            const charCode = str.charCodeAt(i) - 'a'.charCodeAt(0);
            // Only count lowercase letters
            if (charCode >= 0 && charCode < 26) {
                count[charCode]++;
            }
        }
        
        // Create a unique key
        const key = count.join(',');
        
        if (!map.has(key)) {
            map.set(key, []);
        }
        map.get(key).push(str);
    }
    
    return Array.from(map.values());


	}
}
