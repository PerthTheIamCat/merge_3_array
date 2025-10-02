export function merge3Arrays(
  array_1: number[],
  array_2: number[],
  array_3: number[]
): number[] {
  const collection_1 = array_1 ?? [];
  const collection_2 = array_2 ?? [];
  const collection_3 = array_3 ?? [];
  const mergedArray: number[] = [];

  let i = 0;
  let j = 0;
  let k = collection_3.length - 1;

  while (i < collection_1.length || j < collection_2.length || k >= 0) {
    let valueOfCollection_1 =
      i < collection_1.length ? collection_1[i] : Number.POSITIVE_INFINITY;
    let valueOfCollection_2 =
      j < collection_2.length ? collection_2[j] : Number.POSITIVE_INFINITY;
    let valueOfCollection_3 =
      k >= 0 ? collection_3[k] : Number.POSITIVE_INFINITY;
    if (
      i < collection_1.length &&
      valueOfCollection_1 <= valueOfCollection_2 &&
      valueOfCollection_1 <= valueOfCollection_3
    ) {
      mergedArray.push(collection_1[i]);
      i++;
    } else if (
      j < collection_2.length &&
      valueOfCollection_2 <= valueOfCollection_1 &&
      valueOfCollection_2 <= valueOfCollection_3
    ) {
      mergedArray.push(collection_2[j]);
      j++;
    } else if (k >= 0) {
      mergedArray.push(collection_3[k]);
      k--;
    }
  }
  return mergedArray;
}
