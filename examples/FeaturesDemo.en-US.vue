<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const enabled = ref(true);
</script>

<template>
  <USwitch
    id="notify"
    v-model="enabled"
    label="Notifications"
    on-color="var(--uilo-color-state-success)"
    off-color="var(--uilo-color-border-strong)"
  />
</template>
