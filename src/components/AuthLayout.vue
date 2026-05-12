<template>
  <section class="auth-page">
    <div class="auth-card">
      <p class="eyebrow">Account</p>
      <h1>{{ title }}</h1>
      <p>{{ subtitle }}</p>
      <slot />
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: true,
  },
})
</script>
