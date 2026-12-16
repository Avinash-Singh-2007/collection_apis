const difference = (items, excludedItems) =>
    items.filter((item) => !excludedItems.some((i) => i === item));

module.exports = { difference };
