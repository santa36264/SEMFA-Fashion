<script setup lang="ts">
import BaseButton from '../BaseButton.vue'

withDefaults(
  defineProps<{
    canSubmit: boolean
    submitting: boolean
    feedbackMessage?: string
    feedbackTone?: 'error' | 'info'
  }>(),
  {
    feedbackMessage: undefined,
    feedbackTone: 'info',
  },
)

const emit = defineEmits<{
  'add-to-bag': []
  'add-to-wishlist': []
}>()
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="flex flex-col gap-3 sm:flex-row">
      <BaseButton
        variant="primary"
        class="w-full sm:w-auto"
        :loading="submitting"
        :disabled="submitting"
        aria-label="Add selected product variant to shopping bag"
        @click="emit('add-to-bag')"
      >
        Add to bag
      </BaseButton>
      <BaseButton
        variant="secondary"
        class="w-full sm:w-auto"
        :disabled="submitting"
        aria-label="Add selected product variant to wishlist"
        @click="emit('add-to-wishlist')"
      >
        Add to wishlist
      </BaseButton>
    </div>
    <p
      v-if="feedbackMessage"
      :role="feedbackTone === 'error' ? 'alert' : 'status'"
      class="text-sm"
      :class="feedbackTone === 'error' ? 'text-error' : 'text-stone'"
    >
      {{ feedbackMessage }}
    </p>
  </div>
</template>
