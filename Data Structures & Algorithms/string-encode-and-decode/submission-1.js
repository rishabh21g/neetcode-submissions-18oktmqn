class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {

        let result =""
        for (const str of strs){
            for (let i = 0 ; i <str.length ; i++){
                const char = str[i]

                if (char === "#"){
                    result = result + "##"

                }else{
                   result = result + char
                }
                
            }
            result = result + "#;"
        } 
        return result
    }  
            
    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
    const result =[]
    let currentstr = ""
    let i = 0
    while (i < str.length){
        if(str[i]=== "#"){
            if(str[i+1] ==="#"){
                currentstr = currentstr + "#"
                i = i +2
            }else if (str[i + 1]=== ";"){
                result.push(currentstr)
                currentstr=""
                i = i +2

            }

        }else{
            currentstr = currentstr + str[i]
            i++
        }
    }
    return result
        
    }
}
