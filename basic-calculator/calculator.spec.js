const calc = require("./calculator");

test("adds numbers", () => {
    expect(calc.add(3, 4)).toBe(7);
});

test("subtracts numbers", () => {
    expect(calc.subtract(10, 6)).toBe(4);
});

test("multiplies numbers", () => {
    expect(calc.multiply(5, 3)).toBe(15);
});

test("divides numbers", () => {
    expect(calc.divide(20, 5)).toBe(4);
});

test("handles divide-by-zero", () => {
    expect(calc.divide(10, 0)).toBe("Error");
});
