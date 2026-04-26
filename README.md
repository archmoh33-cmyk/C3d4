# Creative3design Engineering Consulting

## مكتب استشاري معتمد — التصميم المعماري والداخلي والتشطيبات

موقع Creative3design منصة متكاملة لمكتب استشاري معتمد في مصر والسعودية والخليج.

---

## ⚡ التشغيل المحلي

```bash
# 1. تثبيت الحزم
npm install

# 2. تشغيل خادم التطوير
npm run dev

# 3. فتح http://localhost:3000
```

---

## 📦 البناء للإنتاج

```bash
# بناء الموقع (ينتج مجلد dist/)
npm run build

# معاينة النسخة النهائية محلياً
npx serve dist
```

---

## 🚀 رفع الموقع على Vercel

### الطريقة الأولى: رفع ZIP مباشرة
1. افتح [vercel.com](https://vercel.com) وسجل دخول
2. اضغط "Add New Project"
3. اختر "Upload" وارفع الملف المضغوط
4. اضبط:
   - **Framework Preset:** Other
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. اضغط Deploy

### الطريقة الثانية: ربط GitHub
1. ارفع المشروع على GitHub (بدون node_modules)
2. في Vercel اختر "Import Git Repository"
3. اختر المشروع
4. اضبط كما في الطريقة الأولى
5. Deploy

---

## 🚀 رفع الموقع على Render

1. افتح [render.com](https://render.com) وسجل دخول
2. اضغط "New" → "Static Site"
3. اربط GitHub أو ارفع الملفات
4. اضبط:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. اضغط Create Static Site

---

## 📁 هيكل المشروع

```
creative3design/
├── dist/                    ← ملفات الإنتاج (يتم إنشاؤه تلقائياً)
│   ├── index.html           ← نقطة الدخول
│   ├── assets/              ← JS + CSS bundled
│   ├── images/              ← صور الموقع
│   └── videos/              ← فيديوهات الموقع
│
├── public/                  ← ملفات ثابتة
│   ├── images/              ← صور أصلية
│   └── videos/              ← فيديوهات أصلية
│
├── src/
│   ├── components/          ← مكونات مشتركة (Header, Footer, SEO, etc.)
│   ├── data/                ← بيانات المقالات
│   ├── i18n/                ← نظام الترجمة AR/EN
│   ├── pages/               ← صفحات الموقع
│   ├── sections/            ← أقسام الصفحة الرئيسية
│   └── providers/           ← tRPC provider
│
├── api/                     ← Backend (Hono + tRPC)
├── contracts/               ← أنواع مشتركة
├── db/                      ← مخطط قاعدة البيانات (Drizzle)
│
├── package.json             ← الحزم والأوامر
├── vite.config.ts           ← إعدادات Vite
├── tailwind.config.js       ← إعدادات Tailwind CSS
├── tsconfig.json            ← إعدادات TypeScript
├── vercel.json              ← إعدادات Vercel
└── README.md                ← هذا الملف
```

---

## ⚠️ ملاحظات مهمة للرفع

1. **لا تحذف** مجلد `public/images/` و `public/videos/` — يحتوي على أصول الموقع
2. **لا تحذف** ملف `package-lock.json` — يضمن تثبيت نفس الإصدارات
3. **لا تحتاج** رفع `node_modules/` — يُعاد إنشاؤه بالـ `npm install`
4. **لا تحتاج** رفع `dist/` — يُعاد إنشاؤه بالـ `npm run build`
5. **احتفظ** بملف `vercel.json` — يضمن توجيه React Router بشكل صحيح

---

## 🛠 التقنيات المستخدمة

| التقنية | الاستخدام |
|---------|----------|
| React 19 | واجهة المستخدم |
| TypeScript | كتابة آمنة |
| Vite 7 | بناء و HMR |
| Tailwind CSS 3 | التصميم |
| shadcn/ui | المكونات |
| React Router 7 | التوجيه |
| Hono + tRPC | Backend API |
| Drizzle ORM | قاعدة البيانات |

---

## 📞 التواصل

- واتساب: +20 101 905 3288
- البريد: info@creative3design.com
