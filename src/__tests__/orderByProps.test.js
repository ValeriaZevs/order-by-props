import orderByProps from '../orderByProps.js';

test('sorts props by order list first, then alphabetically', () => {
  const obj = {
    name: 'мечник',
    health: 10,
    level: 2,
    attack: 80,
    defence: 40,
  };

  const result = orderByProps(obj, ['name', 'level']);

  expect(result).toEqual([
    { key: 'name', value: 'мечник' },
    { key: 'level', value: 2 },
    { key: 'attack', value: 80 },
    { key: 'defence', value: 40 },
    { key: 'health', value: 10 },
  ]);
});

test('if order is empty, sorts all keys alphabetically', () => {
  const obj = { b: 2, a: 1, c: 3 };
  const result = orderByProps(obj, []);

  expect(result).toEqual([
    { key: 'a', value: 1 },
    { key: 'b', value: 2 },
    { key: 'c', value: 3 },
  ]);
});

test('ignores enumerable inherited properties from prototype', () => {
  const proto = { inherited: 999 };
  const obj = Object.create(proto);
  obj.name = 'hero';
  obj.level = 1;

  const result = orderByProps(obj, ['level']);

  expect(result).toEqual([
    { key: 'level', value: 1 },
    { key: 'name', value: 'hero' },
  ]);
});

test('if order is not passed, uses default empty array and sorts alphabetically', () => {
  const obj = { b: 2, a: 1, c: 3 };

  const result = orderByProps(obj); 

  expect(result).toEqual([
    { key: 'a', value: 1 },
    { key: 'b', value: 2 },
    { key: 'c', value: 3 },
  ]);
});
