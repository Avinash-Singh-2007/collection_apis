const chunk = (items, size) => {
    const chunks = [];
    for (const item of items) {
        if (chunks.length && chunks.at(-1).length < size)
            chunks.at(-1).push(item);
        else chunks.push([item]);
    }

    return chunks;
};

console.log(chunk([1, 2, 3, 4, 5], 2));
