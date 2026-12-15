# 🚀 راهنمای دیپلوی

سه راه رایج برای آنلاین کردن این سایت — **راه ۱ (GitHub Pages) پیشنهادی‌ست** چون رایگانه و هر بار push کنی خودش آپدیت میشه.

---

## راه ۱: GitHub Pages (خودکار، پیشنهادی) ⭐

فایل workflow آماده‌ست: `.github/workflows/deploy.yml`

> 🎯 **برای کوتاه‌ترین آدرس ممکن، اسم ریپو رو دقیقاً `amirdorri.github.io` بذار.**
> اونوقت آدرس سایت میشه: **`https://amirdorri.github.io/`** (بدون هیچ پسوندی)
>
> اگه اسم ریپو چیز دیگه‌ای باشه (مثلاً `portfolio`)، آدرس میشه `https://amirdorri.github.io/portfolio/`.

### گام ۱ — ریپو بساز
توی [github.com/new](https://github.com/new) یک ریپو جدید به اسم **`amirdorri.github.io`** بساز (Public، بدون README).

### گام ۲ — کد رو push کن
```bash
cd ~/amir-portfolio        # پوشه پروژه (بعد از اکسترکت zip)
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/amirdorri/amirdorri.github.io.git
git push -u origin main
```

### گام ۳ — Pages رو فعال کن
توی ریپو: **Settings → Pages → Build and deployment → Source = GitHub Actions**

تمام! هر بار که push کنی، سایت خودکار build و دیپلوی میشه.

- آدرس سایت: **`https://amirdorri.github.io/`**
- وضعیت build: تب **Actions** ریپو (اولین بار ~۱-۲ دقیقه)

> نکته: `base: './'` در `vite.config.js` تنظیم شده، برای همین سایت هم در دامنه ریشه و هم در زیرمسیر کار میکنه.

### 🔁 اگه از قبل ریپوی `portfolio` ساخته بودی و میخوای کوتاهش کنی
دو راه داری:
1. **راحت‌ترین:** اسم ریپو رو از Settings → General → Repository name به `amirdorri.github.io` تغییر بده (گیتهاب خودش هشدار میده که repo نام‌گذاری‌شده Pages است) — بعد آدرس کوتاه فعال میشه.
2. یا یک ریپوی جدید `amirdorri.github.io` بساز و کد رو با remote جدید push کن (مراحل بالا).

### 🌐 دامنه اختصاصی (کوتاه‌تر و رندتر از همه!)
اگه دامنه‌ای مثل `amirdorri.ir` یا `amirdorri.me` بخری، آدرس سایت میشه همون دامنه.
توی **Settings → Pages → Custom domain** دامنه رو وارد کن + رکورد DNS بساز:
- رکورد `A` روی دامنه ریشه → `185.199.108.153`، `185.199.109.153`، `185.199.110.153`، `185.199.111.153`
- رکورد `CNAME` برای `www` → `amirdorri.github.io`

### روش دستی (بدون Actions)
```bash
npm run build
npx gh-pages -d dist
```
بعد در **Settings → Pages** برنچ `gh-pages` رو انتخاب کن.

---

## راه ۲: Netlify Drop (سریع‌ترین، بدون گیت)

```bash
npm run build     # پوشه dist ساخته میشه
```
برو به [app.netlify.com/drop](https://app.netlify.com/drop) و پوشه `dist` رو داخل کادر بکش و رها کن. همون لحظه یک URL داری (مثلاً `random-name.netlify.app`). با ثبت‌نام میتونی اسمش رو عوض کنی و دامنه وصل کنی.

---

## راه ۳: Vercel

1. [vercel.com](https://vercel.com) → **Add New → Project** → ریپوی GitHub رو Import کن
2. Vercel خودش Vite رو تشخیص میده → Deploy

---

## 🌍 دامنه اختصاصی (اختیاری)

اگه دامنه خریدی (مثلاً `amirdorri.ir`):

- **GitHub Pages:** توی تنظیمات DNS دامنه، رکورد `A` به `185.199.108.153` / `.109` / `.110` / `.111` و برای `www` رکورد `CNAME` به `amirdorri.github.io` بساز؛ بعد در **Settings → Pages → Custom domain** دامنه رو وارد کن.
- **Netlify/Vercel:** از پنل پروژه → Domain settings → دامنه رو اضافه کن و رکوردهای DNS نشون‌داده‌شده رو ست کن.

---

## 🔄 بعد از هر تغییر در آینده

```bash
# تغییری که میخوای رو بده، بعد:
git add .
git commit -m "update portfolio"
git push
```
با GitHub Pages خودکار آپدیت میشه.
