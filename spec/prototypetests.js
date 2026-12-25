'use strict';

var values = [{}, [], '', 0, null, true, {a: 1}, [1]];

module.exports = [
  {
    description: 'objects with `valueOf` or `toString` that is not a function',
    tests: [].concat(
      ...['valueOf', 'toString'].map((name) => values.map((value) => ({
        description: `equal objects with \`${name}\`: ${JSON.stringify(value)} are equal`,
        value1: {[name]: value},
        value2: {[name]: copy(value)},
        equal: true
      }))),
      ...['valueOf', 'toString'].map((name) => values.map((value) => ({
        description: `objects with different \`${name}\` values are not equal (${JSON.stringify(value)})`,
        value1: {[name]: value},
        value2: {[name]: 'other'},
        equal: false
      }))),
      ...['valueOf', 'toString'].map((name) => values.map((value) => ({
        description: `object with \`${name}\`: ${JSON.stringify(value)} and empty object are not equal`,
        value1: {[name]: value},
        value2: {},
        equal: false
      }))),
      [
        {
          description: 'object with `toString` function and object with `toString` string are not equal',
          value1: {toString: () => 'a'},
          value2: {toString: 'a'},
          equal: false
        },
        {
          description: 'object with `valueOf` function and object with `valueOf` number are not equal',
          value1: {valueOf: () => 1},
          value2: {valueOf: 1},
          equal: false
        }
      ]
    )
  },

  {
    description: 'objects without prototype',
    tests: [
      {
        description: 'equal objects without prototype are equal',
        value1: Object.assign(Object.create(null), {a: 1}),
        value2: Object.assign(Object.create(null), {a: 1}),
        equal: true
      },
      {
        description: 'not equal objects without prototype',
        value1: Object.assign(Object.create(null), {a: 1}),
        value2: Object.assign(Object.create(null), {a: 2}),
        equal: false
      },
      {
        description: 'empty objects without prototype are equal',
        value1: Object.create(null),
        value2: Object.create(null),
        equal: true
      }
    ]
  }
];

function copy(value) {
  return JSON.parse(JSON.stringify(value));
}
