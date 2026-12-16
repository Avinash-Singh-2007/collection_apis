const partitionBy = function (items, selectKey) {
    let previousKey;
    const partition = [];

    for (const item of items) {
        const key = selectKey(item);
        if (key === previousKey) partition.at(-1).push(item);
        else partition.push([item]);

        previousKey = key;
    }

    return partition;
};

module.exports = { partitionBy };
