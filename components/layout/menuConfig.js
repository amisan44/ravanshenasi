// components/layout/menuConfig.js

export const menuConfig = [
    {
      key: 'home',
      label: 'صفحه اصلی',
      href: '/',
      icon: 'home',
    },
    {
      key: 'services',
      label: 'خدمات',
      icon: 'language',
      submenu: [
        {
          key: 'service1',
          label: 'پرسشنامه ها',
          href: '/questionnaires',
          description: 'این یک متن آزمایشی است.',
          icon: 'globe_book',
        },
        {
          key: 'service2',
          label: 'آزمونها',
          href: '/',
         description: 'این یک متن آزمایشی است.',
          icon: 'paid',
        },
        {
            key: 'service3',
            label: 'نظر سنجی',
            href: '/',
            description: 'این یک متن آزمایشی است.',
            icon: 'captive_portal',
          },
      ],
    },
      {
        key: 'knowledge',
        label: 'پایگاه دانش',
        icon: 'dictionary',
        submenu: [
          {
            key: 'blog',
            label: 'مقالات',
            href: '/blog',
            description: 'بلاگ',
            icon: 'article_person',
          },
          {
            key: 'ticketing',
            label: 'پشتیبانی با تیکت',
            href: '/ticketing',
            description: 'پشتیبانی ',
            icon: 'chat',
          },
          {
            key: 'learnvideo',
            label: 'ویدئو آموزشی',
            href: '/videos',
            description: 'ویدئو های آموزشی',
            icon: 'video_settings',
          },
        ],
      },
    {
      key: 'contact',
      label: 'تماس با ما',
      href: '/contact',
      icon: 'call_log',
    },
  ]
  