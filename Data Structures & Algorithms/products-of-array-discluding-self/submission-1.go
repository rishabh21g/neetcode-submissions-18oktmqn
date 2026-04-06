func productExceptSelf(nums []int) []int {
  if len(nums) ==0{
    return []int{}
  }

  result := make([]int , 0 , len(nums))
  for idx1 , _ :=range nums{
      product := 1
    for idx2 , val2 := range nums{
      if idx1 != idx2 {
        product = product * val2
      }
    }
    result = append(result , product)
  }
  return result
}
