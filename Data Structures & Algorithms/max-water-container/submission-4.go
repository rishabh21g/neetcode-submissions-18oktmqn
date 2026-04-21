func maxArea(heights []int) int {
  start := 0
  end := len(heights) - 1
  ans := 0
  for start < end {
    width := end - start 
    height := min(heights[start] , heights[end])
    current := width * height
    ans = max(ans , current)
    if heights[start] < heights[end]{
        start ++
    }else{
        end --
    }
  }
  return ans
}
