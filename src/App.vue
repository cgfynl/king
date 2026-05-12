<template>
  <div class="app-shell">
    <header class="site-header">
      <RouterLink class="brand" to="/" aria-label="回到论坛首页">
        <span class="brand-mark">K</span>
        <span>
          <strong>峡谷议事厅</strong>
          <small>King of Glory Forum</small>
        </span>
      </RouterLink>

      <nav class="nav-links" aria-label="主导航">
        <RouterLink to="/">主页</RouterLink>
        <RouterLink to="/profile">个人中心</RouterLink>
      </nav>

      <div class="nav-actions">
        <template v-if="auth.currentUser">
          <RouterLink class="user-chip" to="/profile">
            <span class="avatar-mini">{{ auth.currentUser.avatar }}</span>
            <span>{{ auth.currentUser.username }}</span>
          </RouterLink>
          <button class="ghost-button" type="button" @click="handleLogout">退出</button>
        </template>
        <template v-else>
          <RouterLink class="ghost-button" to="/login">登录</RouterLink>
          <RouterLink class="primary-button" to="/register">注册</RouterLink>
        </template>
      </div>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'

const auth = useAuthStore()
const router = useRouter()

function handleLogout() {
  auth.logout()
  router.push('/')
}
</script>
