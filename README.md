# Rasha · رشا

Bilingual personal portfolio, admin panel, and customer accounts. The public site is static HTML, CSS, and JavaScript. It runs on Vercel and uses a dedicated Supabase project for Auth, content, roles, requests, and storage.

- The public website is served from `https://rasha-portfolio-one.vercel.app/`.
- Owners edit Arabic and English profile information and the profile photograph under **محتوى الصفحات** at `/admin/`. Contacts and social URLs live under **وسائل التواصل**. Published work and media are managed under **معرض الأعمال** and **مكتبة الوسائط**.
- `docs/schema/bootstrap.sql` installs the schema and access policies into an empty Supabase project. It contains no user, catalog, or media records.
- The browser uses the dedicated project's publishable key. SMTP and optional social authentication credentials belong in Supabase, not in source.
- To verify locally, install QA tools with `npm ci --prefix qa --ignore-scripts` and run `JSDOM_PATH="$PWD/qa/node_modules/jsdom" node --test qa/*.test.cjs admin/experience.test.cjs`.

The default monogram can be replaced from the dashboard. The portfolio and contact settings start empty.
