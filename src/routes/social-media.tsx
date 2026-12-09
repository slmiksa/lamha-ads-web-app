import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, Download } from "lucide-react";
import { SiteFooter, StoreButtons } from "@/components/site";
import { useContent } from "@/content/store";

export const Route = createFileRoute("/social-media")({
  head: () => ({
    meta: [
      { title: "تابعنا عبر السوشال ميديا — تطبيق لمحة" },
      {
        name: "description",
        content: "تابع تطبيق لمحة على سناب شات وإنستقرام ومنصة إكس وتيك توك ويوتيوب، وحمّل التطبيق.",
      },
      { property: "og:title", content: "تابعنا عبر السوشال ميديا — تطبيق لمحة" },
      {
        property: "og:description",
        content: "حسابات تطبيق لمحة الرسمية على سناب شات وإنستقرام وإكس وتيك توك ويوتيوب، وروابط تحميل التطبيق.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SocialMediaPage,
});

const SNAPCHAT_PATH =
  "M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z";

const X_PATH =
  "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z";

const TIKTOK_PATH =
  "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z";

const INSTAGRAM_PATH =
  "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.667.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z";

const socials = [
  {
    label: "تابعنا في سناب شات",
    href: "https://snapchat.com/t/K6xnxfZw",
    theme: "social-icon-snap",
    icon: <path d={SNAPCHAT_PATH} />,
  },
  {
    label: "تابعنا في إنستقرام",
    href: "https://www.instagram.com/lamhaads",
    theme: "social-icon-insta",
    icon: <path d={INSTAGRAM_PATH} />,
  },
  {
    label: "تابعنا في منصة إكس",
    href: "https://x.com/lamhaads?s=11",
    theme: "social-icon-dark",
    icon: <path d={X_PATH} />,
  },
  {
    label: "تابعنا في تيك توك",
    href: "https://www.tiktok.com/@lamha.ads?_r=1&_t=ZS-99xGPSmqiPo",
    theme: "social-icon-dark social-icon-tiktok",
    icon: <path d={TIKTOK_PATH} />,
  },
  {
    label: "تابعنا في اليوتيوب",
    href: "https://www.youtube.com/@lamhaksa",
    theme: "social-icon-youtube",
    icon: <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z" />,
  },
];

function SocialMediaPage() {
  const c = useContent();

  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground">
      <main className="relative overflow-hidden px-5 py-10 sm:py-16">
        <div aria-hidden className="mint-grid absolute inset-0 opacity-40" />
        <div className="relative mx-auto grid min-h-[calc(100vh-8rem)] w-full max-w-6xl items-center gap-12 md:grid-cols-[.8fr_1.2fr]">
          <div className="text-center md:text-right">
            <a href="/" aria-label="العودة إلى الرئيسية" className="inline-flex rounded-2xl bg-card p-3 shadow-sm">
              <img src={c.brand.logo} alt="شعار تطبيق لمحة" className="h-auto w-32 sm:w-40" />
            </a>
            <span className="mt-8 block text-sm font-extrabold text-primary">حساباتنا الرسمية</span>
            <h1 className="mt-3 font-display text-4xl font-black leading-tight sm:text-6xl">تابع لمحة<br /><span className="text-primary">وكن أقرب</span></h1>
            <p className="mt-4 text-lg font-bold text-muted-foreground">صُنع لكم</p>
          </div>

          <div className="min-w-0 rounded-2xl border border-border bg-card p-4 shadow-xl sm:p-8">
            <div className="grid w-full gap-3.5 sm:grid-cols-2">
          {socials.map((social, i) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex min-h-20 w-full items-center gap-3 rounded-2xl border border-border bg-background px-3 py-3 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg ${
                i === socials.length - 1 && socials.length % 2 === 1 ? "sm:col-span-2" : ""
              }`}
            >
              <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${social.theme}`}>
                <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
                  {social.icon}
                </svg>
              </span>
              <span className="min-w-0 flex-1 text-right text-sm font-extrabold text-card-foreground sm:text-[15px]">
                {social.label}
              </span>
              <ChevronLeft className="size-5 text-card-foreground/30 transition-transform group-hover:-translate-x-1" />
            </a>
          ))}
            </div>

            <div className="mt-8 flex w-full items-center gap-3">
          <span className="h-px flex-1 bg-border" />
          <span className="inline-flex items-center gap-2 text-sm font-extrabold">
            حمّل التطبيق من هنا
            <Download className="size-4" />
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>

            <div className="mt-5 w-full rounded-2xl bg-primary-soft px-4 py-6">
          <StoreButtons center />
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
      </div>
  );
}