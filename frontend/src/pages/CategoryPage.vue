<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import CollectionPage from './CollectionPage.vue'
import type { CollectionKey } from '../types/catalog'

const route = useRoute()
const collection = computed<CollectionKey>(() => route.path.startsWith('/women') ? 'women' : 'men')
</script>

<template>
  <CollectionPage :collection="collection" />
</template>