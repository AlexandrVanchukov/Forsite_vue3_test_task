import { defineStore } from 'pinia';
import { ref } from 'vue';

type Request = {
  requestId: string
  classifier: string
}

type RequestState = {
  reuests: Request[]
}

export const useRequestsStore = defineStore('requests' , () => {
  const state = ref<RequestState>({
    reuests: []
  })

  function addRequest(request: Request){
    state.value.reuests.push(request);
  }

  return{state, addRequest}
});
