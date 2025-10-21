<template>
  <h1 class=' text-2xl font-bold mb-4 text-center'>{{props.formLabel}}</h1>
  <form @submit.prevent="handleSubmit">
    <div class="grid gap-4 mb-6 max-w-md mx-auto">
      <FormField
        v-for="field in fields"
        :key="field.id"
        :id="field.id"
        :label="field.label"
        :component="field.component"
        v-model="form[field.id]"
        :error="errors[field.id]"
        :touched="touched[field.id]"
        :disabled="isSubmitting"
        :componentProps="field.componentProps"
        @blur="onBlur(field.id)"
        @update:modelValue="onInput(field.id)"
      />
    </div>

    <FormButtons
      :disabled="!isValid || isSubmitting"
      @submit="handleSubmit"
      :submitLabel="submitLabel"
    />
  </form>
</template>

<script setup lang="ts">
import { reactive, computed, ref, watch } from 'vue'
import FormField from './FormField.vue'
import FormButtons from './FormButtons.vue'
import { useToast } from 'primevue'
import { useRequestsStore } from '@/stores/requests'

interface Field {
  id: string
  label: string
  component: any
  componentProps?: Record<string, any>
  validator?: (value: any) => string | null
}

const props = defineProps<{
  fields: Field[]
  formLabel?: string
  submitLabel?: string
  fakeSubmit?: (payload: any) => Promise<any>
}>()

const store = useRequestsStore()
const toast = useToast()
const isSubmitting = ref(false)

const form = reactive<Record<string, any>>({})
const errors: Record<string, string | null> = reactive({})
const touched: Record<string, boolean> = reactive({})

// Инициализация полей с учетом типов компонентов
props.fields.forEach(f => {
  if (f.component.name === 'InputNumber') form[f.id] = null
  else form[f.id] = ''
  errors[f.id] = null
  touched[f.id] = false
})

function safeValidate(field: Field, value: any) {
  try {
    return field.validator ? field.validator(value) : null
  } catch (e) {
    console.warn(`Ошибка в валидаторе поля ${field.id}`, e)
    return 'Некорректное значение'
  }
}

function validateField(id: string) {
  const field = props.fields.find(f => f.id === id)
  if (!field) return
  errors[id] = safeValidate(field, form[id])
}

function onInput(id: string) {
  touched[id] = true
  validateField(id)
}

function onBlur(id: string) {
  touched[id] = true
  validateField(id)
}

const isValid = computed(() => {
  props.fields.forEach(f => validateField(f.id))
  return Object.values(errors).every(e => e === null)
})

async function handleSubmit() {
  if (!isValid.value || isSubmitting.value) return
  isSubmitting.value = true

  const payload = { ...form }
  const resp = props.fakeSubmit ? await props.fakeSubmit(payload) : { requestId: '1', classifier: 'demo' }

  if ('error' in resp) {
    toast.add({ severity: 'error', summary: 'Ошибка', detail: resp.error, life: 3000 })
  } else {
    store.addRequest({ requestId: resp.requestId, classifier: resp.classifier })
    toast.add({ severity: 'success', summary: 'Успешно', detail: 'Форма успешно отправлена', life: 3000 })
    resetForm()
  }

  isSubmitting.value = false
}

function resetForm() {
  props.fields.forEach(f => {
    form[f.id] = f.component.name === 'InputNumber' ? null : ''
    errors[f.id] = null
    touched[f.id] = false
  })
}

watch(form, () => {
  props.fields.forEach(f => validateField(f.id))
})
</script>
