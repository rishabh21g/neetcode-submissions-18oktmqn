func groupAnagrams(strs []string) [][]string {
	// we can create a sorted array 
	// then we have to pick any string and compare with others in the array and group them together 
	// the complexity will be O(nlogn * size of the string(k))

	// we gonna do by the hashmap and array of int fill with 0 initially
	if len(strs)==0 {
		return [][]string{}
	} 
	mymap := make(map[[26]int][]string)

	// create count array for each string in strs array of strings
	for _ , str := range strs {
		count := [26]int{}
		
		// now count the frequencies of char in each string
		for _ , ch :=range str {
			count[ch - 'a']++
		}

		// have to use count array as a key in our map
		mymap[count] = append(mymap[count] , str)
	}


	//convert my map into slice for the result
	result := make([][]string , 0 , len(mymap))
	for _ , grp := range mymap{
		result= append(result , grp)
	}
	return result


}
