export default function orderByProps(obj, order = []) {
  const orderIndex = new Map(order.map((key, i) => [key, i]));
  const keys = [];

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      keys.push(key);
    }
  }

  keys.sort((a, b) => {
    const aInOrder = orderIndex.has(a);
    const bInOrder = orderIndex.has(b);

    if (aInOrder && bInOrder) {
      return orderIndex.get(a) - orderIndex.get(b);
    }
    if (aInOrder) return -1;
    if (bInOrder) return 1;
    return a.localeCompare(b);
  });

  return keys.map((key) => ({ key, value: obj[key] }));
}
