const distinct = (items) => {
    const arr = [];
    for (const item of items) {
        if (!arr.some((ele) => ele === item)) arr.push(item);
    }

    return arr;
};

console.log(distinct([3, 1, 3, 2, 1]));
