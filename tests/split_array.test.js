const { describe, it } = require("node:test");
const assert = require("node:assert");
const { partitionBy } = require("../01_split_array");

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
});
