<template>
  <div class="p-6 rounded">
    <h2 class="text-xl font-semibold mb-4">Результаты отправки</h2>

    <div v-if="requests.length" class="space-y-3">
      <Card
        v-for="(req, index) in requests"
        :key="index"
      >
      <template #content>
        <div><strong>Request ID:</strong> {{ req.requestId }}</div>
        <div><strong>Classifier:</strong> {{ req.classifier }}</div>
      </template>
      </Card>
    </div>

    <div v-else>
      Результаты отсутствуют. Сначала отправьте одну из форм.
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRequestsStore } from '@/stores/requests'
import { Card } from 'primevue';

const store = useRequestsStore()
const requests = store.state.reuests
</script>
