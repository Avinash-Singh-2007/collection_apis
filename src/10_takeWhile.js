const takeWhile = (items, predicate) => {
    const arr = [];
    for (const item of items) {
        if (!predicate(item)) return arr;
        arr.push(item);
    }

    return arr;
};

console.log(takeWhile([2, 4, 1, 6], (n) => n % 2 === 0));
