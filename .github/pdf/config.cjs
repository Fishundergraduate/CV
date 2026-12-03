const path = require('node:path');

module.exports = {
  stylesheet: [path.join(__dirname, 'print.css')],
  document_title: 'Takamasa Suzuki - Curriculum Vitae',
  page_media_type: 'print',
  pdf_options: {
    format: 'A4',
    margin: { top: '16mm', right: '16mm', bottom: '18mm', left: '16mm' },
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: '<div style="font-size:8px;color:#666;width:100%;text-align:center"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
  },
  launch_options: {
    // GitHub's Linux runners do not support Chrome's sandbox for this build.
    args: process.env.GITHUB_ACTIONS === 'true' ? ['--no-sandbox'] : [],
    ...(process.env.PUPPETEER_EXECUTABLE_PATH
      ? { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH }
      : {}),
  },
  script: [{
    content: `
      // Keep links useful even when the PDF is downloaded and opened offline.
      for (const link of document.querySelectorAll('a[href]')) {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(href)) continue;
        const url = new URL(href, 'https://fishundergraduate.github.io/CV/');
        url.pathname = url.pathname.replace(/\\.md$/, '.html');
        link.href = url.href;
      }
    `,
  }],
};
