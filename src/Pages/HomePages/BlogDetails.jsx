import { containContentTables } from "../../responsiveContent.js";
import { getDecemberBlog } from "../../decemberBlogs.js";
import API_BASE from "../../config.js";
import React, { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight } from "lucide-react";
import {
  BLOG_CONTENT_SLUG_ALIASES,
  LEGACY_BLOG_SLUG_REDIRECTS,
} from "../../legacyRouteRedirects.js";
import { getLocalBlogFallback } from "../../blogFallbacks.js";
import { JLPT_NAT_TEST_BLOG_SLUG } from "../../blogContentFormatting.js";
import "./BlogUI.css";

// Content lookup only: keep the published URL and its SEO metadata unchanged.
const JLPT_CMS_SLUG = "jlpt-vs-nat-test:-differences,-exam-pattern,-passing-scores-and-registration-in-india";

// Preserve the published article when its CMS detail URL cannot be loaded.
const GERMAN_INDIA_ARTICLE = Object.freeze({
  "id": 109,
  "slug": "learn-german-language-in-germany-for-indian-students",
  "title": "भारतीय छात्रों को जर्मन भाषा क्यों सीखनी चाहिए? जर्मनी में पढ़ाई, नौकरी और करियर के अवसरों के बारे में जानें",
  "description": "Dreaming of studying or working in Germany? Learn how German language skills can open doors to Ausbildung, higher education, international careers, and permanent residency opportunities with Langma International.",
  "image": "https://api.langmainternational.com/public/normal_images/1796023966.png",
  "contentUrl": "/blog-content/learn-german-language-in-germany-for-indian-students.html"
});

const TOPIK_ARTICLE_SLUG = "topik-exam-syllabus-exam-pattern-passing-marks-preparation-tips";

const MANDARIN_ARTICLE_SLUG = "the-complete-guide-to-mandarin-chinese-yct-hsk-and-medical-chinese";

function formatExamArticle(html, isMandarin) {
  if (!html || typeof DOMParser === "undefined") return html;

  const doc = new DOMParser().parseFromString(html, "text/html");
  const root = doc.body;
  const importWrapper = root.querySelector(':scope > span[id^="docs-internal-guid"]');
  if (importWrapper) importWrapper.replaceWith(...importWrapper.childNodes);

  if (isMandarin) {
    const wrapper = root.querySelector(":scope > article");
    if (wrapper) wrapper.replaceWith(...wrapper.childNodes);
    root.querySelectorAll(":scope > p").forEach((paragraph) => {
      if (!/^\d+\.\s/.test(paragraph.textContent.trim()) ||
          ![...paragraph.querySelectorAll("span")].some((span) => span.style.fontSize === "14pt")) return;
      const heading = doc.createElement("h2");
      heading.append(...paragraph.childNodes);
      paragraph.replaceWith(heading);
    });
    root.querySelectorAll("table").forEach((table) => {
      const header = table.rows[0];
      for (const cell of [...(header?.cells || [])]) {
        if (cell.tagName !== "TD") continue;
        const th = doc.createElement("th");
        th.scope = "col";
        th.colSpan = cell.colSpan;
        th.rowSpan = cell.rowSpan;
        th.append(...cell.childNodes);
        cell.replaceWith(th);
      }
    });
  }

  // Drop document-export formatting, not the bilingual text or its structure.
  root.querySelectorAll("span[style]").forEach((span) => {
    if (/^(?:bold|[6-9]00)$/.test(span.style.fontWeight)) {
      const emphasis = doc.createElement("strong");
      emphasis.append(...span.childNodes);
      span.append(emphasis);
    }
  });
  root.querySelectorAll("[style], [align], [width], [role], [aria-level]").forEach((node) => {
    for (const attr of ["style", "align", "width", "role", "aria-level"]) {
      node.removeAttribute(attr);
    }
  });
  if (isMandarin) {
    const semantic = new Set(["id", "lang", "dir", "scope", "colspan", "rowspan", "span", "href", "src", "alt", "title"]);
    root.querySelectorAll("*").forEach((node) => {
      for (const attr of [...node.attributes]) {
        if (!semantic.has(attr.name)) node.removeAttribute(attr.name);
      }
    });
  }
  root.querySelectorAll("span:not([id]):not([lang])").forEach((span) => {
    span.replaceWith(...span.childNodes);
  });
  root.querySelectorAll(":scope > br").forEach((node) => node.remove());
  root.querySelectorAll("h2").forEach((node) => node.classList.add("blog-exam-section-heading"));

  root.querySelectorAll("p").forEach((paragraph) => {
    const text = paragraph.textContent.trim();
    if (!text && !paragraph.querySelector("img, video, audio, iframe, [id]")) {
      paragraph.remove();
    } else if (/^Q\.\s/i.test(text) && paragraph.parentElement === root) {
      const heading = doc.createElement("h3");
      heading.className = "blog-exam-question";
      heading.append(...paragraph.childNodes);
      paragraph.replaceWith(heading);
    } else if (/^Answer\s*:/i.test(text)) {
      paragraph.classList.add("blog-exam-answer");
    } else if (/^(?:질문|问题)\s*[:：]/.test(text)) {
      paragraph.classList.add("blog-exam-japanese-question");
      paragraph.lang = isMandarin ? "zh-Hans" : "ko";
    } else if (/^(?:답변|答)\s*[:：]/.test(text)) {
      paragraph.classList.add("blog-exam-japanese-answer");
      paragraph.lang = isMandarin ? "zh-Hans" : "ko";
    }
  });

  root.querySelectorAll("table").forEach((table) => {
    table.classList.add("blog-exam-table");
    const wrapper = doc.createElement("div");
    wrapper.className = "blog-exam-table-wrap";
    wrapper.tabIndex = 0;
    wrapper.role = "region";
    wrapper.setAttribute("aria-label", isMandarin ? "Mandarin article table" : "TOPIK article table");
    table.replaceWith(wrapper);
    wrapper.append(table);
  });
  return root.innerHTML;
}

const stripHtml = (value = "") =>
  value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

const BlogDetailPage = () => {
  const { slug } = useParams();
  const decemberBlog = getDecemberBlog(slug);
  const isMandarinArticle = slug === MANDARIN_ARTICLE_SLUG;
  const isExamArticle = slug === TOPIK_ARTICLE_SLUG || isMandarinArticle;
  const isGermanIndiaArticle = slug === GERMAN_INDIA_ARTICLE.slug;
  const isCleanJlptArticle = slug === JLPT_NAT_TEST_BLOG_SLUG;
  const savedArticle = isGermanIndiaArticle ? GERMAN_INDIA_ARTICLE : getLocalBlogFallback(slug);
  const contentSlug = isCleanJlptArticle ? JLPT_CMS_SLUG : BLOG_CONTENT_SLUG_ALIASES[slug] || slug;
  const [blog, setBlog] = useState(null);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchBlogDetail = async () => {
      setLoading(true);
      setBlog(null);
      setRecentBlogs([]);
      setUnavailable(false);
      try {
        if (savedArticle) {
          const response = await fetch(savedArticle.contentUrl);
          if (!response.ok) throw new Error(`Saved article request failed (${response.status})`);
          const content = await response.text();
          if (!content.trim() || /^\s*(?:<!doctype|<html)/i.test(content)) {
            throw new Error("The saved article did not return an HTML fragment");
          }
          if (!active) return;
          setBlog({ ...savedArticle, content });
          setLoading(false);
          try {
            const recentResponse = await fetch(`${API_BASE}/api/home`);
            if (recentResponse.ok) {
              const recent = await recentResponse.json();
              if (active) setRecentBlogs((recent.blogs || []).filter(item =>
                item.slug !== savedArticle.slug && item.slug !== savedArticle.apiSlug &&
                (!isGermanIndiaArticle || item.id !== 107)
              ));
            }
          } catch {
            // Related articles are optional.
          }
          return;
        }
        const response = await fetch(
          `${API_BASE}/api/blog-detail/${encodeURIComponent(contentSlug)}`
        );
        if (!response.ok) {
          setUnavailable(true);
          return;
        }

        const result = await response.json();
        if (!active) return;
        if (!result?.data) {
          setUnavailable(true);
          return;
        }

        setBlog(result.data);
        setRecentBlogs(result.recentBlog || []);
      } catch (error) {
        if (!active) return;
        console.error("Error fetching blog:", error);
        setUnavailable(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    if (contentSlug) fetchBlogDetail();
    return () => { active = false; };
  }, [contentSlug, isGermanIndiaArticle, savedArticle]);

  const articleHtml = useMemo(() => {
    const html = blog?.content || "";
    return isExamArticle ? formatExamArticle(html, isMandarinArticle) : containContentTables(html, "blog-table-scroll", "Article table");
  }, [blog?.content, isExamArticle, isMandarinArticle]);

  const legacyCanonicalSlug = LEGACY_BLOG_SLUG_REDIRECTS[slug];
  if (legacyCanonicalSlug) {
    return <Navigate to={`/blog/${legacyCanonicalSlug}/`} replace />;
  }

  if (loading) {
    return (
      <main className="langma-blog-ui min-h-screen bg-[#F6FAF9] px-5 py-20">
        <div
          className="mx-auto max-w-4xl animate-pulse space-y-5"
          aria-label="Loading article"
          aria-busy="true"
        >
          <div className="h-6 w-32 rounded-full bg-slate-200" />
          <div className="h-14 max-w-3xl rounded-xl bg-slate-200" />
          <div className="h-96 rounded-3xl bg-slate-200" />
        </div>
      </main>
    );
  }

  if (!blog) {
    return (
      <main className="langma-blog-ui flex min-h-[60vh] flex-col items-center justify-center bg-[#F6FAF9] px-5 text-center">
        <BookOpen size={36} className="text-[#16826B]" aria-hidden="true" />
        <h1 className="mt-5 text-3xl font-extrabold text-[#0F2A44]">
          {unavailable ? "Article temporarily unavailable" : "Article not found"}
        </h1>
        <p className="mt-3 max-w-md text-slate-600">
          {unavailable
            ? "We couldn't load this article right now. Please try again later, or browse our latest insights."
            : "This article may have moved. Browse the latest insights to find more guidance from Langma."}
        </p>
        <Link
          to="/blog/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#16826B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#116b59]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Browse all articles
        </Link>
      </main>
    );
  }

  const canonicalSlug = LEGACY_BLOG_SLUG_REDIRECTS[slug] || slug;
  const canonicalUrl = `https://www.langmainternational.com/blog/${encodeURIComponent(canonicalSlug)}/`;
  const metaDescription =
    stripHtml(blog.excerpt || blog.description || blog.content).slice(0, 160) ||
    "Explore practical language learning, exam and career guidance from Langma International.";

  return (
    <main className="langma-blog-ui blog-detail-ui min-h-screen bg-[#F6FAF9] text-[#0F2A44]">
      {!decemberBlog && !savedArticle && !isCleanJlptArticle && <Helmet>
        <title>{blog.title} | Langma International</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={`${blog.title} | Langma International`} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="article" />
        {blog.image && <meta property="og:image" content={blog.image} />}
      </Helmet>}
      <section className="relative isolate overflow-hidden bg-[#0F2A44]">
        {blog.image && (
          <img
            src={blog.image}
            alt=""
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-35"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071A2F]/95 via-[#0F2A44]/85 to-[#0F2A44]/65" />
        <div className="blog-page-gutter blog-detail-hero mx-auto max-w-7xl md:pb-16 md:pt-36">
          <nav
            aria-label="Breadcrumb"
            className="blog-breadcrumb mb-7 flex min-w-0 items-center gap-2 text-sm font-medium text-white/70"
          >
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <ChevronRight size={15} aria-hidden="true" />
            <Link to="/blog/" className="transition hover:text-white">
              Insights
            </Link>
            <ChevronRight size={15} aria-hidden="true" />
            <span className="min-w-0 truncate text-white sm:max-w-sm">
              {blog.title}
            </span>
          </nav>
          <div className="max-w-4xl">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#7DE0C4]">
              Langma insights
            </p>
            <h1 className={`blog-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl${
              isExamArticle ? " blog-heading-compact" : ""
            }`}>
              {blog.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
              {stripHtml(blog.excerpt || blog.description).slice(0, 180) ||
                "Practical ideas and guidance to help you plan your next step with confidence."}
            </p>
          </div>
        </div>
      </section>

      <div className="blog-page-gutter mx-auto max-w-7xl py-9 md:py-14">
        <div className="mb-7">
          <Link
            to="/blog/"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#16826B] transition hover:text-[#0F2A44]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All articles
          </Link>
        </div>
        <div className="blog-detail-grid grid items-start gap-8">
          <article className="min-w-0 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_12px_42px_rgba(15,42,68,0.07)]">
            <div className="flex items-center gap-3 border-b border-slate-100 py-5 blog-article-gutter">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F8F3] text-[#16826B]">
                <BookOpen size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-[#0F2A44]">
                  Langma International
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Insights &amp; guidance
                </p>
              </div>
            </div>
            <div
              className="blog-article-content blog-article-gutter py-7 sm:py-10"
              dangerouslySetInnerHTML={{ __html: articleHtml }}
            />
          </article>

          <aside className="blog-related min-w-0">
            <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_12px_42px_rgba(15,42,68,0.07)] sm:p-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#16826B]">
                Keep exploring
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2A44]">
                Recent articles
              </h2>
              {recentBlogs.length > 0 ? (
                <ul className="mt-6 divide-y divide-slate-100">
                  {recentBlogs.slice(0, 5).map((item, index) => {
                    const itemSlug =
                      LEGACY_BLOG_SLUG_REDIRECTS[item.slug] || item.slug;
                    return (
                      <li key={item.id || item.slug || index} className="py-4 first:pt-0 last:pb-0">
                        <Link
                          to={`/blog/${encodeURIComponent(itemSlug)}/`}
                          className="group flex items-start gap-3"
                        >
                          {item.image && (
                            <img
                              src={item.image}
                              alt=""
                              loading="lazy"
                              className="h-16 w-16 shrink-0 rounded-xl object-cover"
                            />
                          )}
                          <span className="min-w-0 text-sm font-bold leading-5 text-[#0F2A44] transition group-hover:text-[#16826B]">
                            {item.title}
                            <span className="mt-2 flex items-center gap-1 text-xs font-bold text-[#16826B]">
                              Read article
                              <ArrowRight
                                size={13}
                                aria-hidden="true"
                                className="transition-transform group-hover:translate-x-1"
                              />
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-4 text-sm leading-6 text-slate-500">
                  Browse all our language, study and career guidance in one
                  place.
                </p>
              )}
              <Link
                to="/blog/"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#16826B]/25 px-4 py-3 text-sm font-extrabold text-[#16826B] transition hover:border-[#16826B] hover:bg-[#E8F8F3]"
              >
                Explore all insights
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default BlogDetailPage;
