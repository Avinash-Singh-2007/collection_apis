const compact = (items) => items.filter((item) => item);

console.log(compact([0, "0", false, 2, "", null, "hi", []]));
