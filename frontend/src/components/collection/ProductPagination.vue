<script setup lang="ts">
defineProps<{ hasMore: boolean; loading: boolean }>()
defineEmits<{ loadMore: [] }>()
</script>

<template>
  <div v-if="hasMore" class="flex justify-center py-12">
    <button
      type="button"
      :disabled="loading"
      class="min-h-11 min-w-40 border border-black px-6 text-xs uppercase tracking-[0.16em] transition-colors hover:bg-black hover:text-ivory disabled:cursor-wait disabled:opacity-60"
      @click="$emit('loadMore')"
    >
      {{ loading ? 'Loading...' : 'Load more' }}
    </button>
  </div>
</template>
