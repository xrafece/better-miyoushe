import { isMiyousheArticle } from '@/util/pageType'

const panelSelector = '.mhy-reply-box__emoticon'
const setSelector = '.mhy-emoticon__set'
const setIconSelector = '.mhy-emoticon__seticon'
const expandedClass = 'better-miyoushe-emoticon--expanded'
const customListClass = 'better-miyoushe-emoticon__setlist'

type EmoticonPage = {
    icons: string[]
}

type PanelState = {
    pages: EmoticonPage[]
    currentPage: number
    customList: HTMLDivElement
    isCollecting: boolean
}

const waitForRender = () =>
    new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
    })

const isVisible = (element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    return getComputedStyle(element).display !== 'none' && rect.width > 0 && rect.height > 0
}

const readCurrentPage = (panel: HTMLElement): EmoticonPage => ({
    icons: Array.from(
        panel.querySelectorAll<HTMLElement>(`${setSelector} ${setIconSelector}`),
        (icon) => icon.getAttribute('style') ?? '',
    ),
})

const isPagerDisabled = (panel: HTMLElement, selector: string) =>
    panel.querySelector<HTMLElement>(selector)?.classList.contains('mhy-emoticon__pagerbtn--disabled') ?? true

class EmoticonSetExpander {
    private states = new WeakMap<HTMLElement, PanelState>()
    private observer: MutationObserver | null = null

    public init() {
        if (!isMiyousheArticle()) return

        this.scan()
        this.observer = new MutationObserver(() => this.scan())
        this.observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class', 'style'],
        })
    }

    private scan() {
        document.querySelectorAll<HTMLElement>(panelSelector).forEach((panel) => {
            if (!isVisible(panel) || this.states.has(panel)) return
            void this.expand(panel)
        })
    }

    private async expand(panel: HTMLElement) {
        const bottom = panel.querySelector<HTMLElement>('.mhy-emoticon__bottom')
        const nativeList = panel.querySelector<HTMLElement>('.mhy-emoticon__setlist')
        if (!bottom || !nativeList) return

        const customList = document.createElement('div')
        customList.className = customListClass
        bottom.insertBefore(customList, nativeList)

        const state: PanelState = {
            pages: [],
            currentPage: 0,
            customList,
            isCollecting: true,
        }
        this.states.set(panel, state)

        const initialPage = readCurrentPage(panel)
        const initialSelectedIndex = Array.from(panel.querySelectorAll(setSelector)).findIndex((set) =>
            set.classList.contains('mhy-emoticon__set--selected'),
        )
        const seenPages = new Set<string>()

        while (!isPagerDisabled(panel, '.mhy-emoticon__prev')) {
            panel.querySelector<HTMLElement>('.mhy-emoticon__prev')?.click()
            await waitForRender()
        }

        while (true) {
            const page = readCurrentPage(panel)
            const pageKey = page.icons.join('|')
            if (!page.icons.length || seenPages.has(pageKey)) break

            seenPages.add(pageKey)
            state.pages.push(page)

            if (isPagerDisabled(panel, '.mhy-emoticon__next')) break
            panel.querySelector<HTMLElement>('.mhy-emoticon__next')?.click()
            state.currentPage += 1
            await waitForRender()
        }

        const initialPageIndex = state.pages.findIndex((page) => page.icons.join('|') === initialPage.icons.join('|'))
        await this.goToPage(panel, Math.max(initialPageIndex, 0))
        if (initialSelectedIndex >= 0) {
            panel.querySelectorAll<HTMLElement>(setSelector)[initialSelectedIndex]?.click()
        }

        state.currentPage = Math.max(initialPageIndex, 0)
        state.isCollecting = false
        this.render(panel, state)
    }

    private async goToPage(panel: HTMLElement, pageIndex: number) {
        const state = this.states.get(panel)
        if (!state || state.currentPage === pageIndex) return

        const direction = pageIndex > state.currentPage ? '.mhy-emoticon__next' : '.mhy-emoticon__prev'
        while (state.currentPage !== pageIndex) {
            if (isPagerDisabled(panel, direction)) break
            panel.querySelector<HTMLElement>(direction)?.click()
            state.currentPage += pageIndex > state.currentPage ? 1 : -1
            await waitForRender()
        }
    }

    private render(panel: HTMLElement, state: PanelState) {
        state.customList.replaceChildren()

        state.pages.forEach((page, pageIndex) => {
            page.icons.forEach((iconStyle, iconIndex) => {
                const button = document.createElement('button')
                button.type = 'button'
                button.className = 'better-miyoushe-emoticon__set'
                button.setAttribute(
                    'aria-label',
                    'Emoticon set ' + (this.getFlatIndex(state, pageIndex, iconIndex) + 1),
                )
                button.setAttribute('style', iconStyle)
                button.addEventListener('click', () => {
                    void this.select(panel, state, pageIndex, iconIndex)
                })
                state.customList.append(button)
            })
        })

        panel.classList.add(expandedClass)
        this.updateSelected(panel, state)
    }

    private async select(panel: HTMLElement, state: PanelState, pageIndex: number, iconIndex: number) {
        if (state.isCollecting) return

        await this.goToPage(panel, pageIndex)
        panel.querySelectorAll<HTMLElement>(setSelector)[iconIndex]?.click()
        this.updateSelected(panel, state, pageIndex, iconIndex)
    }

    private getFlatIndex(state: PanelState, pageIndex: number, iconIndex: number) {
        return state.pages.slice(0, pageIndex).reduce((total, page) => total + page.icons.length, 0) + iconIndex
    }

    private updateSelected(panel: HTMLElement, state: PanelState, pageIndex = state.currentPage, iconIndex?: number) {
        const nativeSelectedIndex = Array.from(panel.querySelectorAll(setSelector)).findIndex((set) =>
            set.classList.contains('mhy-emoticon__set--selected'),
        )
        const selectedIndex = iconIndex ?? nativeSelectedIndex
        Array.from(state.customList.children).forEach((button, index) => {
            const isSelected = index === this.getFlatIndex(state, pageIndex, selectedIndex)
            button.classList.toggle('better-miyoushe-emoticon__set--selected', isSelected)
        })
    }
}

export const initEmoticonModule = () => {
    const expander = new EmoticonSetExpander()
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => expander.init(), { once: true })
    } else {
        expander.init()
    }
}
