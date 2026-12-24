// ==UserScript==
// @name         Better Miyoushe
// @namespace    http://xrafece.com
// @version      1.5.6
// @author       Xrafece
// @description  Make Miyoushe Great Again 美化米游社页面，让米游社再次伟大！！！
// @icon         https://img-static.mihoyo.com/favicon.ico
// @match        https://act.mihoyo.com/ys/event/calculator/*
// @match        https://act.mihoyo.com/ys/app/interactive-map/*
// @match        https://www.miyoushe.com/*
// @match        https://baike.mihoyo.com/ys/*
// @require      https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js
// @require      https://cdn.jsdelivr.net/npm/pinia@3.0.1/dist/pinia.iife.prod.js
// @grant        GM_addStyle
// @grant        GM_registerMenuCommand
// ==/UserScript==

(e=>{if(typeof GM_addStyle=="function"){GM_addStyle(e);return}const a=document.createElement("style");a.textContent=e,document.head.append(a)})(' /*! tailwindcss v4.0.14 | MIT License | https://tailwindcss.com */@layer theme{:root,:host{--font-sans:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--color-white:#fff;--spacing:.25rem;--radius-md:.375rem;--radius-lg:.5rem;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1);--default-font-family:var(--font-sans);--default-font-feature-settings:var(--font-sans--font-feature-settings);--default-font-variation-settings:var(--font-sans--font-variation-settings);--default-mono-font-family:var(--font-mono);--default-mono-font-feature-settings:var(--font-mono--font-feature-settings);--default-mono-font-variation-settings:var(--font-mono--font-variation-settings)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}body{line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1;color:color-mix(in oklab,currentColor 50%,transparent)}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.pointer-events-none{pointer-events:none}.absolute{position:absolute}.fixed{position:fixed}.top-1\\/2{top:50%}.right-0{right:calc(var(--spacing)*0)}.bottom-0{bottom:calc(var(--spacing)*0)}.container{width:100%}@media (width>=40rem){.container{max-width:40rem}}@media (width>=48rem){.container{max-width:48rem}}@media (width>=64rem){.container{max-width:64rem}}@media (width>=80rem){.container{max-width:80rem}}@media (width>=96rem){.container{max-width:96rem}}.block{display:block}.contents{display:contents}.flex{display:flex}.h-\\[9px\\]{height:9px}.h-\\[18px\\]{height:18px}.h-\\[40px\\]{height:40px}.h-full{height:100%}.w-\\[9px\\]{width:9px}.w-\\[12px\\]{width:12px}.w-\\[40px\\]{width:40px}.w-full{width:100%}.-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x)var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x)var(--tw-rotate-y)var(--tw-rotate-z)var(--tw-skew-x)var(--tw-skew-y)}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.resize{resize:both}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.justify-center{justify-content:center}.rounded-lg{border-radius:var(--radius-lg)}.rounded-l-md{border-top-left-radius:var(--radius-md);border-bottom-left-radius:var(--radius-md)}.border{border-style:var(--tw-border-style);border-width:1px}.border-none{--tw-border-style:none;border-style:none}.bg-\\[\\#00AEEC\\]{background-color:#00aeec}.bg-transparent{background-color:#0000}.p-0{padding:calc(var(--spacing)*0)}.text-white{color:var(--color-white)}.opacity-0{opacity:0}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}@media (hover:hover){.group-hover\\/drag\\:opacity-100:is(:where(.group\\/drag):hover *){opacity:1}.hover\\:bg-\\[\\#00AEEC\\]:hover{background-color:#00aeec}.hover\\:text-white:hover{color:var(--color-white)}}.active\\:cursor-grabbing:active{cursor:grabbing}}.mhy-avatar .mhy-avatar__pendant{max-width:none}.header__game--show,.header__navitem--show{display:none!important}#make-miyoushe-great-again .el-table .cell{padding:0}#make-miyoushe-great-again .star-5{background-color:#e8d8bb}#make-miyoushe-great-again .star-4{background-color:#cbb4de}#make-miyoushe-great-again .star-3{background-color:#b6c0df}.weapon-filter img,.character-filter img{display:inline}.header{background-color:#3d2985}.mhy-qrcode-top-card,.mhy-ad-container{display:none}.mhy-rocket{bottom:110px!important}.fixed_side.mhy-qrcode-bottom-card{display:none}.mhy-home__post-wrp{display:none!important}.mhy-side-section{display:none}.mhy-side-section.game-tool{display:block}.mhy-article-page-author{top:92px!important}.mhy-home .mhy-layout__main{width:1000px}.mhy-home .mhy-layout__sub{position:absolute;left:820px}@media screen and (width>=1200px){.mhy-home .mhy-layout__sub{position:absolute;left:calc(220px + 50%)}}.mhy-home .fixed_side.mhy-layout__sub_fixed-side>div:first-child{height:0!important;display:none!important}.mhy-home .is-fixed{position:static!important}:is(.mhy-forum,.mhy-home) .mhy-article-list__body{flex-wrap:wrap;display:flex}:is(.mhy-forum,.mhy-home) .mhy-article-card{width:50%;overflow:hidden}:is(.mhy-forum,.mhy-home) .mhy-article-card .mhy-article-card__content{white-space:normal;float:botton}:is(.mhy-forum,.mhy-home) .mhy-article-card .mhy-article-card__img{width:440px;height:204px}:is(.mhy-forum,.mhy-home) .mhy-article-card .mhy-article-card__video{width:440px;height:248px;position:relative}:is(.mhy-forum,.mhy-home) .mhy-article-card .mhy-article-card__preview>div:nth-child(2),:is(.mhy-forum,.mhy-home) .mhy-article-card .mhy-article-card__preview>div:nth-child(3){display:none}:is(.mhy-forum,.mhy-home) .mhy-activity-card,:is(.mhy-forum,.mhy-home) .mhy-news-card{width:100%}.mhy-forum .mhy-layout__main{width:880px}.mhy-forum .mhy-article-card .mhy-article-card__img{width:380px;height:170px}.mhy-forum .mhy-article-card .mhy-article-card__video{width:380px;height:214px}.mhy-forum .mhy-layout__sub,.mhy-forum .mhy-layout__sub .fixed_side{width:90px}.mhy-forum .mhy-side-section.game-tool{width:90px;height:570px;margin-top:0;display:block}.mhy-forum .game-tool .game-tool-info .tools_max_height{height:518px}.mhy-forum .game-tool .game-tool-info_max{flex-direction:column;place-content:center flex-start;align-items:center}.mhy-forum .game-tool .game-tool-info_max .game-tool-info_max_info{margin-left:0}.mhy-forum .is-fixed{width:90px!important;top:140px!important}.mhy-forum.mhy-guide-forum .mhy-layout__main{padding-top:70px}.mhy-forum.mhy-guide-forum .mhy-guide-search__form{width:1000px;left:-910px}.mhy-forum.mhy-guide-forum input{background-color:#fff}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-img-article-card{width:280px}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-img-article-card .mhy-img-article-card__img{width:280px;height:280px}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-article-list__body{padding-top:440px}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-side-section.mhy-image-forum__ranking{width:880px;display:block;position:relative;top:-590px;left:-910px}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-side-section.mhy-image-forum__ranking .mhy-side-section__body{padding:0;display:flex}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-side-section.mhy-image-forum__ranking .mhy-side-section__body .mhy-img-ranking-card:nth-child(4){display:none}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-side-section.mhy-image-forum__ranking .mhy-side-section__body .mhy-img-ranking-card{border-top:none;border-left:1px solid #ebebeb;border-right:1px solid #ebebeb;flex-direction:column;flex-shrink:0;width:280px;min-width:280px;margin:0 20px 0 0;padding:0}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-side-section.mhy-image-forum__ranking .mhy-side-section__body .mhy-img-ranking-card .mhy-router-link{width:280px}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-side-section.mhy-image-forum__ranking .mhy-side-section__body .mhy-img-ranking-card .mhy-img-ranking-card__img{width:280px;height:280px}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-side-section.mhy-image-forum__ranking .mhy-side-section__body .mhy-img-ranking-card .mhy-img-ranking-card__rank{bottom:7px;right:9px}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-side-section.mhy-image-forum__ranking .mhy-side-section__body .mhy-img-ranking-card .mhy-img-ranking-card__info{width:280px;height:52px;margin:10px 0;display:flex}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-side-section.mhy-image-forum__ranking .mhy-side-section__body .mhy-img-ranking-card .mhy-img-ranking-card__info .mhy-img-ranking-card__top{text-overflow:ellipsis;white-space:nowrap;width:190px;height:auto;margin-left:10px}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-side-section.mhy-image-forum__ranking .mhy-side-section__body .mhy-img-ranking-card .mhy-img-ranking-card__info .mhy-img-ranking-card__user{margin-top:6px}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-side-section.mhy-image-forum__ranking .mhy-side-section__body .mhy-img-ranking-card .mhy-img-ranking-card__info .mhy-img-ranking-card__title{text-overflow:ellipsis;width:260px;display:block}.mhy-theme-ys .mhy-forum.mhy-image-forum .mhy-side-section.mhy-image-forum__ranking .mhy-side-section__body .mhy-img-ranking-card .mhy-img-ranking-card__info .mhy-img-ranking-card__flex{flex-direction:column-reverse}div:not(.mhy-theme-ys) .mhy-forum.mhy-image-forum .mhy-img-article-card{width:280px}div:not(.mhy-theme-ys) .mhy-forum.mhy-image-forum .mhy-img-article-card .mhy-img-article-card__img{width:280px;height:280px}div:not(.mhy-theme-ys) .mhy-forum.mhy-image-forum .mhy-image-forum__4col .mhy-img-article-card{width:235px}div:not(.mhy-theme-ys) .mhy-forum.mhy-image-forum .mhy-image-forum__4col .mhy-img-article-card .mhy-img-article-card__img{width:235px;height:235px}.mhy-layout.mhy-main-page.mhy-article-page.mhy-video-page .mhy-side-section{display:block!important}.bbs-qr{display:none!important}@media only screen and (width>=900px){.mhy-map .leaflet-control-zoomslider{transform:translate(-.1rem)}}.home__bbs .home__bbs-recommend.home__bbs-recommend--has-more,.home__bbs .home__bbs-recommend.home__bbs-recommend{display:none}.header__logo>img{display:inline!important}@media only screen and (width>=900px){.home__aside .announcement-mask,.home__aside .home__map-btn--pc,.home__aside .home-channel,.home-block,.home__position--id-190 .home-channel__right,.summon .summon-aside{display:none!important}.home__aside .home__bbs .home__back-top{position:fixed;bottom:91px;right:37px;display:none!important}.home__banner{width:100%!important;height:300px!important}.home__map{width:100%!important}.summon{margin-top:260px!important}.summon .summon-content{width:1200px!important}.kingkong-16-item--pc{margin-right:4px;width:186px!important}.position-list{margin-right:0}.collection-bg{width:50%!important;margin:auto!important;padding-right:40px!important}.footer--home,.footer--summon{width:1200px!important}}.mhy-bbs-app-header{display:none}.mhy-reply-box__emoticon{right:0;width:100%!important}.mhy-reply-box__emoticon .mhy-emoticon,.mhy-reply-box__emoticon .mhy-emoticon__list,.mhy-reply-box__emoticon .mhy-emoticon__bottom{width:100%!important}.mhy-reply-box__emoticon .mhy-emoticon__list{scrollbar-width:none;-ms-overflow-style:none}.mhy-reply-box__emoticon .mhy-emoticon__list::-webkit-scrollbar{width:0;height:0}.mhy-reply-box__emoticon .mhy-emoticon__list{box-sizing:border-box;background:#fff;padding:10px 14px 12px!important}.mhy-reply-box__emoticon .mhy-emoticon__item{vertical-align:top;width:64px!important;height:64px!important;margin:4px!important}.mhy-reply-box__emoticon.better-miyoushe-emoticon--expanded .mhy-emoticon__bottom{align-items:center}.mhy-reply-box__emoticon.better-miyoushe-emoticon--expanded .mhy-emoticon__bottom>.mhy-emoticon__setlist,.mhy-reply-box__emoticon.better-miyoushe-emoticon--expanded .mhy-emoticon__pager{display:none!important}.better-miyoushe-emoticon__setlist{flex:none;align-items:center;height:40px;display:flex;overflow:visible}.better-miyoushe-emoticon__set{box-sizing:border-box;cursor:pointer;transform-origin:50%;background-color:#0000;background-position:50%;background-repeat:no-repeat;background-size:30px 30px;border:0;border-radius:0;flex:0 0 56px;width:56px;height:40px;padding:5px 13px;transition:background-color .16s,box-shadow .18s,transform .18s;display:block}.better-miyoushe-emoticon__set:hover{background-color:#f7f7fb}.better-miyoushe-emoticon__set--selected{z-index:1;background-color:#fff;border-radius:6px;position:relative;transform:scale(1.08);box-shadow:inset 0 0 0 2px #6d5bd0,0 2px 8px #3d29852e}.mhy-article-page.mhy-layout.mhy-main-page:not(.mhy-video-page){width:1300px}.mhy-article-page.mhy-layout.mhy-main-page:not(.mhy-video-page) .mhy-layout__main{width:1000px}.mhy-article-page.mhy-layout.mhy-main-page:not(.mhy-video-page) .mhy-layout__main .mhy-article-page__main.mhy-container .ql-image .ql-image-box{width:100%!important;height:auto!important}.mhy-article-page.mhy-layout.mhy-main-page:not(.mhy-video-page) .mhy-layout__main .mhy-article-page__main.mhy-container .ql-image .ql-image-box img{object-fit:cover;display:block;width:auto!important;max-width:100%!important;height:auto!important;margin:0 auto!important}.mhy-article-page.mhy-layout.mhy-main-page:not(.mhy-video-page) .mhy-layout__main .mhy-article-page__main.mhy-container :nth-child(1 of.ql-image) .ql-image-box img{width:100%!important}.mhy-article-page.mhy-layout.mhy-main-page:not(.mhy-video-page) .mhy-layout__main .mhy-article-page__main.mhy-container .mhy-vod{width:100%!important;height:auto!important}.mhy-article-page.mhy-layout.mhy-main-page:not(.mhy-video-page) .mhy-layout__main .mhy-article-page__main.mhy-container .ql-link-card .mhy-link-card.card-mall{width:792px!important}.mhy-article-page.mhy-layout.mhy-main-page:not(.mhy-video-page) .mhy-article-actions{margin-left:-760px}@media (width<=1592px){.mhy-article-page.mhy-layout.mhy-main-page:not(.mhy-video-page) .mhy-article-actions{margin-left:0;left:0}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false;initial-value:rotateX(0)}@property --tw-rotate-y{syntax:"*";inherits:false;initial-value:rotateY(0)}@property --tw-rotate-z{syntax:"*";inherits:false;initial-value:rotateZ(0)}@property --tw-skew-x{syntax:"*";inherits:false;initial-value:skewX(0)}@property --tw-skew-y{syntax:"*";inherits:false;initial-value:skewY(0)}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}.bm-header[data-v-8efa9261],.bm-header[data-v-8efa9261] *{box-sizing:border-box}.bm-header[data-v-8efa9261]{--bm-ink: #1f2233;--bm-muted: #7b7590;--bm-purple: #3d2985;--bm-purple-2: #6b57c9;--bm-soft: #f4f0ff;--bm-line: #ece8f5;position:fixed;inset:0 0 auto 0;height:64px;z-index:1000;background:linear-gradient(180deg,#4a379dfa,#3d2985fa),#3d2985;border-bottom:1px solid rgba(211,198,255,.2);box-shadow:0 4px 18px #24165b1f;color:#fff;font-family:inherit}.bm-header__loading[data-v-8efa9261]{position:absolute;top:0;right:0;bottom:0;left:0;z-index:3;pointer-events:none;background:linear-gradient(90deg,#3d2985,#4b349b,#3d2985);background-size:200% 100%;animation:bm-header-loading-8efa9261 1.2s linear infinite}@keyframes bm-header-loading-8efa9261{0%{background-position:0% 0}to{background-position:200% 0}}.bm-loading-leave-active[data-v-8efa9261]{transition:opacity .35s ease}.bm-loading-leave-to[data-v-8efa9261]{opacity:0}.bm-header[data-v-8efa9261] :where(button){margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.bm-header img[data-v-8efa9261]{display:block}.bm-header__inner[data-v-8efa9261]{width:1268px;max-width:calc(100% - 32px);height:64px;margin:0 auto;display:flex;align-items:center}.bm-brand[data-v-8efa9261]{display:flex;align-items:center;align-self:flex-start;height:64px;flex:0 0 146px}.bm-brand img[data-v-8efa9261]{width:146px;height:64px;object-fit:contain;opacity:1}.bm-brand__fallback[data-v-8efa9261]{color:#fff;font-size:20px;font-weight:800;letter-spacing:1px}.bm-game[data-v-8efa9261]{display:flex;align-items:center;height:62px;flex:0 1 auto;min-width:0;max-width:160px;margin-right:16px;margin-left:2px}.bm-game__name[data-v-8efa9261]{overflow:hidden;text-overflow:ellipsis;font-family:PingFang SC,Microsoft YaHei,system-ui,sans-serif;font-size:18px;font-weight:400;line-height:1.2;white-space:nowrap}.bm-chev[data-v-8efa9261]{display:block;width:10px;height:6px;flex:0 0 10px;background-color:currentColor;clip-path:polygon(0 15%,15% 0,50% 62%,85% 0,100% 15%,50% 100%);transition:transform .18s ease}.bm-nav[data-v-8efa9261]{display:flex;align-items:center;min-width:0;flex:1 1 auto;overflow:hidden}.bm-nav__item[data-v-8efa9261]{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;width:68px;min-width:68px;height:62px;color:#ffffffc7;font-size:14px;line-height:62px;white-space:nowrap}.bm-game__label[data-v-8efa9261],.bm-nav__label[data-v-8efa9261]{position:relative;display:inline-flex;max-width:100%;align-items:center;justify-content:center;gap:7px;isolation:isolate;line-height:1.4;transition:color .18s ease}.bm-nav__label[data-v-8efa9261]{min-height:34px;padding:0 6px}.bm-game__label[data-v-8efa9261]:before,.bm-nav__label[data-v-8efa9261]:before{position:absolute;top:0;right:0;bottom:0;left:0;z-index:-1;border:1px solid rgb(231 221 255 / 24%);border-radius:10px;background:linear-gradient(135deg,#ffffff2e,#d7c8ff24);content:"";opacity:0;scale:.94;box-shadow:0 5px 16px #190b5324;transition:opacity .18s ease,scale .18s ease,box-shadow .18s ease}.bm-game__label[data-v-8efa9261]:before{top:-6px;right:-8px;bottom:-6px;left:-8px}.bm-game:is(:hover,:focus-visible) .bm-game__label[data-v-8efa9261]:before,.bm-nav__item:is(:hover,:focus-visible) .bm-nav__label[data-v-8efa9261]:before,.bm-bell:is(:hover,:focus-visible) .bm-nav__label[data-v-8efa9261]:before{opacity:1;scale:1}.bm-game[data-v-8efa9261]:focus-visible,.bm-nav__item[data-v-8efa9261]:focus-visible,.bm-bell[data-v-8efa9261]:focus-visible,.bm-avatar[data-v-8efa9261]:focus-visible,.bm-login[data-v-8efa9261]:focus-visible{outline:2px solid rgba(231,221,255,.95);outline-offset:-3px}.bm-nav__item:is(:hover,:focus-visible) .bm-nav__label[data-v-8efa9261]{color:#fff}.bm-nav__item.is-active .bm-nav__label[data-v-8efa9261]{color:#fff}.bm-nav__item.is-active .bm-nav__label[data-v-8efa9261]:before{opacity:1;scale:1;background:linear-gradient(135deg,#ffffff38,#d7c8ff29)}.bm-game:is(:hover,:focus-visible) .bm-chev[data-v-8efa9261],.bm-nav__more:is(:hover,:focus-visible) .bm-chev[data-v-8efa9261]{transform:rotate(180deg)}@media (prefers-reduced-motion: reduce){.bm-header[data-v-8efa9261] :is(.bm-chev,.bm-game__label,.bm-nav__label),.bm-game__label[data-v-8efa9261]:before,.bm-nav__label[data-v-8efa9261]:before{transition:none}}.bm-nav__more[data-v-8efa9261]{display:inline-flex;align-items:center;justify-content:center;width:88px;min-width:min(88px,100%);gap:4px}.bm-actions[data-v-8efa9261]{margin-left:auto;display:flex;align-items:center;flex:0 0 auto}.bm-search[data-v-8efa9261]{position:relative;display:flex;align-items:center;gap:4px;width:180px;height:30px;margin-right:15px;padding:0 4px 0 14px;border:1px solid rgba(255,255,255,.18);border-radius:999px;background:#ffffff1a;color:#ffffffb8;box-shadow:inset 0 1px #ffffff14;transition:border-color .15s ease,background-color .15s ease,box-shadow .15s ease}.bm-search[data-v-8efa9261]:focus-within{border-color:#ffffff6b;background:#ffffff2e;box-shadow:0 0 0 3px #ffffff1a}.bm-search svg[data-v-8efa9261]{width:17px;height:17px;flex:0 0 auto}.bm-search__submit[data-v-8efa9261]{position:absolute;top:2px;right:2.5px;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;border:0;border-radius:50%;background:#ffffff29;color:#ffffffdb;cursor:pointer;transition:background-color .15s ease,color .15s ease,transform .15s ease}.bm-search__submit[data-v-8efa9261]:hover,.bm-search__submit[data-v-8efa9261]:focus-visible{background:#ffffff47;color:#fff}.bm-search__submit[data-v-8efa9261]:active{transform:scale(.94)}.bm-search input[data-v-8efa9261]{width:100%;min-width:0;padding-right:30px;border:0;outline:0;background:transparent;color:#fff;font-size:14px}.bm-search input[data-v-8efa9261]::placeholder{color:#ffffff8c}.bm-search input[data-v-8efa9261]::-webkit-search-cancel-button{display:none}.bm-bell[data-v-8efa9261]{display:block;text-align:center;text-decoration:none;position:relative;width:68px;height:62px;color:#fffc;font-size:14px;line-height:62px}.bm-bell[data-v-8efa9261]:is(:hover,:focus-visible){color:#fff}.bm-bell .bm-nav__label[data-v-8efa9261]:before{background:linear-gradient(135deg,#bed3ff36,#cdbbff21)}.bm-notice[data-v-8efa9261]{position:relative}.bm-notice__menu[data-v-8efa9261]{display:none;position:absolute;top:100%;right:0;min-width:132px;padding:6px;gap:2px;border:1px solid #ece8f5;border-radius:12px;background:#fff;box-shadow:0 12px 32px #140e322e}.bm-notice:hover .bm-notice__menu[data-v-8efa9261],.bm-notice:focus-within .bm-notice__menu[data-v-8efa9261]{display:grid}.bm-notice__menu a[data-v-8efa9261]{display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:40px;padding:8px 10px 8px 12px;border-radius:8px;color:#3d2985;text-decoration:none;white-space:nowrap;font-size:14px;transition:background-color .15s ease,color .15s ease}.bm-notice__menu a[data-v-8efa9261]:is(:hover,:focus-visible){background:#f3efff}.bm-notice__menu-label[data-v-8efa9261]{min-width:0;overflow:hidden;text-overflow:ellipsis}.bm-notice__count[data-v-8efa9261]{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:22px;padding:0 7px;flex:0 0 auto;border:1px solid rgb(232 101 138 / 22%);border-radius:999px;background:linear-gradient(135deg,#fff0f5,#ffe4ec);color:#d44770;font-size:12px;font-weight:700;line-height:1;box-shadow:inset 0 1px #ffffffe5}.bm-notice__menu a:is(:hover,:focus-visible) .bm-notice__count[data-v-8efa9261]{border-color:#d447704d;background:linear-gradient(135deg,#ffe6ef,#ffd3df);color:#bd3159}.bm-bell__dot[data-v-8efa9261]{position:absolute;top:16px;right:13px;width:6px;height:6px;border-radius:50%;background:#ff5a7a;box-shadow:0 0 0 2px #3d2985}.bm-avatar[data-v-8efa9261]{width:34px;height:34px;margin:0 21px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#ffffff26;color:#fff;font-size:14px;font-weight:700;box-shadow:0 0 0 1px #ffffff40}.bm-avatar img[data-v-8efa9261]{width:100%;height:100%;object-fit:cover}.bm-login[data-v-8efa9261]{height:34px;padding:0 18px;border-radius:999px;background:#fff;color:#3d2985!important;font-size:14px;font-weight:600;transition:background-color .15s ease}.bm-login[data-v-8efa9261]:hover{background:#ece5ff}.bm-mega[data-v-8efa9261]{position:fixed;top:62px;left:50%;width:1200px;max-width:calc(100vw - 32px);padding:24px 26px 22px;border:1px solid rgba(61,41,133,.08);border-top:0;border-radius:0 0 18px 18px;background:#fff;box-shadow:0 26px 70px #140e322e;transform:translate(-50%);z-index:1001}.bm-mega__games[data-v-8efa9261]{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:10px}.bm-card[data-v-8efa9261]{position:relative;min-width:0;min-height:118px;padding:14px 5px 12px;border:1px solid #efeaf9;border-radius:14px;background:#fbfaff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;transition:background-color .15s ease,border-color .15s ease,transform .15s ease,box-shadow .15s ease}.bm-card.is-active[data-v-8efa9261]{background:#f7f4ff;border-color:#cfc4f5;transform:translateY(-2px)}.bm-card.is-current[data-v-8efa9261]{background:#f3efff;border-color:#8b7bd8;box-shadow:inset 0 0 0 1px #8b7bd8}.bm-card.is-current[data-v-8efa9261]:after{content:"\u5F53\u524D";position:absolute;top:8px;right:8px;padding:3px 5px;border-radius:6px;background:#e7e0ff;color:#6b57c9;font-size:10px;line-height:1}.bm-card__icon[data-v-8efa9261]{width:54px;height:54px;border-radius:13px;object-fit:cover;background:#f4f1fa;flex:0 0 auto}.bm-card__icon--fallback[data-v-8efa9261]{display:flex;align-items:center;justify-content:center;color:var(--bm-purple);font-size:24px;font-weight:700}.bm-card__name[data-v-8efa9261]{max-width:100%;overflow:hidden;color:#2a2438;font-size:14px;line-height:1.2;text-align:center;text-overflow:ellipsis;white-space:nowrap}.bm-mega__forums[data-v-8efa9261]{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:20px;padding-top:18px;border-top:1px solid var(--bm-line)}.bm-mega__label[data-v-8efa9261]{margin-right:6px;color:#9b95a9;font-size:13px;letter-spacing:.5px}.bm-forum[data-v-8efa9261]{height:34px;padding:0 15px;border-radius:999px;background:#f7f5ff;color:#4b3f72;font-size:14px;transition:background-color .15s ease,color .15s ease}.bm-forum[data-v-8efa9261]:hover{background:#ece6ff;color:var(--bm-purple)}.bm-mega__empty[data-v-8efa9261]{color:#9b95a9;font-size:14px}.bm-drop-enter-active[data-v-8efa9261],.bm-drop-leave-active[data-v-8efa9261]{transition:opacity .18s ease,transform .18s ease}.bm-drop-enter-from[data-v-8efa9261],.bm-drop-leave-to[data-v-8efa9261]{opacity:0;transform:translate(-50%) translateY(-6px)}@media (max-width: 1225px){.bm-mega__games[data-v-8efa9261]{grid-template-columns:repeat(5,minmax(0,1fr))}}@media (max-width: 680px){.bm-nav[data-v-8efa9261]{display:none}.bm-header__inner[data-v-8efa9261]{gap:10px}.bm-brand[data-v-8efa9261]{flex-basis:auto}.bm-brand img[data-v-8efa9261]{width:min(30vw,146px)}.bm-game[data-v-8efa9261]{flex-basis:auto;margin-right:0}.bm-bell[data-v-8efa9261]{width:auto;padding:0 6px}.bm-avatar[data-v-8efa9261]{margin:0}.bm-mega[data-v-8efa9261]{padding:18px}.bm-mega__games[data-v-8efa9261]{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (max-width: 560px){.bm-follow[data-v-8efa9261]{display:none}}@media (max-width: 480px){.bm-notice[data-v-8efa9261]{display:none}.bm-search[data-v-8efa9261]{margin-right:0}}@media (max-width: 380px){.bm-avatar[data-v-8efa9261]{display:none}.bm-header .bm-login[data-v-8efa9261]{padding-inline:8px;white-space:nowrap}}.bm-mega[data-v-d5e4a8ae]{position:fixed;top:64px;left:50%;width:1200px;max-width:calc(100vw - 32px);padding:24px 26px 22px;border:1px solid rgba(61,41,133,.08);border-top:1px solid rgba(61,41,133,.08);border-radius:16px;background:#fff;box-shadow:0 26px 70px #140e322e;transform:translate(-50%);z-index:999;box-sizing:border-box}.bm-mega[data-v-d5e4a8ae],.bm-mega[data-v-d5e4a8ae] *{box-sizing:border-box}.bm-mega[data-v-d5e4a8ae] :where(button){margin:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.bm-mega__games-wrap[data-v-d5e4a8ae]{position:relative}.bm-mega__games[data-v-d5e4a8ae]{display:flex;flex-wrap:nowrap;gap:10px;overflow-x:auto;overflow-y:hidden;padding:4px 0 8px;scrollbar-width:none;-ms-overflow-style:none}.bm-mega__games[data-v-d5e4a8ae]::-webkit-scrollbar{display:none}.bm-scroll-hit[data-v-d5e4a8ae]{position:absolute;top:0;bottom:0;z-index:2;width:59px;display:flex;align-items:center;justify-content:center;padding:0;border:0;cursor:pointer}.bm-scroll-hit--left[data-v-d5e4a8ae]{left:0}.bm-scroll-hit--right[data-v-d5e4a8ae]{right:0}.bm-scroll-hit--left[data-v-d5e4a8ae]:before,.bm-scroll-hit--right[data-v-d5e4a8ae]:before{content:"";position:absolute;top:0;bottom:0;width:85px;pointer-events:none}.bm-scroll-hit--left[data-v-d5e4a8ae]:before{left:-26px;background:linear-gradient(90deg,#fff,#ffffffe6 30%,#fff6 68%,#fff0)}.bm-scroll-hit--right[data-v-d5e4a8ae]:before{right:-26px;background:linear-gradient(270deg,#fff,#ffffffe6 30%,#fff6 68%,#fff0)}.bm-scroll-arrow[data-v-d5e4a8ae]{display:flex;align-items:center;justify-content:center;width:28px;height:28px;padding-bottom:2px;border:1px solid #e6e0f5;border-radius:50%;background:#fff;color:#3d2985;font-size:20px;line-height:1;box-shadow:0 4px 12px #3d298524}.bm-scroll-hit:hover .bm-scroll-arrow[data-v-d5e4a8ae]{border-color:#d9d0f5;background:#f3efff}.bm-card[data-v-d5e4a8ae]{position:relative;flex:0 0 118px;width:118px;min-height:118px;padding:14px 5px 12px;border:1px solid #efeaf9;border-radius:14px;background:#fbfaff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;transition:background-color .15s ease,border-color .15s ease,transform .15s ease,box-shadow .15s ease}.bm-card.is-active[data-v-d5e4a8ae]{background:#f7f4ff;border-color:#cfc4f5;transform:translateY(-2px)}.bm-card.is-current[data-v-d5e4a8ae]{background:#f3efff;border-color:#8b7bd8;box-shadow:inset 0 0 0 1px #8b7bd8}.bm-card.is-current[data-v-d5e4a8ae]:after{content:"\u5F53\u524D";position:absolute;top:8px;right:8px;padding:3px 5px;border-radius:6px;background:#e7e0ff;color:#6b57c9;font-size:10px;line-height:1}.bm-card__icon[data-v-d5e4a8ae]{width:54px;height:54px;border-radius:13px;object-fit:cover;background:#f4f1fa;flex:0 0 auto}.bm-card__icon--fallback[data-v-d5e4a8ae]{display:flex;align-items:center;justify-content:center;color:#3d2985;font-size:24px;font-weight:700}.bm-card__name[data-v-d5e4a8ae]{max-width:100%;overflow:hidden;color:#2a2438;font-size:14px;line-height:1.2;text-align:center;text-overflow:ellipsis;white-space:nowrap}.bm-mega__forums[data-v-d5e4a8ae]{display:flex;align-items:center;gap:10px;margin-top:20px;padding-top:18px;border-top:1px solid #ece8f5}.bm-mega__accent[data-v-d5e4a8ae]{flex:0 0 auto;width:3px;height:20px;border-radius:2px;background:#6b57c9}.bm-mega__source[data-v-d5e4a8ae]{display:flex;align-items:center;gap:6px;flex:0 0 auto;padding:4px 9px;border-radius:8px;background:#f3efff;white-space:nowrap}.bm-mega__source-icon[data-v-d5e4a8ae]{width:18px;height:18px;border-radius:6px;object-fit:cover;background:#ece6ff;flex:0 0 auto}.bm-mega__source-icon--fallback[data-v-d5e4a8ae]{display:flex;align-items:center;justify-content:center;color:#3d2985;font-size:11px;font-weight:700}.bm-mega__source-name[data-v-d5e4a8ae]{color:#4b3f72;font-size:13px;font-weight:500}.bm-mega__source-kind[data-v-d5e4a8ae]{color:#9b95a9;font-size:12px}.bm-mega__divider[data-v-d5e4a8ae]{flex:0 0 auto;width:1px;height:18px;background:#e6e0f5}.bm-mega__forum-list[data-v-d5e4a8ae]{display:flex;align-items:center;gap:8px;flex:1;min-width:0;overflow-x:auto;overflow-y:hidden;padding:2px 0;scrollbar-width:none;-ms-overflow-style:none}.bm-mega__forum-list[data-v-d5e4a8ae]::-webkit-scrollbar{display:none}.bm-forum[data-v-d5e4a8ae]{display:inline-flex;align-items:center;text-decoration:none;flex:0 0 auto;height:34px;padding:0 15px;border-radius:999px;background:#f7f5ff;color:#4b3f72;font-size:14px;white-space:nowrap;transition:background-color .15s ease,color .15s ease}.bm-forum[data-v-d5e4a8ae]:hover{background:#ece6ff;color:#3d2985}.bm-mega__empty[data-v-d5e4a8ae]{color:#9b95a9;font-size:14px}.bm-drop-enter-active[data-v-d5e4a8ae],.bm-drop-leave-active[data-v-d5e4a8ae]{transition:opacity .18s ease,transform .18s ease}.bm-drop-enter-from[data-v-d5e4a8ae],.bm-drop-leave-to[data-v-d5e4a8ae]{opacity:0;transform:translate(-50%) translateY(-10px)}@media (max-width: 760px){.bm-mega[data-v-d5e4a8ae]{padding:18px}} ');

(function (vue, pinia) {
  'use strict';

  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  const GAME_ORDER = ["ys", "sr", "zzz", "planet", "hna", "bh3", "bh2", "wd", "dby"];
  const readHeaderLink = (anchor) => ({
    href: anchor.getAttribute("href") ?? "",
    target: anchor.getAttribute("target") ?? void 0
  });
  const headerState = vue.reactive({
    ready: false,
    title: "",
    logo: "",
    appType: "",
    games: [],
    nav: [],
    moreLinks: [],
    followLink: void 0,
    noticeLink: void 0,
    accountLink: void 0,
    noticeLinks: [],
    currentForums: [],
    isLogin: false,
    nickname: "",
    avatar: "",
    noticeCount: 0,
    noticeDot: false,
    currentPath: location.pathname
  });
  const STATIC_LOGOS = {
    ys: "https://upload-bbs.mihoyo.com/game/ys/app_icon.png",
    zzz: "https://upload-bbs.mihoyo.com/game/zzz/app_icon.png",
    bh3: "https://upload-bbs.mihoyo.com/game/bh3/app_icon.png",
    bh2: "https://upload-bbs.mihoyo.com/game/bh2/app_icon.png",
    wd: "https://upload-bbs.mihoyo.com/game/wd/app_icon.png",
    dby: "https://upload-bbs.mihoyo.com/game/dby/app_icon.png"
  };
  let headerVm;
  let started = false;
  const normalizeLink = (link) => {
    const value = `${link ?? ""}`.trim();
    if (!value || value === "undefined" || value === "null" || value === "#" || value === "/undefined") {
      return "";
    }
    if (value.startsWith("//")) {
      return `https:${value}`;
    }
    if (/^https?:/i.test(value)) {
      return value;
    }
    return value.startsWith("/") ? value : `/${value}`;
  };
  const toForums = (list) => {
    if (!Array.isArray(list)) {
      return [];
    }
    return list.map((item) => ({
      id: item == null ? void 0 : item.id,
      name: `${(item == null ? void 0 : item.name) ?? ""}`.trim(),
      link: normalizeLink(item == null ? void 0 : item.link)
    })).filter((item) => item.name && item.link);
  };
  const getAppType = () => {
    var _a, _b;
    return `${(headerVm == null ? void 0 : headerVm.appType) ?? ((_b = (_a = headerVm == null ? void 0 : headerVm.$store) == null ? void 0 : _a.state) == null ? void 0 : _b.appType) ?? ""}`;
  };
  const readNamedLinks = (selector) => Array.from(document.querySelectorAll(selector), (anchor) => {
    var _a;
    return {
      ...readHeaderLink(anchor),
      name: ((_a = anchor.textContent) == null ? void 0 : _a.trim()) ?? ""
    };
  });
  const sync = () => {
    var _a, _b, _c, _d, _e, _f, _g;
    if (!headerVm) {
      return;
    }
    const vm = headerVm;
    const appType = getAppType();
    headerState.ready = true;
    headerState.title = `${vm.title ?? ""}`;
    headerState.logo = ((_a = document.querySelector(".header__logo img")) == null ? void 0 : _a.src) ?? "";
    headerState.appType = appType;
    headerState.nav = readNamedLinks(".header a.header__navitem");
    headerState.moreLinks = readNamedLinks(".header a.header__navmore");
    const follow = document.querySelector(".header a.header__notify");
    const notice = document.querySelector(".header a.header__message");
    const account = document.querySelector(".header a.header__avatar");
    headerState.followLink = follow ? readHeaderLink(follow) : void 0;
    headerState.noticeLink = notice ? readHeaderLink(notice) : void 0;
    headerState.accountLink = account ? readHeaderLink(account) : void 0;
    headerState.noticeLinks = readNamedLinks(".header a.header__notification--message__link");
    const rawForums = appType ? (_b = vm.forumListMap) == null ? void 0 : _b[appType] : void 0;
    headerState.currentForums = rawForums && typeof vm.formatForums === "function" ? toForums(vm.formatForums(rawForums, appType)) : [];
    const currentGame = {
      appType,
      name: `${vm.title ?? ""}` || appType,
      logo: `${((_c = vm.gameIcons) == null ? void 0 : _c[appType]) ?? STATIC_LOGOS[appType] ?? ""}`,
      forums: headerState.currentForums
    };
    const gameMap = /* @__PURE__ */ new Map();
    if (Array.isArray(vm.gameList)) {
      for (const game of vm.gameList) {
        const item = {
          appType: `${(game == null ? void 0 : game.appType) ?? ""}`,
          name: `${(game == null ? void 0 : game.name) ?? ""}`,
          logo: `${(game == null ? void 0 : game.logo) ?? ""}`,
          forums: toForums(game == null ? void 0 : game.forums)
        };
        if (item.appType && item.name) {
          gameMap.set(item.appType, item);
        }
      }
    }
    const games = [];
    for (const type of GAME_ORDER) {
      if (type === appType) {
        games.push(currentGame);
        continue;
      }
      const game = gameMap.get(type);
      if (game) {
        games.push(game);
      }
    }
    for (const game of gameMap.values()) {
      if (game.appType !== appType && !games.some((item) => item.appType === game.appType)) {
        games.push(game);
      }
    }
    if (appType && !games.some((item) => item.appType === appType)) {
      games.unshift(currentGame);
    }
    headerState.games = games;
    headerState.isLogin = Boolean(vm.isLogin);
    headerState.nickname = `${((_d = vm.accountInfo) == null ? void 0 : _d.nickname) ?? ""}`;
    headerState.avatar = `${((_e = vm.accountInfo) == null ? void 0 : _e.avatar_url) ?? ""}`;
    headerState.noticeCount = Number(((_f = vm.countTip) == null ? void 0 : _f.num) ?? 0) || 0;
    headerState.noticeDot = Boolean((_g = vm.countTip) == null ? void 0 : _g.dot);
    headerState.currentPath = location.pathname;
  };
  const watchVm = () => {
    const vm = headerVm;
    if (!(vm == null ? void 0 : vm.$watch)) {
      return;
    }
    const watch2 = (getter, deep = true) => vm.$watch(getter, () => vm.$nextTick(sync), { deep });
    watch2(() => vm.title, false);
    watch2(() => vm.gameList);
    watch2(() => vm.gameIcons);
    watch2(() => vm.navList);
    watch2(() => vm.forumListMap);
    watch2(() => vm.appType);
    watch2(() => vm.isLogin, false);
    watch2(() => vm.accountInfo);
    watch2(() => vm.noticeInfo);
    watch2(() => vm.countTip);
    watch2(() => {
      var _a;
      return (_a = vm.$route) == null ? void 0 : _a.fullPath;
    }, false);
  };
  const initHeaderBridge = () => {
    if (started) {
      return;
    }
    started = true;
    if (location.host !== "www.miyoushe.com") {
      return;
    }
    const start = (attempt = 0) => {
      var _a;
      if (headerVm) {
        return;
      }
      const header = document.querySelector(".header");
      const vm = header == null ? void 0 : header.__vue__;
      if (((_a = vm == null ? void 0 : vm._computedWatchers) == null ? void 0 : _a.gameList) && typeof vm.$watch === "function") {
        headerVm = vm;
        vm.$nextTick(sync);
        watchVm();
        if (!headerState.logo) {
          window.setTimeout(sync, 300);
        }
        return;
      }
      if (attempt > 100) {
        console.warn("[Better Miyoushe] 没有找到原 header 的 Vue 实例，自定义导航暂不可用");
        return;
      }
      window.setTimeout(() => start(attempt + 1), 200);
    };
    start();
  };
  const isExternalLink = (link) => /^(https?:)?\/\//i.test(link);
  const headerLinkClick = (event) => {
    var _a;
    const anchor = event.currentTarget;
    const href = anchor.getAttribute("href");
    if (!(href == null ? void 0 : href.startsWith("/")) || isExternalLink(href) || anchor.target || !((_a = headerVm == null ? void 0 : headerVm.$router) == null ? void 0 : _a.push) || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    headerGo(href);
  };
  const headerGo = (link) => {
    const value = normalizeLink(link);
    if (!value) {
      return;
    }
    if (isExternalLink(value)) {
      window.open(value, "_blank", "noopener");
      return;
    }
    const router = headerVm == null ? void 0 : headerVm.$router;
    if (!(router == null ? void 0 : router.push)) {
      return;
    }
    const result = router.push(value);
    if (result && typeof result.catch === "function") {
      result.catch(() => {
      });
    }
  };
  const headerOpenForum = (forum, appType) => {
    const link = normalizeLink(forum == null ? void 0 : forum.link);
    if (!link) {
      return;
    }
    const type = `${appType ?? ""}`.trim();
    if (link.startsWith("/home/")) {
      if (!type) {
        return;
      }
      headerGo(`/${type}${link}`);
      return;
    }
    if (link === "/") {
      headerGo(type ? `/${type}/` : "/");
      return;
    }
    headerGo(link);
  };
  const headerHome = () => {
    var _a;
    (_a = document.querySelector(".header .header__logo")) == null ? void 0 : _a.click();
  };
  const headerChangeGame = (appType) => {
    const type = `${appType ?? ""}`.trim();
    if (!type || type === "undefined" || type === "null") {
      return;
    }
    if (typeof (headerVm == null ? void 0 : headerVm.changeGame) === "function") {
      headerVm.changeGame(type);
      return;
    }
    headerGo(`/${type}/`);
  };
  const headerLogin = () => {
    var _a;
    if (typeof ((_a = headerVm == null ? void 0 : headerVm.$accountUtils) == null ? void 0 : _a.showLogin) === "function") {
      headerVm.$accountUtils.showLogin();
      return;
    }
    window.open("https://user.mihoyo.com/", "_blank", "noopener");
  };
  const headerSearch = async (keyword) => {
    var _a;
    const headerForm = Array.from(document.querySelectorAll(".header form.header__search")).find((candidate) => candidate.offsetParent !== null);
    const pageForm = Array.from(document.querySelectorAll("form.mhy-search-page__form")).find((candidate) => candidate.offsetParent !== null);
    const pageInput = pageForm == null ? void 0 : pageForm.querySelector(".mhy-search-page__input");
    const input = (headerForm == null ? void 0 : headerForm.querySelector("input")) ?? pageInput;
    const form = headerForm ?? pageForm ?? (input == null ? void 0 : input.closest("form"));
    if (form && input) {
      const valueSetter = (_a = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")) == null ? void 0 : _a.set;
      valueSetter == null ? void 0 : valueSetter.call(input, keyword);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      await new Promise((resolve) => window.setTimeout(resolve, 30));
      const submitter = form.querySelector('button[type="submit"], input[type="submit"], .icon-sousuo, [class*="icon-sousuo"]');
      if (submitter) {
        submitter.click();
        return;
      }
      const pageSubmitter = Array.from(document.querySelectorAll("button")).find((candidate) => {
        var _a2;
        return candidate.offsetParent !== null && ((_a2 = candidate.textContent) == null ? void 0 : _a2.trim()) === "搜索";
      });
      if (pageSubmitter) {
        pageSubmitter.click();
        return;
      }
      form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    }
  };
  const _hoisted_1$2 = {
    key: 0,
    class: "bm-header"
  };
  const _hoisted_2$1 = {
    key: 0,
    class: "bm-header__loading",
    "aria-hidden": "true"
  };
  const _hoisted_3$1 = { class: "bm-header__inner" };
  const _hoisted_4$1 = ["src"];
  const _hoisted_5$1 = {
    key: 1,
    class: "bm-brand__fallback"
  };
  const _hoisted_6$1 = {
    class: "bm-game",
    type: "button",
    "aria-label": "切换游戏"
  };
  const _hoisted_7$1 = { class: "bm-game__label" };
  const _hoisted_8$1 = { class: "bm-game__name" };
  const _hoisted_9$1 = ["aria-current", "href", "target"];
  const _hoisted_10$1 = { class: "bm-nav__label" };
  const _hoisted_11$1 = ["aria-current", "aria-label"];
  const _hoisted_12$1 = { class: "bm-nav__label" };
  const _hoisted_13$1 = { class: "bm-actions" };
  const _hoisted_14$1 = {
    key: 1,
    class: "bm-notice"
  };
  const _hoisted_15$1 = {
    key: 0,
    class: "bm-bell__dot"
  };
  const _hoisted_16$1 = {
    key: 0,
    class: "bm-notice__menu"
  };
  const _hoisted_17 = ["href", "target"];
  const _hoisted_18 = { class: "bm-notice__menu-label" };
  const _hoisted_19 = {
    key: 0,
    class: "bm-notice__count"
  };
  const _hoisted_20 = ["src"];
  const _hoisted_21 = { key: 1 };
  const _sfc_main$3 = /* @__PURE__ */ vue.defineComponent({
    __name: "Header",
    setup(__props) {
      const enabled = location.host === "www.miyoushe.com";
      const keyword = vue.ref("");
      const initialLoading = vue.ref(true);
      const gameTitle = vue.computed(() => headerState.title.replace(/^米游社\s*[·・‧•]\s*/, "").trim());
      const navElement = vue.ref();
      const navWidth = vue.ref(0);
      let navObserver;
      const visibleCount = vue.computed(() => Math.max(0, Math.floor((navWidth.value - 88) / 68)));
      const visibleNav = vue.computed(() => headerState.nav.slice(0, visibleCount.value));
      const hasMore = vue.computed(() => headerState.nav.length > visibleCount.value || headerState.moreLinks.length > 0);
      const activeMore = vue.computed(() => [...headerState.nav.slice(visibleCount.value), ...headerState.moreLinks].find((item) => isActive(item.href)));
      const isActive = (href) => {
        try {
          const url = new URL(href, location.origin);
          return url.origin === location.origin && headerState.currentPath.replace(/\/$/, "") === url.pathname.replace(/\/$/, "");
        } catch {
          return false;
        }
      };
      const home = () => {
        headerHome();
      };
      const search = async () => {
        const value = keyword.value.trim();
        if (!value) return;
        await headerSearch(value);
        keyword.value = "";
      };
      const login = () => {
        headerLogin();
      };
      const splitNoticeName = (name) => {
        const match = name.trim().match(/^(.*?)(?:\s+)(\d+\+?)$/);
        return match ? { label: match[1], count: match[2] } : { label: name, count: "" };
      };
      vue.watch(
        () => headerState.ready,
        (ready) => {
          if (ready) {
            initialLoading.value = false;
          }
        },
        { immediate: true }
      );
      vue.onMounted(() => {
        initHeaderBridge();
        if (navElement.value) {
          navObserver = new ResizeObserver(([entry]) => {
            navWidth.value = entry.contentRect.width;
          });
          navObserver.observe(navElement.value);
        }
        window.setTimeout(() => {
          initialLoading.value = false;
        }, 1500);
      });
      vue.onBeforeUnmount(() => navObserver == null ? void 0 : navObserver.disconnect());
      return (_ctx, _cache) => {
        var _a, _b;
        return enabled ? (vue.openBlock(), vue.createElementBlock("header", _hoisted_1$2, [
          vue.createVNode(vue.Transition, { name: "bm-loading" }, {
            default: vue.withCtx(() => [
              initialLoading.value ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_2$1)) : vue.createCommentVNode("", true)
            ]),
            _: 1
          }),
          vue.createElementVNode("div", _hoisted_3$1, [
            vue.createElementVNode("button", {
              class: "bm-brand",
              type: "button",
              onClick: home
            }, [
              vue.unref(headerState).logo ? (vue.openBlock(), vue.createElementBlock("img", {
                key: 0,
                src: vue.unref(headerState).logo,
                alt: "米游社"
              }, null, 8, _hoisted_4$1)) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_5$1, "米游社"))
            ]),
            vue.createElementVNode("button", _hoisted_6$1, [
              vue.createElementVNode("span", _hoisted_7$1, [
                vue.createElementVNode("span", _hoisted_8$1, vue.toDisplayString(gameTitle.value), 1),
                _cache[4] || (_cache[4] = vue.createElementVNode("span", {
                  class: "bm-chev",
                  "aria-hidden": "true"
                }, null, -1))
              ])
            ]),
            vue.createElementVNode("nav", {
              ref_key: "navElement",
              ref: navElement,
              class: "bm-nav",
              "aria-label": "导航"
            }, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(visibleNav.value, (item) => {
                return vue.openBlock(), vue.createElementBlock("a", {
                  key: item.href,
                  class: vue.normalizeClass(["bm-nav__item", { "is-active": isActive(item.href) }]),
                  "aria-current": isActive(item.href) ? "page" : void 0,
                  href: item.href,
                  target: item.target,
                  rel: "noopener",
                  onClick: _cache[0] || (_cache[0] = //@ts-ignore
                  (...args) => vue.unref(headerLinkClick) && vue.unref(headerLinkClick)(...args))
                }, [
                  vue.createElementVNode("span", _hoisted_10$1, vue.toDisplayString(item.name), 1)
                ], 10, _hoisted_9$1);
              }), 128)),
              hasMore.value ? (vue.openBlock(), vue.createElementBlock("button", {
                key: 0,
                class: vue.normalizeClass(["bm-nav__item bm-nav__more", { "is-active": activeMore.value }]),
                "aria-current": activeMore.value ? "page" : void 0,
                "aria-label": activeMore.value ? `更多，当前版块：${activeMore.value.name}` : "更多",
                type: "button"
              }, [
                vue.createElementVNode("span", _hoisted_12$1, [
                  vue.createTextVNode(vue.toDisplayString(((_a = activeMore.value) == null ? void 0 : _a.name) || "更多") + " ", 1),
                  _cache[5] || (_cache[5] = vue.createElementVNode("span", {
                    class: "bm-chev",
                    "aria-hidden": "true"
                  }, null, -1))
                ])
              ], 10, _hoisted_11$1)) : vue.createCommentVNode("", true)
            ], 512),
            vue.createElementVNode("div", _hoisted_13$1, [
              vue.createElementVNode("form", {
                class: "bm-search",
                onSubmit: vue.withModifiers(search, ["prevent"])
              }, [
                vue.withDirectives(vue.createElementVNode("input", {
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => keyword.value = $event),
                  type: "search",
                  placeholder: "搜索"
                }, null, 512), [
                  [vue.vModelText, keyword.value]
                ]),
                _cache[6] || (_cache[6] = vue.createElementVNode("button", {
                  class: "bm-search__submit",
                  type: "submit",
                  "aria-label": "搜索"
                }, [
                  vue.createElementVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2",
                    "stroke-linecap": "round"
                  }, [
                    vue.createElementVNode("circle", {
                      cx: "11",
                      cy: "11",
                      r: "7"
                    }),
                    vue.createElementVNode("path", { d: "m20 20-3.5-3.5" })
                  ])
                ], -1))
              ], 32),
              vue.unref(headerState).followLink ? (vue.openBlock(), vue.createElementBlock("a", vue.mergeProps({
                key: 0,
                class: "bm-bell bm-follow"
              }, vue.unref(headerState).followLink, {
                onClick: _cache[2] || (_cache[2] = //@ts-ignore
                (...args) => vue.unref(headerLinkClick) && vue.unref(headerLinkClick)(...args))
              }), _cache[7] || (_cache[7] = [
                vue.createElementVNode("span", { class: "bm-nav__label" }, "关注", -1)
              ]), 16)) : vue.createCommentVNode("", true),
              vue.unref(headerState).noticeLink ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_14$1, [
                vue.createElementVNode("a", vue.mergeProps({ class: "bm-bell" }, vue.unref(headerState).noticeLink, { rel: "noopener" }), [
                  _cache[8] || (_cache[8] = vue.createElementVNode("span", { class: "bm-nav__label" }, "通知", -1)),
                  vue.unref(headerState).noticeDot || vue.unref(headerState).noticeCount ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_15$1)) : vue.createCommentVNode("", true)
                ], 16),
                vue.unref(headerState).noticeLinks.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_16$1, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(vue.unref(headerState).noticeLinks, (link) => {
                    return vue.openBlock(), vue.createElementBlock("a", {
                      key: link.href,
                      href: link.href,
                      target: link.target,
                      rel: "noopener",
                      onClick: _cache[3] || (_cache[3] = //@ts-ignore
                      (...args) => vue.unref(headerLinkClick) && vue.unref(headerLinkClick)(...args))
                    }, [
                      vue.createElementVNode("span", _hoisted_18, vue.toDisplayString(splitNoticeName(link.name).label), 1),
                      splitNoticeName(link.name).count ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_19, vue.toDisplayString(splitNoticeName(link.name).count), 1)) : vue.createCommentVNode("", true)
                    ], 8, _hoisted_17);
                  }), 128))
                ])) : vue.createCommentVNode("", true)
              ])) : vue.createCommentVNode("", true),
              !vue.unref(headerState).isLogin ? (vue.openBlock(), vue.createElementBlock("button", {
                key: 2,
                class: "bm-login",
                type: "button",
                onClick: login
              }, "登录")) : vue.unref(headerState).accountLink ? (vue.openBlock(), vue.createElementBlock("a", vue.mergeProps({
                key: 3,
                class: "bm-avatar"
              }, vue.unref(headerState).accountLink, {
                rel: "noopener",
                "aria-label": "个人主页"
              }), [
                vue.unref(headerState).avatar ? (vue.openBlock(), vue.createElementBlock("img", {
                  key: 0,
                  src: vue.unref(headerState).avatar,
                  alt: ""
                }, null, 8, _hoisted_20)) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_21, vue.toDisplayString(((_b = vue.unref(headerState).nickname) == null ? void 0 : _b.slice(0, 1)) || "我"), 1))
              ], 16)) : vue.createCommentVNode("", true)
            ])
          ])
        ])) : vue.createCommentVNode("", true);
      };
    }
  });
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const Header = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-8efa9261"]]);
  const _hoisted_1$1 = { class: "bm-mega__games-wrap" };
  const _hoisted_2 = ["onMouseenter", "onClick"];
  const _hoisted_3 = ["src"];
  const _hoisted_4 = {
    key: 1,
    class: "bm-card__icon bm-card__icon--fallback"
  };
  const _hoisted_5 = { class: "bm-card__name" };
  const _hoisted_6 = { class: "bm-mega__forums" };
  const _hoisted_7 = { class: "bm-mega__source" };
  const _hoisted_8 = ["src"];
  const _hoisted_9 = {
    key: 1,
    class: "bm-mega__source-icon bm-mega__source-icon--fallback"
  };
  const _hoisted_10 = { class: "bm-mega__source-name" };
  const _hoisted_11 = { class: "bm-mega__source-kind" };
  const _hoisted_12 = {
    key: 0,
    class: "bm-mega__forum-list"
  };
  const _hoisted_13 = ["href", "target"];
  const _hoisted_14 = {
    key: 1,
    class: "bm-mega__forum-list"
  };
  const _hoisted_15 = ["onClick"];
  const _hoisted_16 = {
    key: 2,
    class: "bm-mega__empty"
  };
  const _sfc_main$2 = /* @__PURE__ */ vue.defineComponent({
    __name: "MegaMenu",
    setup(__props) {
      const enabled = location.host === "www.miyoushe.com";
      const menuOpen = vue.ref(false);
      const activeGame = vue.ref(null);
      const openSource = vue.ref("game");
      const lockCardHover = vue.ref(false);
      const gamesRow = vue.ref(null);
      const canScrollLeft = vue.ref(false);
      const canScrollRight = vue.ref(false);
      let closeTimer;
      const forums = vue.computed(() => activeGame.value ? activeGame.value.forums : headerState.currentForums);
      const secondaryLinks = vue.computed(() => {
        const homepage = `/${headerState.appType}`;
        return [...headerState.nav, ...headerState.moreLinks].filter(
          (link) => link.href.replace(/\/$/, "") !== homepage
        );
      });
      const currentGame = vue.computed(
        () => headerState.games.find((game) => game.appType === headerState.appType) ?? null
      );
      const sourceGame = vue.computed(() => activeGame.value ?? currentGame.value);
      const sourceKind = vue.computed(() => openSource.value === "more" ? "更多版块" : "版块");
      const clearClose = () => {
        if (closeTimer) {
          window.clearTimeout(closeTimer);
          closeTimer = void 0;
        }
      };
      const openMenu = (source) => {
        clearClose();
        openSource.value = source;
        lockCardHover.value = source !== "game";
        menuOpen.value = true;
        activeGame.value = null;
      };
      const scheduleClose = () => {
        clearClose();
        closeTimer = window.setTimeout(() => {
          menuOpen.value = false;
          activeGame.value = null;
        }, 120);
      };
      const cancelClose = () => {
        clearClose();
      };
      const switchGame = (game) => {
        menuOpen.value = false;
        activeGame.value = null;
        if (game.appType === headerState.appType) {
          return;
        }
        headerChangeGame(game.appType);
      };
      const onGameEnter = (game) => {
        if (lockCardHover.value) {
          return;
        }
        activeGame.value = game;
      };
      const selectForum = (forum) => {
        var _a;
        headerOpenForum(forum, ((_a = activeGame.value) == null ? void 0 : _a.appType) || headerState.appType);
        menuOpen.value = false;
        activeGame.value = null;
      };
      const selectMoreLink = (event) => {
        headerLinkClick(event);
        menuOpen.value = false;
      };
      const updateScroll = () => {
        const el = gamesRow.value;
        if (!el) {
          canScrollLeft.value = false;
          canScrollRight.value = false;
          return;
        }
        const max = el.scrollWidth - el.clientWidth;
        canScrollLeft.value = el.scrollLeft > 1;
        canScrollRight.value = el.scrollLeft < max - 1;
      };
      const scrollGames = (direction) => {
        const el = gamesRow.value;
        if (!el) {
          return;
        }
        el.scrollTo({
          left: direction === "left" ? 0 : el.scrollWidth,
          behavior: "smooth"
        });
      };
      vue.watch(menuOpen, (open) => {
        if (open) {
          vue.nextTick(updateScroll);
        }
      });
      vue.watch(
        () => headerState.games,
        () => vue.nextTick(updateScroll)
      );
      const onMouseOver = (event) => {
        const target = event.target;
        if (target == null ? void 0 : target.closest(".bm-nav__more, .header__navitemmore")) {
          openMenu("more");
          return;
        }
        if (target == null ? void 0 : target.closest(".bm-game, .header__logo__container")) {
          openMenu("game");
        }
      };
      const onMouseOut = (event) => {
        const target = event.target;
        const trigger = target == null ? void 0 : target.closest(".bm-game, .bm-nav__more, .header__logo__container, .header__navitemmore");
        if (!trigger) {
          return;
        }
        const related = event.relatedTarget;
        if ((related == null ? void 0 : related.closest(".bm-mega")) || related && trigger.contains(related)) {
          return;
        }
        scheduleClose();
      };
      const onClick = (event) => {
        const target = event.target;
        if (target == null ? void 0 : target.closest(".bm-nav__more, .header__navitemmore")) {
          event.preventDefault();
          event.stopPropagation();
          openMenu("more");
          return;
        }
        if (target == null ? void 0 : target.closest(".bm-game, .header__title")) {
          event.preventDefault();
          event.stopPropagation();
          openMenu("game");
          return;
        }
        if (menuOpen.value && !(target == null ? void 0 : target.closest(".bm-mega"))) {
          menuOpen.value = false;
          activeGame.value = null;
        }
      };
      vue.onMounted(() => {
        if (!enabled) {
          return;
        }
        initHeaderBridge();
        document.addEventListener("mouseover", onMouseOver, true);
        document.addEventListener("mouseout", onMouseOut, true);
        document.addEventListener("click", onClick, true);
        window.addEventListener("resize", updateScroll);
        vue.nextTick(updateScroll);
      });
      vue.onBeforeUnmount(() => {
        clearClose();
        document.removeEventListener("mouseover", onMouseOver, true);
        document.removeEventListener("mouseout", onMouseOut, true);
        document.removeEventListener("click", onClick, true);
        window.removeEventListener("resize", updateScroll);
      });
      return (_ctx, _cache) => {
        return vue.openBlock(), vue.createBlock(vue.Transition, { name: "bm-drop" }, {
          default: vue.withCtx(() => {
            var _a, _b, _c, _d;
            return [
              enabled ? vue.withDirectives((vue.openBlock(), vue.createElementBlock("div", {
                key: 0,
                class: "bm-mega",
                onMouseenter: cancelClose,
                onMouseleave: scheduleClose
              }, [
                vue.createElementVNode("div", _hoisted_1$1, [
                  vue.createElementVNode("div", {
                    ref_key: "gamesRow",
                    ref: gamesRow,
                    class: "bm-mega__games",
                    onScroll: updateScroll
                  }, [
                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(vue.unref(headerState).games, (game) => {
                      var _a2;
                      return vue.openBlock(), vue.createElementBlock("button", {
                        key: game.appType,
                        class: vue.normalizeClass(["bm-card", {
                          "is-current": game.appType === vue.unref(headerState).appType,
                          "is-active": ((_a2 = activeGame.value) == null ? void 0 : _a2.appType) === game.appType
                        }]),
                        type: "button",
                        onMouseenter: ($event) => onGameEnter(game),
                        onClick: ($event) => switchGame(game)
                      }, [
                        game.logo ? (vue.openBlock(), vue.createElementBlock("img", {
                          key: 0,
                          src: game.logo,
                          alt: "",
                          class: "bm-card__icon"
                        }, null, 8, _hoisted_3)) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_4, vue.toDisplayString(game.name.slice(0, 1)), 1)),
                        vue.createElementVNode("span", _hoisted_5, vue.toDisplayString(game.name), 1)
                      ], 42, _hoisted_2);
                    }), 128))
                  ], 544),
                  canScrollLeft.value ? (vue.openBlock(), vue.createElementBlock("button", {
                    key: 0,
                    class: "bm-scroll-hit bm-scroll-hit--left",
                    type: "button",
                    "aria-label": "向左滚动",
                    onClick: _cache[0] || (_cache[0] = ($event) => scrollGames("left"))
                  }, _cache[2] || (_cache[2] = [
                    vue.createElementVNode("span", { class: "bm-scroll-arrow" }, "‹", -1)
                  ]))) : vue.createCommentVNode("", true),
                  canScrollRight.value ? (vue.openBlock(), vue.createElementBlock("button", {
                    key: 1,
                    class: "bm-scroll-hit bm-scroll-hit--right",
                    type: "button",
                    "aria-label": "向右滚动",
                    onClick: _cache[1] || (_cache[1] = ($event) => scrollGames("right"))
                  }, _cache[3] || (_cache[3] = [
                    vue.createElementVNode("span", { class: "bm-scroll-arrow" }, "›", -1)
                  ]))) : vue.createCommentVNode("", true)
                ]),
                vue.createElementVNode("div", _hoisted_6, [
                  _cache[4] || (_cache[4] = vue.createElementVNode("span", { class: "bm-mega__accent" }, null, -1)),
                  vue.createElementVNode("span", _hoisted_7, [
                    ((_a = sourceGame.value) == null ? void 0 : _a.logo) ? (vue.openBlock(), vue.createElementBlock("img", {
                      key: 0,
                      src: sourceGame.value.logo,
                      alt: "",
                      class: "bm-mega__source-icon"
                    }, null, 8, _hoisted_8)) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_9, vue.toDisplayString(((_c = (_b = sourceGame.value) == null ? void 0 : _b.name) == null ? void 0 : _c.slice(0, 1)) || "·"), 1)),
                    vue.createElementVNode("span", _hoisted_10, vue.toDisplayString(((_d = sourceGame.value) == null ? void 0 : _d.name) || "当前游戏"), 1),
                    vue.createElementVNode("span", _hoisted_11, "· " + vue.toDisplayString(sourceKind.value), 1)
                  ]),
                  _cache[5] || (_cache[5] = vue.createElementVNode("span", { class: "bm-mega__divider" }, null, -1)),
                  openSource.value === "more" && secondaryLinks.value.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_12, [
                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(secondaryLinks.value, (link) => {
                      return vue.openBlock(), vue.createElementBlock("a", {
                        key: link.href,
                        class: "bm-forum",
                        href: link.href,
                        target: link.target,
                        rel: "noopener",
                        onClick: selectMoreLink
                      }, vue.toDisplayString(link.name), 9, _hoisted_13);
                    }), 128))
                  ])) : forums.value.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_14, [
                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(forums.value, (forum) => {
                      return vue.openBlock(), vue.createElementBlock("button", {
                        key: forum.id ?? forum.link ?? forum.name,
                        class: "bm-forum",
                        type: "button",
                        onClick: ($event) => selectForum(forum)
                      }, vue.toDisplayString(forum.name), 9, _hoisted_15);
                    }), 128))
                  ])) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_16, "暂无版块"))
                ])
              ], 544)), [
                [vue.vShow, menuOpen.value]
              ]) : vue.createCommentVNode("", true)
            ];
          }),
          _: 1
        });
      };
    }
  });
  const MegaMenu = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-d5e4a8ae"]]);
  function tryOnScopeDispose(fn) {
    if (vue.getCurrentScope()) {
      vue.onScopeDispose(fn);
      return true;
    }
    return false;
  }
  const localProvidedStateMap = /* @__PURE__ */ new WeakMap();
  const injectLocal = (...args) => {
    var _a;
    const key = args[0];
    const instance = (_a = vue.getCurrentInstance()) == null ? void 0 : _a.proxy;
    if (instance == null && !vue.hasInjectionContext())
      throw new Error("injectLocal must be called in setup");
    if (instance && localProvidedStateMap.has(instance) && key in localProvidedStateMap.get(instance))
      return localProvidedStateMap.get(instance)[key];
    return vue.inject(...args);
  };
  const isClient = typeof window !== "undefined" && typeof document !== "undefined";
  typeof WorkerGlobalScope !== "undefined" && globalThis instanceof WorkerGlobalScope;
  const toString = Object.prototype.toString;
  const isObject = (val) => toString.call(val) === "[object Object]";
  const noop = () => {
  };
  function toRef(...args) {
    if (args.length !== 1)
      return vue.toRef(...args);
    const r = args[0];
    return typeof r === "function" ? vue.readonly(vue.customRef(() => ({ get: r, set: noop }))) : vue.ref(r);
  }
  function createFilterWrapper(filter, fn) {
    function wrapper(...args) {
      return new Promise((resolve, reject) => {
        Promise.resolve(filter(() => fn.apply(this, args), { fn, thisArg: this, args })).then(resolve).catch(reject);
      });
    }
    return wrapper;
  }
  const bypassFilter = (invoke) => {
    return invoke();
  };
  function pausableFilter(extendFilter = bypassFilter, options = {}) {
    const {
      initialState = "active"
    } = options;
    const isActive = toRef(initialState === "active");
    function pause() {
      isActive.value = false;
    }
    function resume() {
      isActive.value = true;
    }
    const eventFilter = (...args) => {
      if (isActive.value)
        extendFilter(...args);
    };
    return { isActive: vue.readonly(isActive), pause, resume, eventFilter };
  }
  function pxValue(px) {
    return px.endsWith("rem") ? Number.parseFloat(px) * 16 : Number.parseFloat(px);
  }
  function toArray(value) {
    return Array.isArray(value) ? value : [value];
  }
  function getLifeCycleTarget(target) {
    return vue.getCurrentInstance();
  }
  function watchWithFilter(source, cb, options = {}) {
    const {
      eventFilter = bypassFilter,
      ...watchOptions
    } = options;
    return vue.watch(
      source,
      createFilterWrapper(
        eventFilter,
        cb
      ),
      watchOptions
    );
  }
  function watchPausable(source, cb, options = {}) {
    const {
      eventFilter: filter,
      initialState = "active",
      ...watchOptions
    } = options;
    const { eventFilter, pause, resume, isActive } = pausableFilter(filter, { initialState });
    const stop = watchWithFilter(
      source,
      cb,
      {
        ...watchOptions,
        eventFilter
      }
    );
    return { stop, pause, resume, isActive };
  }
  function tryOnMounted(fn, sync2 = true, target) {
    const instance = getLifeCycleTarget();
    if (instance)
      vue.onMounted(fn, target);
    else if (sync2)
      fn();
    else
      vue.nextTick(fn);
  }
  function watchImmediate(source, cb, options) {
    return vue.watch(
      source,
      cb,
      {
        ...options,
        immediate: true
      }
    );
  }
  const defaultWindow = isClient ? window : void 0;
  function unrefElement(elRef) {
    var _a;
    const plain = vue.toValue(elRef);
    return (_a = plain == null ? void 0 : plain.$el) != null ? _a : plain;
  }
  function useEventListener(...args) {
    const cleanups = [];
    const cleanup = () => {
      cleanups.forEach((fn) => fn());
      cleanups.length = 0;
    };
    const register = (el, event, listener, options) => {
      el.addEventListener(event, listener, options);
      return () => el.removeEventListener(event, listener, options);
    };
    const firstParamTargets = vue.computed(() => {
      const test = toArray(vue.toValue(args[0])).filter((e) => e != null);
      return test.every((e) => typeof e !== "string") ? test : void 0;
    });
    const stopWatch = watchImmediate(
      () => {
        var _a, _b;
        return [
          (_b = (_a = firstParamTargets.value) == null ? void 0 : _a.map((e) => unrefElement(e))) != null ? _b : [defaultWindow].filter((e) => e != null),
          toArray(vue.toValue(firstParamTargets.value ? args[1] : args[0])),
          toArray(vue.unref(firstParamTargets.value ? args[2] : args[1])),
          // @ts-expect-error - TypeScript gets the correct types, but somehow still complains
          vue.toValue(firstParamTargets.value ? args[3] : args[2])
        ];
      },
      ([raw_targets, raw_events, raw_listeners, raw_options]) => {
        cleanup();
        if (!(raw_targets == null ? void 0 : raw_targets.length) || !(raw_events == null ? void 0 : raw_events.length) || !(raw_listeners == null ? void 0 : raw_listeners.length))
          return;
        const optionsClone = isObject(raw_options) ? { ...raw_options } : raw_options;
        cleanups.push(
          ...raw_targets.flatMap(
            (el) => raw_events.flatMap(
              (event) => raw_listeners.map((listener) => register(el, event, listener, optionsClone))
            )
          )
        );
      },
      { flush: "post" }
    );
    const stop = () => {
      stopWatch();
      cleanup();
    };
    tryOnScopeDispose(cleanup);
    return stop;
  }
  function useMounted() {
    const isMounted = vue.shallowRef(false);
    const instance = vue.getCurrentInstance();
    if (instance) {
      vue.onMounted(() => {
        isMounted.value = true;
      }, instance);
    }
    return isMounted;
  }
  function useSupported(callback) {
    const isMounted = useMounted();
    return vue.computed(() => {
      isMounted.value;
      return Boolean(callback());
    });
  }
  const ssrWidthSymbol = Symbol("vueuse-ssr-width");
  function useSSRWidth() {
    const ssrWidth = vue.hasInjectionContext() ? injectLocal(ssrWidthSymbol, null) : null;
    return typeof ssrWidth === "number" ? ssrWidth : void 0;
  }
  function useMediaQuery(query, options = {}) {
    const { window: window2 = defaultWindow, ssrWidth = useSSRWidth() } = options;
    const isSupported = useSupported(() => window2 && "matchMedia" in window2 && typeof window2.matchMedia === "function");
    const ssrSupport = vue.shallowRef(typeof ssrWidth === "number");
    const mediaQuery = vue.shallowRef();
    const matches = vue.shallowRef(false);
    const handler = (event) => {
      matches.value = event.matches;
    };
    vue.watchEffect(() => {
      if (ssrSupport.value) {
        ssrSupport.value = !isSupported.value;
        const queryStrings = vue.toValue(query).split(",");
        matches.value = queryStrings.some((queryString) => {
          const not = queryString.includes("not all");
          const minWidth = queryString.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
          const maxWidth = queryString.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
          let res = Boolean(minWidth || maxWidth);
          if (minWidth && res) {
            res = ssrWidth >= pxValue(minWidth[1]);
          }
          if (maxWidth && res) {
            res = ssrWidth <= pxValue(maxWidth[1]);
          }
          return not ? !res : res;
        });
        return;
      }
      if (!isSupported.value)
        return;
      mediaQuery.value = window2.matchMedia(vue.toValue(query));
      matches.value = mediaQuery.value.matches;
    });
    useEventListener(mediaQuery, "change", handler, { passive: true });
    return vue.computed(() => matches.value);
  }
  const _global = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
  const globalKey = "__vueuse_ssr_handlers__";
  const handlers = /* @__PURE__ */ getHandlers();
  function getHandlers() {
    if (!(globalKey in _global))
      _global[globalKey] = _global[globalKey] || {};
    return _global[globalKey];
  }
  function getSSRHandler(key, fallback) {
    return handlers[key] || fallback;
  }
  function guessSerializerType(rawInit) {
    return rawInit == null ? "any" : rawInit instanceof Set ? "set" : rawInit instanceof Map ? "map" : rawInit instanceof Date ? "date" : typeof rawInit === "boolean" ? "boolean" : typeof rawInit === "string" ? "string" : typeof rawInit === "object" ? "object" : !Number.isNaN(rawInit) ? "number" : "any";
  }
  const StorageSerializers = {
    boolean: {
      read: (v) => v === "true",
      write: (v) => String(v)
    },
    object: {
      read: (v) => JSON.parse(v),
      write: (v) => JSON.stringify(v)
    },
    number: {
      read: (v) => Number.parseFloat(v),
      write: (v) => String(v)
    },
    any: {
      read: (v) => v,
      write: (v) => String(v)
    },
    string: {
      read: (v) => v,
      write: (v) => String(v)
    },
    map: {
      read: (v) => new Map(JSON.parse(v)),
      write: (v) => JSON.stringify(Array.from(v.entries()))
    },
    set: {
      read: (v) => new Set(JSON.parse(v)),
      write: (v) => JSON.stringify(Array.from(v))
    },
    date: {
      read: (v) => new Date(v),
      write: (v) => v.toISOString()
    }
  };
  const customStorageEventName = "vueuse-storage";
  function useStorage(key, defaults2, storage, options = {}) {
    var _a;
    const {
      flush = "pre",
      deep = true,
      listenToStorageChanges = true,
      writeDefaults = true,
      mergeDefaults = false,
      shallow,
      window: window2 = defaultWindow,
      eventFilter,
      onError = (e) => {
        console.error(e);
      },
      initOnMounted
    } = options;
    const data = (shallow ? vue.shallowRef : vue.ref)(typeof defaults2 === "function" ? defaults2() : defaults2);
    const keyComputed = vue.computed(() => vue.toValue(key));
    if (!storage) {
      try {
        storage = getSSRHandler("getDefaultStorage", () => {
          var _a2;
          return (_a2 = defaultWindow) == null ? void 0 : _a2.localStorage;
        })();
      } catch (e) {
        onError(e);
      }
    }
    if (!storage)
      return data;
    const rawInit = vue.toValue(defaults2);
    const type = guessSerializerType(rawInit);
    const serializer = (_a = options.serializer) != null ? _a : StorageSerializers[type];
    const { pause: pauseWatch, resume: resumeWatch } = watchPausable(
      data,
      () => write(data.value),
      { flush, deep, eventFilter }
    );
    vue.watch(keyComputed, () => update(), { flush });
    if (window2 && listenToStorageChanges) {
      tryOnMounted(() => {
        if (storage instanceof Storage)
          useEventListener(window2, "storage", update, { passive: true });
        else
          useEventListener(window2, customStorageEventName, updateFromCustomEvent);
        if (initOnMounted)
          update();
      });
    }
    if (!initOnMounted)
      update();
    function dispatchWriteEvent(oldValue, newValue) {
      if (window2) {
        const payload = {
          key: keyComputed.value,
          oldValue,
          newValue,
          storageArea: storage
        };
        window2.dispatchEvent(storage instanceof Storage ? new StorageEvent("storage", payload) : new CustomEvent(customStorageEventName, {
          detail: payload
        }));
      }
    }
    function write(v) {
      try {
        const oldValue = storage.getItem(keyComputed.value);
        if (v == null) {
          dispatchWriteEvent(oldValue, null);
          storage.removeItem(keyComputed.value);
        } else {
          const serialized = serializer.write(v);
          if (oldValue !== serialized) {
            storage.setItem(keyComputed.value, serialized);
            dispatchWriteEvent(oldValue, serialized);
          }
        }
      } catch (e) {
        onError(e);
      }
    }
    function read(event) {
      const rawValue = event ? event.newValue : storage.getItem(keyComputed.value);
      if (rawValue == null) {
        if (writeDefaults && rawInit != null)
          storage.setItem(keyComputed.value, serializer.write(rawInit));
        return rawInit;
      } else if (!event && mergeDefaults) {
        const value = serializer.read(rawValue);
        if (typeof mergeDefaults === "function")
          return mergeDefaults(value, rawInit);
        else if (type === "object" && !Array.isArray(value))
          return { ...rawInit, ...value };
        return value;
      } else if (typeof rawValue !== "string") {
        return rawValue;
      } else {
        return serializer.read(rawValue);
      }
    }
    function update(event) {
      if (event && event.storageArea !== storage)
        return;
      if (event && event.key == null) {
        data.value = rawInit;
        return;
      }
      if (event && event.key !== keyComputed.value)
        return;
      pauseWatch();
      try {
        if ((event == null ? void 0 : event.newValue) !== serializer.write(data.value))
          data.value = read(event);
      } catch (e) {
        onError(e);
      } finally {
        if (event)
          vue.nextTick(resumeWatch);
        else
          resumeWatch();
      }
    }
    function updateFromCustomEvent(event) {
      update(event.detail);
    }
    return data;
  }
  function useWindowSize(options = {}) {
    const {
      window: window2 = defaultWindow,
      initialWidth = Number.POSITIVE_INFINITY,
      initialHeight = Number.POSITIVE_INFINITY,
      listenOrientation = true,
      includeScrollbar = true,
      type = "inner"
    } = options;
    const width = vue.shallowRef(initialWidth);
    const height = vue.shallowRef(initialHeight);
    const update = () => {
      if (window2) {
        if (type === "outer") {
          width.value = window2.outerWidth;
          height.value = window2.outerHeight;
        } else if (type === "visual" && window2.visualViewport) {
          const { width: visualViewportWidth, height: visualViewportHeight, scale } = window2.visualViewport;
          width.value = Math.round(visualViewportWidth * scale);
          height.value = Math.round(visualViewportHeight * scale);
        } else if (includeScrollbar) {
          width.value = window2.innerWidth;
          height.value = window2.innerHeight;
        } else {
          width.value = window2.document.documentElement.clientWidth;
          height.value = window2.document.documentElement.clientHeight;
        }
      }
    };
    update();
    tryOnMounted(update);
    const listenerOptions = { passive: true };
    useEventListener("resize", update, listenerOptions);
    if (window2 && type === "visual" && window2.visualViewport) {
      useEventListener(window2.visualViewport, "resize", update, listenerOptions);
    }
    if (listenOrientation) {
      const matches = useMediaQuery("(orientation: portrait)");
      vue.watch(matches, () => update());
    }
    return { width, height };
  }
  const STORGE_CHARACTER_LIST = "better-miyoushe-character-list";
  const STORGE_SIDE_BUTTON_POSITION = "better-miyoushe-side-btn-pos";
  const STORGE_SIDE_BUTTON_SHOW = "better-miyoushe-side-btn-show";
  const characterPanelStore = pinia.defineStore("charPanel", () => {
    const isShow = useStorage(STORGE_SIDE_BUTTON_SHOW, false, localStorage);
    const show = () => {
      isShow.value = true;
    };
    const hide = () => {
      isShow.value = false;
    };
    return { isShow, show, hide };
  });
  pinia.defineStore("charDom", () => {
    const isShow = vue.ref(false);
    const show = () => {
      isShow.value = true;
    };
    const hide = () => {
      isShow.value = false;
    };
    const toggle = () => {
      isShow.value = !isShow.value;
    };
    return { isShow, show, hide, toggle };
  });
  pinia.defineStore("charDataList", () => {
    const charList = useStorage(STORGE_CHARACTER_LIST, [], localStorage);
    const getCharacterList = () => {
      if (charList.value.length === 0) {
        return [];
      }
      return charList.value;
    };
    const setCharacterList = (data) => {
      charList.value = data;
    };
    return { charList, getCharacterList, setCharacterList };
  });
  const charactorListUrl = "https://api-takumi.mihoyo.com/event/e20200928calculate/v1/sync/avatar/list";
  const gameRoleUrl = "https://passport-api.mihoyo.com/binding/api/getUserGameRolesByLtoken?game_biz=hk4e_cn";
  const matchUrl = "https://api-takumi.mihoyo.com/event/e20200928calculate/v1/sync/avatar/list";
  const universalNavigatorsPath = "/misc/wapi/getUniversalNavigators";
  const hiddenGameToolNavigatorIds = /* @__PURE__ */ new Set([
    "3703074403",
    // 签到福利
    "2073142727"
    // 支付中心
  ]);
  const hiddenGameToolNavigatorNames = /* @__PURE__ */ new Set([
    // '支付中心',
  ]);
  let isXHROverridden = false;
  let isFetchOverridden = false;
  function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts && parts.length === 2) {
      const part = parts.pop();
      return part ? part.split(";").shift() : null;
    }
    return null;
  }
  const getUserGameRolesByToken = async () => {
    const resp = await fetch(gameRoleUrl, {
      headers: {
        accept: "application/json, text/plain, */*"
      },
      referrerPolicy: "strict-origin-when-cross-origin",
      body: null,
      method: "GET",
      mode: "cors",
      credentials: "include"
    });
    if (resp.status !== 200) {
      throw "resp status is not 2000";
    }
    const respBody = await resp.json();
    if (respBody.retcode !== 0) {
      throw "resp body retcode is not 0";
    }
    return respBody.data.list[0];
  };
  const fetchUserCharactorList = async (game_uid, region) => {
    const body = {
      uid: game_uid,
      region,
      element_attr_ids: [],
      weapon_cat_ids: [],
      page: 1,
      size: 512,
      lang: "zh-cn"
    };
    const deviceFp = getCookie("DEVICEFP") || "";
    const deviceId = getCookie("_MHYUUID") || "";
    const resp = await fetch(charactorListUrl, {
      headers: {
        "content-type": "application/json;charset=UTF-8",
        "x-rpc-device_fp": deviceFp,
        "x-rpc-device_id": deviceId,
        "x-rpc-page": "__#",
        "x-rpc-platform": "4"
      },
      body: JSON.stringify(body),
      method: "POST",
      mode: "cors",
      credentials: "include"
    });
    if (resp.status !== 200) {
      throw "resp status is not 2000";
    }
    const respBody = await resp.json();
    if (respBody.retcode !== 0) {
      throw "resp body retcode is not 0";
    }
    const charList = respBody.data.list;
    localStorage.setItem(STORGE_CHARACTER_LIST, JSON.stringify(charList));
    return charList;
  };
  const shouldHideGameToolNavigator = (navigator) => {
    const id = `${(navigator == null ? void 0 : navigator.id) || ""}`;
    const name = `${(navigator == null ? void 0 : navigator.name) || ""}`;
    return hiddenGameToolNavigatorIds.has(id) || hiddenGameToolNavigatorNames.has(name);
  };
  const filterUniversalNavigatorsPayload = (payload) => {
    var _a;
    if (!((_a = payload == null ? void 0 : payload.data) == null ? void 0 : _a.list) || !Array.isArray(payload.data.list)) {
      return { payload, changed: false };
    }
    let changed = false;
    const nextList = payload.data.list.map((section) => {
      if ((section == null ? void 0 : section.type) !== "WEB_GTOOL_PC" || !Array.isArray(section.navigators)) {
        return section;
      }
      const filteredNavigators = section.navigators.filter((navigator) => !shouldHideGameToolNavigator(navigator));
      if (filteredNavigators.length === section.navigators.length) {
        return section;
      }
      changed = true;
      return {
        ...section,
        navigators: filteredNavigators
      };
    });
    if (!changed) {
      return { payload, changed: false };
    }
    return {
      payload: {
        ...payload,
        data: {
          ...payload.data,
          list: nextList
        }
      },
      changed: true
    };
  };
  const applyNavigatorFilterToXhrResponse = (xhr, responseText) => {
    const parsed = JSON.parse(responseText);
    const { payload, changed } = filterUniversalNavigatorsPayload(parsed);
    if (!changed) {
      return;
    }
    const nextResponseText = JSON.stringify(payload);
    Object.defineProperty(xhr, "responseText", {
      configurable: true,
      value: nextResponseText
    });
    if (xhr.responseType === "" || xhr.responseType === "text") {
      Object.defineProperty(xhr, "response", {
        configurable: true,
        value: nextResponseText
      });
      return;
    }
    if (xhr.responseType === "json") {
      Object.defineProperty(xhr, "response", {
        configurable: true,
        value: payload
      });
      return;
    }
    Object.defineProperty(xhr, "response", {
      configurable: true,
      value: nextResponseText
    });
  };
  const getFetchUrl = (input) => {
    if (typeof input === "string") {
      return input;
    }
    if (input instanceof URL) {
      return input.toString();
    }
    return input.url;
  };
  const overrideFetch = () => {
    if (isFetchOverridden) {
      return;
    }
    isFetchOverridden = true;
    const originalFetch = window.fetch.bind(window);
    window.fetch = async (...args) => {
      const response = await originalFetch(...args);
      const requestUrl = getFetchUrl(args[0]);
      if (!requestUrl.includes(universalNavigatorsPath) || response.status !== 200) {
        return response;
      }
      try {
        const parsed = await response.clone().json();
        const { payload, changed } = filterUniversalNavigatorsPayload(parsed);
        if (!changed) {
          return response;
        }
        const headers = new Headers(response.headers);
        headers.delete("content-length");
        return new Response(JSON.stringify(payload), {
          status: response.status,
          statusText: response.statusText,
          headers
        });
      } catch (e) {
        console.error("Error filtering getUniversalNavigators fetch response:", e);
        return response;
      }
    };
  };
  const overrideXHR = () => {
    overrideFetch();
    if (isXHROverridden) {
      return;
    }
    isXHROverridden = true;
    const originalXHROpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method, url, async = true, user, pass) {
      const urlStr = url.toString();
      this.addEventListener(
        "readystatechange",
        function() {
          if (this.readyState === 4 && this.status === 200 && urlStr.includes(matchUrl)) {
            try {
              let requestRowData = JSON.parse(this.responseText);
              let charList = requestRowData.data.list;
              localStorage.setItem(STORGE_CHARACTER_LIST, JSON.stringify(charList));
            } catch (e) {
              console.error("Error parsing JSON:", e);
            }
          }
          if (this.readyState === 4 && this.status === 200 && urlStr.includes(universalNavigatorsPath)) {
            try {
              applyNavigatorFilterToXhrResponse(this, this.responseText);
            } catch (e) {
              console.error("Error filtering getUniversalNavigators XHR response:", e);
            }
          }
        },
        false
      );
      originalXHROpen.call(this, method, url, async, user, pass);
    };
  };
  var _GM_registerMenuCommand = /* @__PURE__ */ (() => typeof GM_registerMenuCommand != "undefined" ? GM_registerMenuCommand : void 0)();
  const blobHtmlContent = `<!doctype html>
<html lang="zh-CN">
  <head>
    <script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.runtime.global.prod.js" crossorigin="anonymous"><\/script>
    <script src="https://cdn.jsdelivr.net/npm/lodash@4.17.21/lodash.min.js" crossorigin="anonymous"><\/script>

    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>角色列表</title>
    <script type="module" crossorigin>(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))u(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const v of o.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&u(v)}).observe(document,{childList:!0,subtree:!0});function n(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function u(s){if(s.ep)return;s.ep=!0;const o=n(s);fetch(s.href,o)}})();const B=(f,r)=>{const n=f.__vccOpts||f;for(const[u,s]of r)n[u]=s;return n},D={class:"container"},L={class:"container-table-row table-head"},z={class:"item-cell"},I={class:"item-icon char-icon"},O={class:"char-name"},A={class:"char-level table-row-cell"},$={class:"char-cons table-row-cell"},P={class:"char-fetter table-row-cell"},F={class:"level"},M={class:"item-icon weapon-icon"},R={class:"weapon-name"},T={__name:"App",setup(f){let r=Vue.ref([]),n=Vue.ref([]);const u=async()=>{{const l=localStorage.getItem("better-miyoushe-character-list");n=JSON.parse(l||"[]")}r.value=[...n]};Vue.onMounted(()=>{u()});const s=(l,e)=>{e--,e===2&&(l.id===10000002||l.id===10000041)&&e++;const t=l.skill_list[e];let a=t.level_current,c=l.constellation_num,d="";a>9?d="rgba(199, 69, 63, 0.55)":a>8?d="rgba(134, 88, 223, 0.55)":a>5?d="rgba(61, 120, 170, 0.5)":a>3?d="rgba(61, 145, 80, 0.5)":d="rgba(68, 74, 77, 0.3)";let V="#ffffff";c>4&&(e==1||e==2||e==3)&&(a+=3,V="#5af3fd");let C=[10000096,10000087,10000086,10000085,10000084],p=[10000016,10000061,10000074,10000090];return c>2&&c<5&&(e==0&&C.includes(l.id)&&(a+=3,V="#5af3fd"),e==1&&p.includes(l.id)&&(a+=3,V="#5af3fd"),e==2&&!p.includes(l.id)&&(a+=3,V="#5af3fd"),e==3&&!p.includes(l.id)&&(a+=3,V="#5af3fd")),{backgroundImage:"url("+t.icon+")",backgroundColor:d,backgroundPosition:"center",backgroundRepeat:"no-repeat",backgroundSize:"contain",color:V}},o=(l,e)=>(e--,e==2&&(l.id==10000002||l.id==10000041)&&e++,"+"+l.skill_list[e].level_current),v=[10000117,10000118],k=[10000007],m=l=>v.includes(l.id)?1:0,E=l=>k.includes(l.id)?1:0,i=(l,e)=>t=>_.orderBy(t,[m,...l],["asc",...e]),b=()=>{r.value=_.orderBy([...n],m,"asc")},g=()=>{r.value=i(["id"],["desc"])(r.value)},y=()=>{r.value=i(["level_current"],["desc"])(r.value)},N=()=>{r.value=i([E,"fetter_level","id"],["asc","asc","desc"])(r.value)},w=()=>{r.value=i(["avatar_level","constellation_num","level_current"],["desc","desc","desc"])(r.value)},S=()=>{r.value=i([l=>{let e=l.skill_list[0].level_current+l.skill_list[1].level_current+l.skill_list[2].level_current;return(l.id===10000002||l.id===10000041)&&(e+=l.skill_list[3].level_current,e-=l.skill_list[2].level_current),e},"avatar_level","level_current","constellation_num"],["desc","desc","desc","desc"])(r.value)},h=()=>{r.value=i([l=>{let e=0;return l.skill_list.forEach(t=>{t.level_current>9&&(e+=1)}),e},"avatar_level","level_current","constellation_num"],["desc","desc","desc","desc"])(r.value)};return(l,e)=>(Vue.openBlock(),Vue.createElementBlock("div",D,[Vue.createElementVNode("div",L,[Vue.createElementVNode("div",{class:"index-cell table-row-cell",onClick:e[0]||(e[0]=t=>b())},"#"),Vue.createElementVNode("div",{class:"character-cell table-row-cell",onClick:e[1]||(e[1]=t=>g())},e[7]||(e[7]=[Vue.createElementVNode("p",null,"角色",-1)])),Vue.createElementVNode("div",{class:"char-level table-row-cell",onClick:e[2]||(e[2]=t=>y())},"等级"),Vue.createElementVNode("div",{class:"char-cons table-row-cell",onClick:e[3]||(e[3]=t=>w())},"命座"),Vue.createElementVNode("div",{class:"char-fetter table-row-cell",onClick:e[4]||(e[4]=t=>N())},"好感"),e[8]||(e[8]=Vue.createElementVNode("div",{class:"skill-cell table-row-cell"},"A",-1)),e[9]||(e[9]=Vue.createElementVNode("div",{class:"skill-cell table-row-cell"},"E",-1)),Vue.createElementVNode("div",{class:"skill-cell table-row-cell",onClick:e[5]||(e[5]=t=>h())},"Q"),Vue.createElementVNode("div",{class:"char-weapon table-row-cell",onClick:e[6]||(e[6]=t=>S())},"武器")]),(Vue.openBlock(!0),Vue.createElementBlock(Vue.Fragment,null,Vue.renderList(Vue.unref(r),(t,a)=>(Vue.openBlock(),Vue.createElementBlock("div",{class:Vue.normalizeClass(["container-table-row",a%2===0?"even-row":"odd-row"]),key:a},[Vue.createElementVNode("div",{class:Vue.normalizeClass(["index-cell table-row-cell","char-star-"+t.avatar_level])},Vue.toDisplayString(a+1),3),Vue.createElementVNode("div",{class:Vue.normalizeClass(["character-cell table-row-cell","char-star-"+t.avatar_level])},[Vue.createElementVNode("div",z,[Vue.createElementVNode("div",I,[Vue.createElementVNode("span",{class:"item-img",style:Vue.normalizeStyle({backgroundImage:"url("+t.icon+")"})},null,4)]),Vue.createElementVNode("span",O,Vue.toDisplayString(t.name),1)])],2),Vue.createElementVNode("div",A,Vue.toDisplayString(t.level_current),1),Vue.createElementVNode("div",$,[Vue.createElementVNode("span",{class:Vue.normalizeClass(["cons","cons-"+t.constellation_num])},Vue.toDisplayString(t.constellation_num),3)]),Vue.createElementVNode("div",P,[Vue.createElementVNode("span",{class:Vue.normalizeClass(["fetter","fetter-"+t.fetter_level])},null,2)]),(Vue.openBlock(),Vue.createElementBlock(Vue.Fragment,null,Vue.renderList(3,c=>Vue.createElementVNode("div",{class:"skill-cell table-row-cell",key:c},[Vue.createElementVNode("div",{class:"skill-div",style:Vue.normalizeStyle(s(t,c))},Vue.toDisplayString(o(t,c)),5)])),64)),Vue.createElementVNode("div",{class:Vue.normalizeClass(["char-weapon table-row-cell","char-star-"+t.weapon.weapon_level])},[Vue.createElementVNode("div",{class:Vue.normalizeClass(["item-cell","star-"+t.weapon.weapon_level])},[Vue.createElementVNode("span",F,Vue.toDisplayString("Lv"+t.weapon.level_current),1),Vue.createElementVNode("div",M,[Vue.createElementVNode("span",{class:"item-img",style:Vue.normalizeStyle({backgroundImage:"url("+t.weapon.icon+")"})},null,4)]),Vue.createElementVNode("span",R,Vue.toDisplayString(t.weapon.name),1)],2)],2)],2))),128))]))}},q=B(T,[["__scopeId","data-v-77d44c18"]]);Vue.createApp(q).mount("#app");<\/script>
    <style rel="stylesheet" crossorigin>body{padding:0;margin:0}::-webkit-scrollbar{display:none!important}@font-face{font-family:Number;src:url(https://raw.githubusercontent.com/yoimiya-kokomi/miao-plugin/refs/heads/master/resources/common/font/tttgbnumber.woff) format("woff"),url(https://raw.githubusercontent.com/yoimiya-kokomi/miao-plugin/refs/heads/master/resources/common/font/tttgbnumber.ttf) format("truetype")}.container[data-v-77d44c18]{min-width:1000px;box-sizing:border-box;font-family:Number,汉仪文黑-65W,YS,PingFangSC-Medium,PingFang SC,sans-serif;font-size:18px}.container-table[data-v-77d44c18]{overflow:hidden}.container-table-row[data-v-77d44c18]{display:flex;justify-content:center}.odd-row>div[data-v-77d44c18]{background-color:#f0f0f0}.even-row>div[data-v-77d44c18]{background-color:#fff}.table-row-cell[data-v-77d44c18]{display:flex;height:60px;text-align:center;align-items:center;justify-content:center;box-shadow:0 0 1px #64646466 inset}.item-icon[data-v-77d44c18]{width:100%;height:100%;border-radius:4px;position:relative;overflow:hidden}.item-icon .item-img[data-v-77d44c18]{width:100%;height:100%;display:block;background-size:contain;background-position:center;background-repeat:no-repeat}.item-cell[data-v-77d44c18]{display:flex;flex-direction:row;align-items:center;height:36px}.table-head[data-v-77d44c18]{font-weight:700;cursor:pointer}.table-head>div[data-v-77d44c18]{text-align:center;box-shadow:0 0 1px #ccc8ce;color:#d3bc8e!important;line-height:36px;background-color:#3d3c40;font-size:17px}.odd-row .char-star-5[data-v-77d44c18]{background-color:#e1d1b4!important}.even-row .char-star-5[data-v-77d44c18]{background-color:#e8d8bb!important}.odd-row .char-star-4[data-v-77d44c18]{background-color:#c4add7!important}.even-row .char-star-4[data-v-77d44c18]{background-color:#cbb4de!important}.odd-row .char-star-3[data-v-77d44c18]{background-color:#afb9d8!important}.even-row .char-star-3[data-v-77d44c18]{background-color:#b6c0df!important}.id-cell[data-v-77d44c18]{width:100px;font-size:16px}.index-cell[data-v-77d44c18]{width:40px;font-size:18px}.character-cell[data-v-77d44c18]{text-align:left;width:175px;padding-left:3px}.character-cell .char-icon[data-v-77d44c18]{width:50px;height:50px;border-radius:5px;display:inline-block;overflow:visible;background:none}.char-name[data-v-77d44c18]{width:100px;padding-left:3px}.char-level[data-v-77d44c18]{width:60px;font-size:20px}.char-cons[data-v-77d44c18],.char-fetter[data-v-77d44c18]{width:60px}.fetter[data-v-77d44c18]{width:40px;height:40px;display:inline-block;background:url(https://raw.githubusercontent.com/yoimiya-kokomi/miao-plugin/refs/heads/master/resources/common/item/fetter.png);background-size:auto 100%}.fetter.fetter-1[data-v-77d44c18]{background-position:0% 0}.fetter.fetter-2[data-v-77d44c18]{background-position:11.11111111% 0}.fetter.fetter-3[data-v-77d44c18]{background-position:22.22222222% 0}.fetter.fetter-4[data-v-77d44c18]{background-position:33.33333333% 0}.fetter.fetter-5[data-v-77d44c18]{background-position:44.44444444% 0}.fetter.fetter-6[data-v-77d44c18]{background-position:55.55555556% 0}.fetter.fetter-7[data-v-77d44c18]{background-position:66.66666667% 0}.fetter.fetter-8[data-v-77d44c18]{background-position:77.77777778% 0}.fetter.fetter-9[data-v-77d44c18]{background-position:88.88888889% 0}.fetter.fetter-10[data-v-77d44c18]{background-position:100% 0}.cons[data-v-77d44c18]{display:inline-block;vertical-align:middle;padding:0 5px;border-radius:4px;width:15px;font-size:18px;text-shadow:0 0 2px rgba(0,0,0,.5)}.cons-0[data-v-77d44c18]{background:#666;color:#fff}.cons-1[data-v-77d44c18]{background:#5cbac2;color:#fff}.cons-2[data-v-77d44c18]{background:#339d61;color:#fff}.cons-3[data-v-77d44c18]{background:#3e95b9;color:#fff}.cons-4[data-v-77d44c18]{background:#3955b7;color:#fff}.cons-5[data-v-77d44c18]{background:#531ba9cf;color:#fff}.cons-6[data-v-77d44c18]{background:#ff5722;color:#fff}.skill-cell[data-v-77d44c18]{width:60px;text-align:center;box-shadow:none!important}.skill-div[data-v-77d44c18]{display:flex;width:100%;height:100%;align-items:start;justify-content:end;color:#fff;text-shadow:0 0 2px rgba(0,0,0,.5);font-size:16px}.char-weapon[data-v-77d44c18]{text-align:left;width:300px;padding-left:3px}.char-weapon .weapon-icon[data-v-77d44c18]{width:50px;height:50px;border-radius:5px;display:inline-block;overflow:visible;background:none}.weapon-name[data-v-77d44c18]{width:175px}.reliquary-cell[data-v-77d44c18]{width:60px;text-align:center}.reliquary-div[data-v-77d44c18]{display:flex;width:56px;height:56px;align-items:start;justify-content:end;color:#f9f2e7;text-shadow:0 0 2px rgba(0,0,0,.99);border-radius:8px;font-size:16px}[data-v-77d44c18]::-webkit-scrollbar{width:6px;height:6px}[data-v-77d44c18]::-webkit-scrollbar-track{border-radius:3px;background:#0000000f;-webkit-box-shadow:inset 0 0 5px rgba(0,0,0,.08)}[data-v-77d44c18]::-webkit-scrollbar-thumb{border-radius:3px;background:#0000001f;-webkit-box-shadow:inset 0 0 10px rgba(0,0,0,.2)}</style>
  </head>
  <body>
    <div id="app"></div>
  </body>
</html>
`;
  const _hoisted_1 = ["title", "aria-label"];
  const BUTTON_SIZE = 40;
  const BUTTON_GAP = 4;
  const DRAG_THRESHOLD = 4;
  const HIDE_DELAY_MS = 120;
  const MAX_Z_INDEX = 2147483647;
  const REFRESH_CONFIRM_TEXT = "是否刷新角色列表？ 提示：请勿高频点击，否则可能触发米哈游接口限流";
  const HIDE_CONFIRM_TEXT = "是否隐藏侧边按钮？";
  const DRAG_GRIP_TITLE = "拖拽移动";
  const characterListWindowName = "better-miyoushe-character-list";
  const _sfc_main$1 = /* @__PURE__ */ vue.defineComponent({
    __name: "SideBtn",
    setup(__props) {
      const MIDDLE_ACTION_BOTTOM = BUTTON_SIZE + BUTTON_GAP;
      const TOP_ACTION_BOTTOM = BUTTON_SIZE * 2 + BUTTON_GAP * 2;
      const DRAG_GRIP_OFFSET = BUTTON_SIZE + BUTTON_GAP;
      const EXPANDED_HEIGHT = BUTTON_SIZE * 3 + BUTTON_GAP * 2;
      let characterListWindow = null;
      let characterListBlobUrl = null;
      let characterListWindowWatcher = null;
      let hideActionsTimer = null;
      const stopCharacterListWindowWatcher = () => {
        if (characterListWindowWatcher !== null) {
          window.clearInterval(characterListWindowWatcher);
          characterListWindowWatcher = null;
        }
      };
      const revokeCharacterListBlobUrl = () => {
        if (characterListBlobUrl) {
          URL.revokeObjectURL(characterListBlobUrl);
          characterListBlobUrl = null;
        }
      };
      const cleanupCharacterListWindow = () => {
        stopCharacterListWindowWatcher();
        revokeCharacterListBlobUrl();
        characterListWindow = null;
      };
      const syncCharacterListWindowState = () => {
        if (characterListWindow && characterListWindow.closed) {
          cleanupCharacterListWindow();
        }
      };
      const startCharacterListWindowWatcher = () => {
        stopCharacterListWindowWatcher();
        characterListWindowWatcher = window.setInterval(() => {
          if (!characterListWindow || characterListWindow.closed) {
            cleanupCharacterListWindow();
          }
        }, 1e3);
      };
      const openCharacterListWindow = (url) => {
        const opened = window.open(url, characterListWindowName);
        if (!opened) {
          return null;
        }
        characterListWindow = opened;
        opened.focus();
        startCharacterListWindowWatcher();
        return opened;
      };
      const clickBtn = () => {
        syncCharacterListWindowState();
        if (characterListWindow && !characterListWindow.closed) {
          characterListWindow.focus();
          return;
        }
        {
          revokeCharacterListBlobUrl();
          const blob = new Blob([blobHtmlContent], { type: "text/html;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const opened = openCharacterListWindow(url);
          if (!opened) {
            URL.revokeObjectURL(url);
            return;
          }
          characterListBlobUrl = url;
        }
      };
      const refresh = async () => {
        const yes = confirm(REFRESH_CONFIRM_TEXT);
        if (!yes) {
          return;
        }
        const user = await getUserGameRolesByToken();
        await fetchUserCharactorList(user.game_uid, user.region);
      };
      const sideButton = characterPanelStore();
      const hideButton = () => {
        const yes = confirm(HIDE_CONFIRM_TEXT);
        if (!yes) {
          return;
        }
        sideButton.hide();
      };
      const btnPos = useStorage(STORGE_SIDE_BUTTON_POSITION, { right: 10, bottom: 180 }, localStorage);
      const windowSize = useWindowSize({ includeScrollbar: false });
      const primaryButton = vue.ref(null);
      const dragGrip = vue.ref(null);
      const isExpanded = vue.ref(false);
      const isDragging = vue.ref(false);
      const middleActionBottom = MIDDLE_ACTION_BOTTOM;
      const topActionBottom = TOP_ACTION_BOTTOM;
      const dragGripTitle = DRAG_GRIP_TITLE;
      const dragGripStyle = {
        right: `${DRAG_GRIP_OFFSET}px`,
        bottom: "0px",
        width: `${BUTTON_SIZE}px`,
        height: `${BUTTON_SIZE}px`
      };
      const overlayStyle = vue.computed(() => ({
        right: `${btnPos.value.right}px`,
        bottom: `${btnPos.value.bottom}px`,
        width: `${BUTTON_SIZE}px`,
        height: `${isExpanded.value ? EXPANDED_HEIGHT : BUTTON_SIZE}px`,
        zIndex: `${MAX_Z_INDEX}`
      }));
      const clearHideActionsTimer = () => {
        if (hideActionsTimer !== null) {
          window.clearTimeout(hideActionsTimer);
          hideActionsTimer = null;
        }
      };
      const showActions = () => {
        clearHideActionsTimer();
        if (!isDragging.value) {
          isExpanded.value = true;
        }
      };
      const scheduleHideActions = () => {
        clearHideActionsTimer();
        if (isDragging.value) {
          return;
        }
        hideActionsTimer = window.setTimeout(() => {
          isExpanded.value = false;
          hideActionsTimer = null;
        }, HIDE_DELAY_MS);
      };
      const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
      const clampStoredPosition = () => {
        const maxRight = Math.max(0, windowSize.width.value - BUTTON_SIZE - DRAG_GRIP_OFFSET);
        const maxBottom = Math.max(0, windowSize.height.value - BUTTON_SIZE);
        btnPos.value.right = clamp(btnPos.value.right, 0, maxRight);
        btnPos.value.bottom = clamp(btnPos.value.bottom, 0, maxBottom);
      };
      vue.watch([
        () => windowSize.width.value,
        () => windowSize.height.value
      ], clampStoredPosition, { immediate: true });
      const setButtonPositionFromPointer = (clientX, clientY, pointerOffsetX, pointerOffsetY) => {
        const maxLeft = Math.max(0, windowSize.width.value - BUTTON_SIZE);
        const minLeft = Math.min(DRAG_GRIP_OFFSET, maxLeft);
        const maxTop = Math.max(0, windowSize.height.value - BUTTON_SIZE);
        const nextLeft = clamp(clientX - pointerOffsetX, minLeft, maxLeft);
        const nextTop = clamp(clientY - pointerOffsetY, 0, maxTop);
        btnPos.value.right = maxLeft - nextLeft;
        btnPos.value.bottom = maxTop - nextTop;
      };
      let dragSession = null;
      const stopDrag = () => {
        if (dragGrip.value) {
          dragGrip.value.removeEventListener("pointermove", onDragMove);
          dragGrip.value.removeEventListener("pointerup", onDragEnd);
          dragGrip.value.removeEventListener("pointercancel", onDragEnd);
        }
        dragSession = null;
        if (isDragging.value) {
          window.setTimeout(() => {
            isDragging.value = false;
          }, 50);
        }
        scheduleHideActions();
      };
      const onDragMove = (event) => {
        if (!dragSession || event.pointerId !== dragSession.pointerId) {
          return;
        }
        if (!dragSession.moved) {
          const movedX = Math.abs(event.clientX - dragSession.startX);
          const movedY = Math.abs(event.clientY - dragSession.startY);
          if (movedX < DRAG_THRESHOLD && movedY < DRAG_THRESHOLD) {
            return;
          }
          dragSession.moved = true;
          isDragging.value = true;
          isExpanded.value = false;
        }
        setButtonPositionFromPointer(
          event.clientX,
          event.clientY,
          dragSession.pointerOffsetX,
          dragSession.pointerOffsetY
        );
      };
      const onDragEnd = (event) => {
        var _a;
        if ((_a = dragGrip.value) == null ? void 0 : _a.hasPointerCapture(event.pointerId)) {
          dragGrip.value.releasePointerCapture(event.pointerId);
        }
        stopDrag();
      };
      const startDrag = (event) => {
        if (event.button !== 0 || !dragGrip.value || !primaryButton.value) {
          return;
        }
        clearHideActionsTimer();
        const buttonRect = primaryButton.value.getBoundingClientRect();
        dragSession = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          pointerOffsetX: event.clientX - buttonRect.left,
          pointerOffsetY: event.clientY - buttonRect.top,
          moved: false
        };
        dragGrip.value.setPointerCapture(event.pointerId);
        dragGrip.value.addEventListener("pointermove", onDragMove);
        dragGrip.value.addEventListener("pointerup", onDragEnd);
        dragGrip.value.addEventListener("pointercancel", onDragEnd);
      };
      const handlePrimaryClick = () => {
        if (isDragging.value) {
          return;
        }
        clickBtn();
      };
      window.addEventListener("beforeunload", cleanupCharacterListWindow);
      vue.onBeforeUnmount(() => {
        clearHideActionsTimer();
        stopDrag();
        window.removeEventListener("beforeunload", cleanupCharacterListWindow);
        cleanupCharacterListWindow();
      });
      return (_ctx, _cache) => {
        return vue.openBlock(), vue.createBlock(vue.Teleport, { to: "body" }, [
          vue.unref(sideButton).isShow ? (vue.openBlock(), vue.createElementBlock("div", {
            key: 0,
            class: "fixed",
            style: vue.normalizeStyle(overlayStyle.value),
            onMouseenter: showActions,
            onMouseleave: scheduleHideActions
          }, [
            vue.withDirectives(vue.createElementVNode("button", {
              type: "button",
              class: "absolute right-0 flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-lg border-none bg-transparent p-0 transition-colors hover:bg-[#00AEEC] hover:text-white",
              style: vue.normalizeStyle({ bottom: `${vue.unref(topActionBottom)}px` }),
              onClick: _cache[0] || (_cache[0] = ($event) => hideButton())
            }, _cache[3] || (_cache[3] = [
              vue.createElementVNode("svg", {
                t: "1747971885242",
                class: "h-full w-full",
                viewBox: "0 0 1024 1024",
                version: "1.1",
                xmlns: "http://www.w3.org/2000/svg",
                "p-id": "3168",
                width: "200",
                height: "200"
              }, [
                vue.createElementVNode("path", {
                  d: "M938.666667 512c0 235.648-191.018667 426.666667-426.666667 426.666667S85.333333 747.648 85.333333 512 276.352 85.333333 512 85.333333s426.666667 191.018667 426.666667 426.666667z",
                  fill: "#313131",
                  "p-id": "3169"
                }),
                vue.createElementVNode("path", {
                  d: "M635.562667 680.490667a31.786667 31.786667 0 1 0 44.928-44.928L556.928 512l123.562667-123.562667a31.744 31.744 0 1 0-44.928-44.928L512 467.072 388.437333 343.509333a31.786667 31.786667 0 1 0-44.928 44.928L467.072 512l-123.562667 123.562667a31.786667 31.786667 0 0 0 44.928 44.928L512 556.928l123.562667 123.562667z",
                  fill: "#38A2E7",
                  "p-id": "3170"
                })
              ], -1)
            ]), 4), [
              [vue.vShow, isExpanded.value]
            ]),
            vue.withDirectives(vue.createElementVNode("button", {
              type: "button",
              class: "absolute right-0 flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-lg border-none bg-transparent p-0 transition-colors hover:bg-[#00AEEC] hover:text-white",
              style: vue.normalizeStyle({ bottom: `${vue.unref(middleActionBottom)}px` }),
              onClick: _cache[1] || (_cache[1] = ($event) => refresh())
            }, _cache[4] || (_cache[4] = [
              vue.createElementVNode("svg", {
                t: "1747969725611",
                class: "h-full w-full",
                viewBox: "0 0 1024 1024",
                version: "1.1",
                xmlns: "http://www.w3.org/2000/svg",
                "p-id": "44774",
                width: "200",
                height: "200"
              }, [
                vue.createElementVNode("path", {
                  d: "M938.666667 512c0-235.648-191.018667-426.666667-426.666667-426.666667S85.333333 276.352 85.333333 512s191.018667 426.666667 426.666667 426.666667 426.666667-191.018667 426.666667-426.666667z",
                  fill: "#313131",
                  "p-id": "44775"
                }),
                vue.createElementVNode("path", {
                  d: "M318.890667 391.253333a10.666667 10.666667 0 0 1 7.808-17.92h102.741333a7.125333 7.125333 0 0 0 7.082667-7.082666V257.621333a10.666667 10.666667 0 0 1 10.666666-10.666666h136.704a10.666667 10.666667 0 0 1 10.666667 10.666666v108.629334c0 3.925333 3.157333 7.125333 7.125333 7.125333h95.872a10.666667 10.666667 0 0 1 7.936 17.792L523.946667 593.92a10.368 10.368 0 0 1-16.512 0l-188.586667-202.666667z",
                  fill: "#EBC452",
                  "p-id": "44776"
                }),
                vue.createElementVNode("path", {
                  d: "M484.224 632.576a42.666667 42.666667 0 0 0 62.976-0.554667l90.112-100.266666h59.989333a10.666667 10.666667 0 0 1 7.936 17.792l-176.938666 196.864a17.749333 17.749333 0 0 1-26.24 0.256l-183.381334-196.992a10.666667 10.666667 0 0 1 7.808-17.92h63.872l93.866667 100.821333z",
                  fill: "#EBC452",
                  "p-id": "44777"
                })
              ], -1)
            ]), 4), [
              [vue.vShow, isExpanded.value]
            ]),
            vue.createElementVNode("div", {
              ref_key: "primaryButton",
              ref: primaryButton,
              class: "absolute bottom-0 right-0 h-[40px] w-[40px]"
            }, [
              vue.createElementVNode("button", {
                type: "button",
                class: "flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-lg border-none bg-transparent p-0 transition-colors hover:bg-[#00AEEC] hover:text-white",
                onClick: handlePrimaryClick
              }, _cache[5] || (_cache[5] = [
                vue.createElementVNode("svg", {
                  t: "1747969706988",
                  class: "h-full w-full",
                  viewBox: "0 0 1024 1024",
                  version: "1.1",
                  xmlns: "http://www.w3.org/2000/svg",
                  "p-id": "44611",
                  width: "200",
                  height: "200"
                }, [
                  vue.createElementVNode("path", {
                    d: "M938.666667 512c0 235.648-191.018667 426.666667-426.666667 426.666667S85.333333 747.648 85.333333 512 276.352 85.333333 512 85.333333s426.666667 191.018667 426.666667 426.666667z",
                    fill: "#313131",
                    "p-id": "44612"
                  }),
                  vue.createElementVNode("path", {
                    d: "M512 672a160 160 0 1 1 0-320 160 160 0 0 1 0 320zM512 725.333333a213.333333 213.333333 0 1 0 0-426.666666 213.333333 213.333333 0 0 0 0 426.666666z",
                    fill: "#EBC452",
                    "p-id": "44613"
                  })
                ], -1)
              ]))
            ], 512),
            vue.createElementVNode("button", {
              ref_key: "dragGrip",
              ref: dragGrip,
              type: "button",
              title: vue.unref(dragGripTitle),
              "aria-label": vue.unref(dragGripTitle),
              class: "group/drag absolute cursor-grab border-none bg-transparent p-0 active:cursor-grabbing",
              style: dragGripStyle,
              onMouseenter: showActions,
              onMouseleave: scheduleHideActions,
              onPointerdown: vue.withModifiers(startDrag, ["stop", "prevent"]),
              onClick: _cache[2] || (_cache[2] = vue.withModifiers(() => {
              }, ["stop"]))
            }, _cache[6] || (_cache[6] = [
              vue.createElementVNode("span", {
                class: "pointer-events-none absolute right-0 top-1/2 flex h-[18px] w-[12px] -translate-y-1/2 items-center justify-center rounded-l-md bg-[#00AEEC] text-white opacity-0 transition-opacity group-hover/drag:opacity-100",
                "aria-hidden": "true"
              }, [
                vue.createElementVNode("svg", {
                  viewBox: "0 0 12 12",
                  class: "h-[9px] w-[9px]"
                }, [
                  vue.createElementVNode("circle", {
                    cx: "3",
                    cy: "3",
                    r: "1",
                    fill: "currentColor"
                  }),
                  vue.createElementVNode("circle", {
                    cx: "9",
                    cy: "3",
                    r: "1",
                    fill: "currentColor"
                  }),
                  vue.createElementVNode("circle", {
                    cx: "3",
                    cy: "9",
                    r: "1",
                    fill: "currentColor"
                  }),
                  vue.createElementVNode("circle", {
                    cx: "9",
                    cy: "9",
                    r: "1",
                    fill: "currentColor"
                  })
                ])
              ], -1)
            ]), 40, _hoisted_1)
          ], 36)) : vue.createCommentVNode("", true)
        ]);
      };
    }
  });
  const _sfc_main = /* @__PURE__ */ vue.defineComponent({
    __name: "App",
    setup(__props) {
      return (_ctx, _cache) => {
        return vue.openBlock(), vue.createElementBlock(vue.Fragment, null, [
          vue.createVNode(Header),
          vue.createVNode(MegaMenu),
          vue.createVNode(_sfc_main$1)
        ], 64);
      };
    }
  });
  const host = location.host;
  const pathname = location.pathname;
  const currentPageType = () => {
    if (host.includes("miyoushe.com") && pathname.includes("ys/article/")) {
      return "miyousheArticle";
    }
    if (host === "www.miyoushe.com") {
      return "miyoushe";
    }
    if (host === "act.mihoyo.com" && pathname.includes("ys/app/interactive-map")) {
      return "ysMap";
    }
    if (host === "act.mihoyo.com" && pathname.includes("ys/event/calculator")) {
      return "ysCalculator";
    }
    return "mihoyo";
  };
  const isYsCalculator = () => currentPageType() === "ysCalculator";
  const isYsMap = () => currentPageType() === "ysMap";
  const isMiyousheArticle = () => currentPageType() === "miyousheArticle";
  class ArticleImageUpgrader {
    constructor() {
      __publicField(this, "selector", ".mhy-article-page .ql-image .ql-image-box img");
      __publicField(this, "observer", null);
    }
    processImage(img) {
      const largeSrc = img.getAttribute("large");
      const currentSrc = img.getAttribute("src");
      if (!largeSrc) return;
      if (currentSrc !== largeSrc || img.dataset.upgraded !== largeSrc) {
        img.setAttribute("src", largeSrc);
        img.removeAttribute("srcset");
        img.dataset.upgraded = largeSrc;
        console.log("Better Miyoushe: [Delayed Sync] Image upgraded ✅");
      }
    }
    scan() {
      document.querySelectorAll(this.selector).forEach((el) => {
        this.processImage(el);
      });
    }
    // 接收一个延迟参数，默认为 500ms
    init(delay = 500) {
      if (!isMiyousheArticle()) return;
      setTimeout(() => {
        console.log(`Better Miyoushe: Module started after ${delay}ms delay.`);
        this.scan();
        this.observer = new MutationObserver((mutations) => {
          for (const mutation of mutations) {
            if (mutation.type === "attributes" && mutation.target instanceof HTMLImageElement) {
              this.processImage(mutation.target);
            } else if (mutation.addedNodes.length > 0) {
              mutation.addedNodes.forEach((node) => {
                if (node instanceof HTMLElement) {
                  const imgs = node.querySelectorAll(this.selector);
                  imgs.forEach((img) => this.processImage(img));
                }
              });
            }
          }
        });
        this.observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ["src", "large"]
        });
      }, delay);
    }
  }
  const initArticleModule = () => {
    const upgrader = new ArticleImageUpgrader();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => upgrader.init(10));
    } else {
      upgrader.init(10);
    }
  };
  const panelSelector = ".mhy-reply-box__emoticon";
  const setSelector = ".mhy-emoticon__set";
  const setIconSelector = ".mhy-emoticon__seticon";
  const expandedClass = "better-miyoushe-emoticon--expanded";
  const customListClass = "better-miyoushe-emoticon__setlist";
  const waitForRender = () => new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
  const isVisible = (element) => {
    const rect = element.getBoundingClientRect();
    return getComputedStyle(element).display !== "none" && rect.width > 0 && rect.height > 0;
  };
  const readCurrentPage = (panel) => ({
    icons: Array.from(
      panel.querySelectorAll(`${setSelector} ${setIconSelector}`),
      (icon) => icon.getAttribute("style") ?? ""
    )
  });
  const isPagerDisabled = (panel, selector) => {
    var _a;
    return ((_a = panel.querySelector(selector)) == null ? void 0 : _a.classList.contains("mhy-emoticon__pagerbtn--disabled")) ?? true;
  };
  class EmoticonSetExpander {
    constructor() {
      __publicField(this, "states", /* @__PURE__ */ new WeakMap());
      __publicField(this, "observer", null);
    }
    init() {
      if (!isMiyousheArticle()) return;
      this.scan();
      this.observer = new MutationObserver(() => this.scan());
      this.observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class", "style"]
      });
    }
    scan() {
      document.querySelectorAll(panelSelector).forEach((panel) => {
        if (!isVisible(panel) || this.states.has(panel)) return;
        void this.expand(panel);
      });
    }
    async expand(panel) {
      var _a, _b, _c;
      const bottom = panel.querySelector(".mhy-emoticon__bottom");
      const nativeList = panel.querySelector(".mhy-emoticon__setlist");
      if (!bottom || !nativeList) return;
      const customList = document.createElement("div");
      customList.className = customListClass;
      bottom.insertBefore(customList, nativeList);
      const state = {
        pages: [],
        currentPage: 0,
        customList,
        isCollecting: true
      };
      this.states.set(panel, state);
      const initialPage = readCurrentPage(panel);
      const initialSelectedIndex = Array.from(panel.querySelectorAll(setSelector)).findIndex(
        (set) => set.classList.contains("mhy-emoticon__set--selected")
      );
      const seenPages = /* @__PURE__ */ new Set();
      while (!isPagerDisabled(panel, ".mhy-emoticon__prev")) {
        (_a = panel.querySelector(".mhy-emoticon__prev")) == null ? void 0 : _a.click();
        await waitForRender();
      }
      while (true) {
        const page = readCurrentPage(panel);
        const pageKey = page.icons.join("|");
        if (!page.icons.length || seenPages.has(pageKey)) break;
        seenPages.add(pageKey);
        state.pages.push(page);
        if (isPagerDisabled(panel, ".mhy-emoticon__next")) break;
        (_b = panel.querySelector(".mhy-emoticon__next")) == null ? void 0 : _b.click();
        state.currentPage += 1;
        await waitForRender();
      }
      const initialPageIndex = state.pages.findIndex((page) => page.icons.join("|") === initialPage.icons.join("|"));
      await this.goToPage(panel, Math.max(initialPageIndex, 0));
      if (initialSelectedIndex >= 0) {
        (_c = panel.querySelectorAll(setSelector)[initialSelectedIndex]) == null ? void 0 : _c.click();
      }
      state.currentPage = Math.max(initialPageIndex, 0);
      state.isCollecting = false;
      this.render(panel, state);
    }
    async goToPage(panel, pageIndex) {
      var _a;
      const state = this.states.get(panel);
      if (!state || state.currentPage === pageIndex) return;
      const direction = pageIndex > state.currentPage ? ".mhy-emoticon__next" : ".mhy-emoticon__prev";
      while (state.currentPage !== pageIndex) {
        if (isPagerDisabled(panel, direction)) break;
        (_a = panel.querySelector(direction)) == null ? void 0 : _a.click();
        state.currentPage += pageIndex > state.currentPage ? 1 : -1;
        await waitForRender();
      }
    }
    render(panel, state) {
      state.customList.replaceChildren();
      state.pages.forEach((page, pageIndex) => {
        page.icons.forEach((iconStyle, iconIndex) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "better-miyoushe-emoticon__set";
          button.setAttribute(
            "aria-label",
            "Emoticon set " + (this.getFlatIndex(state, pageIndex, iconIndex) + 1)
          );
          button.setAttribute("style", iconStyle);
          button.addEventListener("click", () => {
            void this.select(panel, state, pageIndex, iconIndex);
          });
          state.customList.append(button);
        });
      });
      panel.classList.add(expandedClass);
      this.updateSelected(panel, state);
    }
    async select(panel, state, pageIndex, iconIndex) {
      var _a;
      if (state.isCollecting) return;
      await this.goToPage(panel, pageIndex);
      (_a = panel.querySelectorAll(setSelector)[iconIndex]) == null ? void 0 : _a.click();
      this.updateSelected(panel, state, pageIndex, iconIndex);
    }
    getFlatIndex(state, pageIndex, iconIndex) {
      return state.pages.slice(0, pageIndex).reduce((total, page) => total + page.icons.length, 0) + iconIndex;
    }
    updateSelected(panel, state, pageIndex = state.currentPage, iconIndex) {
      const nativeSelectedIndex = Array.from(panel.querySelectorAll(setSelector)).findIndex(
        (set) => set.classList.contains("mhy-emoticon__set--selected")
      );
      const selectedIndex = iconIndex ?? nativeSelectedIndex;
      Array.from(state.customList.children).forEach((button, index) => {
        const isSelected = index === this.getFlatIndex(state, pageIndex, selectedIndex);
        button.classList.toggle("better-miyoushe-emoticon__set--selected", isSelected);
      });
    }
  }
  const initEmoticonModule = () => {
    const expander = new EmoticonSetExpander();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => expander.init(), { once: true });
    } else {
      expander.init();
    }
  };
  const menu = () => {
    const showListPanle = characterPanelStore();
    if (isYsMap()) {
      showListPanle.isShow = false;
      return;
    }
    _GM_registerMenuCommand("切换侧边按钮显示状态", () => {
      showListPanle.isShow ? showListPanle.hide() : showListPanle.show();
    });
    if (!isYsCalculator()) {
      _GM_registerMenuCommand("刷新角色列表", async () => {
        const user = await getUserGameRolesByToken();
        await fetchUserCharactorList(user.game_uid, user.region);
      });
    }
  };
  const main = async () => {
    const app = vue.createApp(_sfc_main);
    const pinia$1 = pinia.createPinia();
    app.use(pinia$1);
    app.mount(
      (() => {
        setTimeout(async () => {
          let listStr = localStorage.getItem(STORGE_CHARACTER_LIST);
          if (listStr != null || listStr != "[]") {
            console.log("<<<<<<------------------better-miyoushe skip request");
            return;
          }
          const user = await getUserGameRolesByToken();
          await fetchUserCharactorList(user.game_uid, user.region);
        }, 0);
        const app2 = document.createElement("div");
        app2.id = "make-miyoushe-great-again";
        document.body.append(app2);
        return app2;
      })()
    );
  };
  main();
  menu();
  overrideXHR();
  initArticleModule();
  initEmoticonModule();

})(Vue, Pinia);