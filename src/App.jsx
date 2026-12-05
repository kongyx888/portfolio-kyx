import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CONTACT_PHONE = '18597889391'
const CONTACT_EMAIL = '19855959173@163.com'

// 视频走 GitHub raw：Cloudflare Pages 对 mp4 不返回 206 且传输慢，导致播放器一直转圈
const VIDEO_BASE = 'https://raw.githubusercontent.com/kongyx888/portfolio-kyx/main/public'

const portfolioCategories = [
  {
    id: 'video',
    no: '01',
    en: 'VIDEO EDITING',
    title: '视频剪辑',
    displayNumber: '01',
    displayUnit: 'VIDEOS',
    description: '知识科普、行业数据、口播与氛围短片，从节奏设计到成片交付。',
    cover: `${VIDEO_BASE}/assets/optimized/cover-video-silver-v2-opt.webp`,
    works: [
      { kind: 'video', title: '蔚来第三季度各省市终端销量', tag: 'DATA VISUAL', src: `${VIDEO_BASE}/assets/portfolio/video/nio-q3-regional-sales-h264.mp4` },
      { kind: 'video', title: '新能源库存电池现象科普', tag: 'EXPLAINER', src: `${VIDEO_BASE}/assets/portfolio/video/ev-battery-inventory-explainer-h264.mp4` },
      { kind: 'video', title: '萤火虫新车机游戏上线', tag: 'PRODUCT', src: `${VIDEO_BASE}/assets/portfolio/video/firefly-in-car-game-h264.mp4` },
      { kind: 'video', title: '人物口播短视频 01', tag: 'TALKING HEAD', src: `${VIDEO_BASE}/assets/portfolio/video/talk-01.mp4` },
      { kind: 'video', title: '人物口播短视频 02', tag: 'TALKING HEAD', src: `${VIDEO_BASE}/assets/portfolio/video/talk-02.mp4` },
      { kind: 'video', title: '网感高考辅导视频', tag: 'EDUCATION', src: `${VIDEO_BASE}/assets/portfolio/video/exam-tutor.mp4` },
      { kind: 'video', title: '英语辅导视频', tag: 'EDUCATION', src: `${VIDEO_BASE}/assets/portfolio/video/english-tutor.mp4` },
      { kind: 'video', title: '氛围感风景短片', tag: 'ATMOSPHERE', src: `${VIDEO_BASE}/assets/portfolio/video/atmosphere.mp4` },
    ],
  },
  {
    id: 'design',
    no: '02',
    en: 'VISUAL DESIGN',
    title: '图片设计',
    displayNumber: '02',
    displayUnit: 'PHOTOS',
    description: '海报、宣传单、公众号封面与会展 EDM 的多场景视觉表达。',
    cover: `${VIDEO_BASE}/assets/portfolio/design/art-poster.jpg`,
    works: [
      { kind: 'image', title: '艺术风海报', tag: 'POSTER', src: `${VIDEO_BASE}/assets/portfolio/design/art-poster.jpg` },
      { kind: 'image', title: '科技风海报', tag: 'POSTER', src: `${VIDEO_BASE}/assets/portfolio/design/tech-poster.jpg` },
      { kind: 'image', title: '商务风海报', tag: 'POSTER', src: `${VIDEO_BASE}/assets/portfolio/design/business-poster.jpg` },
      { kind: 'image', title: '商品宣传单', tag: 'FLYER', src: `${VIDEO_BASE}/assets/portfolio/design/product-flyer.jpg` },
      { kind: 'image', title: '公众号封面', tag: 'WECHAT', src: `${VIDEO_BASE}/assets/portfolio/design/wechat-cover.png` },
      { kind: 'pdf', title: '展会 EDM 邮件营销', tag: 'PDF · VIEW', src: `${VIDEO_BASE}/assets/portfolio/design/exhibition-edm.pdf`, cover: `${VIDEO_BASE}/assets/optimized/exhibition-edm-cover-opt.webp` },
    ],
  },
  {
    id: 'ai',
    no: '03',
    en: 'AIGC',
    title: 'AI作品集',
    displayNumber: '03',
    displayUnit: 'CASES',
    description: 'AI图片设计/AI视频制作/AI skill，用AIGC完成创意视觉表达和项目开发。',
    cover: `${VIDEO_BASE}/assets/optimized/cover-social-silver-v2-opt.webp`,
    groups: [
      {
        title: '图片设计',
        en: 'IMAGE DESIGN',
        cover: `${VIDEO_BASE}/assets/optimized/firefly-practical-cover-opt.webp`,
        description: 'AI 生成海报与视觉物料，覆盖车型营销与功能科普。',
        displayNumber: '08',
        displayUnit: 'POSTERS',
        items: [
          { title: '蔚来ES8 15万销量海报 3', src: `${VIDEO_BASE}/assets/ai-design/nio-es8-sales-3.jpg` },
          { title: '2026小车市场销量对比', src: `${VIDEO_BASE}/assets/ai-design/small-car-sales.jpg` },
          { title: '萤火虫闪崽宣传图', src: `${VIDEO_BASE}/assets/ai-design/firefly-mascot.jpg` },
          { title: '蔚来ES8 15万销量海报 5', src: `${VIDEO_BASE}/assets/ai-design/nio-es8-sales-5.jpg` },
          { title: '蔚来ES8 15万销量海报 2', src: `${VIDEO_BASE}/assets/ai-design/nio-es8-sales-2.jpg` },
          { title: '城市驾驶功能图鉴', src: `${VIDEO_BASE}/assets/ai-design/urban-driving.jpg` },
          { title: '萤火虫「用了不烧心」海报', src: `${VIDEO_BASE}/assets/ai-design/firefly-practical.jpg` },
          { title: '蔚来ES8 海报', src: `${VIDEO_BASE}/assets/ai-design/nio-es8-poster.jpg` },
        ],
      },
      {
        title: '视频制作',
        en: 'VIDEO PRODUCTION',
        cover: `${VIDEO_BASE}/assets/ai-video/wes-anderson-cover.jpg`,
        description: 'AI 辅助视频制作，从脚本到成片交付。',
        displayNumber: '01',
        displayUnit: 'VIDEOS',
        items: [
          { kind: 'video', title: '韦斯安德森风圣诞短片', tag: 'AI FILM', src: `${VIDEO_BASE}/assets/ai-video/wes-anderson-christmas-v2.mp4` },
        ],
      },
      {
        title: '其他AI作品',
        en: 'OTHER AI WORKS',
        cover: `${VIDEO_BASE}/assets/ai-skill/fairy-tale-princess.jpg`,
        description: 'AI Skill 与创意实验作品。',
        displayNumber: '01',
        displayUnit: 'WORKS',
        items: [
          {
            kind: 'skill',
            title: '把照片转化为迪士尼公主动画电影风格的AI Skill',
            en: 'FAIRY TALE PHOTO · AI SKILL',
            src: `${VIDEO_BASE}/assets/ai-skill/fairy-tale-princess.jpg`,
            url: 'https://github.com/kongyx888/fairy-tale-photo',
            description: '上传真人照片，重绘为迪士尼公主动画电影风格的三维童话画面，同时保留人物辨识度、服装与环境特征。',
          },
        ],
      },
    ],
  },
]

const strengths = [
  { no: '01', title: '产品内容策划 | AI 产品营销', en: 'NIO · AI PRODUCT MARKETING', text: '负责飞书「口袋书」小程序的专业内容更新与宣传运营，针对蔚来、乐道 、萤火虫 firefly 不同车型受众进行内容差异化策划与撰写，覆盖“蔚来换电技术”、“冬季用车指南”、“蔚来ES8重走八年来时路”等专业内容；搭建汽车科普组图AI Skill，将底盘技术、磷酸铁锂电池、增程及插混等知识转化为漫画风组图，高效生成UGC视觉素材；' },
  { no: '02', title: '视频内容编导 | 小红书＋B 站＋视频号＋抖音号', en: 'NIO · VIDEO CONTENT', text: '参与用车体验与行业数据等主题短视频，结合网络热梗和市场最新数据从选题、脚本、拍摄到剪辑的完整生产流程，月均参与产出 10+条短视频内容，支持多渠道内容分发，产出6条破3万＋播放爆款，其中2条用AI生图工具制作的海报内容播放量达6万＋。' },
  { no: '03', title: '数据监测与复盘 | 多维表格', en: 'NIO · DATA REVIEW', text: '跟踪曝光、互动等核心指标，定期复盘内容表现及竞品案例，分析选题及内容形式的传播效果，并据此优化选题、呈现方式与分发策略。' },
  { no: '04', title: '协会媒体市场营销', en: 'RX GLOBAL · B2B SALES', text: '开展行业市场调研与渠道资源分析，精准挖掘利基市场内高价值的协会、媒体及行业组织资源，结合展会定位、行业趋势及目标客户画像制定差异化营销策略，通过强调合作双方的业务重合度、匹配度以及合作能带来的丰富互益价值实现精准营销触达。全程跟进 B2B 营销完整流程，涵盖合作伙伴筛选、商务洽谈、方案策划、合同落地及长期维护，推动外部资源转化为展会推广及招商增长动力。聚焦 GMV 增长、招商 ROI 及客户生命周期价值提升，累计促成 18 家行业媒体及 12 家协会签约合作，有效提升招商效率与优质参展资源转化效率。' },
  { no: '05', title: '全媒体矩阵运营与私域营销', en: 'RX GLOBAL · OMNICHANNEL', text: '围绕目标客户及行业用户需求开展私域内容营销与社群运营，通过持续输出行业资讯、展会动态及价值内容增强用户粘性，沉淀潜在客户资源，助力品牌曝光与招商转化。负责集团全触展与显示展官方公众号、视频号、抖音等全媒体平台的日常运营工作，统筹内容策划、账号更新及流量维护，每周总结数据并调整发布策略，策划的单条作品创账号播放峰值（3.5 万）。' },
  { no: '06', title: '海外市场内容推广', en: 'RX GLOBAL · CONTENT', text: '负责主流海外社交媒体平台（Linkedln+YouTube+Twitter）内容的日常发布与账号维护，结合不同平台的内容生态、用户偏好及热点趋势，完成本地化适配、图文编辑与排版，拓展海外用户资源。' },
  { no: '07', title: 'GEO 内容营销与品牌增长', en: '31 CONFERENCE · GEO', text: '在多个主流平台撰写针对 AI 大语言模型的 GEO 文章 100 余篇，内容被主流 AI 平台引用率达 80% 以上，有效提升品牌在 AI 问答及搜索场景中的曝光度与行业权威性。通过用户需求洞察与关键词策略分析，深入研究会展企业核心关注点，包括会展 ROI 分析工具、会展 CRM 系统、参会者画像分析、数字化营销解决方案等，结合 AI 平台高频搜索词及用户提问场景优化标题和内容结构，提升精准流量获取能力，推动潜在线索增长及商业合作转化。' },
  { no: '08', title: '新媒体与视觉运营', en: '31 CONFERENCE · SOCIAL', text: '负责企业新媒体矩阵运营及私域用户触达，通过小红书内容策划、图文创作及数据监测分析，持续优化内容方向与用户互动策略；负责官方公众号内容运营、视觉排版及品牌形象优化。基于用户画像、内容数据反馈及互动指标（阅读量、转发率、互动率等）进行内容迭代，提高品牌触达效率，增强潜在客户认知与私域沉淀能力。' },
  { no: '09', title: '行业研究沉淀', en: '31 CONFERENCE · RESEARCH', text: '撰写并成功中标会展业重要刊物的样刊；核对数万字《英富曼集团标杆案例深度研究报告》的数据与事实；独立完成《31 会议 2025 全年案例 PPT》（155 页）、《2025 会展数字化精彩合集》（53 页）等核心营销资料。通过市场营销视角提炼目标客户核心痛点，围绕企业数字化转型需求呈现一站式数字化会务解决方案，将行业洞察转化为品牌传播素材和销售赋能工具，提升销售线索转化能力。' },
]

function usePortfolioMotion(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      const opening = root.querySelector('.opening')
      if (opening) opening.style.display = 'none'
      return undefined
    }

    document.body.classList.add('motion-lock')
    const context = gsap.context(() => {
      const opening = gsap.timeline({
        defaults: { ease: 'power4.out' },
        onComplete: () => {
          document.body.classList.remove('motion-lock')
          ScrollTrigger.refresh()
        },
      })

      opening
        .from('.opening-kicker', { y: 28, autoAlpha: 0, duration: .9 })
        .from('.opening-word span', { yPercent: 125, rotate: 4, stagger: .07, duration: 1.2, ease: 'expo.out' }, .12)
        .from('.opening-rule', { scaleX: 0, transformOrigin: 'left', duration: 1.1, ease: 'expo.inOut' }, .35)
        .to('.opening-word span', { yPercent: -130, stagger: .035, duration: .78, ease: 'power3.in' }, 1.4)
        .to('.opening-kicker, .opening-rule', { autoAlpha: 0, y: -20, duration: .55, ease: 'power2.in' }, 1.48)
        .to('.opening-panel', { scaleY: 0, transformOrigin: 'top', stagger: .11, duration: 1.25, ease: 'expo.inOut' }, 1.72)
        .fromTo('.hero-art',
          { clipPath: 'inset(42% 10% 42% 10% round 28px)', scaleX: .7, scaleY: 1.08 },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', scaleX: 1, scaleY: 1, duration: 1.9, ease: 'expo.out' },
          1.78,
        )
        .from('.site-header', { y: -60, autoAlpha: 0, duration: 1.1 }, 2.08)
        .from('.hero-bottom > *', { y: 80, autoAlpha: 0, stagger: .13, duration: 1.15 }, 2.2)
        .set('.opening', { display: 'none' })

      gsap.to('.hero-art img', {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.8 },
      })

      gsap.utils.toArray('.section-display').forEach((title) => {
        gsap.from(title, {
          xPercent: -18,
          scaleX: .68,
          clipPath: 'inset(0 100% 0 0)',
          duration: 1.8,
          ease: 'expo.out',
          scrollTrigger: { trigger: title, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray('.motion-heading').forEach((heading) => {
        gsap.from(heading, {
          yPercent: 95,
          skewY: 5,
          scaleX: .86,
          clipPath: 'inset(0 0 100% 0)',
          duration: 1.55,
          ease: 'power4.out',
          scrollTrigger: { trigger: heading, start: 'top 86%', once: true },
        })
      })

      gsap.utils.toArray('.motion-stagger').forEach((group) => {
        const items = Array.from(group.children)
        // 首页作品卡片整组统一淡入，避免错峰位移导致三张卡片高低不齐
        if (group.classList.contains('archive-grid')) {
          gsap.from(items, {
            autoAlpha: 0,
            y: 26,
            duration: .9,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 84%', once: true },
          })
          return
        }
        gsap.from(items, {
          y: 110,
          scale: .94,
          rotateX: 8,
          clipPath: 'inset(100% 0 0 0 round 24px)',
          transformOrigin: 'center bottom',
          stagger: .14,
          duration: 1.35,
          ease: 'power4.out',
          scrollTrigger: { trigger: group, start: 'top 84%', once: true },
        })
      })

      gsap.utils.toArray('.motion-image').forEach((image) => {
        gsap.from(image, {
          scale: 1.18,
          clipPath: 'inset(0 0 100% 0 round 22px)',
          duration: 1.6,
          ease: 'expo.out',
          scrollTrigger: { trigger: image, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray('.archive-card > img').forEach((image) => {
        gsap.to(image, {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1.6 },
        })
      })
    }, root)

    return () => {
      document.body.classList.remove('motion-lock')
      context.revert()
    }
  }, [rootRef])
}

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

// 通用复制：现代 Clipboard API → execCommand 降级 → 选中文本供手动复制
async function copyToClipboard(text, trigger) {
  let copied = false

  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      copied = true
    } catch {
      copied = false
    }
  }

  if (!copied) {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '0'
    textarea.style.left = '0'
    textarea.style.width = '1px'
    textarea.style.height = '1px'
    textarea.style.padding = '0'
    textarea.style.margin = '-1px'
    textarea.style.overflow = 'hidden'
    textarea.style.clip = 'rect(0, 0, 0, 0)'
    textarea.style.border = '0'
    textarea.style.outline = '0'
    document.body.appendChild(textarea)
    const selection = document.getSelection()
    const savedRange = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null
    try {
      if (document.body.focus) document.body.focus()
      textarea.focus({ preventScroll: true })
      textarea.select()
      textarea.setSelectionRange(0, text.length)
      copied = document.execCommand('copy')
    } catch {
      copied = false
    }
    document.body.removeChild(textarea)
    if (savedRange && selection) {
      selection.removeAllRanges()
      selection.addRange(savedRange)
    }
  }

  if (copied) return 'success'

  const wrap = trigger && trigger.closest ? trigger.closest('[data-copy-wrap]') : null
  const valueEl = wrap && wrap.querySelector ? wrap.querySelector('[data-copy-target]') : null
  if (valueEl && document.createRange && window.getSelection) {
    const range = document.createRange()
    range.selectNodeContents(valueEl)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    return 'select'
  }
  return 'error'
}

function ContactButton({ variant }) {
  const wrapRef = useRef(null)
  const copyTimerRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [copyStatus, setCopyStatus] = useState(null)
  const visible = hovered || pinned
  const isHeader = variant === 'header'

  useEffect(() => {
    if (!visible) return undefined
    const onPointerDown = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setHovered(false)
        setPinned(false)
      }
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setHovered(false)
        setPinned(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [visible])

  useEffect(() => () => window.clearTimeout(copyTimerRef.current), [])

  const copyContact = async (text, field, trigger) => {
    const result = await copyToClipboard(text, trigger)
    setCopyStatus(result === 'success' ? field : result)
    window.clearTimeout(copyTimerRef.current)
    copyTimerRef.current = window.setTimeout(() => setCopyStatus(null), 2600)
  }

  return (
    <div
      className={`contact-cta-wrap ${isHeader ? 'header-contact-wrap' : ''}`}
      ref={wrapRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false)
      }}
    >
      <button
        type="button"
        className={isHeader ? 'header-contact' : 'contact-cta'}
        aria-haspopup="dialog"
        aria-expanded={visible}
        onClick={() => {
          if (pinned) {
            setPinned(false)
            setHovered(false)
          } else {
            setPinned(true)
          }
        }}
      >
        {isHeader ? <>LET'S TALK <Arrow /></> : <><span>和我聊聊</span><Arrow diagonal /></>}
      </button>
      <div className={`contact-popover ${visible ? 'visible' : ''}`} role="dialog" aria-label="联系方式" aria-hidden={!visible}>
        <p className="contact-popover-title">CONTACT INFO</p>
        <div className="contact-row" data-copy-wrap>
          <span className="contact-row-label">电话</span>
          <span className="contact-row-value" data-copy-target>{CONTACT_PHONE}</span>
          <button type="button" className="copy-button" onClick={(event) => copyContact(CONTACT_PHONE, 'phone', event.currentTarget)} aria-label="复制电话号码">
            {copyStatus === 'phone' ? '已复制' : '复制'}
          </button>
        </div>
        <div className="contact-row" data-copy-wrap>
          <span className="contact-row-label">邮箱</span>
          <span className="contact-row-value" data-copy-target>{CONTACT_EMAIL}</span>
          <button type="button" className="copy-button" onClick={(event) => copyContact(CONTACT_EMAIL, 'email', event.currentTarget)} aria-label="复制邮箱地址">
            {copyStatus === 'email' ? '已复制' : '复制'}
          </button>
        </div>
        {copyStatus === 'select' && <p className="contact-copy-error" role="status">已为你选中，按 Ctrl / ⌘ + C 复制</p>}
        {copyStatus === 'error' && <p className="contact-copy-error" role="status">复制失败，请手动选择内容</p>}
      </div>
    </div>
  )
}

function ContactLine({ text, href, label }) {
  const [status, setStatus] = useState(null)
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const handleClick = async (event) => {
    const result = await copyToClipboard(text, event.currentTarget)
    setStatus(result)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setStatus(null), 2200)
  }

  const tip = status === 'success'
    ? '已复制'
    : status === 'select'
      ? '已选中，按 Ctrl / ⌘ + C 复制'
      : status === 'error'
        ? '复制失败，请手动选择'
        : '点击即可复制'

  return (
    <span className="contact-line-wrap" data-copy-wrap>
      <button type="button" className="contact-line" onClick={handleClick} aria-label={`复制${label}`}>
        <span className="contact-line-text" data-copy-target>{text}</span>
        <Arrow diagonal />
      </button>
      <span className={`contact-line-tip ${status ? 'copied' : ''}`} role="status">{tip}</span>
    </span>
  )
}

function App() {
  const rootRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState(null)
  const [activeAiGroup, setActiveAiGroup] = useState(null)
  usePortfolioMotion(rootRef)

  useEffect(() => {
    const onScroll = () => document.documentElement.style.setProperty('--scroll-y', `${window.scrollY}px`)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!activeCategory) return undefined
    const onKeyDown = (event) => event.key === 'Escape' && setActiveCategory(null)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeCategory])

  useEffect(() => {
    if (activeCategory !== 'ai') setActiveAiGroup(null)
  }, [activeCategory])

  const closeMenu = () => setMenuOpen(false)
  const activePortfolio = portfolioCategories.find((category) => category.id === activeCategory)

  return (
    <main ref={rootRef}>
      <div className="opening" aria-hidden="true">
        <div className="opening-panels"><i className="opening-panel" /><i className="opening-panel" /><i className="opening-panel" /></div>
        <div className="opening-center">
          <p className="opening-kicker">PERSONAL PORTFOLIO · 2026</p>
          <div className="opening-word">{'MIAKONG'.split('').map((letter, index) => <span key={`${letter}-${index}`}>{letter}</span>)}</div>
          <div className="opening-rule" />
        </div>
      </div>
      <section className="hero" id="home">
        <div className="hero-art" aria-hidden="true">
          <img src={`${VIDEO_BASE}/assets/optimized/hero-liquid-v3-opt.webp`} alt="" />
        </div>
        <div className="hero-floaters" aria-hidden="true">
          <span>✦</span><span>✦</span><span>✦</span><span>✦</span><span>✦</span><span>✦</span>
        </div>
        <div className="hero-shade" />
        <header className="site-header shell">
          <a className="monogram" href="#home" aria-label="返回首页"><strong>KYX</strong><span>孔奕萱</span></a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="打开导航">MENU</button>
          <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="主导航">
            <a href="#about" onClick={closeMenu}>关于我</a>
            <a href="#work" onClick={closeMenu}>精选项目</a>
            <a href="#strengths" onClick={closeMenu}>个人优势</a>
          </nav>
          <ContactButton variant="header" />
        </header>

        <div className="hero-content shell">
          <div className="hero-bottom">
            <p className="hero-signature">MIA KONG · CREATIVE MARKETER</p>
            <p>MARKETING / OPERATIONS / MICE<br />2002 · ENFJ</p>
            <a className="circle-link" href="#work" aria-label="查看精选项目"><Arrow diagonal /></a>
          </div>
        </div>
        <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><i /></div>
      </section>

      <section className="about section shell" id="about">
        <div className="section-index" data-reveal><span>01</span><span>ABOUT ME</span></div>
        <div className="section-display" aria-hidden="true">ABOUT</div>
        <div className="about-grid">
          <div className="portrait-wrap" data-reveal>
            <img className="motion-image" src={`${VIDEO_BASE}/assets/portrait-v2.jpg`} alt="孔奕萱个人照片" />
            <div className="portrait-caption"><span>BASED IN</span><strong>SHANGHAI</strong></div>
          </div>
          <div className="about-copy" data-reveal>
            <p className="mini-title">HELLO, I'M YIXUAN.</p>
            <h2 className="motion-heading">在专业内容与<br />真实增长之间，<br /><em>找到连接。</em></h2>
            <p className="lead">湖南师范大学传播学硕士在读。拥有知名大厂全球总部、头部会展外企集团与龙头数字会展科技公司的市场运营实习经历，具备专业内容制作、新媒体运营、市场洞察、AI产品营销、品牌传播、行业研究、商务洽谈及项目运营等能力，擅长将行业洞察转化为内容、合作与品牌增长。</p>
            <div className="contact-lines">
              <ContactLine text={CONTACT_EMAIL} label="邮箱" />
              <ContactLine text="+86 185 9788 9391" label="电话" />
            </div>
          </div>
        </div>
        <div className="stats motion-stagger" data-reveal>
          <div><strong>100<sup>+</sup></strong><span>行业内容策划发布 / ARTICLES</span></div>
          <div><strong>30<sup>+</sup></strong><span>媒体协会销售经验 / B2B SALES</span></div>
          <div><strong>80<sup>%+</sup></strong><span>AI 主流平台 GEO 引用率 / CITED</span></div>
          <div><strong>130<sup>K</sup></strong><span>单篇最高浏览 / VIEWS</span></div>
        </div>
      </section>

      <section className="work section" id="work">
        <div className="shell">
          <div className="section-index" data-reveal><span>02</span><span>SELECTED WORK</span></div>
          <div className="section-display" aria-hidden="true">PORTFOLIO</div>
          <div className="work-heading" data-reveal>
            <h2 className="motion-heading">个人作品集</h2>
            <p>选择一个板块，查看对应的视频、视觉设计与AI作品案例。</p>
          </div>
          <div className="archive-grid motion-stagger">
            {portfolioCategories.map((category) => (
              <button
                className={`archive-card ${activeCategory === category.id ? 'active' : ''}`}
                key={category.id}
                onClick={() => setActiveCategory(activeCategory === category.id ? null : category.id)}
                aria-expanded={activeCategory === category.id}
                data-reveal
              >
                <img src={category.cover} alt="" />
                <div className="archive-sheen" />
                <div className="archive-top"><span>{category.no}</span><span>{category.en}</span></div>
                <div className="archive-bottom">
                  <div><h3>{category.title}</h3><p>{category.description}</p></div>
                  <div className="archive-count"><strong>{category.displayNumber}</strong><span>{category.displayUnit}</span></div>
                </div>
                <span className="archive-open">{activeCategory === category.id ? '×' : '+'}</span>
              </button>
            ))}
          </div>

          {activePortfolio && (
            <div className="portfolio-modal" role="dialog" aria-modal="true" aria-label={`${activePortfolio.title}作品列表`} onMouseDown={() => setActiveCategory(null)}>
            <div className="portfolio-panel" key={activePortfolio.id} onMouseDown={(event) => event.stopPropagation()}>
              <div className="portfolio-panel-head">
                <div><span>{activePortfolio.en}</span><h3>{activePortfolio.title}</h3></div>
                <button className="pill-action pill-close" onClick={() => setActiveCategory(null)} aria-label="关闭作品列表"><span>CLOSE</span><span aria-hidden="true">×</span></button>
              </div>
              <div className={`portfolio-gallery ${activePortfolio.id}`}>
                {activePortfolio.groups ? (
                  activePortfolio.groups.map((group, groupIndex) => {
                    const expanded = activeAiGroup === group.title
                    return (
                      <Fragment key={group.title}>
                        <button
                          className={`archive-card ai-group ${expanded ? 'expanded' : ''}`}
                          onClick={() => setActiveAiGroup(expanded ? null : group.title)}
                          aria-expanded={expanded}
                        >
                          <img src={group.cover} alt="" />
                          <div className="archive-sheen" />
                          <div className="archive-top"><span>{String(groupIndex + 1).padStart(2, '0')}</span><span>{group.en}</span></div>
                          <div className="archive-bottom">
                            <div><h3>{group.title}</h3><p>{group.description}</p></div>
                            <div className="archive-count"><strong>{group.displayNumber}</strong><span>{group.displayUnit}</span></div>
                          </div>
                          <span className="archive-open">{expanded ? '×' : '+'}</span>
                        </button>
                        {expanded && (
                          <div className="ai-group-detail">
                            {group.items?.length ? (
                              <div className="ai-image-grid">
                                {group.items.map((item) => {
                                  if (item.kind === 'video') return (
                                    <article className="ai-video-item" key={item.src}>
                                      <video controls preload="metadata" playsInline src={item.src} />
                                      <div><span>{item.tag}</span><h4>{item.title}</h4></div>
                                    </article>
                                  )
                                  if (item.kind === 'skill') return (
                                    <article className="ai-skill-item" key={item.url}>
                                      <a className="ai-skill-visual" href={item.src} target="_blank" rel="noreferrer" aria-label={`查看「${item.title}」效果图`}>
                                        <img src={item.src} alt={item.title} />
                                        <span>效果图 · EFFECT</span>
                                      </a>
                                      <div className="ai-skill-body">
                                        <span className="ai-skill-tag">{item.en}</span>
                                        <h4>{item.title}</h4>
                                        <p>{item.description}</p>
                                        <a className="ai-skill-link pill-action" href={item.url} target="_blank" rel="noreferrer">
                                          <span>查看 Skill 仓库</span><Arrow diagonal />
                                        </a>
                                      </div>
                                    </article>
                                  )
                                  return (
                                    <a className="ai-image-item" key={item.src} href={item.src} target="_blank" rel="noreferrer">
                                      <img src={item.src} alt={item.title} />
                                      <span>{item.title}</span>
                                    </a>
                                  )
                                })}
                              </div>
                            ) : (
                              <p className="ai-group-empty">作品整理中</p>
                            )}
                          </div>
                        )}
                      </Fragment>
                    )
                  })
                ) : (
                  activePortfolio.works.map((item, index) => {
                    if (item.kind === 'video') return (
                      <article className="media-work" key={item.src}>
                        <video controls preload="metadata" playsInline src={item.src} />
                        <div><span>{String(index + 1).padStart(2, '0')} · {item.tag}</span><h4>{item.title}</h4></div>
                      </article>
                    )
                    if (item.kind === 'image') return (
                      <a className="media-work" key={item.src} href={item.src} target="_blank" rel="noreferrer">
                        <img src={item.src} alt={item.title} />
                        <div><span>{String(index + 1).padStart(2, '0')} · {item.tag}</span><h4>{item.title}</h4></div>
                      </a>
                    )
                    if (item.kind === 'pdf') return (
                      <a className="media-work pdf-work" key={item.src} href={item.src} target="_blank" rel="noreferrer">
                        <img src={item.cover} alt="" />
                        <div className="pdf-badge">PDF</div>
                        <div><span>{String(index + 1).padStart(2, '0')} · {item.tag}</span><h4>{item.title}</h4></div>
                      </a>
                    )
                    return (
                      <a className="social-work" key={item.platform} href={item.url} target="_blank" rel="noreferrer">
                        <span>{String(index + 1).padStart(2, '0')} · {item.platform}</span>
                        <strong>{item.metric}</strong><h4>{item.title}</h4><Arrow diagonal />
                      </a>
                    )
                  })
                )}
              </div>
            </div>
            </div>
          )}
        </div>
      </section>

      <section className="strengths section shell" id="strengths">
        <div className="section-index" data-reveal><span>03</span><span>MY STRENGTHS</span></div>
        <div className="section-display" aria-hidden="true">EXPERIENCE</div>
        <div className="strength-heading" data-reveal><h2 className="motion-heading">能力不是标签，<br />是解决问题的方式。</h2><p>RESEARCH / STRATEGY / EXECUTION</p></div>
        <div className="experience-group">
          <div className="experience-head" data-reveal>
            <div><span>EXPERIENCE 01</span><h3>蔚来汽车（上海漕河泾总部）</h3></div>
            <div><strong>市场运营</strong><time>2026-08 — 2026-11</time></div>
          </div>
          <div className="strength-grid motion-stagger">
            {strengths.slice(0, 3).map((item) => (
              <article className="strength-card" key={item.no} data-reveal>
                <div className="strength-no">{item.no}</div>
                <div className="strength-icon" aria-hidden="true"><i /><i /></div>
                <h3>{item.title}</h3><span>{item.en}</span><p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="experience-group">
          <div className="experience-head" data-reveal>
            <div><span>EXPERIENCE 02</span><h3>励展博览集团大中华区（上海励扩展览有限公司）</h3></div>
            <div><strong>市场运营</strong><time>2026-04 — 2026-08</time></div>
          </div>
          <div className="strength-grid motion-stagger">
            {strengths.slice(3, 6).map((item) => (
              <article className="strength-card" key={item.no} data-reveal>
                <div className="strength-no">{item.no}</div>
                <div className="strength-icon" aria-hidden="true"><i /><i /></div>
                <h3>{item.title}</h3><span>{item.en}</span><p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="experience-group">
          <div className="experience-head" data-reveal>
            <div><span>EXPERIENCE 03</span><h3>上海八彦图信息科技有限公司（31会议）</h3></div>
            <div><strong>市场运营</strong><time>2025-11 — 2026-02</time></div>
          </div>
          <div className="strength-grid motion-stagger">
            {strengths.slice(6).map((item) => (
              <article className="strength-card" key={item.no} data-reveal>
                <div className="strength-no">{item.no}</div>
                <div className="strength-icon" aria-hidden="true"><i /><i /></div>
                <h3>{item.title}</h3><span>{item.en}</span><p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="contact" id="contact">
        <div className="contact-glow" />
        <div className="contact-inner shell" data-reveal>
          <div className="section-display contact-display" aria-hidden="true">CONTACT</div>
          <p className="kicker">AVAILABLE FOR NEW OPPORTUNITIES</p>
          <h2 className="motion-heading">一起做点<br /><em>有影响力</em>的事。</h2>
          <ContactButton variant="footer" />
        </div>
        <div className="footer-bottom shell">
          <span>© 2026 KONG YIXUAN</span><span>MARKETING · CONTENT · VISUAL</span><a className="pill-action pill-top" href="#home"><span>BACK TO TOP</span><span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </main>
  )
}

export default App
