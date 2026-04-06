class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

	isAlphaNumeric(char){
		return ((char >= 'a'  && char<='z') ||
		 (char >= 'A'  && char<='Z')
		 || (char >= '0'  && char<='9'))
	}
    isPalindrome(s) {
		let newstring = ''
		for (let char of s){
			if(this.isAlphaNumeric(char)){
				newstring = newstring + char.toLowerCase()

			}
		}

		return newstring === newstring.split('').reverse().join("")
  
}

}
