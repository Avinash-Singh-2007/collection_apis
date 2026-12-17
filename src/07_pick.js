const pick = (object, keys) => {
    const obj = {};
    for (const key of keys) {
        if (key in object) obj[key] = object[key];
    }

    return obj;
};

console.log(
    pick({ name: "Asha", score: 0, team: "Blue" }, ["name", "score", "city"]),
);
