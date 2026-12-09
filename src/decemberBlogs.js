// SEO metadata for December CMS posts; the public API does not expose these fields.
export const DECEMBER_BLOGS = Object.freeze([
  {
    "id": 115,
    "slug": "goethe-testdaf-telc-german-exam-guide",
    "apiSlug": "goethe,-testdaf-and-telc:-a-bilingual-guide-to-german-exams",
    "title": "Goethe, TestDaF & telc: A Bilingual Guide to German Exams",
    "seoTitle": "Goethe, TestDaF & telc: A Bilingual Guide to German Exams",
    "description": "Compare Goethe-Zertifikat, TestDaF and telc exam levels, formats and scoring in this English–German guide for students in India.",
    "excerpt": "Compare Goethe-Zertifikat, TestDaF and telc exam levels, formats and scoring in this English–German guide for students in India.",
    "image": "https://api.langmainternational.com/public/normal_images/1796809955.png"
  },
  {
    "id": 112,
    "slug": "golden-visa-a-buyer-s-guide-in-new-delhi",
    "apiSlug": "golden-visa:-a-buyer's-guide-for-investors-in-new-delhi",
    "title": "Golden visa: a buyer's guide for investors in New Delhi",
    "seoTitle": "Golden Visa Buyer's Guide: Residency Rights in New Delhi",
    "description": "Explore golden visa rights, investment risks and renewal questions with Langma International's educational buyer's guide for readers in New Delhi.",
    "excerpt": "Understand which residence rights, eligibility conditions and continuing obligations matter before committing money to an overseas investment route.",
    "image": "https://api.langmainternational.com/public/normal_images/1796802659.jpg"
  },
  {
    "id": 113,
    "slug": "top-5-translation-services-checks-for-teams-in-delhi",
    "apiSlug": "top-5-translation-services-checks-for-teams-in-delhi",
    "title": "Top 5 translation services checks for teams in Delhi",
    "seoTitle": "Translation Services: 5 Practical Checks for Delhi Teams",
    "description": "Use five translation services checks from Langma International to decide whether your Delhi team needs translated material, language training or both.",
    "excerpt": "For team leaders deciding whether multilingual work needs finished translations, better staff communication or separate arrangements for both.",
    "image": "https://api.langmainternational.com/public/normal_images/1796802695.jpg"
  },
  {
    "id": 114,
    "slug": "korean-classes-enquiry-in-south-extension-new-delhi",
    "apiSlug": "choosing-korean-classes-in-delhi:-what-to-clarify-before-you-enquire",
    "title": "Choosing Korean classes in Delhi: what to clarify before you enquire",
    "seoTitle": "Korean Classes in Delhi: a South Extension Enquiry Guide",
    "description": "Considering Korean classes in Delhi? Clarify your level, learning goal and attendance needs before enquiring with Langma International in South Extension.",
    "excerpt": "For learners considering South Extension, New Delhi, this guide separates learning goals, starting skills and attendance needs so you can make a focused course enquiry.",
    "image": "https://api.langmainternational.com/public/normal_images/1796802703.jpg"
  }
]);

const byPublicSlug = new Map(DECEMBER_BLOGS.map((post) => [post.slug, post]));
export const getDecemberBlog = (slug) => byPublicSlug.get(slug);

export function includeDecemberBlogs(blogs = []) {
  return [
    ...DECEMBER_BLOGS,
    ...blogs.filter((blog) => !DECEMBER_BLOGS.some((post) =>
      blog.slug === post.slug || blog.slug === post.apiSlug || blog.id === post.id
    )),
  ];
}
