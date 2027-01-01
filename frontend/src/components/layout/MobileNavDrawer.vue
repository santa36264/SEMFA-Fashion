<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue'
import { X } from '@lucide/vue'
import LogoWordmark from '../LogoWordmark.vue'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const closeButton = ref<HTMLButtonElement | null>(null)
const dialogRef = ref<HTMLElement | null>(null)
let previouslyFocused: HTMLElement | null = null

function focusableElements(): HTMLElement[] {
  if (!dialogRef.value) return []
  return [...dialogRef.value.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')]
}

async function openDialog() {
  if (typeof document === 'undefined') return
  previouslyFocused = (document.activeElement as HTMLElement | null) ?? null
  document.body.style.overflow = 'hidden'
  await nextTick()
  closeButton.value?.focus()
}

function closeDialog() {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
  previouslyFocused?.focus?.()
  previouslyFocused = null
  emit('close')
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    closeDialog()
    return
  }
  if (event.key === 'Tab') {
    const focusables = focusableElements()
    if (focusables.length === 0) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    const active = document.activeElement as HTMLElement | null
    if (event.shiftKey && (active === first || !dialogRef.value?.contains(active))) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && (active === last || !dialogRef.value?.contains(active))) {
      event.preventDefault()
      first.focus()
    }
  }
}

watch(
  () => props.open,
  (open) => {
    if (open) {
      window.addEventListener('keydown', onKeydown)
      void openDialog()
    } else {
      window.removeEventListener('keydown', onKeydown)
      if (typeof document !== 'undefined') {
        document.body.style.overflow = ''
      }
    }
  },
)

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})

function requestClose() {
  closeDialog()
}
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-40 bg-black/60"
    @click="requestClose"
  >
    <div
      id="site-menu-drawer"
      ref="dialogRef"
      class="absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col gap-6 overflow-y-auto bg-ivory px-6 py-6 shadow-lg"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      @click.stop
    >
      <div class="flex items-center justify-between">
        <RouterLink to="/" aria-label="SEMFA Fashion home" @click="requestClose">
          <LogoWordmark />
        </RouterLink>
        <button
          ref="closeButton"
          type="button"
          class="inline-flex min-h-11 min-w-11 items-center justify-center border border-sand transition-colors hover:bg-black hover:text-ivory"
          aria-label="Close site menu"
          @click="requestClose"
        >
          <X aria-hidden="true" :size="20" />
        </button>
      </div>

      <nav aria-label="Site menu navigation" class="flex flex-col">
        <RouterLink to="/men" class="min-h-14 border-b border-sand/60 text-sm uppercase tracking-[0.16em]" @click="requestClose">Men</RouterLink>
        <RouterLink to="/women" class="min-h-14 border-b border-sand/60 text-sm uppercase tracking-[0.16em]" @click="requestClose">Women</RouterLink>
        <RouterLink to="/search" class="min-h-14 border-b border-sand/60 text-sm uppercase tracking-[0.16em]" @click="requestClose">Search</RouterLink>
        <RouterLink to="/wishlist" class="min-h-14 border-b border-sand/60 text-sm uppercase tracking-[0.16em]" @click="requestClose">Wishlist</RouterLink>
        <RouterLink to="/cart" class="min-h-14 border-b border-sand/60 text-sm uppercase tracking-[0.16em]" @click="requestClose">Shopping bag</RouterLink>
      </nav>

      <p class="mt-auto text-xs uppercase tracking-[0.18em] text-stone">THE ART OF MODERN STYLE.</p>
    </div>
  </div>
</template>
