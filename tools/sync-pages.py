"""Build the existing secondary routes from the shared public header/footer."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
home = (ROOT / 'index.html').read_text()
header = re.search(r'<header class="site-header">[\s\S]*?</header>', home).group(0)
footer = home[home.index('<footer class="site-footer">'):home.index('</body>')]
for old, new in [('href="#services"', 'href="/services.html"'), ('href="#portfolio"', 'href="/work/"'), ('href="#about"', 'href="/#about"'), ('href="#contact"', 'href="/#contact"'), ('href="#process"', 'href="/#process"'), ('href="services.html"', 'href="/services.html"'), ('href="work/"', 'href="/work/"'), ('href="blog/"', 'href="/blog/"'), ('src="assets/', 'src="/assets/')]:
    header = header.replace(old, new)
    footer = footer.replace(old, new)

services = re.search(r'<section class="section services-overview"[\s\S]*?</section>', home).group(0)
services = re.sub(r'<div class="section-heading">[\s\S]*?</div>\s*<div class="practice-grid">', '<div class="practice-grid">', services, count=1)
services = services.replace('aria-labelledby="servicesTitle"', 'aria-label="خدماتي" data-aria-en="My services"')
services = services.replace('</section>', '<div class="service-contact"><a class="btn btn-ink" href="/#contact" data-en="Talk about your project">احكي لي عن مشروعك</a></div></section>')

pages = [
    ('services.html', 'services', '', 'خدمات رشا | RASHA', 'التصميم الجرافيكي والفيديو والتسويق الإلكتروني مع رشا.', 'SERVICES', 'كيف بقدر أساعدك؟', 'What I can help with', 'تصميم ومحتوى وحملات لمشروعك. احكي لي عن فكرتك ونحدد الخطوة المناسبة سوا.', 'Design, content and campaigns for your project. Tell me about your idea and we can work out the next step.', services),
    ('work/index.html', 'work', '', 'أعمال رشا', 'أعمال رشا المنشورة في التصميم والتسويق والمحتوى.', 'SELECTED WORK', 'أعمالي', 'My work', 'مشاريع في التصميم والهوية والحملات الإعلانية.', 'Projects in design, branding and advertising.', '<section class="section"><div id="portfolioFilters" class="service-filters portfolio-filters"></div><div id="portfolioList" class="cms-grid" aria-live="polite"></div><p><a class="btn btn-secondary" href="https://www.facebook.com/p/Rashfa-Group-61593532286359/" target="_blank" rel="noopener noreferrer" data-en="View Rashfa Group posts on Facebook">شاهد منشورات Rashfa Group على فيسبوك</a></p></section>'),
    ('videos/index.html', 'videos', '', 'الفيديو والإنتاج المرئي | رشا', 'أعمال الفيديو والمونتاج المنشورة من رشا.', 'MOTION & STORIES', 'أفكار تتحرّك.', 'Ideas in motion.', 'أعمالي في الفيديو والمونتاج وصناعة المحتوى المرئي.', 'Video, editing and visual storytelling from RASHA.', '<section class="section"><div id="videoList" class="cms-grid" aria-live="polite"></div></section>'),
    ('blog/index.html', 'blog', '', 'دفتر أفكار رشا', 'أفكار ومقالات من رشا عن التصميم والمواقع والمحتوى.', 'THE STUDIO JOURNAL', 'دفتر الأفكار.', 'The idea journal.', 'أفكار وتجارب من عالم التصميم والتقنية وصناعة المحتوى.', 'Thoughts on design, technology and creating good content.', '<section class="section"><div id="blogList" class="journal-list" aria-live="polite"></div></section>'),
    ('project/index.html', 'project', '', 'تفاصيل المشروع | رشا', 'تفاصيل مشروع من معرض أعمال رشا.', '', '', '', '', '', '<div class="article-wrap"><a class="text-link" href="/work/" data-en="Back to my work">العودة إلى الأعمال</a><article id="projectDetail" aria-live="polite"></article></div>'),
]

pages.extend([
    ('account/index.html', 'account', 'account-page', 'حسابي وطلباتي | رشا', 'أنشئ حسابك وحدّث بياناتك وراجع طلباتك السابقة مع رشا.', '', '', '', '', '', (ROOT / 'account/content.html').read_text()),
    ('privacy/index.html', 'privacy', '', 'الخصوصية | رشا', 'كيف تستخدم رشا بيانات حسابك وطلباتك ومحادثات المساعد.', '', '', '', '', '', (ROOT / 'privacy/content.html').read_text()),
])

for path, page, body_class, title, description, eyebrow, heading, heading_en, intro, intro_en, main in pages:
    canonical = 'https://rasha-portfolio-one.vercel.app/' + (path.replace('index.html', '') if path.endswith('index.html') else path)
    introduction = '' if not heading else f'<section class="page-intro"><p class="eyebrow">{eyebrow}</p><h1 data-en="{heading_en}">{heading}</h1><p data-en="{intro_en}">{intro}</p></section>'
    robots = '<meta name="robots" content="noindex, nofollow">' if page == "account" else ""
    theme = '#fafaf9'
    body_class = (body_class + ' light-portfolio').strip()
    portfolio_motion = '<script defer src="/motion-portfolio.js?v=5"></script>' if page in ('work', 'videos') else ''
    document = f'''<!doctype html>
<html lang="ar" dir="rtl" data-page="{page}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>{title}</title>{robots}<meta name="description" content="{description}"><meta name="theme-color" content="{theme}"><link rel="canonical" href="{canonical}"><meta property="og:type" content="website"><meta property="og:title" content="{title}"><meta property="og:description" content="{description}"><meta property="og:url" content="{canonical}"><meta property="og:site_name" content="RASHA — رشا"><meta property="og:image" content="https://rasha-portfolio-one.vercel.app/assets/rashfa-mark.jpg"><meta name="twitter:card" content="summary_large_image"><link rel="icon" type="image/jpeg" href="/assets/rashfa-mark.jpg"><link rel="stylesheet" href="/storefront.css?v=accounts1"><link rel="stylesheet" href="/accounts.css?v=accounts1"><link rel="stylesheet" href="/motion-portfolio.css?v=8"><script defer src="/public-config.js?v=rashfa2"></script><script defer src="/storefront.js?v=accounts1"></script><script defer src="/assets/vendor/supabase-2.120.0.js"></script><script defer src="/auth-client.js?v=rasha1"></script><script defer src="/account-ui.js?v=portfolio1"></script>{portfolio_motion}<script defer src="/cms-public.js?v=showcase2"></script><script defer src="/agent-chat.js?v=accounts1"></script><script defer src="/assistant-ui.js?v=portfolio1"></script></head>
<body class="{body_class}"><a class="skip-link" href="#content" data-en="Skip to content">انتقل إلى المحتوى</a>{header}<main id="content">{introduction}{main}</main>{footer}</body></html>'''
    target = ROOT / path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(document)
    print(path)
