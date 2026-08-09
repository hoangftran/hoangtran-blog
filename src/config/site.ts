import favicon from '../../assets/favicon_final.png';

export const site = {
  title: 'Hoang Tran',
  tagline: 'Training, Monitoring & Performance Notes',
  description:
    'Ghi chép về tập luyện, theo dõi vận động viên và ra quyết định dựa trên dữ liệu.',
  domain: 'https://hoangtran-blog.pages.dev',
  tempDomain: 'https://hoangtran-blog.pages.dev',
  lang: 'vi',
  author: {
    name: 'Hoang Tran',
    email: 'hoangftran125@gmail.com',
    github: 'hoangftran',
    phone: '0915498459',
  },
  logoUrl: favicon.src,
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
