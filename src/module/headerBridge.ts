import { reactive } from 'vue'
import { GAME_ORDER } from '../config/gameOrder'

export interface HeaderForum {
    id?: string | number
    name: string
    link?: string
}

interface HeaderLink {
    href: string
    target?: string
}

const readHeaderLink = (anchor: HTMLAnchorElement): HeaderLink => ({
    href: anchor.getAttribute('href') ?? '',
    target: anchor.getAttribute('target') ?? undefined,
})

export interface HeaderGame {
    appType: string
    name: string
    logo: string
    forums: HeaderForum[]
}

export const headerState = reactive({
    ready: false,
    title: '',
    logo: '',
    appType: '',
    games: [] as HeaderGame[],
    nav: [] as (HeaderLink & { name: string })[],
    moreLinks: [] as (HeaderLink & { name: string })[],
    followLink: undefined as HeaderLink | undefined,
    noticeLink: undefined as HeaderLink | undefined,
    accountLink: undefined as HeaderLink | undefined,
    noticeLinks: [] as (HeaderLink & { name: string })[],
    currentForums: [] as HeaderForum[],
    isLogin: false,
    nickname: '',
    avatar: '',
    noticeCount: 0,
    noticeDot: false,
    currentPath: location.pathname,
})

const STATIC_LOGOS: Record<string, string> = {
    ys: 'https://upload-bbs.mihoyo.com/game/ys/app_icon.png',
    zzz: 'https://upload-bbs.mihoyo.com/game/zzz/app_icon.png',
    bh3: 'https://upload-bbs.mihoyo.com/game/bh3/app_icon.png',
    bh2: 'https://upload-bbs.mihoyo.com/game/bh2/app_icon.png',
    wd: 'https://upload-bbs.mihoyo.com/game/wd/app_icon.png',
    dby: 'https://upload-bbs.mihoyo.com/game/dby/app_icon.png',
}

let headerVm: any
let started = false

const normalizeLink = (link: any) => {
    const value = `${link ?? ''}`.trim()
    if (!value || value === 'undefined' || value === 'null' || value === '#' || value === '/undefined') {
        return ''
    }
    if (value.startsWith('//')) {
        return `https:${value}`
    }
    if (/^https?:/i.test(value)) {
        return value
    }
    return value.startsWith('/') ? value : `/${value}`
}

const toForums = (list: any): HeaderForum[] => {
    if (!Array.isArray(list)) {
        return []
    }

    return list
        .map((item) => ({
            id: item?.id,
            name: `${item?.name ?? ''}`.trim(),
            link: normalizeLink(item?.link),
        }))
        .filter((item) => item.name && item.link)
}

const getAppType = () => `${headerVm?.appType ?? headerVm?.$store?.state?.appType ?? ''}`

const readNamedLinks = (selector: string) =>
    Array.from(document.querySelectorAll<HTMLAnchorElement>(selector), (anchor) => ({
        ...readHeaderLink(anchor),
        name: anchor.textContent?.trim() ?? '',
    }))

const sync = () => {
    if (!headerVm) {
        return
    }

    const vm = headerVm
    const appType = getAppType()
    headerState.ready = true
    headerState.title = `${vm.title ?? ''}`
    headerState.logo = (document.querySelector('.header__logo img') as HTMLImageElement | null)?.src ?? ''
    headerState.appType = appType
    headerState.nav = readNamedLinks('.header a.header__navitem')
    headerState.moreLinks = readNamedLinks('.header a.header__navmore')
    const follow = document.querySelector<HTMLAnchorElement>('.header a.header__notify')
    const notice = document.querySelector<HTMLAnchorElement>('.header a.header__message')
    const account = document.querySelector<HTMLAnchorElement>('.header a.header__avatar')
    headerState.followLink = follow ? readHeaderLink(follow) : undefined
    headerState.noticeLink = notice ? readHeaderLink(notice) : undefined
    headerState.accountLink = account ? readHeaderLink(account) : undefined
    headerState.noticeLinks = readNamedLinks('.header a.header__notification--message__link')

    const rawForums = appType ? vm.forumListMap?.[appType] : undefined
    headerState.currentForums =
        rawForums && typeof vm.formatForums === 'function' ? toForums(vm.formatForums(rawForums, appType)) : []

    const currentGame: HeaderGame = {
        appType,
        name: `${vm.title ?? ''}` || appType,
        logo: `${vm.gameIcons?.[appType] ?? STATIC_LOGOS[appType] ?? ''}`,
        forums: headerState.currentForums,
    }

    const gameMap = new Map<string, HeaderGame>()
    if (Array.isArray(vm.gameList)) {
        for (const game of vm.gameList) {
            const item: HeaderGame = {
                appType: `${game?.appType ?? ''}`,
                name: `${game?.name ?? ''}`,
                logo: `${game?.logo ?? ''}`,
                forums: toForums(game?.forums),
            }
            if (item.appType && item.name) {
                gameMap.set(item.appType, item)
            }
        }
    }

    const games: HeaderGame[] = []
    for (const type of GAME_ORDER) {
        if (type === appType) {
            games.push(currentGame)
            continue
        }
        const game = gameMap.get(type)
        if (game) {
            games.push(game)
        }
    }
    for (const game of gameMap.values()) {
        if (game.appType !== appType && !games.some((item) => item.appType === game.appType)) {
            games.push(game)
        }
    }
    if (appType && !games.some((item) => item.appType === appType)) {
        games.unshift(currentGame)
    }
    headerState.games = games

    headerState.isLogin = Boolean(vm.isLogin)
    headerState.nickname = `${vm.accountInfo?.nickname ?? ''}`
    headerState.avatar = `${vm.accountInfo?.avatar_url ?? ''}`
    headerState.noticeCount = Number(vm.countTip?.num ?? 0) || 0
    headerState.noticeDot = Boolean(vm.countTip?.dot)
    headerState.currentPath = location.pathname
}

const watchVm = () => {
    const vm = headerVm
    if (!vm?.$watch) {
        return
    }

    const watch = (getter: () => any, deep = true) => vm.$watch(getter, () => vm.$nextTick(sync), { deep })
    watch(() => vm.title, false)
    watch(() => vm.gameList)
    watch(() => vm.gameIcons)
    watch(() => vm.navList)
    watch(() => vm.forumListMap)
    watch(() => vm.appType)
    watch(() => vm.isLogin, false)
    watch(() => vm.accountInfo)
    watch(() => vm.noticeInfo)
    watch(() => vm.countTip)
    watch(() => vm.$route?.fullPath, false)
}

export const initHeaderBridge = () => {
    if (started) {
        return
    }
    started = true

    if (location.host !== 'www.miyoushe.com') {
        return
    }

    const start = (attempt = 0) => {
        if (headerVm) {
            return
        }

        const header = document.querySelector('.header')
        const vm = (header as any)?.__vue__

        if (vm?._computedWatchers?.gameList && typeof vm.$watch === 'function') {
            headerVm = vm
            vm.$nextTick(sync)
            watchVm()
            if (!headerState.logo) {
                window.setTimeout(sync, 300)
            }
            return
        }

        if (attempt > 100) {
            console.warn('[Better Miyoushe] 没有找到原 header 的 Vue 实例，自定义导航暂不可用')
            return
        }

        window.setTimeout(() => start(attempt + 1), 200)
    }

    start()
}

const isExternalLink = (link: string) => /^(https?:)?\/\//i.test(link)

export const headerLinkClick = (event: MouseEvent) => {
    const anchor = event.currentTarget as HTMLAnchorElement
    const href = anchor.getAttribute('href')
    if (!href?.startsWith('/') || isExternalLink(href) || anchor.target || !headerVm?.$router?.push ||
        event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return
    }
    event.preventDefault()
    headerGo(href)
}

export const headerGo = (link?: string) => {
    const value = normalizeLink(link)
    if (!value) {
        return
    }

    if (isExternalLink(value)) {
        window.open(value, '_blank', 'noopener')
        return
    }

    const router = headerVm?.$router
    if (!router?.push) {
        return
    }

    const result = router.push(value)
    if (result && typeof result.catch === 'function') {
        result.catch(() => {})
    }
}

// 站点给的是 /home/26，必须补上当前/悬停游戏的 appType，直接跳会 404
export const headerOpenForum = (forum: HeaderForum, appType?: string) => {
    const link = normalizeLink(forum?.link)
    if (!link) {
        return
    }

    const type = `${appType ?? ''}`.trim()
    if (link.startsWith('/home/')) {
        if (!type) {
            return
        }
        headerGo(`/${type}${link}`)
        return
    }

    if (link === '/') {
        headerGo(type ? `/${type}/` : '/')
        return
    }

    headerGo(link)
}

export const headerHome = () => {
    document.querySelector<HTMLElement>('.header .header__logo')?.click()
}

export const headerChangeGame = (appType?: string) => {
    const type = `${appType ?? ''}`.trim()
    if (!type || type === 'undefined' || type === 'null') {
        return
    }

    if (typeof headerVm?.changeGame === 'function') {
        headerVm.changeGame(type)
        return
    }

    headerGo(`/${type}/`)
}

export const headerLogin = () => {
    if (typeof headerVm?.$accountUtils?.showLogin === 'function') {
        headerVm.$accountUtils.showLogin()
        return
    }

    window.open('https://user.mihoyo.com/', '_blank', 'noopener')
}

export const headerSearch = async (keyword: string) => {
    const headerForm = Array.from(document.querySelectorAll<HTMLFormElement>('.header form.header__search')).find((candidate) => candidate.offsetParent !== null)
    const pageForm = Array.from(document.querySelectorAll<HTMLFormElement>('form.mhy-search-page__form')).find((candidate) => candidate.offsetParent !== null)
    const pageInput = pageForm?.querySelector<HTMLInputElement>('.mhy-search-page__input')
    const input = headerForm?.querySelector<HTMLInputElement>('input') ?? pageInput
    const form = headerForm ?? pageForm ?? input?.closest<HTMLFormElement>('form')
    if (form && input) {
        const valueSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
        valueSetter?.call(input, keyword)
        input.dispatchEvent(new Event('input', { bubbles: true }))
        input.dispatchEvent(new Event('change', { bubbles: true }))
        await new Promise<void>((resolve) => window.setTimeout(resolve, 30))
        const submitter = form.querySelector<HTMLElement>('button[type="submit"], input[type="submit"], .icon-sousuo, [class*="icon-sousuo"]')
        if (submitter) {
            submitter.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }))
            return
        }
        const pageSubmitter = Array.from(document.querySelectorAll<HTMLButtonElement>('button')).find((candidate) => candidate.offsetParent !== null && candidate.textContent?.trim() === '搜索')
        if (pageSubmitter) {
            pageSubmitter.click()
            return
        }
        form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    }
}
