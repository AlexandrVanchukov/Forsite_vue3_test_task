<template>
  <div>
    <DynamicForm
      formLabel='Форма А'
      :fields="formAFields"
      submitLabel="Отправить"
      :fakeSubmit="fakeFetch"
    />
    <DynamicForm
      formLabel='Форма B'
      :fields="formBFields"
      submitLabel="Отправить"
      :fakeSubmit="fakeFetch"
    />
  </div>
</template>

<script setup lang="ts">
import DynamicForm from '@/components/DynamicForm.vue';
import { emailRegex, loginRegex, phoneRegex, validateINN } from '@/utils/validators';
import type { ServerResponse } from 'http';
import { InputText, InputNumber, InputMask, DatePicker } from 'primevue'


const formAFields = [
  {
    id: 'name',
    label: 'Имя',
    component: InputText,
    validator: (v: string | null | undefined) => {
      if (!v || !v.trim()) return 'Требуется имя'
      return null
    }
  },
  {
    id: 'email',
    label: 'Email',
    component: InputText,
    validator: (v: string | null | undefined) => {
      if (!v) return null;
      return emailRegex.test(v) ? null : 'Неверный email';
    }
  },
  {
    id: 'inn',
    label: 'ИНН',
    component: InputNumber,
    componentProps: { useGrouping: false },
    validator: (v: string | number | null | undefined) => {
      if (!v) return 'Введите ИНН'
      const r = validateINN(String(v))
      return r.valid ? null : 'Неверный ИНН'
    }
  },
  {
    id: 'phone',
    label: 'Телефон',
    component: InputMask,
    componentProps: { mask: '+7 (999) 999-99-99' },
    validator: (v: string | null | undefined) => {
      if (!v || !v.trim()) return 'Введите телефон'
      return phoneRegex.test(v) ? null : 'Телефон в формате +7 (XXX) XXX-XX-XX'
    }
  }
]

const formBFields = [
  {
    id: 'firstname',
    label: 'Имя',
    component: InputText,
    validator: (v: string | null | undefined) => {
      if (!v || !v.trim()) return 'Введите имя'
      return null
    }
  },
  {
    id: 'lastname',
    label: 'Фамилия',
    component: InputText,
    validator: (v: string | null | undefined) => {
      if (!v || !v.trim()) return 'Введите фамилию'
      return null
    }
  },
  {
    id: 'middlename',
    label: 'Отчество',
    component: InputText,
    validator: (v: string | null | undefined) => {
      if (!v || !v.trim()) return 'Введите отчество'
      return null
    }
  },
  {
    id: 'birthday',
    label: 'Дата рождения',
    component: DatePicker,
    componentProps: { dateFormat: 'dd.mm.yy' },
    validator: (v: string | null | undefined) => {
      if (!v) return 'Укажите дату рождения'
      return null
    }
  },
  {
    id: 'login',
    label: 'Логин',
    component: InputText,
    validator: (v: string | null | undefined) => {
      if (!v || !v.trim()) return 'Введите логин'
      if (v.length < 6) return 'Минимум 6 символов'
      return loginRegex.test(v) ? null : 'Используйте латиницу'
    }
  },
  {
    id: 'email',
    label: 'Email',
    component: InputText,
    validator: (v: string | null | undefined) => {
      if (!v || !v.trim()) return 'Введите email'
      return emailRegex.test(v) ? null : 'Неверный формат email'
    }
  }
]



async function fakeFetch(path: string, payload: any): Promise<ServerResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const success = Math.random() > 0.2
      if (success) {
        resolve({ requestId: String(Math.floor(Math.random() * 90000) + 1000), classifier: 'some-string' })
      } else {
        resolve({ error: 'Сервер вернул ошибку — попробуйте позже' })
      }
    }, 900)
  })
}


</script>

<style scoped>

</style>
