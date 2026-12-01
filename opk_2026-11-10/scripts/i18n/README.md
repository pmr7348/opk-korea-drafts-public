# 번역 사전 (English · 中文)

화면 글은 한국어로 그리고, `components/site/I18n.tsx` 가 `public/i18n/en.json` · `zh.json` 사전으로 바꿔 끼웁니다.
사전 키 = 한국어 글(띄어쓰기 하나로 줄인 것), 값 = 번역.

한국어 문구를 바꾸거나 새로 쓰면 사전에 없는 글은 한국어로 남습니다. 찾는 법:

1. 개발 서버를 켜 둔 채로 (`localhost:4800`)
2. `node scripts/i18n/missing.js` → `scripts/i18n/missing.json` 에 사전에 없는 글 목록
3. 그 글을 번역해 `public/i18n/en.json` · `zh.json` 에 같은 키로 추가

브라우저에서는 `?lang=en` · `?lang=zh` 로 열고, 콘솔에서 `window.__opkMissing` 을 보면 그 화면에서 못 바꾼 글이 나옵니다.
