const { describe, it } = require("node:test");
const assert = require("node:assert");
const { difference } = require("../src/03_return_absent");

describe("Testing difference function", () => {
    it(`should give [2,3,4,5] for [1,2,3,4,5,5],[5,1])`, () => {
        assert.deepStrictEqual(
            difference([1, 2, 3, 4, 5, 5], [5, 1]),
            [2, 3, 4],
        );
    });

    it(`should give [] for [1,1,1,1,1],[1])`, () => {
        assert.deepStrictEqual(difference([1, 1, 1, 1, 1], [1]), []);
    });
});
