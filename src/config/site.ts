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
    email: 'hi@emrystran.com',
    github: 'emrystran',
  },
  nav: [
    { label: 'Bài viết', href: '/posts/' },
    { label: 'Chủ đề', href: '/tags/' },
    { label: 'Giới thiệu', href: '/about/' },
  ],
  social: {
    github: 'https://github.com/emrystran',
    linkedin: 'https://linkedin.com/in/emrystran',
    rss: '/rss.xml',
  },
  giscus: {
    repo: 'hoangftran/hoangtran-blog' as `${string}/${string}`,
    repoId: '',
    category: 'Comments',
    categoryId: '',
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
