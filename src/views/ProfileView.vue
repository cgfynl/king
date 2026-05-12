<template>
  <section class="profile-hero">
    <div class="profile-avatar">{{ user.avatar }}</div>
    <div>
      <p class="eyebrow">Personal Center</p>
      <h1>{{ user.username }}</h1>
      <p>{{ user.signature }}</p>
    </div>
  </section>

  <section class="profile-grid">
    <div class="content-panel">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Record</p>
          <h2>召唤师档案</h2>
        </div>
      </div>
      <div class="profile-stats">
        <div>
          <span>当前段位</span>
          <strong>{{ user.rank }}</strong>
        </div>
        <div>
          <span>发帖数</span>
          <strong>{{ myPosts.length }}</strong>
        </div>
        <div>
          <span>收藏</span>
          <strong>{{ user.favorites }}</strong>
        </div>
        <div>
          <span>加入时间</span>
          <strong>{{ joinedDate }}</strong>
        </div>
      </div>
    </div>

    <div class="content-panel">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Activity</p>
          <h2>最近动态</h2>
        </div>
      </div>
      <div v-if="myPosts.length" class="activity-list">
        <article v-for="post in myPosts" :key="post.id">
          <span>{{ post.category }}</span>
          <strong>{{ post.title }}</strong>
          <p>{{ post.excerpt }}</p>
        </article>
      </div>
      <p v-else class="muted">还没有发帖。去首页发布第一条讨论吧。</p>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useForumStore } from '../stores/forum'

const auth = useAuthStore()
const forum = useForumStore()
const user = computed(() => auth.currentUser)
const myPosts = computed(() => forum.posts.filter((post) => post.author === user.value.username))
const joinedDate = computed(() => new Date(user.value.joinedAt).toLocaleDateString('zh-CN'))
</script>
