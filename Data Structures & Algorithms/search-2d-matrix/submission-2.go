func searchMatrix(matrix [][]int, target int) bool {
    // Check for empty matrix
    if len(matrix) == 0 || len(matrix[0]) == 0 {
        return false
    }
    
    for i := 0; i < len(matrix); i++ {
        for j := 0; j < len(matrix[i]); j++ {
            if matrix[i][j] == target {
                return true
            }
        }
    }
    return false
}