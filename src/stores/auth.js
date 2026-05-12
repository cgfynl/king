import { defineStore } from 'pinia'

const USERS_KEY = 'kog_forum_users'
const CURRENT_USER_KEY = 'kog_forum_current_user'
const AVATARS = ['曜', '澜', '瑶', '铠', '镜', '婉']
const RANKS = ['永恒钻石', '至尊星耀', '最强王者', '荣耀王者']

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

function createProfile(username, password) {
  const seed = username.length + Date.now()
  return {
    id: crypto.randomUUID(),
    username,
    password,
    avatar: AVATARS[seed % AVATARS.length],
    rank: RANKS[seed % RANKS.length],
    signature: '稳住，我们能赢。',
    joinedAt: new Date().toISOString(),
    favorites: Math.floor(Math.random() * 18) + 3,
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    users: readJson(USERS_KEY, []),
    currentUser: readJson(CURRENT_USER_KEY, null),
  }),
  actions: {
    persist() {
      localStorage.setItem(USERS_KEY, JSON.stringify(this.users))
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(this.currentUser))
    },
    register(username, password) {
      const name = username.trim()
      if (!name || !password) {
        throw new Error('请输入账号和密码')
      }
      if (this.users.some((user) => user.username === name)) {
        throw new Error('这个召唤师名已经被占用')
      }

      const user = createProfile(name, password)
      this.users.push(user)
      this.currentUser = { ...user, password: undefined }
      this.persist()
      return this.currentUser
    },
    login(username, password) {
      const user = this.users.find(
        (item) => item.username === username.trim() && item.password === password,
      )
      if (!user) {
        throw new Error('账号或密码不正确')
      }
      this.currentUser = { ...user, password: undefined }
      this.persist()
      return this.currentUser
    },
    logout() {
      this.currentUser = null
      localStorage.removeItem(CURRENT_USER_KEY)
    },
  },
})
