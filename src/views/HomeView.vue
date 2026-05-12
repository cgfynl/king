<template>
  <section class="hero-section">
    <div class="hero-copy">
      <p class="eyebrow">峡谷热议 · 召唤师集结</p>
      <h1>看阵容、聊英雄、约开黑，今晚就从这里开团。</h1>
      <p class="hero-text">
        一个王者荣耀主题论坛演示站，聚合攻略、上分心得、车队招募和赛事讨论。
      </p>
      <div class="hero-actions">
        <a class="primary-button" href="#postComposer">发布帖子</a>
        <RouterLink class="ghost-button" to="/profile">查看个人中心</RouterLink>
      </div>
    </div>

    <aside class="score-board" aria-label="今日论坛数据">
      <div>
        <strong>{{ forum.posts.length }}</strong>
        <span>帖子</span>
      </div>
      <div>
        <strong>{{ totalReplies }}</strong>
        <span>回复</span>
      </div>
      <div>
        <strong>{{ totalLikes }}</strong>
        <span>点赞</span>
      </div>
    </aside>
  </section>

  <section class="layout-grid">
    <div class="content-panel">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Forum</p>
          <h2>帖子广场</h2>
        </div>
        <div class="category-tabs" role="tablist" aria-label="帖子分类">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            :class="{ active: selectedCategory === category }"
            @click="selectedCategory = category"
          >
            {{ category }}
          </button>
        </div>
      </div>

      <article v-for="post in filteredPosts" :key="post.id" class="post-card">
        <div class="post-meta">
          <span>{{ post.category }}</span>
          <span>{{ post.createdAt }}</span>
        </div>
        <h3>{{ post.title }}</h3>
        <p>{{ post.excerpt }}</p>
        <footer>
          <span>楼主 {{ post.author }}</span>
          <span>{{ post.replies }} 回复</span>
          <span>{{ post.likes }} 赞</span>
          <span>{{ post.views }} 浏览</span>
        </footer>
      </article>
    </div>

    <aside class="side-panel">
      <section>
        <h2>热门话题</h2>
        <ol class="hot-list">
          <li v-for="post in forum.hotPosts" :key="post.id">
            <span>{{ post.title }}</span>
            <strong>{{ post.likes + post.replies }}</strong>
          </li>
        </ol>
      </section>

      <section id="postComposer" class="composer">
        <h2>发布帖子</h2>
        <p v-if="!auth.currentUser" class="muted">登录后可以发布新帖。</p>
        <form v-else @submit.prevent="submitPost">
          <label>
            标题
            <input v-model="draft.title" type="text" maxlength="40" placeholder="例如：今晚五排缺打野" />
          </label>
          <label>
            分类
            <select v-model="draft.category">
              <option v-for="category in formCategories" :key="category" :value="category">
                {{ category }}
              </option>
            </select>
          </label>
          <label>
            内容摘要
            <textarea v-model="draft.excerpt" rows="4" maxlength="120" placeholder="简单说说你的想法"></textarea>
          </label>
          <p v-if="message" class="form-message">{{ message }}</p>
          <button class="primary-button full" type="submit">发布</button>
        </form>
      </section>
    </aside>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { categories, useForumStore } from '../stores/forum'
import { useAuthStore } from '../stores/auth'

const forum = useForumStore()
const auth = useAuthStore()
const selectedCategory = ref('全部')
const message = ref('')
const formCategories = categories.filter((category) => category !== '全部')
const draft = reactive({
  title: '',
  category: '英雄攻略',
  excerpt: '',
})

const filteredPosts = computed(() => {
  if (selectedCategory.value === '全部') {
    return forum.posts
  }
  return forum.posts.filter((post) => post.category === selectedCategory.value)
})

const totalReplies = computed(() => forum.posts.reduce((sum, post) => sum + post.replies, 0))
const totalLikes = computed(() => forum.posts.reduce((sum, post) => sum + post.likes, 0))

function submitPost() {
  message.value = ''
  if (!draft.title.trim() || !draft.excerpt.trim()) {
    message.value = '标题和摘要都要写一点'
    return
  }

  forum.addPost({
    ...draft,
    author: auth.currentUser.username,
  })
  draft.title = ''
  draft.excerpt = ''
  message.value = '帖子已发布'
}
</script>
