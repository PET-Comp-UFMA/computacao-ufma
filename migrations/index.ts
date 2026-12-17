import * as migration_20261215_132421_inicial from './20261215_132421_inicial';
import * as migration_20261217_141537_noticias from './20261217_141537_noticias';
import * as migration_20261217_180750_pessoas from './20261217_180750_pessoas';

export const migrations = [
  {
    up: migration_20261215_132421_inicial.up,
    down: migration_20261215_132421_inicial.down,
    name: '20261215_132421_inicial',
  },
  {
    up: migration_20261217_141537_noticias.up,
    down: migration_20261217_141537_noticias.down,
    name: '20261217_141537_noticias',
  },
  {
    up: migration_20261217_180750_pessoas.up,
    down: migration_20261217_180750_pessoas.down,
    name: '20261217_180750_pessoas'
  },
];
