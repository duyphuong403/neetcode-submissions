class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const numMap = new Map<number, number>()

        for (let i = 0; i < nums.length; i++){
            if (numMap.has(nums[i])) return true

            numMap.set(nums[i], i)
        }

        return false
    }
}
