<template>
    <header v-if="enabled" class="bm-header" @mouseleave="scheduleClose">
        <div class="bm-header__inner">
            <button class="bm-brand" type="button" @click="home">
                <img v-if="headerState.logo" :src="headerState.logo" alt="米游社" />
                <span v-else class="bm-brand__fallback">米游社</span>
            </button>

            <button class="bm-game" type="button" @mouseenter="openMenu" @click="openMenu">
                <span class="bm-game__name">{{ headerState.title || '米游社' }}</span>
                <span class="bm-chev" :class="{ 'is-open': menuOpen }"></span>
            </button>

            <nav class="bm-nav" aria-label="导航">
                <button
                    v-for="item in visibleNav"
                    :key="item.id ?? item.link ?? item.name"
                    class="bm-nav__item"
                    type="button"
                    @click="goNav(item)"
                >
                    {{ item.name }}
                </button>
                <button
                    v-if="hasMoreNav"
                    class="bm-nav__item bm-nav__more"
                    type="button"
                    @mouseenter="openMenu"
                    @click="openMenu"
                >
                    更多
                    <span class="bm-chev bm-chev--small"></span>
                </button>
            </nav>

            <div class="bm-actions">
                <label class="bm-search">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                        <circle cx="11" cy="11" r="7"></circle>
                        <path d="m20 20-3.5-3.5"></path>
                    </svg>
                    <input v-model="keyword" type="search" placeholder="搜索" @keydown.enter.prevent="search" />
                </label>

                <button class="bm-bell" type="button" @click="openNotifications">
                    通知
                    <span v-if="headerState.noticeDot || headerState.noticeCount" class="bm-bell__dot"></span>
                </button>

                <button v-if="headerState.isLogin" class="bm-avatar" type="button" @click="openAccount">
                    <img v-if="headerState.avatar" :src="headerState.avatar" alt="" />
                    <span v-else>{{ headerState.nickname?.slice(0, 1) || '我' }}</span>
                </button>
                <button v-else class="bm-login" type="button" @click="login">登录</button>
            </div>
        </div>

        <transition name="bm-drop">
            <div v-show="menuOpen" class="bm-mega" @mouseenter="cancelClose" @mouseleave="scheduleClose">
                <div class="bm-mega__games">
                    <button
                        v-for="game in headerState.games"
                        :key="game.appType"
                        class="bm-card"
                        :class="{
                            'is-current': game.appType === headerState.appType,
                            'is-active': activeGame?.appType === game.appType,
                        }"
                        type="button"
                        @mouseenter="activeGame = game"
                        @click="switchGame(game)"
                    >
                        <img v-if="game.logo" :src="game.logo" alt="" class="bm-card__icon" />
                        <span v-else class="bm-card__icon bm-card__icon--fallback">{{ game.name.slice(0, 1) }}</span>
                        <span class="bm-card__name">{{ game.name }}</span>
                    </button>
                </div>

                <div class="bm-mega__forums">
                    <span class="bm-mega__label">版块</span>
                    <template v-if="forums.length">
                        <button
                            v-for="forum in forums"
                            :key="forum.id ?? forum.link ?? forum.name"
                            class="bm-forum"
                            type="button"
                            @click="selectForum(forum)"
                        >
                            {{ forum.name }}
                        </button>
                    </template>
                    <span v-else class="bm-mega__empty">暂无版块</span>
                </div>
            </div>
        </transition>
    </header>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
    headerChangeGame,
    headerHome,
    headerLogin,
    headerOpenAccount,
    headerOpenForum,
    headerOpenNotifications,
    headerSearch,
    headerState,
    initHeaderBridge,
} from '../module/headerBridge'
import type { HeaderForum, HeaderGame } from '../module/headerBridge'

const enabled = location.host === 'www.miyoushe.com'
const menuOpen = ref(false)
const activeGame = ref<HeaderGame | null>(null)
const keyword = ref('')
let closeTimer: number | undefined

const visibleNav = computed(() => headerState.nav.slice(0, 6))
const hasMoreNav = computed(() => headerState.nav.length > 6)
const forums = computed<HeaderForum[]>(() => (activeGame.value ? activeGame.value.forums : headerState.currentForums))

const clearClose = () => {
    if (closeTimer) {
        window.clearTimeout(closeTimer)
        closeTimer = undefined
    }
}

const openMenu = () => {
    clearClose()
    menuOpen.value = true
    activeGame.value = null
}

const scheduleClose = () => {
    clearClose()
    closeTimer = window.setTimeout(() => {
        menuOpen.value = false
        activeGame.value = null
    }, 120)
}

const cancelClose = () => {
    clearClose()
}

const home = () => {
    headerHome()
}

const goNav = (item: HeaderForum) => {
    headerOpenForum(item, headerState.appType)
    menuOpen.value = false
    activeGame.value = null
}

const switchGame = (game: HeaderGame) => {
    menuOpen.value = false
    activeGame.value = null
    if (game.appType === headerState.appType) {
        return
    }
    headerChangeGame(game.appType)
}

const selectForum = (forum: HeaderForum) => {
    headerOpenForum(forum, activeGame.value?.appType || headerState.appType)
    menuOpen.value = false
    activeGame.value = null
}

const search = () => {
    headerSearch(keyword.value)
    keyword.value = ''
}

const openNotifications = () => {
    headerOpenNotifications()
    menuOpen.value = false
}

const openAccount = () => {
    headerOpenAccount()
    menuOpen.value = false
}

const login = () => {
    headerLogin()
    menuOpen.value = false
}

onMounted(initHeaderBridge)
onBeforeUnmount(clearClose)
</script>

<style scoped>
.bm-header,
.bm-header * {
    box-sizing: border-box;
}

.bm-header {
    --bm-ink: #1f2233;
    --bm-muted: #7b7590;
    --bm-purple: #3d2985;
    --bm-purple-2: #6b57c9;
    --bm-soft: #f4f0ff;
    --bm-line: #ece8f5;
    position: fixed;
    inset: 0 0 auto 0;
    height: 62px;
    z-index: 1000;
    background: #3d2985;
    border-bottom: 1px solid rgba(0, 0, 0, 0.16);
    color: #fff;
    font-family: inherit;
}

.bm-header :where(button) {
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
}

.bm-header img {
    display: block;
}

.bm-header__inner {
    width: 1200px;
    max-width: calc(100% - 32px);
    height: 62px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 16px;
}

.bm-brand {
    display: flex;
    align-items: center;
    height: 100%;
    flex: 0 0 auto;
}

.bm-brand img {
    height: 38px;
    width: auto;
    opacity: 1;
}

.bm-brand__fallback {
    color: #fff;
    font-size: 20px;
    font-weight: 800;
    letter-spacing: 1px;
}

.bm-game {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 38px;
    padding: 0 12px 0 14px;
    border-radius: 10px;
    flex: 0 0 auto;
}

.bm-game:hover,
.bm-game:focus-visible {
    background: rgba(255, 255, 255, 0.12);
    outline: none;
}

.bm-game__name {
    font-size: 20px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: 0.2px;
    white-space: nowrap;
}

.bm-chev {
    width: 7px;
    height: 7px;
    margin-left: 2px;
    border-right: 1.5px solid currentColor;
    border-bottom: 1.5px solid currentColor;
    transform: rotate(45deg);
    transform-origin: center;
    transition: transform 200ms ease;
    position: relative;
    top: -2px;
}

.bm-chev.is-open {
    transform: rotate(225deg);
    top: 2px;
}

.bm-chev--small {
    width: 5px;
    height: 5px;
    margin-left: 4px;
    border-width: 1.2px;
    top: -1px;
}

.bm-nav {
    display: flex;
    align-items: center;
    gap: 2px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 6px;
    padding-left: 14px;
    border-left: 1px solid rgba(255, 255, 255, 0.16);
}

.bm-nav__item {
    height: 36px;
    padding: 0 12px;
    border-radius: 9px;
    color: rgba(255, 255, 255, 0.78);
    font-size: 14px;
    line-height: 36px;
    white-space: nowrap;
    transition:
        background-color 150ms ease,
        color 150ms ease;
}

.bm-nav__item:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.12);
}

.bm-nav__more {
    display: inline-flex;
    align-items: center;
    gap: 4px;
}

.bm-actions {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 0 0 auto;
}

.bm-search {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 220px;
    height: 38px;
    padding: 0 14px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.12);
    color: rgba(255, 255, 255, 0.72);
    transition:
        border-color 150ms ease,
        background-color 150ms ease,
        box-shadow 150ms ease;
}

.bm-search:focus-within {
    border-color: rgba(255, 255, 255, 0.42);
    background: rgba(255, 255, 255, 0.18);
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
}

.bm-search svg {
    width: 17px;
    height: 17px;
    flex: 0 0 auto;
}

.bm-search input {
    width: 100%;
    min-width: 0;
    padding: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: #fff;
    font-size: 14px;
}

.bm-search input::placeholder {
    color: rgba(255, 255, 255, 0.55);
}

.bm-search input::-webkit-search-cancel-button {
    display: none;
}

.bm-bell {
    position: relative;
    height: 36px;
    padding: 0 10px;
    border-radius: 9px;
    color: rgba(255, 255, 255, 0.8);
    font-size: 14px;
    line-height: 36px;
}

.bm-bell:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.12);
}

.bm-bell__dot {
    position: absolute;
    top: 8px;
    right: 6px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #ff5a7a;
    box-shadow: 0 0 0 2px #3d2985;
}

.bm-avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.15);
    color: #fff;
    font-size: 14px;
    font-weight: 700;
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.25);
}

.bm-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.bm-login {
    height: 34px;
    padding: 0 18px;
    border-radius: 999px;
    background: #fff;
    color: #3d2985 !important;
    font-size: 14px;
    font-weight: 600;
    transition: background-color 150ms ease;
}

.bm-login:hover {
    background: #ece5ff;
}

.bm-mega {
    position: fixed;
    top: 62px;
    left: 50%;
    width: 1200px;
    max-width: calc(100vw - 32px);
    padding: 24px 26px 22px;
    border: 1px solid rgba(61, 41, 133, 0.08);
    border-top: 0;
    border-radius: 0 0 18px 18px;
    background: #fff;
    box-shadow: 0 26px 70px rgba(20, 14, 50, 0.18);
    transform: translateX(-50%);
    z-index: 1001;
}

.bm-mega__games {
    display: grid;
    grid-template-columns: repeat(9, minmax(0, 1fr));
    gap: 10px;
}

.bm-card {
    position: relative;
    min-width: 0;
    min-height: 118px;
    padding: 14px 5px 12px;
    border: 1px solid #efeaf9;
    border-radius: 14px;
    background: #fbfaff;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    transition:
        background-color 150ms ease,
        border-color 150ms ease,
        transform 150ms ease,
        box-shadow 150ms ease;
}

.bm-card.is-active {
    background: #f7f4ff;
    border-color: #cfc4f5;
    transform: translateY(-2px);
}

.bm-card.is-current {
    background: #f3efff;
    border-color: #8b7bd8;
    box-shadow: inset 0 0 0 1px #8b7bd8;
}

.bm-card.is-current::after {
    content: '当前';
    position: absolute;
    top: 8px;
    right: 8px;
    padding: 3px 5px;
    border-radius: 6px;
    background: #e7e0ff;
    color: #6b57c9;
    font-size: 10px;
    line-height: 1;
}

.bm-card__icon {
    width: 54px;
    height: 54px;
    border-radius: 13px;
    object-fit: cover;
    background: #f4f1fa;
    flex: 0 0 auto;
}

.bm-card__icon--fallback {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--bm-purple);
    font-size: 24px;
    font-weight: 700;
}

.bm-card__name {
    max-width: 100%;
    overflow: hidden;
    color: #2a2438;
    font-size: 14px;
    line-height: 1.2;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.bm-mega__forums {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 20px;
    padding-top: 18px;
    border-top: 1px solid var(--bm-line);
}

.bm-mega__label {
    margin-right: 6px;
    color: #9b95a9;
    font-size: 13px;
    letter-spacing: 0.5px;
}

.bm-forum {
    height: 34px;
    padding: 0 15px;
    border-radius: 999px;
    background: #f7f5ff;
    color: #4b3f72;
    font-size: 14px;
    transition:
        background-color 150ms ease,
        color 150ms ease;
}

.bm-forum:hover {
    background: #ece6ff;
    color: var(--bm-purple);
}

.bm-mega__empty {
    color: #9b95a9;
    font-size: 14px;
}

.bm-drop-enter-active,
.bm-drop-leave-active {
    transition:
        opacity 180ms ease,
        transform 180ms ease;
}

.bm-drop-enter-from,
.bm-drop-leave-to {
    opacity: 0;
    transform: translateX(-50%) translateY(-6px);
}

@media (max-width: 1300px) {
    .bm-search {
        width: 180px;
    }
}

@media (max-width: 1180px) {
    .bm-nav {
        display: none;
    }

    .bm-mega__games {
        grid-template-columns: repeat(5, minmax(0, 1fr));
    }
}

@media (max-width: 760px) {
    .bm-search {
        display: none;
    }

    .bm-header__inner {
        gap: 10px;
    }

    .bm-game__name {
        font-size: 17px;
    }

    .bm-mega {
        padding: 18px;
    }

    .bm-mega__games {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}
</style>
