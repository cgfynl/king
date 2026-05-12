import { defineStore } from 'pinia'

const POSTS_KEY = 'kog_forum_posts'

export const categories = ['全部', '英雄攻略', '上分技巧', '开黑招募', '赛事讨论']

const defaultPosts = [
  {
    id: 'p1',
    category: '英雄攻略',
    title: '新赛季中路节奏：别急着清完线，先看野区信号',
    excerpt: '法师的第一波支援比伤害更值钱，河道视野和小规模团能直接决定前四分钟的优势。',
    author: '星辰不落',
    replies: 48,
    likes: 216,
    views: 3820,
    createdAt: '2小时前',
  },
  {
    id: 'p2',
    category: '上分技巧',
    title: '单排补位上王者：辅助位的五个稳定加分动作',
    excerpt: '从开局站位、抢线判断到关键技能保留，辅助不是背锅位，是节奏放大器。',
    author: '河道指挥官',
    replies: 75,
    likes: 391,
    views: 6940,
    createdAt: '今天 10:24',
  },
  {
    id: 'p3',
    category: '开黑招募',
    title: '晚八点五排车队，缺一名会沟通的对抗路',
    excerpt: '星耀到王者段，语音开麦，心态好优先。目标连胜，不吵架。',
    author: '不抢蓝谢谢',
    replies: 32,
    likes: 88,
    views: 1260,
    createdAt: '昨天',
  },
  {
    id: 'p4',
    category: '赛事讨论',
    title: '这套边野联动体系为什么能连续打开局面？',
    excerpt: '重点不在英雄强度，而在兵线交接和第二轮野区刷新时的提前落位。',
    author: '战术黑板',
    replies: 61,
    likes: 305,
    views: 5180,
    createdAt: '3天前',
  },
]

function readPosts() {
  try {
    return JSON.parse(localStorage.getItem(POSTS_KEY)) ?? defaultPosts
  } catch {
    return defaultPosts
  }
}

export const useForumStore = defineStore('forum', {
  state: () => ({
    posts: readPosts(),
  }),
  getters: {
    hotPosts: (state) => [...state.posts].sort((a, b) => b.likes + b.replies - (a.likes + a.replies)).slice(0, 3),
  },
  actions: {
    persist() {
      localStorage.setItem(POSTS_KEY, JSON.stringify(this.posts))
    },
    addPost({ title, category, excerpt, author }) {
      const post = {
        id: crypto.randomUUID(),
        title: title.trim(),
        category,
        excerpt: excerpt.trim(),
        author,
        replies: 0,
        likes: 0,
        views: Math.floor(Math.random() * 160) + 40,
        createdAt: '刚刚',
      }
      this.posts.unshift(post)
      this.persist()
      return post
    },
  },
})
