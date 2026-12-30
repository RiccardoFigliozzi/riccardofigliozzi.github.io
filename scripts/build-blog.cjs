const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const blog = path.join(root, 'blog');
const source = path.join(blog, 'content');
const englishSource = path.join(blog, 'content-en');
const videoDates = JSON.parse(fs.readFileSync(path.join(blog, 'video-dates.json'), 'utf8'));
const categories = {
  '01': 'Data analysis', '02': 'AI & automazione', '03': 'AI & automazione', '04': 'AI & automazione',
  '05': 'AI & automazione', '06': 'Strumenti AI', '07': 'Data analysis', '08': 'Strumenti AI',
  '09': 'Data analysis', '10': 'Machine learning', '11': 'Strumenti AI', '12': 'AI & automazione',
  '14': 'Data analysis', '15': 'AI & automazione', '16': 'Carriera', '17': 'Data analysis',
  '18': 'Data analysis', '19': 'Strumenti AI', '20': 'Data analysis', '21': 'Data analysis'
};
const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function inline(s) {
  return escapeHtml(s).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\.\.\/index\.html#[a-z]+|[a-z0-9-]+(?:\.en)?\.html)\)/g, (match, label, href) => {
    const external = /^https?:\/\//.test(href);
    return `<a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
  })
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>');
}
function renderMarkdown(s) {
  const lines = s.replace(/\r/g, '').split('\n');
  let out = '', paragraph = [], list = null;
  const flush = () => { if (paragraph.length) { out += `<p>${inline(paragraph.join(' '))}</p>\n`; paragraph = []; } };
  const closeList = () => { if (list) { out += `</${list}>\n`; list = null; } };
  for (const line of lines) {
    if (!line.trim()) { flush(); closeList(); continue; }
    let m;
    if ((m = line.match(/^(#{1,3})\s+(.+)/))) { flush(); closeList(); const level = m[1].length; out += `<h${level}>${inline(m[2])}</h${level}>\n`; }
    else if ((m = line.match(/^(?:([-*])\s+|(\d+)\.\s+)(.+)/))) { flush(); const type = m[1] ? 'ul' : 'ol'; if (list !== type) { closeList(); list = type; out += `<${list}>\n`; } out += `<li>${inline(m[3])}</li>\n`; }
    else { closeList(); paragraph.push(line.trim()); }
  }
  flush(); closeList(); return out;
}
const posts = fs.readdirSync(source).filter(f => f.endsWith('.md')).sort().map(file => {
  const md = fs.readFileSync(path.join(source, file), 'utf8').replace(/^\uFEFF/, '');
  const title = md.match(/^# (.+)$/m)?.[1];
  if (!title) throw new Error(`Missing title: ${file}`);
  const body = md.replace(/^# .+\r?\n/, '').trim();
  const description = body.split(/\r?\n\s*\r?\n/)[0].replace(/\*\*/g, '').replace(/`/g, '');
  const category = categories[file.slice(0, 2)];
  if (!category) throw new Error(`Missing category: ${file}`);
  const videos = [...new Set([...body.matchAll(/youtube\.com\/watch\?v=([\w-]{11})/g)].map(match => match[1]))];
  if (!videos.length) throw new Error(`Missing video: ${file}`);
  const date = videoDates[videos[0]];
  if (!date) throw new Error(`Missing video publication date: ${file}`);
  const en = fs.readFileSync(path.join(englishSource, file), 'utf8').replace(/^\uFEFF/, '');
  const englishTitle = en.match(/^# (.+)$/m)?.[1];
  if (!englishTitle) throw new Error(`Missing English title: ${file}`);
  const englishBody = en.replace(/^# .+\r?\n/, '').trim();
  const englishVideos = [...new Set([...englishBody.matchAll(/youtube\.com\/watch\?v=([\w-]{11})/g)].map(match => match[1]))];
  if (englishVideos.join(',') !== videos.join(',')) throw new Error(`Video mismatch: ${file}`);
  const englishDescription = englishBody.split(/\r?\n\s*\r?\n/)[0].replace(/\*\*/g, '').replace(/`/g, '');
  return { slug: file.replace(/\.md$/, ''), title, body, description, category, videos, date, en: { title: englishTitle, body: englishBody, description: englishDescription } };
}).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
function head(title, description, url, type = 'website') {
  return `<!doctype html>\n<html lang="it">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${escapeHtml(title)} | Riccardo Figliozzi</title>\n<meta name="description" content="${escapeHtml(description.slice(0, 160))}">\n<link rel="canonical" href="https://riccardofigliozzi.github.io/${url}">\n<meta property="og:type" content="${type}">\n<meta property="og:title" content="${escapeHtml(title)} | Riccardo Figliozzi">\n<meta property="og:description" content="${escapeHtml(description.slice(0, 160))}">\n<meta property="og:url" content="https://riccardofigliozzi.github.io/${url}">\n<link rel="icon" href="../img/favicon-64.png" type="image/png">\n<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet">\n<link rel="stylesheet" href="../css/blog.css">\n</head>\n<body>`;
}
const nav = `<header class="topbar"><a class="brand" href="../index.html" aria-label="Riccardo Figliozzi, homepage"><img src="../img/logo.png" alt=""><span>Riccardo Figliozzi</span></a><nav class="blog-nav" aria-label="Navigazione principale"><a href="../index.html#services" data-i18n="nav.services">Servizi</a><a href="index.html" aria-current="page">Blog</a><a href="../index.html#contact" data-i18n="nav.contact">Contatti</a><a href="../cv/cv.pdf" target="_blank" rel="noopener noreferrer" data-i18n="nav.cv">CV</a></nav><div class="blog-nav-right"><div class="blog-lang" role="group" aria-label="Lingua / Language"><button class="lang-toggle" type="button" data-lang="it" aria-label="Italiano">IT</button><span aria-hidden="true">/</span><button class="lang-toggle" type="button" data-lang="en" aria-label="English">EN</button></div><div class="blog-social"><a href="https://www.linkedin.com/in/riccardo-figliozzi/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.569-1.852-3.569-1.853 0-2.136 1.899-2.136 3.443v5.695H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 6.286v5.455zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/></svg></a><a href="https://github.com/RiccardoFigliozzi" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.381 1.235-3.221-.123-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 6.006 0c2.28-1.552 3.285-1.23 3.285-1.23.653 1.653.242 2.873.12 3.176.765.84 1.23 1.911 1.23 3.221 0 4.61-2.805 5.625-5.475 5.922.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .32.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12z"/></svg></a></div></div></header><p class="blog-language-note" lang="en" hidden>Blog articles are currently available in Italian.</p>`;
const footer = `<footer class="site-footer"><span>Riccardo Figliozzi</span><a href="../index.html">Torna al sito <span aria-hidden="true">↗</span></a></footer><script src="../js/i18n.js"></script><script src="../js/blog-nav.js"></script>`;
const categoryVisuals = {
  'Data analysis': { key: 'data', image: 'analytics.webp' },
  'AI & automazione': { key: 'automation', image: 'ai-automation.webp' },
  'Strumenti AI': { key: 'tools', image: 'gen-ai.webp' },
  'Machine learning': { key: 'learning', image: 'blog-machine-learning.svg' },
  'Carriera': { key: 'career', image: 'blog-carriera.svg' }
};
const enCategories = { 'Data analysis':'Data analysis', 'AI & automazione':'AI & automation', 'Strumenti AI':'AI tools', 'Machine learning':'Machine learning', 'Carriera':'Careers' };
function pageHead(title, description, slug, lang, type = 'website') {
  const isIndex = slug === 'index';
  const it = isIndex ? 'blog/' : `blog/${slug}.html`;
  const en = isIndex ? 'blog/index.en.html' : `blog/${slug}.en.html`;
  const page = lang === 'en' ? en : it;
  return head(title, description, page, type).replace('<html lang="it">', `<html lang="${lang}">`)
    .replace('</head>', `<link rel="alternate" hreflang="it" href="https://riccardofigliozzi.github.io/${it}">\n<link rel="alternate" hreflang="en" href="https://riccardofigliozzi.github.io/${en}">\n</head>`);
}
function siteNav(lang) {
  return nav.replace(/<p class="blog-language-note"[\s\S]*?<\/p>/, '')
    .replace('href="index.html" aria-current="page"', `href="${lang === 'en' ? 'index.en.html' : 'index.html'}" aria-current="page"`);
}
function siteFooter(lang) { return lang === 'en' ? footer.replace('Torna al sito', 'Back to the site') : footer; }
function formattedDate(date) {
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
}
function card(p, lang) {
  const visual = categoryVisuals[p.category];
  if (!visual) throw new Error(`Missing category icon: ${p.category}`);
  const translated = lang === 'en' ? p.en : p;
  const category = lang === 'en' ? enCategories[p.category] : p.category;
  const filename = `${p.slug}${lang === 'en' ? '.en' : ''}.html`;
  const text = lang === 'en' ? 'Read article' : 'Leggi l’articolo';
  return `<article class="card" data-category="${visual.key}" data-search="${escapeHtml((translated.title + ' ' + category + ' ' + translated.description).toLowerCase())}"><a class="card-link" href="${filename}"><span class="card-art" aria-hidden="true"><img class="card-icon" src="../img/${visual.image}" alt="" loading="lazy"></span><span class="card-content"><span class="tag">${escapeHtml(category)}</span><h2>${escapeHtml(translated.title)}</h2><p>${escapeHtml(translated.description)}</p><span class="card-date"><time datetime="${p.date}">${formattedDate(p.date)}</time></span><span class="read-more">${text} <span aria-hidden="true">↗</span></span></span></a></article>`;
}
function buildIndex(lang) {
  const en = lang === 'en';
  const title = en ? 'Blog: AI, automation and data science' : 'Blog: AI, automazione e data science';
  const description = en ? 'Articles and practical examples about artificial intelligence, automation and data analysis.' : 'Articoli e casi pratici su intelligenza artificiale, automazione e analisi dati.';
  return `${pageHead(title, description, 'index', lang)}\n${siteNav(lang)}<main id="main" lang="${lang}"><div class="hero"><div class="hero-visual" aria-hidden="true"><img src="../img/blog-idea.svg" alt=""></div><p class="eyebrow"><span></span> ${en ? 'IDEAS, TOOLS, PROJECTS' : 'IDEE, STRUMENTI, PROGETTI'}</p><h1>${en ? 'Ideas take<br><em>shape</em> with data.' : 'Le idee prendono<br><em>forma</em> con i dati.'}</h1><p class="hero-copy">${en ? 'Notes, guides and practical examples to explore artificial intelligence, automation and the world of data.' : 'Appunti, guide e casi pratici per esplorare l’intelligenza artificiale, l’automazione e il mondo dei dati.'}</p><div class="hero-bottom"><span>${en ? 'RICCARDO FIGLIOZZI’S BLOG' : 'IL BLOG DI RICCARDO FIGLIOZZI'}</span><span>${en ? 'EXPLORE THE ARTICLES ↓' : 'SCOPRI GLI ARTICOLI ↓'}</span></div></div><div class="article-list"><div class="list-heading"><div><p class="eyebrow">${en ? 'EXPLORE' : 'DA ESPLORARE'}</p><h2>${en ? 'Articles' : 'Articoli'}<span class="accent-dot">.</span></h2></div><span class="count">${posts.length} ${en ? 'ARTICLES' : 'ARTICOLI'}</span></div><div class="search-wrap"><label for="search">${en ? 'Search articles' : 'Cerca tra gli articoli'}</label><input id="search" type="search" placeholder="${en ? 'Search a topic...' : 'Cerca un argomento...'}" autocomplete="off"></div><p class="no-results" hidden>${en ? 'No articles found. Try another search.' : 'Nessun articolo trovato. Prova con un’altra ricerca.'}</p><div class="cards">${posts.map(p => card(p,lang)).join('\n')}</div></div></main>${siteFooter(lang)}<script src="../js/blog.js" defer></script></body></html>`;
}
for (const lang of ['it','en']) {
  const en = lang === 'en';
  fs.writeFileSync(path.join(blog, en ? 'index.en.html' : 'index.html'), buildIndex(lang));
  for (const p of posts) {
    const translated = en ? p.en : p;
    const indexHref = en ? 'index.en.html' : 'index.html';
    const category = en ? enCategories[p.category] : p.category;
    const videos = `<section class="post-videos" aria-label="${en ? 'Reference video' : 'Video di riferimento'}"><h2>${en ? 'Watch the video' : 'Guarda il video'}</h2>${p.videos.map(id => `<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${escapeHtml(translated.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`).join('')}</section>`;
    const article = `${pageHead(translated.title, translated.description, p.slug, lang, 'article')}\n${siteNav(lang)}<main id="main" class="post-shell" lang="${lang}"><a class="back-link" href="${indexHref}">← ${en ? 'All articles' : 'Tutti gli articoli'}</a><article><header class="post-header"><span class="tag">${escapeHtml(category)}</span><h1>${escapeHtml(translated.title)}</h1><p class="post-author">${en ? 'BY' : 'DI'} RICCARDO FIGLIOZZI</p><p class="post-date"><time datetime="${p.date}">${formattedDate(p.date)}</time></p></header><div class="post-body">${renderMarkdown(translated.body)}${videos}</div></article><div class="post-end"><p>${en ? 'Keep exploring.' : 'Continuiamo a esplorare.'}</p><a href="${indexHref}">${en ? 'All articles' : 'Tutti gli articoli'} <span aria-hidden="true">↗</span></a></div></main>${siteFooter(lang)}<script src="../js/blog-video.js"></script></body></html>`;
    fs.writeFileSync(path.join(blog, `${p.slug}${en ? '.en' : ''}.html`), article);
  }
}
const urls = ['', 'blog/', 'blog/index.en.html', ...posts.flatMap(p => [`blog/${p.slug}.html`, `blog/${p.slug}.en.html`])];
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>https://riccardofigliozzi.github.io/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`Generated ${posts.length} articles in Italian and English.`);
