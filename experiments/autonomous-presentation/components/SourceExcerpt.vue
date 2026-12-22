<script setup lang="ts">
import applicationSource from '../../../examples/order-api/ts-v1/src/application.ts?raw'

const props = defineProps<{
  start: number
  end: number
}>()

const excerpt = applicationSource.split('\n').slice(props.start - 1, props.end).join('\n')
</script>

<template>
  <pre>{{ excerpt }}</pre>
</template>
