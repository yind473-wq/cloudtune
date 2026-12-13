# CloudTune · 云音解析

非官方静态网页：网易云分享文本、单曲链接和歌曲 ID 解析，标准链接复制，公开试听外链跳转，以及用户明确具有下载权限的 HTTPS 音频下载。

## Run

Open `index.html` in a modern browser, or serve it using `python -m http.server 8000`. GitHub Pages can serve it directly from the main branch root. No backend, credentials or API key required.

## Limitations

Short links require opening the official destination manually. The legacy public preview URL may be unavailable or return a restricted preview; availability and download permission are not equivalent. Direct downloads require CORS permission and are limited to 100 MB. No paid/VIP access bypass, private API, DRM conversion, proxy or account cookie. This project does not distribute music. Use only for authorized downloads. Not affiliated with NetEase Cloud Music.

MIT license applies to this project's code only, not any external music.

## Cloudflare Pages

v0.3 adds an optional server-side resolver for official NetEase short links. GitHub Pages remains a static fallback; its server cannot execute the resolver.

1. In the Cloudflare dashboard, open Workers & Pages and create a Pages project by importing the existing GitHub repository `yind473-wq/cloudtune`.
2. Choose production branch `main`, framework preset None, root directory (repository root), build command `mkdir -p dist && cp index.html dist/index.html`, build output directory `dist`.
3. Deploy and open the generated `*.pages.dev` URL. The front end automatically calls `/api/resolve?code=...` on this domain.

The resolver follows at most five HTTP redirects, accepts only HTTPS on explicit official hostnames and returns only a canonical song URL and ID. It rejects unsupported destinations, HTML-only redirects, and invalid song IDs. It does not fetch or proxy music, accept credentials, or bypass access restrictions. Downloading an authorized direct audio URL remains subject to the source server's permissions and CORS configuration. Real NetEase redirects have not yet been verified on a deployed Pages instance.

For local testing with Node.js and Wrangler, run `mkdir -p dist && cp index.html dist/index.html` then `npx wrangler pages dev dist` from the repository root. 
