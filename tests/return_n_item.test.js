const { describe, it } = require("node:test");
const assert = require("node:assert");
const { take } = require("../src/06_return_count_item");

describe("Testing difference function", () => {
    it(`should give [2,3,4,5] for [2,3,4,5,1,1,1],4)`, () => {
        assert.deepStrictEqual(take([2, 3, 4, 5, 1, 1, 1], 4), [2, 3, 4, 5]);
    });

    it(`should give [] for [1,1,1,1,1],0)`, () => {
        assert.deepStrictEqual(take([1, 1, 1, 1, 1], 0), []);
    });
});
