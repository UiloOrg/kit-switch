import type { Props as USwitchProps, Emits as USwitchEmits } from './USwitch.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    USwitch?: UiloComponentDefault<USwitchProps, USwitchEmits, object>;
  }
}
