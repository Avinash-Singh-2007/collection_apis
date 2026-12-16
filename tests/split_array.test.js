const { describe, it } = require("node:test");
const assert = require("node:assert");
const { partitionBy } = require("../src/01_split_array");

describe("Testing partition of array", () => {
    it("should give empty array for ([],n => n)", () => {
        assert.deepStrictEqual(
            partitionBy([], (n) => n),
            [],
        );
    });

    it("should give ([[1,3],[2,4],[5]],(n) => n % 2) for [1,3,2,4,5]", () => {
        assert.deepStrictEqual(
            partitionBy([1, 3, 2, 4, 5], (n) => n % 2),
            [[1, 3], [2, 4], [5]],
        );
    });

    it("should give ([[1,1],[2,2],[3],[4]],(n) => n ) for [1,1,2,2,3,4]", () => {
        assert.deepStrictEqual(
            partitionBy([1, 1, 2, 2, 3, 4], (n) => n),
            [[1, 1], [2, 2], [3], [4]],
        );
    });
});
