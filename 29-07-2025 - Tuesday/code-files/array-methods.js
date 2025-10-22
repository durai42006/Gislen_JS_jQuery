{
    console.log("-----------------at----------------------");
    const array = [5, 12, 8, 130, 44];

    let index = 2;

    console.log(`An index of ${index} returns ${array.at(index)}`);
    // output: "An index of 2 returns 8"

    index = -2;

    console.log(`An index of ${index} returns ${array.at(index)}`);
    // output: "An index of -2 returns 130"

}

{
    console.log("------------------concat---------------------");
    const array1 = ["a", "b", "c"];
    const array2 = ["d", "e", "f"];
    const array3 = array1.concat(array2);

    console.log(array3);
    // output: Array ["a", "b", "c", "d", "e", "f"]

}

{
    console.log("------------copyWithin---------------------------");
    const array = ["a", "b", "c", "d", "e"];

    // Copy to index 0 the element at index 3
    console.log(array.copyWithin(0, 3, 4));
    // output: Array ["d", "b", "c", "d", "e"]

    // Copy to index 1 all elements from index 3 to the end
    console.log(array.copyWithin(1, 3));
    // output: Array ["d", "d", "e", "d", "e"]

}

{
    console.log("--------------entries-------------------------");
    const array = ["a", "b", "c"];

    const iterator = array.entries();

    console.log(iterator.next().value);
    // output: Array [0, "a"]

    console.log(iterator.next().value);
    // output: Array [1, "b"]

}

{
    console.log("-----------------every----------------------");
    const isBelowThreshold = (currentValue) => currentValue < 40;

    const array1 = [1, 30, 39, 29, 10, 13];

    console.log(array1.every(isBelowThreshold));
    // output: true

}

{
    console.log("-------------------fill--------------------");
    const array = [1, 2, 3, 4];

    // Fill with 0 from position 2 until position 4
    console.log(array.fill(0, 2, 4));
    // output: Array [1, 2, 0, 0]
    console.log(array);
    // Fill with 5 from position 1
    console.log(array.fill(5, 1));
    // output: Array [1, 5, 5, 5]

    console.log(array.fill(6));
    // output: Array [6, 6, 6, 6]
}

{
    console.log("-----------------filter----------------------");
    const words = ["spray", "elite", "exuberant", "destruction", "present"];
    const result = words.filter((word) => word.length > 6);

    console.log(result);
}

{
    console.log("---------------------------------------");
}

{
    console.log("---------------------------------------");
}

{
    console.log("---------------------------------------");
}

{
    console.log("---------------------------------------");
}

{
    console.log("---------------------------------------");
}

{
    console.log("---------------------------------------");
}

{
    console.log("---------------------------------------");
}

{
    console.log("---------------------------------------");
}

{
    console.log("---------------------------------------");
}