func maxProfit(prices []int) int {

	maxProfit := 0
	for i:= 0 ; i< len(prices); i++{
		purchasedPrice := prices[i]
		for j:= i+ 1 ; j <len(prices); j++{
			sellingPrice := prices[j]
             profit := sellingPrice - purchasedPrice
			 if maxProfit < profit{
				maxProfit   = profit
			 }

		}
	}
	return maxProfit

}
