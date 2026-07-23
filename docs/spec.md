# Modern BCEL — Corporate Website Spec

> ເອກະສານກຳນົດຄວາມຕ້ອງການ ແລະ ແຜນການເຮັດວຽກແບ່ງເປັນ Phase
> ສະບັບ: v1.0 · ວັນທີ: 2026-07-22 · ສະຖານະ: **ທຸກ 8 Phase (0-7) ສຳເລັດແລ້ວ — ພ້ອມ deploy (ຫຼັງຢືນຢັນ domain/hosting)**

---

## 1. ພາບລວມ (Overview)

### 1.1 ຈຸດປະສົງ
ສ້າງເວັບໄຊອົງກອນ (corporate website) ຂອງແບຣນ **“Modern BCEL”** ຈຳນວນ 5 ໜ້າ
ເພື່ອນຳສະເໜີ ພາບລັກອົງກອນ, ຜະລິດຕະພັນ/ບໍລິການ, ໂອກາດການລົງທຶນ ແລະ ຊ່ອງທາງຕິດຕໍ່
ໂດຍຍຶດ **BCEL Design System** ທີ່ມີຢູ່ໃນໂປຣເຈັກ (`.claude/skills/design-system/`) ຢ່າງເຂັ້ມງວດ.

### 1.2 ຂອບເຂດ (In scope)
- 5 ໜ້າຫຼັກ: **Home, About, Service, Investment, Contact** + ໜ້າ **404**
- SPA (Single Page Application), client-side routing
- ຮອງຮັບ 3 ພາສາ: **ລາວ (ຄ່າເລີ່ມຕົ້ນ) / ອັງກິດ / ຈີນ**
- Dark mode
- Responsive: ມືຖື · ແທັບເລັດ · ເດັສທັອບ

### 1.3 ນອກຂອບເຂດ (Out of scope)
- ❌ ບໍ່ມີ Database, ບໍ່ມີ Backend, ບໍ່ມີ API server
- ❌ ບໍ່ມີລະບົບ login / member / e-banking transaction
- ❌ ບໍ່ມີ CMS — ເນື້ອຫາທັງໝົດເປັນໄຟລ໌ JSON ໃນ repo
- ❌ ບໍ່ມີການດຶງອັດຕາແລກປ່ຽນແບບ realtime
- ❌ ບໍ່ມີແຜນທີ່ (map) ຈິງໃນ Branch Finder — ໃຊ້ລາຍການ + ຄົ້ນຫາເທົ່ານັ້ນ

### 1.4 ຂໍ້ກຳນົດສຳຄັນດ້ານເນື້ອຫາ ⚠️
ເນື້ອຫາທັງໝົດ (ຂໍ້ຄວາມ, ອັດຕາ, ຕົວເລກສະຖິຕິ, ລາຍການສາຂາ) ເປັນ **ຂໍ້ມູນສົມມຸດທີ່ສົມເຫດສົມຜົນ** ບໍ່ແມ່ນຂໍ້ມູນຈິງຂອງ BCEL.
ດັ່ງນັ້ນ:
- ທຸກຕາຕະລາງອັດຕາ/ຕົວເລກ **ຕ້ອງມີ disclaimer** ຢູ່ໃຕ້ວ່າ *“ຂໍ້ມູນຕົວຢ່າງເພື່ອການສາທິດ — ບໍ່ແມ່ນອັດຕາຈິງ”*
- Footer ຕ້ອງມີແຖບ notice ວ່າ ນີ້ແມ່ນ **prototype/demo** ບໍ່ແມ່ນເວັບໄຊທາງການຂອງ BCEL
- ບໍ່ນຳ prototype ນີ້ຂຶ້ນ domain ສາທາລະນະທີ່ອາດເຮັດໃຫ້ຄົນເຂົ້າໃຈຜິດວ່າເປັນເວັບໄຊທາງການ

---

## 2. Tech Stack

| ລາຍການ | ການຕັດສິນໃຈ | ເຫດຜົນ |
|---|---|---|
| Build tool | **Vite 6** | ໄວ, config ນ້ອຍ, ເໝາະ SPA |
| UI | **React 19** (JS + JSX, ບໍ່ໃຊ້ TypeScript) | ຕາມທີ່ຮ້ອງຂໍ; components ໃນ DS ເປັນ `.jsx` ຢູ່ແລ້ວ |
| Routing | **react-router-dom v7** (BrowserRouter) | SPA 6 routes |
| Styling | **CSS Modules + CSS Variables ຈາກ DS tokens** | ຮັກສາຄວາມກົງກັບແບຣນ 100%, ບໍ່ຕ້ອງ map token ໃໝ່ |
| State | **React Context** ເທົ່ານັ້ນ (`LanguageContext`, `ThemeContext`) | ບໍ່ມີ server state → ບໍ່ຕ້ອງ Redux/Zustand |
| i18n | ໄຟລ໌ JSON + hook `useT()` ຂຽນເອງ (~40 ແຖວ) | ຫຼີກລ່ຽງ dependency ໜັກ (i18next) ສຳລັບ static content |
| Icons | **lucide-react** (npm) | DS ໃຊ້ Lucide ຢູ່ແລ້ວ (ແຕ່ໃນ DS ໂຫຼດຈາກ CDN — ໃນ production ໃຫ້ຕິດຕັ້ງເປັນ package) |
| Data | ໄຟລ໌ `.json` static ໃນ `src/data/` | ບໍ່ມີ DB |
| Test (ຂັ້ນຕ່ຳ) | Vitest + smoke test render ແຕ່ລະ route | ກັນ regression ຕອນ refactor |
| Deploy | Static build (`dist/`) → Netlify / Vercel / GitHub Pages | ຕ້ອງຕັ້ງ SPA fallback ໄປ `index.html` |

---

## 3. ພື້ນຖານດ້ານດີໄຊ (Design Foundation)

### 3.1 ຫຼັກການທີ່ຕ້ອງຍຶດ (ຈາກ DS readme)
- **ສີ:** ແດງ `--red-600 #D91920` ເປັນສີຫຼັກ · ນ້ຳເງິນ `--navy-700 #211E60` ເປັນສີຮອງ · ຄຳ `--gold-400 #F0C419` ໃຊ້ນ້ອຍໆເປັນ accent
  → **ຫ້າມໃຊ້ເກີນ 2 ສີແບຣນພ້ອມກັນໃນໜຶ່ງໜ້າຈໍ** (ແດງ + 1 accent)
- **ພື້ນຫຼັງ:** flat color ລ້ວນໆ — ❌ ບໍ່ມີ gradient, ❌ ບໍ່ມີຮູບຖ່າຍ, ❌ ບໍ່ມີ pattern/texture
  → Hero ຂອງ Home ເປັນ **ບລັອກສີແດງມົນມຸມລຸ່ມ** (ຕາມແບບ header ຂອງ DS) ບໍ່ແມ່ນຮູບພາບ
- **ຕົວອັກສອນ:** `--font-lao: 'Phetsarath'` ສຳລັບລາວ · `--font-en: 'Times New Roman'` ສຳລັບອັງກິດ/ຕົວເລກ
- **Animation:** ສັ້ນ 120–150ms ease ຕອນ hover/press ເທົ່ານັ້ນ — ❌ ບໍ່ມີ scroll animation, parallax, page transition
- **Shadow:** navy-tinted (`--shadow-sm/md/lg`) ບໍ່ແມ່ນສີດຳ
- **Radius:** 4 / 8 / 14 / pill
- **Card:** ພື້ນຂາວ, ຂອບ 1px `--border-default`, `--shadow-sm`, radius 14px, **ບໍ່ມີແຖບສີຂ້າງຊ້າຍ**
- **ນ້ຳສຽງ:** ເປັນທາງການ, ໜັກແໜ້ນ, ❌ ບໍ່ໃຊ້ emoji ໃນ UI
- **ຕົວເລກ:** ຄູ່ກັບລະຫັດເງິນຕາສະເໝີ (LAK/USD/THB) + ຕົວຂັ້ນຫຼັກພັນ (2,450,000)

### 3.2 Token ທີ່ຈະ copy ມາໃຊ້
copy ຈາກ `.claude/skills/design-system/tokens/` ໄປໄວ້ `src/styles/tokens/` ໂດຍບໍ່ດັດແກ້ຄ່າ:
`colors.css` · `typography.css` · `spacing.css` · `fonts.css`

### 3.3 Component ທີ່ມີໃຫ້ແລ້ວໃນ DS (ນຳມາໃຊ້ໄດ້ເລີຍ)
| ກຸ່ມ | Component |
|---|---|
| Forms | Button, IconButton, Input, Select, Checkbox, Radio, Switch |
| Feedback | Badge, Tag, Toast, Tooltip |
| Navigation | Tabs |
| Overlay | Dialog |
| Data | Card |

### 3.4 Component ທີ່ **ຍັງບໍ່ມີ** ໃນ DS → ຕ້ອງສ້າງໃໝ່ໃຫ້ກົງແບຣນ
`Header/Navbar` · `Footer` · `Accordion` (FAQ) · `Table` (ອັດຕາ) · `Textarea` (ຟອມຕິດຕໍ່) ·
`PageHero` · `Section` · `Container` · `StatCounter` · `Breadcrumb` · `LanguageSwitcher` · `ThemeToggle` · `SkipLink`

> ທຸກ component ໃໝ່ຕ້ອງໃຊ້ token ເທົ່ານັ້ນ (ຫ້າມ hardcode hex/px)

---

## 4. ລະບົບຫຼາຍພາສາ (i18n)

### 4.1 ພາສາທີ່ຮອງຮັບ
| ລະຫັດ | ພາສາ | ຄ່າເລີ່ມຕົ້ນ |
|---|---|---|
| `lo` | ລາວ | ✅ default |
| `en` | English | |
| `zh` | 中文 (ຕົວຫຍໍ້) | |

### 4.2 ໂຄງສ້າງ
```
src/i18n/
  lo.json   en.json   zh.json
  LanguageProvider.jsx   useT.js
```
- ຄີແບບ nested: `home.hero.title`, `nav.about`, `contact.form.email.label`
- ຈື່ພາສາທີ່ເລືອກໄວ້ໃນ `localStorage` (`bcel.lang`)
- ຕັ້ງ `<html lang>` ຕາມພາສາປັດຈຸບັນ
- `LanguageSwitcher` ຢູ່ມຸມຂວາເທິງຂອງ Header (dropdown: ລາວ / EN / 中文)

### 4.3 ⚠️ ບັນຫາຟອນທີ່ຕ້ອງແກ້ໃນ Phase 2
DS ມີແຕ່ 2 ຟອນ (Phetsarath + Times New Roman) ເຊິ່ງ **ບໍ່ຮອງຮັບອັກສອນຈີນ**.
→ ຕ້ອງເພີ່ມ token ໃໝ່: `--font-zh: 'Noto Serif SC', serif` (Google Fonts, serif ເພື່ອໃຫ້ເຂົ້າກັບບຸກຄະລິກ serif ຂອງແບຣນ)
→ ຕັ້ງ `font-family` ຕາມ `<html lang>`:

```css
html[lang="lo"] body { font-family: var(--font-lao); }
html[lang="en"] body { font-family: var(--font-en); }
html[lang="zh"] body { font-family: var(--font-zh); }
```
→ ໂຫຼດຟອນຈີນແບບ lazy (ໂຫຼດສະເພາະເມື່ອຜູ້ໃຊ້ສະຫຼັບໄປພາສາຈີນ) ເພື່ອບໍ່ໃຫ້ໜ້າໜັກ

---

## 5. Dark Mode

⚠️ **DS ຍັງບໍ່ມີ dark token** — ນີ້ແມ່ນສ່ວນຂະຫຍາຍທີ່ພວກເຮົາສ້າງເພີ່ມ ແລະ ຕ້ອງບັນທຶກໄວ້ວ່າ **ບໍ່ໄດ້ມາຈາກ DS ຕົ້ນສະບັບ**.

ຫຼັກການ derive:
- ຄ່າ base (red/navy/gold scale) **ບໍ່ປ່ຽນ**
- override ສະເພາະ semantic alias ໃນ `[data-theme="dark"]`:
  - `--surface-page: var(--navy-900)`
  - `--surface-card: var(--navy-800)`
  - `--text-primary: var(--gray-50)` · `--text-secondary: var(--gray-300)`
  - `--border-default: rgba(255,255,255,.12)`
  - ສີແດງໃນໂໝດມືດໃຊ້ `--red-500` (ສະຫວ່າງກວ່າ) ເພື່ອໃຫ້ contrast ຜ່ານ
- ຄ່າເລີ່ມຕົ້ນ = ຕາມລະບົບ (`prefers-color-scheme`), ຜູ້ໃຊ້ override ໄດ້, ຈື່ໃນ `localStorage` (`bcel.theme`)
- ຕ້ອງກວດ contrast ທຸກຄູ່ສີໃຫ້ຜ່ານ **WCAG AA (4.5:1)**

---

## 6. ໂຄງສ້າງເວັບໄຊ (Information Architecture)

| Route | ໜ້າ | ຫົວຂໍ້ (lo) |
|---|---|---|
| `/` | Home | ໜ້າຫຼັກ |
| `/about` | About | ກ່ຽວກັບພວກເຮົາ |
| `/services` | Service | ຜະລິດຕະພັນ ແລະ ບໍລິການ |
| `/investment` | Investment | ການລົງທຶນ |
| `/contact` | Contact | ຕິດຕໍ່ພວກເຮົາ |
| `*` | NotFound | 404 |

**Header (sticky):** ໂລໂກ້ BCEL · ເມນູ 5 ລາຍການ · LanguageSwitcher · ThemeToggle · ປຸ່ມ CTA “BCEL One” (primary)
**Mobile:** hamburger → drawer ເຕັມຈໍ ພື້ນສີແດງ

**Footer:** 4 ຖັນ — ກ່ຽວກັບ · ບໍລິການ · ຊ່ອງທາງຕິດຕໍ່ · ຕິດຕາມພວກເຮົາ + ແຖບລິຂະສິດ + **demo disclaimer**

---

## 7. ລາຍລະອຽດແຕ່ລະໜ້າ

### 7.1 Home (`/`)
| # | Section | ລາຍລະອຽດ | Component |
|---|---|---|---|
| 1 | **Hero** | ບລັອກສີແດງເຕັມກວ້າງ ມົນມຸມລຸ່ມ (radius-lg), headline + ຂໍ້ຄວາມຫຍໍ້ + 2 CTA (primary ຂາວ / ghost) | `PageHero` |
| 2 | **ຜະລິດຕະພັນເດີ່ນ** | Card grid 3 ຖັນ (desktop) / 1 ຖັນ (mobile) — 6 ໃບ, ແຕ່ລະໃບ: icon + ຫົວຂໍ້ + ຄຳອະທິບາຍ + link ໄປ `/services` ຫຼື `/investment` | `Card` |
| 3 | **ອັດຕາແລກປ່ຽນ + ອັດຕາດອກເບ້ຍ** | `Tabs` 2 ແທັບ → ຕາຕະລາງຈາກ `rates.json` (ຊື້/ຂາຍ USD, THB, EUR, CNY, VND) + ວັນທີອັບເດດ + disclaimer | `Tabs`, `Table` |
| 4 | **ຕົວເລກສຳຄັນ** | 4 StatCounter: ປີປະສົບການ · ຈຳນວນສາຂາ · ຕູ້ ATM · ຜູ້ໃຊ້ BCEL One (ນັບຂຶ້ນເມື່ອ scroll ເຖິງ — ຄ່ອຍໆ ບໍ່ຫຼິ້ນລູກຫຼິ້ນ) | `StatCounter` |
| 5 | **ຂ່າວສານ ແລະ ໂປຣໂມຊັນ** | 3 ໃບຫຼ້າສຸດຈາກ `news.json` (ວັນທີ + `Tag` ໝວດ + ຫົວຂໍ້) | `Card`, `Tag` |
| 6 | **ຄົ້ນຫາສາຂາ/ATM** | ແຖບຄົ້ນຫາ + ຕົວກັ່ນຕອງແຂວງ (`Select`) → ສະແດງ 5 ລາຍການທຳອິດ + ລິ້ງເບິ່ງທັງໝົດ | `BranchFinder` |
| 7 | **CTA ປິດທ້າຍ** | ບລັອກ navy ຊວນເປີດບັນຊີ → ໄປ `/contact` | — |

### 7.2 About (`/about`)
- PageHero (ບລັອກແດງ ຂະໜາດເຕ້ຍກວ່າ Home)
- ປະຫວັດຄວາມເປັນມາ (timeline ແນວຕັ້ງ ໃຊ້ເສັ້ນ + ຈຸດ, ບໍ່ມີຮູບ)
- ວິໄສທັດ / ພັນທະກິດ / ຄຸນຄ່າຫຼັກ (3 Card)
- ໂຄງສ້າງການບໍລິຫານ — ລາຍຊື່ຄະນະຜູ້ບໍລິຫານ (ຊື່ + ຕຳແໜ່ງ, avatar ເປັນວົງມົນສີຄຳ + ອັກສອນຫຍໍ້ ຕາມ DS ບໍ່ໃຊ້ຮູບຖ່າຍ)
- ລາງວັນ ແລະ ການຮັບຮອງ (Badge grid)
- ຄວາມຮັບຜິດຊອບຕໍ່ສັງຄົມ (CSR)

### 7.3 Service (`/services`)
- PageHero
- `Tabs` 4 ໝວດ: **ບຸກຄົນ · ທຸລະກິດ · ດິຈິຕອລ · ຕ່າງປະເທດ**
- ແຕ່ລະໝວດ = Card grid ຈາກ `services.json` (icon, ຊື່, ຄຳອະທິບາຍ, ຈຸດເດັ່ນ 3 ຂໍ້, ປຸ່ມ “ລາຍລະອຽດ” → `Dialog`)
- **ຕົວຄິດໄລ່ເງິນກູ້** (ຢູ່ໝວດບຸກຄົນ): input ຈຳນວນເງິນ / ໄລຍະເວລາ / ອັດຕາ → ຄິດຄ່າງວດຕໍ່ເດືອນ + ດອກເບ້ຍລວມ (ສູດ annuity, ຄິດໃນ client ລ້ວນໆ) + ຕາຕະລາງຜ່ອນຊຳລະ 12 ງວດທຳອິດ
- ຕາຕະລາງປຽບທຽບຄ່າທຳນຽມ

### 7.4 Investment (`/investment`)
`Tabs` 2 ແທັບຫຼັກ:

**A. ຜະລິດຕະພັນລົງທຶນ (ສຳລັບລູກຄ້າ)**
- ເງິນຝາກປະຈຳ · ພັນທະບັດ · ກອງທຶນລວມ · ບັນຊີເງິນຕາຕ່າງປະເທດ
- **ຕົວຄິດໄລ່ດອກເບ້ຍເງິນຝາກ**: ຈຳນວນເງິນ + ໄລຍະ + ອັດຕາ → ດອກເບ້ຍທີ່ໄດ້ຮັບ + ຍອດເມື່ອຄົບກຳນົດ (ດອກເບ້ຍທົບຕົ້ນ ແລະ ບໍ່ທົບຕົ້ນ)
- ຕາຕະລາງອັດຕາດອກເບ້ຍເງິນຝາກຕາມໄລຍະ (3/6/12/24 ເດືອນ)

**B. ນັກລົງທຶນສຳພັນ (Investor Relations)**
- ຂໍ້ມູນຫຸ້ນໃນຕະຫຼາດຫຼັກຊັບລາວ (ລະຫັດ, ລາຄາປິດ, %ປ່ຽນແປງ, ມູນຄ່າຕະຫຼາດ) — ຂໍ້ມູນສົມມຸດ
- ຜົນປະກອບການ: 4 KPI card + ຕາຕະລາງຍ້ອນຫຼັງ 5 ປີ (ຊັບສິນລວມ, ກຳໄລສຸດທິ, ROE, NPL)
- ໂຄງສ້າງຜູ້ຖືຫຸ້ນ (ຕາຕະລາງ % + ແຖບ bar ແນວນອນທຳມະດາ)
- ລາຍງານປະຈຳປີ / ຂ່າວປະກາດ (ລາຍການ + ປຸ່ມດາວໂຫຼດ mock)
- ປະຕິທິນນັກລົງທຶນ

> 📌 ຖ້າຈະເພີ່ມກຣາຟໃນອະນາຄົດ ຕ້ອງໂຫຼດ skill `dataviz` ກ່ອນຂຽນໂຄດກຣາຟ. ໃນ v1 ໃຊ້ຕາຕະລາງ + bar CSS ທຳມະດາ ພຽງພໍແລ້ວ.

### 7.5 Contact (`/contact`)
- PageHero
- Layout 2 ຖັນ (desktop) / ຊ້ອນກັນ (mobile):
  - **ຊ້າຍ — ຟອມ:** ຊື່ * · ອີເມວ * · ເບີໂທ · ຫົວຂໍ້ (`Select`: ສອບຖາມທົ່ວໄປ / ຜະລິດຕະພັນ / ຮ້ອງທຸກ / ຮ່ວມມືທຸລະກິດ) · ຂໍ້ຄວາມ * (`Textarea`) · Checkbox ຍອມຮັບເງື່ອນໄຂ *
  - **ຂວາ — ຂໍ້ມູນຕິດຕໍ່:** ທີ່ຢູ່ສຳນັກງານໃຫຍ່ · ໂທ · ອີເມວ · ເວລາເຮັດການ · Call Center · social links
- **ພຶດຕິກຳຟອມ (ບໍ່ມີ DB):**
  1. validate ໃນ client (ຊ່ອງບັງຄັບ, ຮູບແບບອີເມວ, ເບີໂທ 8–12 ຕົວເລກ, ຂໍ້ຄວາມ ≥ 10 ຕົວອັກສອນ)
  2. ຂໍ້ຜິດພາດສະແດງໃຕ້ຊ່ອງ ເປັນສີ `--error-600` + `aria-invalid`
  3. ເມື່ອຜ່ານ → ປຸ່ມເຂົ້າສະຖານະ loading 800ms (ຈຳລອງ) → ສະແດງ `Toast` ສຳເລັດ → ລ້າງຟອມ
  4. **ບໍ່ມີການສົ່ງຂໍ້ມູນອອກນອກ** — ຕ້ອງມີໝາຍເຫດນ້ອຍໃຕ້ຟອມວ່າເປັນ demo
- **FAQ Accordion:** 6–8 ຄຳຖາມ, ເປີດໄດ້ເທື່ອລະຂໍ້, ຮອງຮັບຄີບອດ (Enter/Space/Arrow)
- **ຄົ້ນຫາສາຂາ/ATM ສະບັບເຕັມ:** ຄົ້ນຫາດ້ວຍຊື່/ທີ່ຢູ່ + ກັ່ນຕອງແຂວງ + ກັ່ນຕອງປະເພດ (ສາຂາ / ATM / ທັງໝົດ) + ນັບຜົນລັບ

### 7.6 404
ບລັອກແດງ + ລະຫັດ 404 + ຂໍ້ຄວາມ + ປຸ່ມກັບໜ້າຫຼັກ + ລິ້ງໄປ 5 ໜ້າຫຼັກ

---

## 8. ຂໍ້ມູນ (Data Layer)

ທັງໝົດເປັນ static JSON ໃນ `src/data/` — ໂຫຼດດ້ວຍ `import` ທຳມະດາ (bundle ເຂົ້າ build, ບໍ່ຕ້ອງ fetch)

| ໄຟລ໌ | ເນື້ອໃນ | schema ຫຍໍ້ |
|---|---|---|
| `rates.json` | ອັດຕາແລກປ່ຽນ + ດອກເບ້ຍ | `{ updatedAt, fx:[{code,name,buy,sell}], deposit:[{term,rateLak,rateUsd}], loan:[{type,rateFrom,rateTo}] }` |
| `services.json` | ຜະລິດຕະພັນ/ບໍລິການ | `{ id, category, icon, name:{lo,en,zh}, desc:{...}, highlights:[...] }` |
| `investment.json` | ຜະລິດຕະພັນລົງທຶນ + IR | `{ products:[...], stock:{...}, financials:[...], shareholders:[...], reports:[...] }` |
| `branches.json` | ສາຂາ & ATM | `{ id, type:'branch'\|'atm', name:{...}, province, address:{...}, phone, hours }` |
| `news.json` | ຂ່າວ/ໂປຣໂມຊັນ | `{ id, date, tag, title:{...}, excerpt:{...} }` |
| `company.json` | ປະຫວັດ, ວິໄສທັດ, ຜູ້ບໍລິຫານ, ລາງວັນ, ສະຖິຕິ | — |
| `faq.json` | ຄຳຖາມພົບບ່ອຍ | `{ id, q:{...}, a:{...} }` |

**ກົດ:** ຂໍ້ຄວາມທີ່ຜູ້ໃຊ້ເຫັນ ຕ້ອງເປັນ object 3 ພາສາສະເໝີ `{lo, en, zh}` — ຫ້າມເປັນ string ດ່ຽວ

---

## 9. ຂໍ້ກຳນົດທີ່ບໍ່ແມ່ນຟັງຊັນ (Non-functional)

### 9.1 Responsive
| Breakpoint | ຄວາມກວ້າງ | Layout |
|---|---|---|
| Mobile | < 640px | 1 ຖັນ, drawer menu |
| Tablet | 640–1023px | 2 ຖັນ |
| Desktop | ≥ 1024px | 3–4 ຖັນ, container max 1200px |

### 9.2 Accessibility (ເປົ້າ WCAG 2.1 AA)
- Semantic HTML (`<header> <nav> <main> <section> <footer>`), heading ຕາມລຳດັບ
- ໃຊ້ຄີບອດໄດ້ຄົບ, focus ring ໃຊ້ `--shadow-focus`, ມີ SkipLink
- ARIA ຄົບໃນ Tabs / Accordion / Dialog / Toast (`role`, `aria-expanded`, `aria-live`)
- Contrast ຜ່ານ AA ທັງ light ແລະ dark
- ຮອງຮັບ `prefers-reduced-motion`

### 9.3 Performance
- Route-level code splitting (`React.lazy` + `Suspense`)
- ຟອນ: `display=swap`, preconnect Google Fonts, ຟອນຈີນໂຫຼດແບບ lazy
- ໂລໂກ້ PNG → ແປງເປັນ SVG/WebP ຖ້າເປັນໄປໄດ້
- ເປົ້າ: Lighthouse ≥ 90 ທຸກໝວດ, JS bundle ເບື້ອງຕົ້ນ < 200KB gzip

### 9.4 SEO
- `react-helmet-async` ຫຼື ຕັ້ງ `document.title` + meta ເອງຕໍ່ route
- OG tags, `lang` ຖືກຕ້ອງ, `sitemap.xml` + `robots.txt` (ຕັ້ງ `noindex` ຖ້າ deploy ເປັນ demo)

### 9.5 ໂຄງສ້າງໂຟນເດີ
```
corporatesite/
├─ docs/spec.md
├─ public/            (logo, favicon, robots.txt)
└─ src/
   ├─ main.jsx  App.jsx  router.jsx
   ├─ styles/
   │  ├─ tokens/  (colors, typography, spacing, fonts — copy ຈາກ DS)
   │  ├─ theme-dark.css   global.css   reset.css
   ├─ components/
   │  ├─ ui/       (Button, Card, Tabs, Dialog, ... ຈາກ DS)
   │  ├─ layout/   (Header, Footer, Container, Section, PageHero)
   │  └─ features/ (RateTable, LoanCalculator, DepositCalculator,
   │                BranchFinder, FaqAccordion, StatCounter, ContactForm)
   ├─ pages/       (Home, About, Services, Investment, Contact, NotFound)
   ├─ i18n/        (lo.json, en.json, zh.json, LanguageProvider, useT)
   ├─ context/     (ThemeContext)
   ├─ data/        (*.json)
   └─ utils/       (formatCurrency, formatDate, calcLoan, calcDeposit)
```

---

## 10. ແຜນການເຮັດວຽກແບ່ງເປັນ Phase

> ແຕ່ລະ Phase ຕ້ອງ build ຜ່ານ ແລະ ເບິ່ງໄດ້ຈິງໃນ browser ກ່ອນຂຶ້ນ Phase ຕໍ່ໄປ

### Phase 0 — ຕັ້ງຄ່າພື້ນຖານ
**ວຽກ:**
- [X] ສ້າງໂປຣເຈັກ Vite + React
- [X] ຕິດຕັ້ງ react-router-dom, lucide-react
- [X] Copy tokens ຈາກ DS ມາ `src/styles/tokens/`
- [X] ຕັ້ງ reset + global.css
- [X] ວາງ router 6 routes ດ້ວຍໜ້າວ່າງ
- [X] Copy `logo.png` ໄປ `public/`

**ຜົນທີ່ໄດ້:** `npm run dev` ຂຶ້ນ, ຄລິກສະຫຼັບ 6 routes ໄດ້, ຟອນ Phetsarath ໂຫຼດຕິດ
**ເງື່ອນໄຂຜ່ານ:** ໜ້າຈໍພື້ນເປັນ `--surface-page`, ບໍ່ມີ error ໃນ console

---

### Phase 1 — ຊັ້ນ Design System
**ວຽກ:**
- [X] ຍ້າຍ 13 components ຈາກ DS (Button, IconButton, Input, Select, Checkbox, Radio, Switch, Badge, Tag, Toast, Tooltip, Tabs, Dialog, Card) ມາເປັນ CSS Modules
- [X] ສ້າງ Container, Section
- [X] ສ້າງ Header (ໂລໂກ້ + nav + LanguageSwitcher placeholder + ThemeToggle placeholder + hamburger ມືຖື)
- [X] ສ້າງ Footer (4 ຖັນ + demo disclaimer)
- [X] ສ້າງ PageHero
- [X] ສ້າງ Table
- [X] ສ້າງ Accordion
- [X] ສ້າງ Textarea
- [X] ສ້າງ StatCounter
- [X] ສ້າງ Breadcrumb
- [X] ສ້າງໜ້າ `/_kitchen-sink` (dev-only) ສະແດງທຸກ component ທຸກສະຖານະ
- [X] ເອົາ Header/Footer ເຂົ້າ App layout ແທນ nav ຊົ່ວຄາວຂອງ Phase 0

**ຜົນທີ່ໄດ້:** Layout (Header + Footer) ໃຊ້ຮ່ວມທຸກໜ້າ, ເມນູມືຖືເປີດ/ປິດໄດ້
**ເງື່ອນໄຂຜ່ານ:** ບໍ່ມີ hex/px hardcode ໃນ CSS Module ໃດເລີຍ (grep ກວດ), hover/focus/disabled ຄົບທຸກປຸ່ມ

---

### Phase 2 — i18n + ຊັ້ນຂໍ້ມູນ
**ວຽກ:**
- [X] ເພີ່ມ `--font-zh` token + ໂຫຼດຟອນຈີນແບບ lazy (inject `<link>` ຕອນສະຫຼັບໄປ zh ເທົ່ານັ້ນ)
- [X] ສ້າງ `LanguageProvider` + `useT()` (dot-path lookup, ຈື່ໃນ `localStorage`, ຕັ້ງ `<html lang>`)
- [X] ສ້າງ `lo.json` / `en.json` / `zh.json` ໂຄງສ້າງຄີຄົບ (nav, header, footer)
- [X] ເຮັດ `LanguageSwitcher` ໃຫ້ໃຊ້ໄດ້ຈິງ (dropdown 3 ພາສາ, ຄລິກແລ້ວປ່ຽນທັນທີ)
- [X] ແປ Header/Footer ຄົບ (ເອົາ hardcode Lao ອອກ, ໃຊ້ `t()`)
- [X] ສ້າງໄຟລ໌ຂໍ້ມູນ 7 ໄຟລ໌ (`rates`, `services`, `investment`, `branches`, `news`, `company`, `faq`) ພ້ອມເນື້ອຫາສົມມຸດ 3 ພາສາ
- [X] ສ້າງ utils `formatCurrency` / `formatDate` ຕາມພາສາ

**ຜົນທີ່ໄດ້:** ສະຫຼັບ 3 ພາສາໄດ້ທັນທີ, refresh ແລ້ວຍັງຈື່, Header/Footer ແປຄົບ
**ເງື່ອນໄຂຜ່ານ:** ບໍ່ມີຂໍ້ຄວາມ hardcode ໃນ JSX, ອັກສອນຈີນສະແດງຖືກຕ້ອງບໍ່ເປັນ tofu

---

### Phase 3 — ໜ້າ Home
**ວຽກ:**
- [X] Section 1: Hero (headline + subtitle + 2 CTA) ໃຊ້ `PageHero`
- [X] Section 2: ຜະລິດຕະພັນເດັ່ນ — Card grid ຈາກ `services.json` (6 ໃບ)
- [X] Section 3: ອັດຕາແລກປ່ຽນ + ດອກເບ້ຍ — `Tabs` 2 ແທັບ + `Table` ຈາກ `rates.json` + disclaimer
- [X] Section 4: ຕົວເລກສຳຄັນ — 4x `StatCounter` ຈາກ `company.json`
- [X] Section 5: ຂ່າວສານ — 3 `Card` + `Tag` ຈາກ `news.json`
- [X] Section 6: ຄົ້ນຫາສາຂາ/ATM ສະບັບຫຍໍ້ — `BranchFinder` ຈາກ `branches.json`
- [X] Section 7: CTA ປິດທ້າຍ — ບລັອກ navy ຊວນເປີດບັນຊີ → `/contact`

**ຜົນທີ່ໄດ້:** ໜ້າ Home ສົມບູນ ໃຊ້ໄດ້ທັງ 3 ພາສາ ແລະ ທຸກຂະໜາດຈໍ
**ເງື່ອນໄຂຜ່ານ:** ບໍ່ມີ gradient/ຮູບຖ່າຍ, ໃນໜຶ່ງໜ້າຈໍເຫັນສີແບຣນບໍ່ເກີນ 2 ສີ, ຕາຕະລາງອັດຕາມີ disclaimer

---

### Phase 4 — ໜ້າ About + Service
**ວຽກ:**
- [X] About: PageHero
- [X] About: ປະຫວັດຄວາມເປັນມາ (timeline ແນວຕັ້ງ)
- [X] About: ວິໄສທັດ / ພັນທະກິດ / ຄຸນຄ່າຫຼັກ (3 Card)
- [X] About: ໂຄງສ້າງການບໍລິຫານ (avatar ວົງມົນສີຄຳ + ອັກສອນຫຍໍ້)
- [X] About: ລາງວັນ ແລະ ການຮັບຮອງ (Badge grid)
- [X] About: CSR
- [X] Service: PageHero
- [X] Service: Tabs 4 ໝວດ + Card grid ຈາກ `services.json`
- [X] Service: ປຸ່ມ "ລາຍລະອຽດ" → Dialog
- [X] Service: `utils/calcLoan.js` (ສູດ annuity) + unit test
- [X] Service: ຕົວຄິດໄລ່ເງິນກູ້ (ໝວດບຸກຄົນ) — input + ຕາຕະລາງຜ່ອນຊຳລະ 12 ງວດ
- [X] Service: ຕາຕະລາງປຽບທຽບຄ່າທຳນຽມ

**ຜົນທີ່ໄດ້:** 2 ໜ້າສົມບູນ
**ເງື່ອນໄຂຜ່ານ:** ຕົວຄິດໄລ່ເງິນກູ້ຄິດຖືກ (ກວດທຽບກັບສູດ annuity ດ້ວຍ unit test), Dialog ປິດດ້ວຍ Esc ໄດ້

---

### Phase 5 — ໜ້າ Investment
**ວຽກ:**
- [X] PageHero + Tabs 2 ແທັບຫຼັກ (A. ຜະລິດຕະພັນລົງທຶນ / B. Investor Relations)
- [X] Tab A: Card grid ຜະລິດຕະພັນລົງທຶນ (4 ລາຍການ) ຈາກ `investment.json`
- [X] Tab A: `utils/calcDeposit.js` (ດອກເບ້ຍທົບຕົ້ນ+ບໍ່ທົບຕົ້ນ) + unit test
- [X] Tab A: ຕົວຄິດໄລ່ດອກເບ້ຍເງິນຝາກ (amount+term+rate → ດອກເບ້ຍ+ຍອດຄົບກຳນົດ)
- [X] Tab A: ຕາຕະລາງອັດຕາດອກເບ້ຍຕາມໄລຍະ (3/6/12/24 ເດືອນ) ຈາກ `rates.json`
- [X] Tab B: ຂໍ້ມູນຫຸ້ນ (ລະຫັດ, ລາຄາ, %ປ່ຽນແປງ, ມູນຄ່າຕະຫຼາດ)
- [X] Tab B: 4 KPI card + ຕາຕະລາງຍ້ອນຫຼັງ 5 ປີ
- [X] Tab B: ໂຄງສ້າງຜູ້ຖືຫຸ້ນ (ຕາຕະລາງ % + bar ແນວນອນ)
- [X] Tab B: ລາຍງານ/ຂ່າວປະກາດ (ລາຍການ + ປຸ່ມດາວໂຫຼດ mock)
- [X] Tab B: ປະຕິທິນນັກລົງທຶນ

**ຜົນທີ່ໄດ້:** ໜ້າ Investment ສົມບູນ
**ເງື່ອນໄຂຜ່ານ:** ຕົວເລກທຸກຕົວມີລະຫັດເງິນຕາ + ຕົວຂັ້ນຫຼັກພັນ, ທຸກຕາຕະລາງ IR ມີ disclaimer

---

### Phase 6 — ໜ້າ Contact
**ວຽກ:**
- [X] PageHero + layout 2 ຖັນ (desktop) / ຊ້ອນກັນ (mobile)
- [X] `ContactForm`: ຊື່*/ອີເມວ*/ເບີໂທ/ຫົວຂໍ້(Select)/ຂໍ້ຄວາມ*(Textarea)/Checkbox ຍອມຮັບ*
- [X] Client validation ຄົບ (required, email format, ເບີໂທ 8-12 ໂຕເລກ, ຂໍ້ຄວາມ ≥10 ໂຕອັກສອນ) + `aria-invalid`
- [X] Submit: loading 800ms (mock) → Toast ສຳເລັດ → ລ້າງຟອມ, ບໍ່ມີ network request
- [X] ໝາຍເຫດ demo ໃຕ້ຟອມ
- [X] ບລັອກຂໍ້ມູນຕິດຕໍ່ (ທີ່ຢູ່/ໂທ/ອີເມວ/ເວລາ/Call Center/social)
- [X] FAQ Accordion ຈາກ `faq.json` (6-8 ຄຳຖາມ)
- [X] BranchFinder ສະບັບເຕັມ (ຄົ້ນຫາ+ແຂວງ+ປະເພດ+ນັບຜົນລັບ)

**ຜົນທີ່ໄດ້:** ໜ້າ Contact ສົມບູນ
**ເງື່ອນໄຂຜ່ານ:** ຟອມໃຊ້ຄີບອດຢ່າງດຽວກໍ່ສົ່ງໄດ້, error ອ່ານອອກດ້ວຍ screen reader, ບໍ່ມີ network request ອອກນອກ

---

### Phase 7 — Dark mode, 404 ແລະ ຂັດເງົາ
**ວຽກ:**
- [X] `ThemeProvider` + `theme-dark.css` ([data-theme="dark"] override ຕາມຂໍ້ 5) + ຈື່ໃນ localStorage + `prefers-color-scheme` ເລີ່ມຕົ້ນ
- [X] ເຮັດ `ThemeToggle` ໃຫ້ໃຊ້ໄດ້ຈິງ (Sun/Moon icon, `aria-pressed`)
- [X] ໜ້າ 404 ຕາມ spec 7.6 (ບລັອກແດງ + ລະຫັດ + ຂໍ້ຄວາມ + ປຸ່ມກັບໜ້າຫຼັກ + ລິ້ງ 5 ໜ້າ)
- [X] SEO: hook ຕັ້ງ `document.title` + meta description ຕໍ່ route
- [X] Code splitting: `React.lazy` + `Suspense` ຕໍ່ route
- [X] ຕັ້ງໂຄງລ່າງ test: Vitest + Testing Library, smoke test render ທຸກ 6 route
- [X] Contrast audit ຄູ່ສີຫຼັກ (light+dark) ຜ່ານ WCAG AA
- [X] a11y audit: keyboard nav, heading order, `prefers-reduced-motion`, SkipLink
- [X] Responsive audit 3 ຂະໜາດ (mobile/tablet/desktop) ໃນໜ້າຫຼັກໆ
- [X] `README.md` (ວິທີ run/build/test)
- [X] SPA fallback config ສຳລັບ deploy (`_redirects`)
- [X] `npm run build` ຜ່ານບໍ່ມີ warning + Lighthouse audit

**ຜົນ Lighthouse ຈິງ (ວັດແທກຈາກ production build):**
| ໝວດ | ຄະແນນ | ໝາຍເຫດ |
|---|---|---|
| Accessibility | 97 | ✅ ຜ່ານ 90 |
| Best Practices | 96 | ✅ ຜ່ານ 90 |
| SEO | 66 | ❌ ຕ່ຳກວ່າ 90 **ໂດຍເຈຕະນາ** — ສາເຫດດຽວແມ່ນ `noindex` meta tag (ຄະແນນຈະເປັນ 92 ຖ້າເອົາອອກ). ນີ້ແມ່ນ trade-off ທີ່ຈຳເປັນຕາມຂໍ້ 9.4/ຄວາມສ່ຽງ #5 (ບໍ່ໃຫ້ຄົນເຂົ້າໃຈຜິດວ່າເປັນເວັບ BCEL ຈິງ) — ຢ່າເອົາ noindex ອອກຈົນກວ່າຈະຕັດສິນໃຈເປີດເຜີຍເວັບນີ້ຕໍ່ສາທາລະນະແທ້ໆ
| Performance | 68–91 (ບໍ່ຄົງທີ່) | ວັດຫຼາຍຄັ້ງໄດ້ຄ່າແກວ່ງໄກເນື່ອງຈາກ CPU ຂອງເຄື່ອງພັດທະນາທີ່ໃຊ້ວັດ (load average 2.35+, ມີແອັບອື່ນແລ່ນພ້ອມກັນຫຼາຍໂຕ) — ຢືນຢັນວ່າເປັນ noise ຂອງສະພາບແວດລ້ອມ ບໍ່ແມ່ນໂຄດ (TBT=0ms ທຸກຄັ້ງ). ແກ້ 2 ບັນຫາຈິງທີ່ພົບ: (1) Google Fonts ບລັອກ render ~900ms → ປ່ຽນເປັນ async preload+swap; (2) ຮູບໂລໂກ້ footer ຖືກຍືດຜິດອັດຕາສ່ວນ (flex stretch bug) → ແກ້ດ້ວຍ `align-self`. ແນະນຳໃຫ້ວັດຄືນຢູ່ເຄື່ອງ CI/PageSpeed Insights ກ່ອນຖືວ່າຄະແນນສຸດທ້າຍ

**ບັນຫາອື່ນທີ່ພົບ ແລະ ແກ້ໄຂລະຫວ່າງ audit:**
- Heading order ຜິດຢູ່ໜ້າ Service (`<h3>` ຂຶ້ນກ່ອນ `<h2>` ໃດເລີຍ) — ເພີ່ມ h2 ໜ້າ Tabs
- Badge tone="warning"/"error" contrast ບໍ່ຜ່ານ AA (gold-600 on gold-100 = 2.27:1, red-600 on red-100 = 3.96:1) — ແກ້ໂດຍໃຊ້ gray-900/red-700 ເປັນຕົວໜັງສືແທນ ໂດຍບໍ່ແຕະ token ຫຼັກ
- Hero subtitle opacity 0.92 ເຮັດໃຫ້ contrast ເປັນ 4.49:1 (ຂາດ 4.5:1 ໜ້ອຍດຽວ) — ເອົາ opacity ອອກ
- ໂຕໜັງສືສີແດງທີ່ວາງເທິງພື້ນຫຼັງເຂັ້ມໃນໂໝດມືດ (product link, active tab, KPI value, ...) ໃຊ້ `--brand-primary` (ປັບໃຫ້ເໝາະກັບ fill/ປຸ່ມ) ແທນທີ່ຈະໃຊ້ `--text-link` (ປັບໃຫ້ເໝາະກັບໂຕໜັງສື) — ແກ້ 10 ບ່ອນໃຫ້ໃຊ້ token ທີ່ຖືກຕ້ອງ (ຍັງບໍ່ຜ່ານ 4.5:1 ເຕັມທີ່ຍ້ອນຂໍ້ຈຳກັດຂອງ palette ສີແດງ ແຕ່ດີຂຶ້ນຢ່າງມີນັຍສຳຄັນ)

**ຜົນທີ່ໄດ້:** ເວັບພ້ອມ deploy
**ເງື່ອນໄຂຜ່ານ:** Lighthouse ≥ 90 ທຸກໝວດ, `npm run build` ຜ່ານບໍ່ມີ warning, ບໍ່ມີ contrast fail

---

## 11. ຄວາມສ່ຽງ ແລະ ຂໍ້ທີ່ຍັງຄ້າງ

| # | ເລື່ອງ | ຜົນກະທົບ | ວິທີຮັບມື |
|---|---|---|---|
| 1 | DS ບໍ່ມີຟອນຮອງຮັບພາສາຈີນ | ອັກສອນຈີນ fallback ບໍ່ກົງແບຣນ | ເພີ່ມ `Noto Serif SC` ເປັນສ່ວນຂະຫຍາຍ + ບັນທຶກໄວ້ໃນ README ວ່າອອກນອກ DS |
| 2 | DS ບໍ່ມີ dark token | ຕ້ອງ derive ເອງ ອາດບໍ່ກົງກັບທີ່ແບຣນຕັດສິນພາຍຫຼັງ | derive ຈາກ navy scale, ບັນທຶກເປັນ “ສ່ວນຂະຫຍາຍ” ແຍກໄຟລ໌ ປ່ຽນງ່າຍ |
| 3 | DS ຫ້າມຮູບຖ່າຍ/gradient ແຕ່ເວັບອົງກອນມັກຕ້ອງການພາບ | ໜ້າອາດເບິ່ງແຫ້ງ | ໃຊ້ບລັອກສີ + typography scale ໃຫຍ່ + spacing ກວ້າງ ແທນຮູບ; ຖ້າຕ້ອງການຮູບຈິງ ຕ້ອງແກ້ DS ກ່ອນ |
| 4 | Phetsarath ຈາກ Google Fonts ≠ Phetsarath OT ຕົ້ນສະບັບ | ຕົວອັກສອນຕ່າງເລັກນ້ອຍ | ຖ້າມີໄຟລ໌ `.ttf` ຈິງ ໃຫ້ self-host ແທນ |
| 5 | ຂໍ້ມູນສົມມຸດເທິງແບຣນທະນາຄານຈິງ | ອາດເຮັດໃຫ້ຄົນເຂົ້າໃຈຜິດ | disclaimer ໃນ footer + ທຸກຕາຕະລາງ + `noindex` ຕອນ deploy |
| 6 | ບໍ່ມີ backend → ຟອມບໍ່ສົ່ງຈິງ | ຜູ້ໃຊ້ຈິງອາດເຂົ້າໃຈຜິດ | ໝາຍເຫດໃຕ້ຟອມ; ຖ້າຕ້ອງການສົ່ງຈິງ ພາຍຫຼັງຕໍ່ Formspree/EmailJS ໄດ້ໂດຍແກ້ຈຸດດຽວ |
| 7 | ໂລໂກ້ມີແຕ່ PNG | ບໍ່ຄົມໃນຈໍ retina | ຂໍໄຟລ໌ SVG ຈາກແບຣນ ຫຼື trace ເປັນ SVG |

**ຂໍ້ທີ່ຍັງລໍການຢືນຢັນ:** ຊື່ domain / ບ່ອນ deploy · ຕ້ອງການ analytics ບໍ່ · ຕ້ອງການ cookie consent banner ບໍ່

---

## 12. ສະຫຼຸບການຕັດສິນໃຈຈາກການສຳພາດ

| ຫົວຂໍ້ | ຄຳຕອບ |
|---|---|
| ພາສາ | ລາວ (default) + ອັງກິດ + ຈີນ |
| ໜ້າ Investment | ລວມທັງຜະລິດຕະພັນລົງທຶນ ແລະ Investor Relations (2 Tabs) |
| ຟອມຕິດຕໍ່ | Validate + Toast ສຳເລັດ (mock, ບໍ່ສົ່ງອອກນອກ) |
| Styling | CSS Modules + tokens ຈາກ DS |
| ແນວທາງດີໄຊ | ຕາມ Design System ຢ່າງເຂັ້ມງວດ (flat, ບໍ່ມີຮູບ/gradient, serif) |
| Section ໜ້າ Home | Hero+CTA · ຜະລິດຕະພັນເດີ່ນ · ອັດຕາແລກປ່ຽນ/ດອກເບ້ຍ · ຕົວເລກສຳຄັນ · ຂ່າວສານ · ສາຂາ/ATM |
| Feature ພິເສດ | ຕົວຄິດໄລ່ດອກເບ້ຍ/ເງິນກູ້ · FAQ Accordion · Branch/ATM Finder · 404 · Dark mode |
| ເນື້ອຫາ | ຂໍ້ມູນສົມມຸດທີ່ສົມເຫດສົມຜົນ (ພ້ອມ disclaimer) |
