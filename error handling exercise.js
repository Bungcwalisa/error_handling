
function validateUserInput(input, type) {
    if (input === undefined || input === null) {
        throw new Error("Input cannot be null or undefined");
    }

    switch (type) {
        case "string":
            if (typeof input !== "string" || input.trim() === "") {
                throw new TypeError("Expected a non-empty string");
            }
            break;

        case "number":
            if (typeof input !== "number" || isNaN(input)) {
                throw new TypeError("Expected a valid number");
            }
            break;

        case "array":
            if (!Array.isArray(input) || input.length === 0) {
                throw new TypeError("Expected a non-empty array");
            }
            break;

        default:
            throw new Error(`Unknown validation type: ${type}`);
    }

    return true;
}


function riskyOperation(data) {
    try {
        if (!data) throw new ReferenceError("Data is missing!");
        if (typeof data !== "object") throw new TypeError("Data must be an object!");
        if (!data.value) throw new RangeError("Data object missing 'value' property!");

        console.log("Operation successful:", data.value);

    } catch (error) {
        if (error instanceof ReferenceError) {
            console.error("Reference Error:", error.message);
        } else if (error instanceof TypeError) {
            console.error("Type Error:", error.message);
        } else if (error instanceof RangeError) {
            console.error("Range Error:", error.message);
        } else {
            console.error("Unexpected Error:", error.message);
        }
    }
}


const stringHelpers = {
    capitalize: (str) => str.charAt(0).toUpperCase() + str.slice(1),
    reverse: (str) => str.split("").reverse().join(""),
    toSnakeCase: (str) => str.toLowerCase().replace(/\s+/g, "_"),
    countWords: (str) => str.trim().split(/\s+/).length,
};


const arrayHelpers = {
    sum: (arr) => arr.reduce((acc, val) => acc + val, 0),
    average: (arr) => (arr.length ? arrayHelpers.sum(arr) / arr.length : 0),
    unique: (arr) => [...new Set(arr)],
    flatten: (arr) => arr.flat(Infinity),
};


try {
    validateUserInput("Hello", "string");
    console.log("Input validated successfully.");
} catch (error) {
    console.error(error.message);
}


riskyOperation(null);
riskyOperation("wrong type");
riskyOperation({});


console.log(arrayHelpers.sum([1, 2, 3, 4]));    
console.log(arrayHelpers.unique([1, 2, 2, 3]));   


console.log(stringHelpers.capitalize("hello world"));
console.log(stringHelpers.toSnakeCase("Hello World Example"));