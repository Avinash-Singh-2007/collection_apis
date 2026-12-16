const { describe, it } = require("node:test");
const assert = require("node:assert");
const { orderBy } = require("../src/02_sort_items");

describe("Testing order by function of array", () => {
    it(`should give ["elephant", "ant", "cat"] for ["ant", "elephant", "cat"], word => word.length, "desc")`, () => {
        assert.deepStrictEqual(
            orderBy(["ant", "elephant", "cat"], (word) => word.length, "desc"),
            ["elephant", "ant", "cat"],
        );
    });

    it(`should give [1,2,3] for [3,2,1], n => n, "desc")`, () => {
        assert.deepStrictEqual(
            orderBy([1, 2, 3], (n) => n, "desc"),
            [3, 2, 1],
        );
    });

    it(`should give [3,2,1] for [1,2,3], n => n, "asc")`, () => {
        assert.deepStrictEqual(
            orderBy([3, 2, 1], (n) => n, "asc"),
            [1, 2, 3],
        );
    });
});
