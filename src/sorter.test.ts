import { describe, expect, it } from "vitest";
import { sort, SortedStatus } from "./sorter";

describe("Package sorting test cases", () => {
  const testCases: {
    length: number;
    width: number;
    height: number;
    mass: number;
    expected: SortedStatus;
  }[] = [
    {
      length: 0,
      width: 1.2,
      height: 140.45,
      mass: 10,
      expected: "REJECTED",
    },
    {
      length: 120.0,
      width: 100.2,
      height: 140.45,
      mass: 100,
      expected: "REJECTED",
    },
    {
      length: 12.0,
      width: 1.2,
      height: 140.45,
      mass: 100,
      expected: "SPECIAL",
    },
    {
      length: 1239.0,
      width: 10.2,
      height: 140.45,
      mass: 10,
      expected: "SPECIAL",
    },
    {
      length: 12.0,
      width: 1.2,
      height: 140.45,
      mass: 10,
      expected: "STANDARD",
    },
  ];
  testCases.forEach(({ length, width, height, mass, expected }) => {
    it(`should sort len: ${length}, width: ${width}, height: ${height}, mass: ${mass} to ${expected}`, () => {
      const result = sort(length, width, height, mass);
      expect(result).toBe(expected);
    });
  });
});
