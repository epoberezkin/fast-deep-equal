'use strict';

var URL = require('url').URL;

var names = Object.getOwnPropertyNames(Object.prototype);
var values = [{}, [], '', 0, null, true, {a: 1}, [1]];

class Point {
  constructor(x) {
    this.x = x;
  }
}

module.exports = [
  {
    description: 'objects with Object.prototype member names as keys',
    tests: [].concat(
      ...names.map((name) => values.map((value) => ({
        description: `equal objects with \`${name}\`: ${JSON.stringify(value)} are equal`,
        value1: {[name]: value},
        value2: {[name]: copy(value)},
        equal: true
      }))),
      ...names.map((name) => values.map((value) => ({
        description: `objects with different \`${name}\` values are not equal (${JSON.stringify(value)})`,
        value1: {[name]: value},
        value2: {[name]: 'other'},
        equal: false
      }))),
      ...names.map((name) => values.map((value) => ({
        description: `object with \`${name}\`: ${JSON.stringify(value)} and empty object are not equal`,
        value1: {[name]: value},
        value2: {},
        equal: false
      }))),
      [
        {
          description: 'equal objects with `toString` that is not a function are equal',
          value1: {toString: ''},
          value2: {toString: ''},
          equal: true
        },
        {
          description: 'equal objects with `valueOf` that is not a function are equal',
          value1: {valueOf: 0},
          value2: {valueOf: 0},
          equal: true
        },
        {
          description: 'equal arrays of objects with `constructor` are equal',
          value1: [{constructor: {}}, {constructor: {}}],
          value2: [{constructor: {}}, {constructor: {}}],
          equal: true
        },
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
        description: 'object without prototype and object with the same properties are not equal',
        value1: Object.assign(Object.create(null), {a: 1}),
        value2: {a: 1},
        equal: false
      }
    ]
  },

  {
    description: 'other objects',
    tests: [
      {
        description: 'equal boxed numbers',
        value1: Object(1),
        value2: Object(1),
        equal: true
      },
      {
        description: 'not equal boxed numbers',
        value1: Object(1),
        value2: Object(2),
        equal: false
      },
      {
        description: 'equal boxed strings',
        value1: Object('a'),
        value2: Object('a'),
        equal: true
      },
      {
        description: 'equal typed arrays',
        value1: new Uint8Array([1, 2]),
        value2: new Uint8Array([1, 2]),
        equal: true
      },
      {
        description: 'not equal typed arrays',
        value1: new Uint8Array([1, 2]),
        value2: new Uint8Array([1, 3]),
        equal: false
      },
      {
        description: 'equal URL instances',
        value1: new URL('https://a/'),
        value2: new URL('https://a/'),
        equal: true
      },
      {
        description: 'not equal URL instances',
        value1: new URL('https://a/'),
        value2: new URL('https://b/'),
        equal: false
      },
      {
        description: 'URL instance and empty object are not equal',
        value1: new URL('https://a/'),
        value2: {},
        equal: false
      },
      {
        description: 'equal class instances',
        value1: new Point(1),
        value2: new Point(1),
        equal: true
      },
      {
        description: 'not equal class instances',
        value1: new Point(1),
        value2: new Point(2),
        equal: false
      },
      {
        description: 'class instance and object with the same properties are not equal',
        value1: new Point(1),
        value2: {x: 1},
        equal: false
      },
      {
        description: 'object with an empty prototype and empty object are equal',
        value1: Object.create({}),
        value2: {},
        equal: true
      },
      {
        description: 'equal arrays with own `constructor` are equal',
        value1: Object.assign([{}], {constructor: 0}),
        value2: [{}],
        equal: true
      },
      {
        description: 'not equal arrays with own `constructor` are not equal',
        value1: Object.assign([{}], {constructor: 0}),
        value2: [{a: 1}],
        equal: false
      },
      {
        description: 'cyclic objects with different keys are not equal',
        value1: {x: 1, z: cyclic()},
        value2: {y: 1, z: cyclic()},
        equal: false
      },
      {
        description: 'objects with different keys and values created from Date.prototype are not equal',
        value1: {x: 1, z: Object.create(Date.prototype)},
        value2: {y: 1, z: Object.create(Date.prototype)},
        equal: false
      }
    ]
  }
];

function copy(value) {
  return JSON.parse(JSON.stringify(value));
}

function cyclic() {
  var c = {};
  c.self = c;
  return c;
}
