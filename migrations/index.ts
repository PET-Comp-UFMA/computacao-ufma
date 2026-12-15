import * as migration_20261215_132421_inicial from './20261215_132421_inicial';

export const migrations = [
  {
    up: migration_20261215_132421_inicial.up,
    down: migration_20261215_132421_inicial.down,
    name: '20261215_132421_inicial'
  },
];
