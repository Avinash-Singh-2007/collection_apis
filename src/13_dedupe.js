const dedupe = (items) => {
    const arr = [];
    for (const item of items) {
        if (!(arr.length && arr.at(-1).some((ele) => ele === item)))
            arr.push([item]);
    }

    return arr.flat();
};

console.log(dedupe([1, 1, 2, 2, 1, 1]));
