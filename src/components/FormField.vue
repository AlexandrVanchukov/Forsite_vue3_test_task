<template>
  <div class="flex flex-col gap-2">
    <label :for="id" class="col-span-1 my-auto font-semibold">{{ label }}</label>

    <component
      :is="component"
      v-bind="componentProps"
      v-model="localValue"
      :id="id"
      :disabled='disabled'
      :invalid="touched && error"
      @blur="$emit('blur')"
    />

    <Message
      v-if="touched && error"
      severity="error"
      variant="simple"
      size="small"
    >
      {{ error }}
    </Message>
  </div>
</template>

<script setup lang="ts">
import { Message } from 'primevue'

const props = defineProps<{
  id: string
  label: string
  component: any
  modelValue: any
  error: string | null
  touched: boolean
  disabled: boolean
  componentProps?: Record<string, any>
}>()

const emit = defineEmits(['update:modelValue', 'blur'])

const localValue = defineModel()
</script>
