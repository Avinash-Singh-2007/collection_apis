const dropWhile = (items, predicate) => {
    for (let i = 0; i < items.length; i++) {
        if (!predicate(items[i])) return items.slice(i);
    }

    return [];
};

console.log(dropWhile([2, 4, 1, 6], (n) => n % 2 === 0));
