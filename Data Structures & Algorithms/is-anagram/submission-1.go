func isAnagram(s string, t string) bool {
    if len(s) != len(t){
        return false
    }
var charCount [26]int  // initialised array of len 26 filled with 0
for i:= 0 ; i< len(s) ; i++{
    charCount[s[i]-'a']++   // return the index pos according to char in string 'a' == 97
     charCount[t[i]-'a']--
}
for _ , val := range charCount {
    if val !=0 {
        return false
    }
}
return true
}
