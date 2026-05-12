<template>
  <AuthLayout title="召唤师登录" subtitle="回到峡谷议事厅，继续你的讨论和开黑计划。">
    <form class="auth-form" @submit.prevent="submit">
      <label>
        账号
        <input v-model="username" type="text" autocomplete="username" placeholder="输入召唤师名" />
      </label>
      <label>
        密码
        <input v-model="password" type="password" autocomplete="current-password" placeholder="输入密码" />
      </label>
      <p v-if="error" class="form-message error">{{ error }}</p>
      <button class="primary-button full" type="submit">登录</button>
      <p class="auth-switch">还没有账号？<RouterLink to="/register">立即注册</RouterLink></p>
    </form>
  </AuthLayout>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import AuthLayout from '../components/AuthLayout.vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const username = ref('')
const password = ref('')
const error = ref('')

function submit() {
  try {
    auth.login(username.value, password.value)
    router.push(route.query.redirect || '/')
  } catch (err) {
    error.value = err.message
  }
}
</script>
