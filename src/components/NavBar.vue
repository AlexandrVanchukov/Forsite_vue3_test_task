<template>
  <Toolbar>
     <template #start>
        <div class="flex items-center gap-2">
          <router-link
            v-for="link in links"
            :key="link.path"
            :to="link.path"
          >
            <Button
              :label="link.label"
              :variant='
              route.path !== link.path
                ? "outlined"
                : ""
                '
            />
          </router-link>
        </div>
      </template>
  </Toolbar>
</template>

<script setup lang="ts">
import { Button, Toolbar } from 'primevue';
import { useRoute } from 'vue-router';

const route = useRoute();

type NavLink = {
  path: string
  label: string
}

const links: NavLink[] = [
  {
    path: '/',
    label: 'Формы'
  },
  {
    path: '/requests',
    label: 'Результаты отпарвки'
  }
]

</script>
