# Kavour Physio — image specs

Drop files into `static/assets/…`. After a refresh they are served from `/assets/…`.
Compress as JPEG (quality 78–82) or WebP. sRGB. No need for 4K.

---

## Home hero — two sets

The slider uses **one crop for desktop/tablet** and **one crop for mobile** (phones at `720px` and below). Same slide number in both folders.

| Set | Use from | Size (px) | Ratio | Folder |
|---|---|---|---|---|
| Desktop / tablet | 721px and up | **2400 × 1350** | 16:9 | `static/assets/hero/desktop/` |
| Mobile | 720px and down | **1080 × 1440** | 3:4 | `static/assets/hero/mobile/` |

Minimum if you cannot export that large: desktop **1920 × 1080**, mobile **900 × 1200**.

**How many:** 3 slides (01, 02, 03), matching the current slider.

**Naming**

```
static/assets/hero/desktop/01.jpg
static/assets/hero/desktop/02.jpg
static/assets/hero/desktop/03.jpg
static/assets/hero/mobile/01.jpg
static/assets/hero/mobile/02.jpg
static/assets/hero/mobile/03.jpg
```

Then point them in `src/lib/data/site.ts`:

```ts
export const heroSlides = [
  { desktop: '/assets/hero/desktop/01.jpg', mobile: '/assets/hero/mobile/01.jpg' },
  { desktop: '/assets/hero/desktop/02.jpg', mobile: '/assets/hero/mobile/02.jpg' },
  { desktop: '/assets/hero/desktop/03.jpg', mobile: '/assets/hero/mobile/03.jpg' }
];
```

**Safe zone (important)**  
Copy sits on the **left**. Keep faces and the main subject in the **centre–right**. The left ~40% is darkened by the overlay. Do not put the only important detail on the far left edge.

- Desktop: landscape, room, wide lab, treatment in context.
- Mobile: tighter portrait crop of the same moment — subject larger, less empty floor/ceiling.

---

## Services — one set

Every service page uses **one portrait image** at all breakpoints. The frame is always **4:5**.

| Size (px) | Ratio | Folder |
|---|---|---|
| **1200 × 1500** | 4:5 | `static/assets/services/` |

Minimum: **800 × 1000**.

**Naming** — use the service slug:

| File | Service |
|---|---|
| `aksiologisi.jpg` | Φυσικοθεραπευτική Αξιολόγηση *(already in)* |
| `askisi.jpg` | Θεραπευτική Άσκηση *(already in)* |
| `clinical_pilates.jpg` | Clinical Pilates *(already in)* |
| `pelmatografima.jpeg` | Πελματογράφημα *(already in)* |
| `tecar-shockwave.jpg` | Tecar & Κρουστικός Υπέρηχος |
| `physical-modalities.jpg` | Φυσικά Μέσα |
| `manual-therapy.jpg` | Χειροπρακτική |
| `biomedical-acupuncture.jpg` | Βιοϊατρικός Βελονισμός |
| `cryo-t-shock.jpg` | Cryo T-Shock |
| `magnetic-wave-therapy.jpg` | Θεραπεία Μαγνητικών Κυμάτων |

Hook a new file in `src/lib/data/services.ts` on that service:

```ts
image: '/assets/services/manual-therapy.jpg'
```

Leave `image: ''` until the photo is ready — desktop then shows the numbered panel instead of a hole.

**Crop:** subject in the centre. Badges sit on the top-left and bottom-right corners — keep those corners relatively calm (no faces in the extreme corners).

---

## Quick checklist

- [ ] Hero: 3 × desktop 2400×1350 + 3 × mobile 1080×1440
- [ ] Services: one 1200×1500 per service that still has `image: ''`
- [ ] Update paths in `site.ts` (hero) and `services.ts` (service photos)
- [ ] Files under 400 KB each if you can — the site stays fast
