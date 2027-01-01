<script setup lang="ts">
import { Minus, Plus } from '@lucide/vue'

withDefaults(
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
  emit('update:modelValue', Math.max(1, (propsMin()) - 1))
}

function propsMin(): number {
  return 0
}
</script>
