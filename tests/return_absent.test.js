const { describe, it } = require("node:test");
const assert = require("node:assert");
const { intersection } = require("../src/04_return_same");

describe("Testing ", () => {
    it(`should give [2,3,4,5] for [1,2,3,4,5,5],[2,3,4,5])`, () => {
        assert.deepStrictEqual(
            intersection([1, 2, 3, 4, 5, 5], [2, 3, 4, 5]),
            [2, 3, 4, 5],
        );
    });

    it(`should give [] for [1,1,1,1,1],[2])`, () => {
        assert.deepStrictEqual(intersection([1, 1, 1, 1, 1], [2]), []);
    });
});
