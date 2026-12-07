export function containContentTables(html, wrapperClass, label) {
  if (!/<table\b/i.test(html) || typeof DOMParser === "undefined") return html;

  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.body.querySelectorAll("table").forEach((table, index) => {
    if (table.closest(`.${wrapperClass}, .blog-exam-table-wrap`)) return;
    const wrapper = doc.createElement("div");
    wrapper.className = wrapperClass;
    wrapper.tabIndex = 0;
    wrapper.setAttribute("role", "region");
    wrapper.setAttribute("aria-label", `${label} ${index + 1}`);
    table.replaceWith(wrapper);
    wrapper.append(table);
  });
  return doc.body.innerHTML;
}
