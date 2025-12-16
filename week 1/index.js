// Function to perform arithmetic operations on two or more numbers
function arithmeticOperations(numbers) {
    let addition = numbers.reduce((sum, num) => sum + num, 0);
    let subtraction = numbers.reduce((result, num) => result - num);
    let multiplication = numbers.reduce((result, num) => result * num, 1);
    let division = numbers.reduce((result, num) => result / num);

    console.log("Numbers:", numbers);
    console.log("Addition:", addition);
    console.log("Subtraction:", subtraction);
    console.log("Multiplication:", multiplication);
    console.log("Division:", division);
}

// Example usage
let nums = [20, 5, 2];
arithmeticOperations(nums);
