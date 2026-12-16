const orderBy = function (items, selectValue, direction) {
    return direction === "asc"
        ? items.sort((l, r) => selectValue(l) - selectValue(r))
        : items.sort((l, r) => selectValue(r) - selectValue(l));
};

module.exports = { orderBy };
