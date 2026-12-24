<template>
    <header v-if="enabled" class="bm-header">
        <transition name="bm-loading">
            <div v-if="initialLoading" class="bm-header__loading" aria-hidden="true"></div>
        </transition>

        <div class="bm-header__inner">
            <button class="bm-brand" type="button" @click="home">
                <img v-if="headerState.logo" :src="headerState.logo" alt="米游社" />
                <span v-else class="bm-brand__fallback">米游社</span>
            </button>

            <button class="bm-game" type="button" aria-label="切换游戏">
                <span class="bm-game__label">
                    <span class="bm-game__name">{{ gameTitle }}</span>
                    <span class="bm-chev" aria-hidden="true"></span>
                </span>
            </button>

            <nav ref="navElement" class="bm-nav" aria-label="导航">
                <a
                    v-for="item in visibleNav"
                    :key="item.href"
                    class="bm-nav__item"
                    :class="{ 'is-active': isActive(item.href) }"
                    :aria-current="isActive(item.href) ? 'page' : undefined"
                    :href="item.href"
                    :target="item.target"
                    rel="noopener"
                    @click="headerLinkClick"
                >
                    <span class="bm-nav__label">{{ item.name }}</span>
                </a>
                <button v-if="hasMore" class="bm-nav__item bm-nav__more" :class="{ 'is-active': activeMore }" :aria-current="activeMore ? 'page' : undefined" :aria-label="activeMore ? `更多，当前版块：${activeMore.name}` : '更多'" type="button">
                    <span class="bm-nav__label">
                        {{ activeMore?.name || '更多' }}
                        <span class="bm-chev" aria-hidden="true"></span>
                    </span>
                </button>
            </nav>

            <div class="bm-actions">
                <form class="bm-search" @submit.prevent="search">
                    <input v-model="keyword" type="search" placeholder="搜索" />
                    <button class="bm-search__submit" type="submit" aria-label="搜索">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                            <circle cx="11" cy="11" r="7"></circle>
                            <path d="m20 20-3.5-3.5"></path>
                        </svg>
                    </button>
                </form>

                <a v-if="headerState.followLink" class="bm-bell bm-follow" v-bind="headerState.followLink" @click="headerLinkClick">
                    <span class="bm-nav__label">关注</span>
                </a>
                <div v-if="headerState.noticeLink" class="bm-notice">
                    <a class="bm-bell" v-bind="headerState.noticeLink" rel="noopener">
                        <span class="bm-nav__label">通知</span>
                        <span v-if="headerState.noticeDot || headerState.noticeCount" class="bm-bell__dot"></span>
                    </a>
                    <div v-if="headerState.noticeLinks.length" class="bm-notice__menu">
                        <a
                            v-for="link in headerState.noticeLinks"
                            :key="link.href"
                            :href="link.href"
                            :target="link.target"
                            rel="noopener"
                            @click="headerLinkClick"
                        >
                            <span class="bm-notice__menu-label">{{ splitNoticeName(link.name).label }}</span>
                            <span v-if="splitNoticeName(link.name).count" class="bm-notice__count">
                                {{ splitNoticeName(link.name).count }}
                            </span>
                        </a>
                    </div>
                </div>

                <button v-if="!headerState.isLogin" class="bm-login" type="button" @click="login">登录</button>
                <a v-else-if="headerState.accountLink" class="bm-avatar" v-bind="headerState.accountLink" rel="noopener" aria-label="个人主页">
                    <img v-if="headerState.avatar" :src="headerState.avatar" alt="" />
                    <span v-else>{{ headerState.nickname?.slice(0, 1) || '我' }}</span>
                </a>
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
    headerHome,
    headerLinkClick,
    headerLogin,
    headerSearch,
    headerState,
    initHeaderBridge,
} from '../module/headerBridge'

const enabled = location.host === 'www.miyoushe.com'
const keyword = ref('')
const initialLoading = ref(true)

const gameTitle = computed(() => headerState.title.replace(/^米游社\s*[·・‧•]\s*/, '').trim())
const navElement = ref<HTMLElement>()
const navWidth = ref(0)
let navObserver: ResizeObserver | undefined
const visibleCount = computed(() => Math.max(0, Math.floor((navWidth.value - 88) / 68)))
const visibleNav = computed(() => headerState.nav.slice(0, visibleCount.value))
const hasMore = computed(() => headerState.nav.length > visibleCount.value || headerState.moreLinks.length > 0)
const activeMore = computed(() => [...headerState.nav.slice(visibleCount.value), ...headerState.moreLinks].find((item) => isActive(item.href)))
const isActive = (href: string) => {
    try {
        const url = new URL(href, location.origin)
        return url.origin === location.origin && headerState.currentPath.replace(/\/$/, '') === url.pathname.replace(/\/$/, '')
    } catch {
        return false
    }
}

const home = () => {
    headerHome()
}

const search = async () => {
    const value = keyword.value.trim()
    if (!value) return
    await headerSearch(value)
    keyword.value = ''
}

const login = () => {
    headerLogin()
}

const splitNoticeName = (name: string) => {
    const match = name.trim().match(/^(.*?)(?:\s+)(\d+\+?)$/)
    return match ? { label: match[1], count: match[2] } : { label: name, count: '' }
}

watch(
    () => headerState.ready,
    (ready) => {
        if (ready) {
            initialLoading.value = false
        }
    },
    { immediate: true },
)

onMounted(() => {
    initHeaderBridge()
    if (navElement.value) {
        navObserver = new ResizeObserver(([entry]) => {
            navWidth.value = entry.contentRect.width
        })
        navObserver.observe(navElement.value)
    }
    window.setTimeout(() => {
        initialLoading.value = false
    }, 1500)
})
onBeforeUnmount(() => navObserver?.disconnect())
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
    height: 64px;
    z-index: 1000;
    background:
        linear-gradient(180deg, rgba(74, 55, 157, 0.98), rgba(61, 41, 133, 0.98)),
        #3d2985;
    border-bottom: 1px solid rgba(211, 198, 255, 0.2);
    box-shadow: 0 4px 18px rgba(36, 22, 91, 0.12);
    color: #fff;
    font-family: inherit;
}

.bm-header__loading {
    position: absolute;
    inset: 0;
    z-index: 3;
    pointer-events: none;
    background: linear-gradient(90deg, #3d2985 0%, #4b349b 50%, #3d2985 100%);
    background-size: 200% 100%;
    animation: bm-header-loading 1.2s linear infinite;
}

@keyframes bm-header-loading {
    from {
        background-position: 0% 0;
    }
    to {
        background-position: 200% 0;
    }
}

.bm-loading-leave-active {
    transition: opacity 350ms ease;
}

.bm-loading-leave-to {
    opacity: 0;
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
    width: 1268px;
    max-width: calc(100% - 32px);
    height: 64px;
    margin: 0 auto;
    display: flex;
    align-items: center;
}

.bm-brand {
    display: flex;
    align-items: center;
    align-self: flex-start;
    height: 64px;
    flex: 0 0 146px;
}

.bm-brand img {
    width: 146px;
    height: 64px;
    object-fit: contain;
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
    height: 62px;
    flex: 0 1 auto;
    min-width: 0;
    max-width: 160px;
    margin-right: 16px;
    margin-left: 2px;
}

.bm-game__name {
    overflow: hidden;
    text-overflow: ellipsis;
    font-family: "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
    font-size: 18px;
    font-weight: 400;
    line-height: 1.2;
    white-space: nowrap;
}

.bm-chev {
    display: block;
    width: 10px;
    height: 6px;
    flex: 0 0 10px;
    background-color: currentColor;
    clip-path: polygon(0 15%, 15% 0, 50% 62%, 85% 0, 100% 15%, 50% 100%);
    transition: transform 180ms ease;
}

.bm-nav {
    display: flex;
    align-items: center;
    min-width: 0;
    flex: 1 1 auto;
    overflow: hidden;
}

.bm-nav__item {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    width: 68px;
    min-width: 68px;
    height: 62px;
    color: rgba(255, 255, 255, 0.78);
    font-size: 14px;
    line-height: 62px;
    white-space: nowrap;
}

.bm-game__label,
.bm-nav__label {
    position: relative;
    display: inline-flex;
    max-width: 100%;
    align-items: center;
    justify-content: center;
    gap: 7px;
    isolation: isolate;
    line-height: 1.4;
    transition: color 180ms ease;
}

.bm-nav__label {
    min-height: 34px;
    padding: 0 6px;
}

.bm-game__label::before,
.bm-nav__label::before {
    position: absolute;
    inset: 0;
    z-index: -1;
    border: 1px solid rgb(231 221 255 / 24%);
    border-radius: 10px;
    background: linear-gradient(135deg, rgb(255 255 255 / 18%), rgb(215 200 255 / 14%));
    content: '';
    opacity: 0;
    scale: 0.94;
    box-shadow: 0 5px 16px rgb(25 11 83 / 14%);
    transition: opacity 180ms ease, scale 180ms ease, box-shadow 180ms ease;
}

.bm-game__label::before {
    inset: -6px -8px;
}

.bm-game:is(:hover, :focus-visible) .bm-game__label::before,
.bm-nav__item:is(:hover, :focus-visible) .bm-nav__label::before,
.bm-bell:is(:hover, :focus-visible) .bm-nav__label::before {
    opacity: 1;
    scale: 1;
}

.bm-game:focus-visible,
.bm-nav__item:focus-visible,
.bm-bell:focus-visible,
.bm-avatar:focus-visible,
.bm-login:focus-visible {
    outline: 2px solid rgba(231, 221, 255, 0.95);
    outline-offset: -3px;
}

.bm-nav__item:is(:hover, :focus-visible) .bm-nav__label {
    color: #fff;
}

.bm-nav__item.is-active .bm-nav__label {
    color: #fff;
}

.bm-nav__item.is-active .bm-nav__label::before {
    opacity: 1;
    scale: 1;
    background: linear-gradient(135deg, rgb(255 255 255 / 22%), rgb(215 200 255 / 16%));
}

.bm-game:is(:hover, :focus-visible) .bm-chev,
.bm-nav__more:is(:hover, :focus-visible) .bm-chev {
    transform: rotate(180deg);
}

@media (prefers-reduced-motion: reduce) {
    .bm-header :is(.bm-chev, .bm-game__label, .bm-nav__label),
    .bm-game__label::before,
    .bm-nav__label::before {
        transition: none;
    }
}

.bm-nav__more {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 88px;
    min-width: min(88px, 100%);
    gap: 4px;
}

.bm-actions {
    margin-left: auto;
    display: flex;
    align-items: center;
    flex: 0 0 auto;
}

.bm-search {
    position: relative;
    display: flex;
    align-items: center;
    gap: 4px;
    width: 180px;
    height: 30px;
    margin-right: 15px;
    padding: 0 4px 0 14px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.72);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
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

.bm-search__submit {
    position: absolute;
    top: 2px;
    right: 2.5px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.16);
    color: rgba(255, 255, 255, 0.86);
    cursor: pointer;
    transition: background-color 150ms ease, color 150ms ease, transform 150ms ease;
}

.bm-search__submit:hover,
.bm-search__submit:focus-visible {
    background: rgba(255, 255, 255, 0.28);
    color: #fff;
}

.bm-search__submit:active {
    transform: scale(0.94);
}

.bm-search input {
    width: 100%;
    min-width: 0;
    padding-right: 30px;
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
    display: block;
    text-align: center;
    text-decoration: none;
    position: relative;
    width: 68px;
    height: 62px;
    color: rgba(255, 255, 255, 0.8);
    font-size: 14px;
    line-height: 62px;
}

.bm-bell:is(:hover, :focus-visible) {
    color: #fff;
}

.bm-bell .bm-nav__label::before {
    background: linear-gradient(135deg, rgb(190 211 255 / 21%), rgb(205 187 255 / 13%));
}

.bm-notice {
    position: relative;
}

.bm-notice__menu {
    display: none;
    position: absolute;
    top: 100%;
    right: 0;
    min-width: 132px;
    padding: 6px;
    gap: 2px;
    border: 1px solid #ece8f5;
    border-radius: 12px;
    background: #fff;
    box-shadow: 0 12px 32px rgb(20 14 50 / 18%);
}

.bm-notice:hover .bm-notice__menu,
.bm-notice:focus-within .bm-notice__menu {
    display: grid;
}

.bm-notice__menu a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    min-height: 40px;
    padding: 8px 10px 8px 12px;
    border-radius: 8px;
    color: #3d2985;
    text-decoration: none;
    white-space: nowrap;
    font-size: 14px;
    transition: background-color 150ms ease, color 150ms ease;
}

.bm-notice__menu a:is(:hover, :focus-visible) {
    background: #f3efff;
}

.bm-notice__menu-label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
}

.bm-notice__count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 24px;
    height: 22px;
    padding: 0 7px;
    flex: 0 0 auto;
    border: 1px solid rgb(232 101 138 / 22%);
    border-radius: 999px;
    background: linear-gradient(135deg, #fff0f5, #ffe4ec);
    color: #d44770;
    font-size: 12px;
    font-weight: 700;
    line-height: 1;
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 90%);
}

.bm-notice__menu a:is(:hover, :focus-visible) .bm-notice__count {
    border-color: rgb(212 71 112 / 30%);
    background: linear-gradient(135deg, #ffe6ef, #ffd3df);
    color: #bd3159;
}

.bm-bell__dot {
    position: absolute;
    top: 16px;
    right: 13px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #ff5a7a;
    box-shadow: 0 0 0 2px #3d2985;
}

.bm-avatar {
    width: 34px;
    height: 34px;
    margin: 0 21px;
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

@media (max-width: 1225px) {
    .bm-mega__games {
        grid-template-columns: repeat(5, minmax(0, 1fr));
    }
}

@media (max-width: 680px) {
    .bm-nav {
        display: none;
    }

    .bm-header__inner {
        gap: 10px;
    }

    .bm-brand {
        flex-basis: auto;
    }

    .bm-brand img {
        width: min(30vw, 146px);
    }

    .bm-game {
        flex-basis: auto;
        margin-right: 0;
    }

    .bm-bell {
        width: auto;
        padding: 0 6px;
    }

    .bm-avatar {
        margin: 0;
    }

    .bm-mega {
        padding: 18px;
    }

    .bm-mega__games {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

@media (max-width: 560px) {
    .bm-follow {
        display: none;
    }
}

@media (max-width: 480px) {
    .bm-notice {
        display: none;
    }

    .bm-search {
        margin-right: 0;
    }
}

@media (max-width: 380px) {
    .bm-avatar {
        display: none;
    }

    .bm-header .bm-login {
        padding-inline: 8px;
        white-space: nowrap;
    }
}
</style>
