func isValidSudoku(board [][]byte) bool {
    rows := make([]map[byte]bool , 9)
    cols := make([]map[byte]bool , 9)
    boxes := make([]map[byte]bool , 9)
    
    for i := 0 ; i < 9 ; i++{
    rows[i] = make(map[byte]bool)
    cols[i] = make(map[byte]bool)
    boxes[i] = make(map[byte]bool)  
    }

    for i := 0 ; i< 9 ; i++{
        for j:= 0 ; j <9 ; j++{
            value := board[i][j]
            boxidx := (i/3)*3 +  (j/3)

            if value == '.' {
                continue
            }


            if rows[i][value]{
                return false
            }


            if cols[j][value]{
                return false
            }

            if boxes[boxidx][value]{
                return false
            }

            rows[i][value] = true
            cols[j][value] = true
            boxes[boxidx][value] = true
        }
    }

    return true

}
