<template>
  <AuthLayout title="创建论坛账号" subtitle="起一个召唤师名，加入今天的峡谷讨论。">
    <form class="auth-form" @submit.prevent="submit">
      <label>
        账号
        <input v-model="username" type="text" autocomplete="username" maxlength="16" placeholder="2-16 位召唤师名" />
      </label>
      <label>
        密码
        <input v-model="password" type="password" autocomplete="new-password" placeholder="至少 6 位" />
      </label>
      <label>
        确认密码
        <input v-model="confirmPassword" type="password" autocomplete="new-password" placeholder="再次输入密码" />
      </label>
      <p v-if="error" class="form-message error">{{ error }}</p>
      <button class="primary-button full" type="submit">注册并登录</button>
      <p class="auth-switch">已有账号？<RouterLink to="/login">去登录</RouterLink></p>
    </form>
  </AuthLayout>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import AuthLayout from '../components/AuthLayout.vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()
const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')

function submit() {
  error.value = ''
  if (username.value.trim().length < 2) {
    error.value = '账号至少需要 2 个字符'
    return
  }
  if (password.value.length < 6) {
    error.value = '密码至少需要 6 位'
    return
  }
  if (password.value !== confirmPassword.value) {
    error.value = '两次输入的密码不一致'
    return
  }

  try {
    auth.register(username.value, password.value)
    router.push('/profile')
  } catch (err) {
    error.value = err.message
  }
}
</script>
