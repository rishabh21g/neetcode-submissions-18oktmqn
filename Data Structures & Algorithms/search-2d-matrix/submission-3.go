func searchMatrix(matrix [][]int, target int) bool {
    // Check for empty matrix
    if len(matrix) == 0 || len(matrix[0]) == 0 {
        return false
    }
	rows := len(matrix)
	cols := len(matrix[0])

	left := 0
	right:= rows*cols - 1

	for left <= right {
		mid := left + (right - left)/2
        // convert 1d index to 2d coordinates
		row := mid/cols
		col := mid % cols
		midvalue := matrix[row][col]
		if midvalue == target{
			return true
		}else if midvalue < target{
			left = mid + 1
		}else {
			right = mid - 1
		}
	}
    
	return false
 
}