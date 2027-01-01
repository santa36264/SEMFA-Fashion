<script setup lang="ts">
import { Minus, Plus } from '@lucide/vue'

const props = withDefaults(
  defineProps<{
    modelValue: number
    min?: number
    max: number
  }>(),
  { min: 1 },
)

const emit = defineEmits<{
  'update:modelValue': [quantity: number]
}>()

function decrease() {
  const next = Math.max(props.min, props.modelValue - 1)
  emit('update:modelValue', next)
}

function increase() {
  const next = Math.min(props.max, props.modelValue + 1)
  emit('update:modelValue', next)
}
</script>

<template>
  <div class="flex items-center gap-3" role="group" aria-label="Quantity selection">
    <button
      type="button"
      class="flex h-11 w-11 items-center justify-center border border-sand transition-colors hover:border-black disabled:cursor-not-allowed disabled:opacity-40"
      :disabled="modelValue <= min"
      aria-label="Decrease quantity"
      @click="decrease"
    >
      <Minus aria-hidden="true" :size="16" />
    </button>
    <input
      type="text"
      inputmode="numeric"
      readonly
      :value="modelValue"
      aria-label="Quantity"
      class="h-11 w-14 border border-sand bg-transparent text-center text-sm"
    />
    <button
      type="button"
      class="flex h-11 w-11 items-center justify-center border border-sand transition-colors hover:border-black disabled:cursor-not-allowed disabled:opacity-40"
      :disabled="modelValue >= max"
      aria-label="Increase quantity"
      @click="increase"
    >
      <Plus aria-hidden="true" :size="16" />
    </button>
  </div>
</template>
