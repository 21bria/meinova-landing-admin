import type { NavMenu } from "~/types/nav"

export const menusCms: NavMenu[] = [
  {
    heading: 'CMS',
    // require: {
    //   any: [
    //     "landing.view_newsarticle",
    //     "landing.view_newscategory",
    //     "landing.view_newstag",
    //     "landing.view_newstopic",
    //     "landing.view_project",
    //     "landing.view_projectsection",
    //     "landing.view_jobvacancy",
    //     "landing.view_document",
    //     "landing.view_media"
    //   ],
    // },
    items: [
 

      {
        title: 'Articles',
        icon: 'i-lucide-newspaper',
        // require: {
        //   any: [
        //     "landing.view_newsarticle",
        //     "landing.view_newscategory",
        //     "landing.view_newstag",
        //     "landing.landing.view_newstopic",
        //   ]
        // },
        children: [
          {
            title: "Categories",
            icon: "i-lucide-circle",
            link: '/cms/news/categories',
            // require: { any: ["landing.view_newscategory"] },
          },
          {
            title: "Tags",
            icon: "i-lucide-circle",
            link: "/cms/news/tags",
            // require: { any: ["landing.view_newstag"] },
          },
          {
            title: "Topics",
            icon: "i-lucide-circle",
            link: "/cms/news/topics",
            // require: { any: ["landing.view_newstopic"] },
          },
          {
            title: "Articles",
            icon: "i-lucide-circle",
            link: "/cms/news/article",
            // require: { any: ["landing.view_newsarticle"] },
          },
        ],
      },
      // Pages
      {
        title: 'Pages',
        icon: 'i-lucide-files',
        // require: {
        //   any: ["landing.view_page", "landing.view_pagesection"],
        // },
        children: [
          {
            title: "Static",
            icon: "i-lucide-circle",
            link: '/content/page',
            // require: {
            //   any: ["landing.view_page"],
            // },
          },
          {
            title: "Sections",
            icon: "i-lucide-circle",
            link: '/content/sections',
            // require: {
            //   any: ["landing.view_pagesection"],
            // },
          },

        ],
      },
     // Project
      {
        title: 'Projects',
        icon: 'i-lucide-folder-kanban',
        // require: {
        //   any: [
        //     "landing.view_project",
        //     "landing.view_projectsection"
        //   ]
        // },
        children: [
          {
            title: "Page",
            icon: "i-lucide-circle",
            link: '/cms/projects',
            require: { any: ["landing.view_project"] },
          },
          {
            title: "Sections",
            icon: "i-lucide-circle",
            link: "/cms/projects/sections",
            require: { any: ["landing.view_projectsection"] },
          },
        ],
      },
      {
        title: 'Careers',
        icon: 'i-lucide-briefcase-business',
        link: '/careers',
        // require: {
        //   any: ["landing.view_jobvacancy"],
        // },
      },
      {
        title: 'Documents',
        icon: 'i-lucide-files',
        link: '/cms/documents',
        // require: {
        //   any: ["landing.view_document"],
        // },
      },
      {
        title: 'Gallery',
        icon: 'i-lucide-image-play',
        link: '/gallery',
        // require: {
        //   any: ["landing.view_media"],
        // },
      },
    ],
  },
]