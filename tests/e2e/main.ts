import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import AsyncDemo from '../../examples/AsyncDemo.vue';
import BasicDemo from '../../examples/BasicDemo.vue';
import FeaturesDemo from '../../examples/FeaturesDemo.vue';
import SizesDemo from '../../examples/SizesDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

createApp(BasicDemo).mount('#app');

for (const [id, component] of [
  ['states', StatesDemo],
  ['sizes', SizesDemo],
  ['features', FeaturesDemo],
  ['async', AsyncDemo],
] as const) {
  const container = document.createElement('div');
  container.id = id;
  document.body.appendChild(container);
  createApp(component).mount(container);
}

if (new URLSearchParams(window.location.search).has('coverage')) {
  const container = document.createElement('div');
  container.id = 'coverage';
  document.body.appendChild(container);
  createApp(CoverageDemo).mount(container);
}
