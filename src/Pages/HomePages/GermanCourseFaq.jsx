import { useEffect } from "react";
import faqs from "./germanCourseFaqs.json";
import "./germanCourseFaq.css";

const columns = [faqs.slice(0, 8), faqs.slice(8)];

export default function GermanCourseFaq() {
  useEffect(() => {
    const script = document.createElement("script");
    script.id = "langma-faq-jsonld";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
    document.head.append(script);
    return () => script.remove();
  }, []);

  return (
    <section id="faq" className="german-course-faq" aria-labelledby="german-course-faq-heading">
      <div className="german-course-faq__inner">
        <div className="german-course-faq__heading">
          <span className="german-course-faq__eyebrow">German Language FAQ</span>
          <h2 id="german-course-faq-heading">Common questions about our German language course.</h2>
        </div>
        <div className="german-course-faq__grid">
          {columns.map((column, group) => (
            <div className="german-course-faq__column" key={group}>
              {column.map(({ question, answer }, index) => (
                <details className="german-course-faq__card" key={question}>
                  <summary>
                    <span className="german-course-faq__number" aria-hidden="true">{String(group * 8 + index + 1).padStart(2, "0")}</span>
                    <span>{question}</span>
                    <span className="german-course-faq__toggle" aria-hidden="true" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
