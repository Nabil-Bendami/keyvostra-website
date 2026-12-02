# Keyvostra reference audit

Reference: “Keyvostra Group - الملف المرجعي الشامل للمنظومة ومواكبة الشباب.pdf”, pages 1–4. Status describes the baseline before the existing community-page work; paths point to evidence and subsequent implementation.

| Requirement | Before | Evidence and reference |
| --- | --- | --- |
| Property, investment, sales/rental, feasibility and management; owners and investors | Implemented | `src/pages/Invest.jsx`, `Management.jsx`, `RentSale.jsx`, `BusinessPlan.jsx`; PDF p. 1. |
| Maintenance and older-property restoration; carpentry, plumbing, gypsum, painting, electrical and tiling | Partial | `src/pages/Maintenance.jsx` covers maintenance, plumbing, carpentry, painting and electrical work, but does not explain older-property rehabilitation, gypsum, tiling or training; PDF pp. 1, 3–4. |
| Youth training, graduate integration, idea lab, seminars, volunteering and cultural exchange | Missing | No corresponding public program in routes in `src/App.jsx`; PDF pp. 1–4. |
| Pitch & Coffee, job shadowing, reverse mentoring, financial literacy and professional discipline | Missing | No corresponding content in application routes; PDF p. 3. |
| Lifestyle and local partners across furnishings, fitness, cafés and daily services | Missing | No dedicated content in `src/App.jsx`; PDF pp. 1, 3–4. |
| Arabic and English copy and RTL | Partial | `src/i18n/LanguageProvider.jsx` sets language and direction, and `messages.json` translates existing content; reference-specific copy absent. PDF pp. 3–4. French is also supported. |
| Application fields | Partial | `src/components/ContactForm.jsx` sends general inquiries through FormSubmit, but lacks age, background, city, program and skills/project fields; PDF p. 4. |
| Approved logo | Unclear | PDF p. 1 describes a navy architectural K but the embedded logo itself is a broken image. `src/components/Navbar.jsx` contains an existing drawn mark; its approval cannot be verified. No replacement was invented. |
| Illustrations and captions | Partial / unclear | PDF pp. 2–3 include two rendered illustrations (carpentry and café); five other images are broken placeholders. The two visible images are illustrative rather than evidence of completed work; reuse rights and provenance are unclear, so they were not republished. Existing `public/images` mainly depict properties, not training. |

The `/community` page describes all four pillars, restoration, programs and complementary initiatives in French, English and Arabic. The form uses the existing FormSubmit endpoint, browser validation and the reference fields. The route is linked in the navigation and sitemap. It does not create accounts or guarantee delivery; actual FormSubmit activation and recipient delivery have not been verified. The page presents programs and Lifestyle benefits as a vision or opportunities rather than asserting partners, discounts, dates, certifications or completed activities. Verify availability and approved copy with the organization before representing initiatives as active. No official logo file or image usage rights were supplied.
