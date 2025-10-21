<template>
  <div class="flex justify-end max-w-md mx-auto">
    <Button
      :label="submitLabel"
      :disabled="disabled"
      icon="pi pi-send"
      @click="$emit('submit')"
    />
  </div>
</template>

<script setup lang="ts">
import { Button } from 'primevue'

defineProps<{
  disabled?: boolean
  submitLabel?: string
}>()

defineEmits(['submit'])
</script>
