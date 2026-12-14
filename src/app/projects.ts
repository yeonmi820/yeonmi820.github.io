export interface ProjectVideo {
  src: string;
  poster: string;
  label: { en: string; zh: string };
}

export interface ProjectAssets {
  title: string;
  slug: string;
  year?: string;
  image?: string;
  coverImage?: string;
  imageFit?: "cover" | "contain";
  hoverImage?: string;
  hoverVideo?: string;
  gameplay?: ProjectVideo;
  clips?: readonly ProjectVideo[];
  gallery?: readonly string[];
}

export interface ProjectCopy {
  description: string;
  tags: string[];
  role?: string;
  overview?: string;
  challenges?: string;
  solution?: string;
}

export const projects = [
  {
    title: "Bunny Adventure 2",
    slug: "bunny-adventure-2",
    image: "/image/bunny-adventure-2.webp",
    imageFit: "contain",
    hoverVideo: "/video/bunny-adventure-2/chasing.mp4",
    gameplay: {
      src: "/video/bunny-adventure-2/burrow.mp4",
      poster: "/video/bunny-adventure-2/burrow.jpg",
      label: {
        en: "Escaping the burrow by pulling a branch loose to move a boulder",
        zh: "兔子拖动树枝，让巨石滚落，逃出地洞",
      },
    },
    clips: [
      {
        src: "/video/bunny-adventure-2/dragging.mp4",
        poster: "/video/bunny-adventure-2/dragging.jpg",
        label: { en: "Dragging a branch", zh: "拖动树枝" },
      },
      {
        src: "/video/bunny-adventure-2/popout.mp4",
        poster: "/video/bunny-adventure-2/popout.jpg",
        label: { en: "An ambush in the grass", zh: "草丛里的伏击" },
      },
    ],
  },
  {
    title: "AVEngine",
    slug: "avengine",
    image: "/image/avegine1.png",
    hoverImage: "/image/avegine2.jpg",
    year: "2026",
    gallery: ["/image/avegine1.png", "/image/avegine2.jpg"],
  },
  {
    title: "MPC",
    slug: "mpc",
    image: "/image/MPC1.png",
    coverImage: "/image/MPC-cover.webp",
    hoverImage: "/image/MPC3.png",
    year: "2026",
    gallery: ["/image/MPC1.png", "/image/MPC3.png"],
  },
  {
    title: "No Comment",
    slug: "no-comment",
    image: "/image/Nocomment1.png",
    hoverImage: "/image/Nocomment2.png",
    year: "2026",
    gallery: ["/image/Nocomment1.png", "/image/Nocomment2.png"],
  },
  {
    title: "Realm of Seasons",
    slug: "realm-of-seasons",
    image: "/image/seasons1.png",
    hoverImage: "/image/seasons2.JPG",
    year: "2025",
    gallery: ["/image/seasons1.png", "/image/seasons2.JPG"],
  },
  {
    title: "PHOBOS",
    slug: "phobos",
    image: "/image/Phobos1.png",
    hoverImage: "/image/Phobos2.png",
    year: "2025",
    gallery: ["/image/Phobos1.png", "/image/Phobos2.png"],
  },
  {
    title: "Case Study",
    slug: "case-study",
    image: "/image/ITT_Screen1.jpg",
    hoverImage: "/image/ITT_Screen2.jpg",
    year: "2025",
    gallery: ["/image/ITT_Screen1.jpg", "/image/ITT_Screen2.jpg"],
  },
] as const satisfies readonly ProjectAssets[];

export type ProjectSlug = (typeof projects)[number]["slug"];
