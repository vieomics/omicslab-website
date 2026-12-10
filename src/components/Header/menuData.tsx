import { Menu } from "@/types/menu";
import { TABLER_ICONS } from "./tablerIcons";
import type { Dictionary } from "@/i18n/dictionaries/en";

export default function getMenuData(dict: Dictionary): Menu[] {
  return [
    {
      id: 1,
      title: dict.nav.home,
      path: "/",
      newTab: false,
    },
    {
      id: 2,
      title: dict.nav.about,
      path: "/about",
      newTab: false,
    },
    {
      id: 5,
      title: dict.nav.contact,
      path: "/contact",
      newTab: false,
    },
    {
      id: 51,
      title: dict.nav.guide,
      path: undefined,
      newTab: false,
      submenu: [
        {
          id: 511,
          title: dict.nav.guideWritten,
          path: "/guide",
          svg: TABLER_ICONS["book-2"],
          newTab: false,
        },
        {
          id: 512,
          title: dict.nav.guideVideos,
          path: "/guide/videos",
          svg: TABLER_ICONS["brand-youtube"],
          newTab: false,
        },
      ],
    },
    {
      id: 6,
      title: dict.nav.solutions,
      path: undefined,
      newTab: false,
      submenu: [
        {
          id: 61,
          title: dict.nav.bioinformaticsServices,
          path: "/dich-vu-tin-sinh-hoc",
          svg: TABLER_ICONS["dna-2"],
          newTab: false,
        },
        {
          id: 62,
          title: dict.nav.dataPlatform,
          path: "/solutions/data-platform",
          svg: TABLER_ICONS["app-window"],
          newTab: false,
        },
        {
          id: 63,
          title: dict.nav.pipelinesSoftwares,
          path: "/solutions/custom-solutions",
          svg: TABLER_ICONS["rocket"],
          newTab: false,
        },
        {
          id: 64,
          title: dict.nav.metagenomics,
          path: "/solutions/metagenomics",
          svg: TABLER_ICONS["dna-2"],
          newTab: false,
        },
        {
          id: 65,
          title: dict.nav.methylation,
          path: "/solutions/methylation",
          svg: TABLER_ICONS["dna-2"],
          newTab: false,
        },
        {
          id: 66,
          title: dict.nav.variants,
          path: "/solutions/variants",
          svg: TABLER_ICONS["dna-2"],
          newTab: false,
        },
      ],
    },
    {
      id: 7,
      title: dict.nav.blog,
      path: undefined,
      newTab: false,
      submenu: [
        {
          id: 70,
          title: dict.common.all,
          path: "/blogs",
          svg: TABLER_ICONS["app-window"],
          newTab: false,
        },
        {
          id: 71,
          title: dict.nav.blogHowTos,
          path: "/blogs?tag=how-to",
          svg: TABLER_ICONS["presentation"],
          newTab: false,
        },
        {
          id: 72,
          title: dict.nav.blogArticles,
          path: "/blogs?tag=article",
          svg: TABLER_ICONS["news"],
          newTab: false,
        },
        {
          id: 74,
          title: dict.nav.blogFundamentals,
          path: "/blogs?tag=fundamental",
          svg: TABLER_ICONS["book-2"],
          newTab: false,
        },
        {
          id: 73,
          title: dict.nav.blogProducts,
          path: "/blogs?tag=product",
          svg: TABLER_ICONS["device-desktop"],
          newTab: false,
        },
      ],
    },
    {
      id: 8,
      title: dict.nav.docs,
      path: "https://docs.omicslab.io",
      svg: TABLER_ICONS["file-description"],
      newTab: false,
    },
  ];
}
