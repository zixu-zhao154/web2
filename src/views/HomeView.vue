<template>
  <div class="home">
    <UniversityMap />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import UniversityMap from '@/components/UniversityMap.vue';

export default defineComponent({
  name: 'HomeView',
  components: {
    UniversityMap,
  },
});
</script>
