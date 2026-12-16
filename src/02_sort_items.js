const orderBy = function (items, selectValue, direction) {
    if (direction === "asc")
        return items.sort((l, r) => selectValue(l) - selectValue(r));

    return items.sort((l, r) => selectValue(r) - selectValue(l));
};

module.exports = { orderBy };
