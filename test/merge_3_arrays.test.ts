import { describe, it, expect } from "vitest";
import { merge3Arrays } from "../src/merge_3_arrays";

function isAscending(arr: number[]) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i - 1] > arr[i]) {
      return false;
    }
  }
  return true;
}

describe("merge three arrays", () => {
  it("merges simple arrays", () => {
    const a = [0, 2, 5, 9];
    const b = [1, 3, 3, 10];
    const c = [8, 7, 4, 0];
    const output = merge3Arrays(a, b, c);
    expect(isAscending(output)).toBe(true);
    expect(output).toEqual([0, 0, 1, 2, 3, 3, 4, 5, 7, 8, 9, 10]);
  });

  it("handles empty arrays", () => {
    expect(merge3Arrays([], [], [])).toEqual([]);
    expect(merge3Arrays([1, 2], [], [])).toEqual([1, 2]);
    expect(merge3Arrays([], [0, 2, 2, 9], [])).toEqual([0, 2, 2, 9]);
    expect(merge3Arrays([], [], [5, 3, 1])).toEqual([1, 3, 5]);
  });

  it("handles negatives & dups", () => {
    const a = [-5, -3, -1, 0];
    const b = [-4, -3, 2, 2];
    const c = [1, 1, 0, -1];
    const output = merge3Arrays(a, b, c);
    expect(isAscending(output)).toBe(true);
    expect(output).toEqual([-5, -4, -3, -3, -1, -1, 0, 0, 1, 1, 2, 2]);
  });
});
