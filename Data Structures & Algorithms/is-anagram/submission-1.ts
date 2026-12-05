class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const sMap = new Map<string, number>();
        const tMap = new Map<string, number>();

        for (const sItem of s) {
            sMap.set(sItem, (sMap.get(sItem) || 0) + 1);
        }

        for (const tItem of t) {
            tMap.set(tItem, (tMap.get(tItem) || 0) + 1);
        }

        for (const [key, value] of sMap) {
            console.log(key, value);
            if (!tMap.has(key) || tMap.get(key) !== value) return false;
        }

        for (const [key, value] of tMap) {
            console.log(key, value);
            if (!sMap.has(key) || sMap.get(key) !== value) return false;
        }

        return true;
    }
}
