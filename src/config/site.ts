export const site = {
  title: 'Hoang Tran',
  tagline: 'Training, Monitoring & Performance Notes',
  description:
    'Ghi chép về tập luyện, theo dõi vận động viên và ra quyết định dựa trên dữ liệu.',
  domain: 'https://emrystran.com',
  tempDomain: 'https://emrys-notes.pages.dev',
  lang: 'vi',
  author: {
    name: 'Hoang Tran',
    email: 'hoangftran125@gmail.com',
    github: 'hoangftran',
    phone: '0915498459',
  },
  logoUrl: 'https://images.icon-icons.com/2070/PNG/512/basketball_icon_125591.png',
  nav: [
    { label: 'Bài viết', href: '/posts/' },
    { label: 'Chủ đề', href: '/tags/' },
    { label: 'Giới thiệu', href: '/about/' },
  ],
  social: {
    email: 'mailto:hoangftran125@gmail.com',
    zalo: 'https://zalo.me/0915498459',
    rss: '/rss.xml',
  },
  giscus: {
    repo: 'hoangftran/hoangtran-blog' as `${string}/${string}`,
    repoId: 'R_kgDOTqJQ4w',
    category: 'General',
    categoryId: 'DIC_kwDOTqJQ484DCeF8',
    mapping: 'pathname',
    reactionsEnabled: '1',
    emitMetadata: '0',
    inputPosition: 'bottom',
    lang: 'vi',
    loading: 'lazy',
  },
  pagefind: true,
} as const;

export type Site = typeof site;
