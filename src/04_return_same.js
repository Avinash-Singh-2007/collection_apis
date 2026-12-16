const intersection = (firstItems, secondItems) => {
    const intersected = [];

    firstItems.forEach((item) => {
        for (let index = 0; index < secondItems.length; index++) {
            if (item === secondItems[index]) {
                intersected.push(item);
                secondItems.splice(index, 1);
            }
        }
    });

    return intersected;
};

module.exports = { intersection };
