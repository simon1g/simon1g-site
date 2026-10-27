import { jsx, jsxs } from "react/jsx-runtime";
import "react";
import { useTranslation } from "react-i18next";
const Privacy = () => {
  const { t, i18n } = useTranslation();
  const privacy = t("privacy", { returnObjects: true });
  const privacyDate = i18n.resolvedLanguage?.startsWith("pl") ? "27 października 2026" : "27 October 2026";
  const renderSection = (title, content, items = null, table = null) => /* @__PURE__ */ jsxs("div", { className: "privacy-section", children: [
    /* @__PURE__ */ jsx("h2", { children: title }),
    content && /* @__PURE__ */ jsx("p", { children: content }),
    items && /* @__PURE__ */ jsx("ul", { children: items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) }),
    table && /* @__PURE__ */ jsxs("table", { className: "privacy-table", children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: table.headers.map((header, idx) => /* @__PURE__ */ jsx("th", { children: header }, idx)) }) }),
      /* @__PURE__ */ jsx("tbody", { children: table.rows.map((row, rowIdx) => /* @__PURE__ */ jsx("tr", { children: row.map((cell, cellIdx) => /* @__PURE__ */ jsx("td", { children: cell }, cellIdx)) }, rowIdx)) })
    ] })
  ] });
  return /* @__PURE__ */ jsx("div", { className: "privacy-container", children: /* @__PURE__ */ jsxs("div", { className: "privacy-content", children: [
    /* @__PURE__ */ jsx("h1", { children: privacy.title }),
    /* @__PURE__ */ jsxs("p", { className: "privacy-last-updated", children: [
      privacy.lastUpdated,
      ": ",
      privacyDate
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "privacy-section", children: [
      /* @__PURE__ */ jsx("h2", { children: privacy.section1 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section1_text1 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section1_text2 }),
      /* @__PURE__ */ jsx("p", { className: "privacy-highlight", children: privacy.dataController })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "privacy-section", children: [
      /* @__PURE__ */ jsx("h2", { children: privacy.section2 }),
      /* @__PURE__ */ jsx("h3", { children: privacy.section2_1 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section2_1_text }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section2_1_items) && privacy.section2_1_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) }),
      /* @__PURE__ */ jsx("p", { children: privacy.section2_1_note }),
      /* @__PURE__ */ jsx("h3", { children: privacy.section2_2 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section2_2_text }),
      /* @__PURE__ */ jsx("h3", { children: privacy.section2_3 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section2_3_text }),
      privacy.table_data && privacy.table_data[0] && /* @__PURE__ */ jsxs("table", { className: "privacy-table", children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: privacy.table_data[0].headers.map((header, idx) => /* @__PURE__ */ jsx("th", { children: header }, idx)) }) }),
        /* @__PURE__ */ jsx("tbody", { children: privacy.table_data[0].rows.map((row, rowIdx) => /* @__PURE__ */ jsx("tr", { children: row.map((cell, cellIdx) => /* @__PURE__ */ jsx("td", { children: cell }, cellIdx)) }, rowIdx)) })
      ] }),
      /* @__PURE__ */ jsx("p", { children: privacy.section2_3_note }),
      /* @__PURE__ */ jsx("h3", { children: privacy.section2_4 }),
      /* @__PURE__ */ jsx("h4", { children: privacy.section2_4_1 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section2_4_1_intro }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section2_4_1_items) && privacy.section2_4_1_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) }),
      /* @__PURE__ */ jsx("p", { children: privacy.section2_4_1_privacy }),
      /* @__PURE__ */ jsx("h4", { children: privacy.section2_4_2 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section2_4_2_intro }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section2_4_2_items) && privacy.section2_4_2_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) }),
      /* @__PURE__ */ jsx("p", { children: privacy.section2_4_2_note }),
      /* @__PURE__ */ jsx("p", { children: privacy.section2_4_2_privacy })
    ] }),
    renderSection(privacy.section3, privacy.section3_text, privacy.section3_items),
    /* @__PURE__ */ jsxs("div", { className: "privacy-section", children: [
      /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("strong", { children: privacy.section3_important }) }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section3_not_items) && privacy.section3_not_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "privacy-section", children: [
      /* @__PURE__ */ jsx("h2", { children: privacy.section4 }),
      /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("strong", { children: privacy.section4_intro }) }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section4_items) && privacy.section4_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) }),
      /* @__PURE__ */ jsx("p", { children: privacy.section4_note })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "privacy-section", children: [
      /* @__PURE__ */ jsx("h2", { children: privacy.section5 }),
      /* @__PURE__ */ jsx("h3", { children: privacy.section5_1 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section5_1_text }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section5_1_items) && privacy.section5_1_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) }),
      /* @__PURE__ */ jsx("p", { children: privacy.section5_1_link }),
      /* @__PURE__ */ jsx("h3", { children: privacy.section5_2 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section5_2_text }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section5_2_items) && privacy.section5_2_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) }),
      /* @__PURE__ */ jsx("p", { children: privacy.section5_2_note }),
      /* @__PURE__ */ jsx("h3", { children: privacy.section5_3 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section5_3_text })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "privacy-section", children: [
      /* @__PURE__ */ jsx("h2", { children: privacy.section6 }),
      /* @__PURE__ */ jsx("h3", { children: privacy.section6_1 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section6_1_text }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section6_1_items) && privacy.section6_1_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) }),
      /* @__PURE__ */ jsx("p", { children: privacy.section6_1_contact }),
      /* @__PURE__ */ jsx("h3", { children: privacy.section6_2 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section6_2_text }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section6_2_items) && privacy.section6_2_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) }),
      /* @__PURE__ */ jsx("p", { children: privacy.section6_2_contact }),
      /* @__PURE__ */ jsx("h3", { children: privacy.section6_3 }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section6_3_items) && privacy.section6_3_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "privacy-section", children: [
      /* @__PURE__ */ jsx("h2", { children: privacy.section7 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section7_text }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section7_items) && privacy.section7_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) }),
      /* @__PURE__ */ jsx("p", { children: privacy.section7_note })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "privacy-section", children: [
      /* @__PURE__ */ jsx("h2", { children: privacy.section8 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section8_text }),
      privacy.table_data && privacy.table_data[1] && /* @__PURE__ */ jsxs("table", { className: "privacy-table", children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: privacy.table_data[1].headers.map((header, idx) => /* @__PURE__ */ jsx("th", { children: header }, idx)) }) }),
        /* @__PURE__ */ jsx("tbody", { children: privacy.table_data[1].rows.map((row, rowIdx) => /* @__PURE__ */ jsx("tr", { children: row.map((cell, cellIdx) => /* @__PURE__ */ jsx("td", { children: cell }, cellIdx)) }, rowIdx)) })
      ] })
    ] }),
    renderSection(privacy.section9, privacy.section9_text),
    renderSection(privacy.section10, privacy.section10_text),
    renderSection(privacy.section11, privacy.section11_text),
    /* @__PURE__ */ jsxs("div", { className: "privacy-section", children: [
      /* @__PURE__ */ jsx("h2", { children: privacy.section12 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section12_text }),
      /* @__PURE__ */ jsx("p", { className: "privacy-contact", children: /* @__PURE__ */ jsx("strong", { children: privacy.section12_controller }) }),
      /* @__PURE__ */ jsx("p", { className: "privacy-contact", children: /* @__PURE__ */ jsx("strong", { children: privacy.section12_email }) }),
      /* @__PURE__ */ jsx("p", { children: privacy.section12_response })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "privacy-section", children: [
      /* @__PURE__ */ jsx("h2", { children: privacy.section13 }),
      /* @__PURE__ */ jsx("h3", { children: privacy.section13_1 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section13_1_text }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section13_1_items) && privacy.section13_1_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) }),
      /* @__PURE__ */ jsx("p", { children: privacy.section13_1_complaint }),
      /* @__PURE__ */ jsx("p", { children: privacy.section13_1_puodo }),
      /* @__PURE__ */ jsx("h3", { children: privacy.section13_2 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section13_2_text }),
      /* @__PURE__ */ jsx("h3", { children: privacy.section13_3 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section13_3_text }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section13_3_items) && privacy.section13_3_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "privacy-section", children: [
      /* @__PURE__ */ jsx("h2", { children: privacy.section14 }),
      /* @__PURE__ */ jsx("ul", { children: Array.isArray(privacy.section14_items) && privacy.section14_items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "privacy-section", children: [
      /* @__PURE__ */ jsx("h2", { children: privacy.section15 }),
      /* @__PURE__ */ jsx("p", { children: privacy.section15_text })
    ] }),
    /* @__PURE__ */ jsx("footer", { className: "privacy-footer", children: /* @__PURE__ */ jsx("p", { children: privacy.footer_copyright }) })
  ] }) });
};
export {
  Privacy as default
};
