const { describe, it } = require("node:test");
const assert = require("node:assert");
const { drop } = require("../src/05_skip_count");

describe("Testing drop function", () => {
    it(`should give [2,3,4,5] for [1,2,2,3,4,5],2)`, () => {
        assert.deepStrictEqual(drop([1, 2, 2, 3, 4, 5], 2), [2, 3, 4, 5]);
    });

    it(`should give [] for [1,1,1,1,1],[5])`, () => {
        assert.deepStrictEqual(drop([1, 1, 1, 1, 1], 5), []);
    });
});
