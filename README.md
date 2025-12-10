# Human Insight Core - FATE Intelligence Engine

🌐 **3개 언어 지원**: English, 한국어, ภาษาไทย

## 🚀 Vercel 배포 방법

### 방법 1: Vercel CLI (추천)
```bash
# 1. 압축 풀고 폴더로 이동
cd hic-multilang

# 2. 패키지 설치
npm install

# 3. Vercel 배포
npx vercel

# 4. 프로덕션 배포
npx vercel --prod
```

### 방법 2: GitHub 연동
1. 이 폴더를 GitHub에 push
2. vercel.com에서 Import
3. 자동 배포!

## 📁 프로젝트 구조
```
hic-multilang/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── index.css
    └── App.jsx (메인 컴포넌트 + 번역)
```

## ✏️ 수정 방법

### 이메일 주소 변경
`src/App.jsx`에서 `gangnam.moneytree@gmail.com` 검색 후 수정

### 번역 수정
`src/App.jsx` 상단의 `translations` 객체에서 수정

### Formspree 연동 (나중에)
1. formspree.io 가입
2. Form ID 받기
3. ContactSection 컴포넌트의 handleSubmit 함수 수정

## 🌍 지원 언어
- 🇺🇸 English (EN)
- 🇰🇷 한국어 (KR)
- 🇹🇭 ภาษาไทย (TH)

---
© 2025 Human Insight Core (InsightCore Inc.)
