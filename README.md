# Kode Keras Aika — Visual Novel Romance

Next.js 15 (App Router) + TypeScript + Tailwind CSS + Framer Motion.
Visual novel romance anime sekolah Jepang dengan heroine tsundere bernama **Aika** dan protagonis pemalu bernama **Ren**.

## Quick start

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Deploy ke Vercel

1. Push repo ini ke GitHub.
2. Import di https://vercel.com/new — Vercel auto-detect Next.js, klik **Deploy**.
3. Tidak perlu env var, tidak perlu database.

## Fitur

- 5 chapter, 8–15 dialog per chapter, total 6 ending
- Typing dialog effect + skip dengan tap
- Choice system → affection point + flag (sweet / cold / misunderstand / absurd)
- Auto-save progress di `localStorage`
- Character emotion: neutral / blush / angry / shy / happy / sad
- Background: classroom / school / cafe / park / festival / library / rain / night / hallway
- Mobile-first, dark anime aesthetic, neon pink + purple glow
- Sound toggle (Web Audio beep, no asset)
- Restart game, chapter HUD, progress bar

## Endings

| Trigger                                              | Ending          |
| ---------------------------------------------------- | --------------- |
| Affection ≥ 40 & sweet ≥ 6 **atau** cheat aktif     | True Ending     |
| Affection ≥ 20                                       | Good Ending     |
| Cold ≥ 4                                             | Lonely Ending   |
| Misunderstand ≥ 3 & affection < 15                   | Bad Ending      |
| Absurd ≥ 3 & affection < 20                          | Comedy Ending   |
| Sisanya                                              | Friendzone      |

## Hidden Cheat

Buka **✦ Hidden Cheat Console** dari menu utama atau tombol ✦ di HUD.

```
Lenz12345
```

Aktif: unlimited affection, perfect choice highlight, secret romantic scene (True Ending), efek glitch anime, dan pesan _"Cheat Activated — Destiny Route Unlocked"_.

## Struktur

```
app/
  layout.tsx       # root layout + metadata + viewport
  page.tsx         # game engine (client)
  globals.css      # tailwind + neon utilities
components/
  BackgroundScene.tsx
  CharacterSprite.tsx
  DialogBox.tsx
  ChoiceList.tsx
  HUD.tsx
  MainMenu.tsx
  CheatModal.tsx
  EndingScreen.tsx
hooks/
  useTypewriter.ts
lib/
  types.ts         # all types
  story.ts         # 5 chapters + endings + scoring
  storage.ts       # localStorage save
```

Murni client-side, JSON dummy in-file. Tidak ada backend, tidak ada database, tidak ada API key.
