<template>
    <transition name="bm-drop">
        <div v-if="enabled" v-show="menuOpen" class="bm-mega" @mouseenter="cancelClose" @mouseleave="scheduleClose">
            <div class="bm-mega__games-wrap">
                <div ref="gamesRow" class="bm-mega__games" @scroll="updateScroll">
                    <button
                        v-for="game in headerState.games"
                        :key="game.appType"
                        class="bm-card"
                        :class="{
                            'is-current': game.appType === headerState.appType,
                            'is-active': activeGame?.appType === game.appType,
                        }"
                        type="button"
                        @mouseenter="onGameEnter(game)"
                        @click="switchGame(game)"
                    >
                        <img v-if="game.logo" :src="game.logo" alt="" class="bm-card__icon" />
                        <span v-else class="bm-card__icon bm-card__icon--fallback">{{ game.name.slice(0, 1) }}</span>
                        <span class="bm-card__name">{{ game.name }}</span>
                    </button>
                </div>

                <button
                    v-if="canScrollLeft"
                    class="bm-scroll-hit bm-scroll-hit--left"
                    type="button"
                    aria-label="向左滚动"
                    @click="scrollGames('left')"
                >
                    <span class="bm-scroll-arrow">‹</span>
                </button>
                <button
                    v-if="canScrollRight"
                    class="bm-scroll-hit bm-scroll-hit--right"
                    type="button"
                    aria-label="向右滚动"
                    @click="scrollGames('right')"
                >
                    <span class="bm-scroll-arrow">›</span>
                </button>
            </div>

            <div class="bm-mega__forums">
                <span class="bm-mega__accent"></span>
                <span class="bm-mega__source">
                    <img v-if="sourceGame?.logo" :src="sourceGame.logo" alt="" class="bm-mega__source-icon" />
                    <span v-else class="bm-mega__source-icon bm-mega__source-icon--fallback">
                        {{ sourceGame?.name?.slice(0, 1) || '·' }}
                    </span>
                    <span class="bm-mega__source-name">{{ sourceGame?.name || '当前游戏' }}</span>
                    <span class="bm-mega__source-kind">· {{ sourceKind }}</span>
                </span>
                <span class="bm-mega__divider"></span>
                <div v-if="openSource === 'more' && secondaryLinks.length" class="bm-mega__forum-list">
                    <a
                        v-for="link in secondaryLinks"
                        :key="link.href"
                        class="bm-forum"
                        :href="link.href"
                        :target="link.target"
                        rel="noopener"
                        @click="selectMoreLink"
                    >{{ link.name }}</a>
                </div>
                <div v-else-if="forums.length" class="bm-mega__forum-list">
                    <button
                        v-for="forum in forums"
                        :key="forum.id ?? forum.link ?? forum.name"
                        class="bm-forum"
                        type="button"
                        @click="selectForum(forum)"
                    >
                        {{ forum.name }}
                    </button>
                </div>
                <span v-else class="bm-mega__empty">暂无版块</span>
            </div>
        </div>
    </transition>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { headerChangeGame, headerLinkClick, headerOpenForum, headerState, initHeaderBridge } from '../module/headerBridge'
import type { HeaderForum, HeaderGame } from '../module/headerBridge'

const enabled = location.host === 'www.miyoushe.com'
const menuOpen = ref(false)
const activeGame = ref<HeaderGame | null>(null)
const openSource = ref<'game' | 'more'>('game')
const lockCardHover = ref(false)
const gamesRow = ref<HTMLElement | null>(null)
const canScrollLeft = ref(false)
const canScrollRight = ref(false)
let closeTimer: number | undefined

const forums = computed<HeaderForum[]>(() => (activeGame.value ? activeGame.value.forums : headerState.currentForums))
const secondaryLinks = computed(() => {
    const homepage = `/${headerState.appType}`
    return [...headerState.nav, ...headerState.moreLinks].filter(
        (link) => link.href.replace(/\/$/, '') !== homepage,
    )
})

const currentGame = computed<HeaderGame | null>(
    () => headerState.games.find((game) => game.appType === headerState.appType) ?? null,
)
const sourceGame = computed<HeaderGame | null>(() => activeGame.value ?? currentGame.value)
const sourceKind = computed(() => (openSource.value === 'more' ? '更多版块' : '版块'))

const clearClose = () => {
    if (closeTimer) {
        window.clearTimeout(closeTimer)
        closeTimer = undefined
    }
}

const openMenu = (source: 'game' | 'more') => {
    clearClose()
    openSource.value = source
    lockCardHover.value = source !== 'game'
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

const switchGame = (game: HeaderGame) => {
    menuOpen.value = false
    activeGame.value = null
    if (game.appType === headerState.appType) {
        return
    }
    headerChangeGame(game.appType)
}

const onGameEnter = (game: HeaderGame) => {
    if (lockCardHover.value) {
        return
    }
    activeGame.value = game
}

const selectForum = (forum: HeaderForum) => {
    headerOpenForum(forum, activeGame.value?.appType || headerState.appType)
    menuOpen.value = false
    activeGame.value = null
}

const selectMoreLink = (event: MouseEvent) => {
    headerLinkClick(event)
    menuOpen.value = false
}

const updateScroll = () => {
    const el = gamesRow.value
    if (!el) {
        canScrollLeft.value = false
        canScrollRight.value = false
        return
    }

    const max = el.scrollWidth - el.clientWidth
    canScrollLeft.value = el.scrollLeft > 1
    canScrollRight.value = el.scrollLeft < max - 1
}

const scrollGames = (direction: 'left' | 'right') => {
    const el = gamesRow.value
    if (!el) {
        return
    }

    el.scrollTo({
        left: direction === 'left' ? 0 : el.scrollWidth,
        behavior: 'smooth',
    })
}

watch(menuOpen, (open) => {
    if (open) {
        nextTick(updateScroll)
    }
})

watch(
    () => headerState.games,
    () => nextTick(updateScroll),
)

// 原 header 和新 header 的「游戏」和「更多」都触发这个面板；用捕获阶段是为了拦掉原组件的点击/跳转
const onMouseOver = (event: MouseEvent) => {
    const target = event.target as Element | null
    if (target?.closest('.bm-nav__more, .header__navitemmore')) {
        openMenu('more')
        return
    }
    if (target?.closest('.bm-game, .header__logo__container')) {
        openMenu('game')
    }
}

const onMouseOut = (event: MouseEvent) => {
    const target = event.target as Element | null
    const trigger = target?.closest('.bm-game, .bm-nav__more, .header__logo__container, .header__navitemmore')
    if (!trigger) {
        return
    }
    const related = event.relatedTarget as Element | null
    if (related?.closest('.bm-mega') || (related && trigger.contains(related))) {
        return
    }
    scheduleClose()
}

const onClick = (event: MouseEvent) => {
    const target = event.target as Element | null
    if (target?.closest('.bm-nav__more, .header__navitemmore')) {
        event.preventDefault()
        event.stopPropagation()
        openMenu('more')
        return
    }
    if (target?.closest('.bm-game, .header__title')) {
        event.preventDefault()
        event.stopPropagation()
        openMenu('game')
        return
    }
    if (menuOpen.value && !target?.closest('.bm-mega')) {
        menuOpen.value = false
        activeGame.value = null
    }
}

onMounted(() => {
    if (!enabled) {
        return
    }
    initHeaderBridge()
    document.addEventListener('mouseover', onMouseOver, true)
    document.addEventListener('mouseout', onMouseOut, true)
    document.addEventListener('click', onClick, true)
    window.addEventListener('resize', updateScroll)
    nextTick(updateScroll)
})

onBeforeUnmount(() => {
    clearClose()
    document.removeEventListener('mouseover', onMouseOver, true)
    document.removeEventListener('mouseout', onMouseOut, true)
    document.removeEventListener('click', onClick, true)
    window.removeEventListener('resize', updateScroll)
})
</script>

<style scoped>
.bm-mega {
    position: fixed;
    top: 64px;
    left: 50%;
    width: 1200px;
    max-width: calc(100vw - 32px);
    padding: 24px 26px 22px;
    border: 1px solid rgba(61, 41, 133, 0.08);
    border-top: 1px solid rgba(61, 41, 133, 0.08);
    border-radius: 16px;
    background: #fff;
    box-shadow: 0 26px 70px rgba(20, 14, 50, 0.18);
    transform: translateX(-50%);
    z-index: 999;
    box-sizing: border-box;
}

.bm-mega,
.bm-mega * {
    box-sizing: border-box;
}

.bm-mega :where(button) {
    margin: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
}

.bm-mega__games-wrap {
    position: relative;
}

.bm-mega__games {
    display: flex;
    flex-wrap: nowrap;
    gap: 10px;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 4px 0 8px;
    scrollbar-width: none;
    -ms-overflow-style: none;
}

.bm-mega__games::-webkit-scrollbar {
    display: none;
}

.bm-scroll-hit {
    position: absolute;
    top: 0;
    bottom: 0;
    z-index: 2;
    width: 59px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    cursor: pointer;
}

.bm-scroll-hit--left {
    left: 0;
}

.bm-scroll-hit--right {
    right: 0;
}

.bm-scroll-hit--left::before,
.bm-scroll-hit--right::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 85px;
    pointer-events: none;
}

.bm-scroll-hit--left::before {
    left: -26px;
    background: linear-gradient(
        90deg,
        #fff 0%,
        rgba(255, 255, 255, 0.9) 30%,
        rgba(255, 255, 255, 0.4) 68%,
        rgba(255, 255, 255, 0) 100%
    );
}

.bm-scroll-hit--right::before {
    right: -26px;
    background: linear-gradient(
        270deg,
        #fff 0%,
        rgba(255, 255, 255, 0.9) 30%,
        rgba(255, 255, 255, 0.4) 68%,
        rgba(255, 255, 255, 0) 100%
    );
}

.bm-scroll-arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    padding-bottom: 2px;
    border: 1px solid #e6e0f5;
    border-radius: 50%;
    background: #fff;
    color: #3d2985;
    font-size: 20px;
    line-height: 1;
    box-shadow: 0 4px 12px rgba(61, 41, 133, 0.14);
}

.bm-scroll-hit:hover .bm-scroll-arrow {
    border-color: #d9d0f5;
    background: #f3efff;
}

.bm-card {
    position: relative;
    flex: 0 0 118px;
    width: 118px;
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
    color: #3d2985;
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
    gap: 10px;
    margin-top: 20px;
    padding-top: 18px;
    border-top: 1px solid #ece8f5;
}

.bm-mega__accent {
    flex: 0 0 auto;
    width: 3px;
    height: 20px;
    border-radius: 2px;
    background: #6b57c9;
}

.bm-mega__source {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: 0 0 auto;
    padding: 4px 9px;
    border-radius: 8px;
    background: #f3efff;
    white-space: nowrap;
}

.bm-mega__source-icon {
    width: 18px;
    height: 18px;
    border-radius: 6px;
    object-fit: cover;
    background: #ece6ff;
    flex: 0 0 auto;
}

.bm-mega__source-icon--fallback {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #3d2985;
    font-size: 11px;
    font-weight: 700;
}

.bm-mega__source-name {
    color: #4b3f72;
    font-size: 13px;
    font-weight: 500;
}

.bm-mega__source-kind {
    color: #9b95a9;
    font-size: 12px;
}

.bm-mega__divider {
    flex: 0 0 auto;
    width: 1px;
    height: 18px;
    background: #e6e0f5;
}

.bm-mega__forum-list {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 0;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 2px 0;
    scrollbar-width: none;
    -ms-overflow-style: none;
}

.bm-mega__forum-list::-webkit-scrollbar {
    display: none;
}

.bm-forum {
    display: inline-flex;
    align-items: center;
    text-decoration: none;
    flex: 0 0 auto;
    height: 34px;
    padding: 0 15px;
    border-radius: 999px;
    background: #f7f5ff;
    color: #4b3f72;
    font-size: 14px;
    white-space: nowrap;
    transition:
        background-color 150ms ease,
        color 150ms ease;
}


.bm-forum:hover {
    background: #ece6ff;
    color: #3d2985;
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
    transform: translateX(-50%) translateY(-10px);
}

@media (max-width: 760px) {
    .bm-mega {
        padding: 18px;
    }
}
</style>
