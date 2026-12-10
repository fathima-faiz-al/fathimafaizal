# Royal Islamic Wedding Invitation Website 💍✨

A luxury Islamic wedding invitation web application crafted with a deep burgundy, soft ivory, antique gold palette, red floral motifs, and Arabic Bismillah calligraphy.

Built with **React 19**, **Vite**, **TypeScript**, and **Tailwind CSS**. Designed specifically for sharing via WhatsApp with family and friends across the globe.

---

## 🌹 Key Features

1. **Section 1: Full-screen Opening Experience**:
   - Animated luxury envelope / invitation stationery with royal wax seal monogram (`F & Z`).
   - Crisp vector Bismillah calligraphy with soft gold glow.
   - Quranic blessing (Surah Ar-Rum 30:21).
   - "Open Invitation" button with celebratory rose and gold confetti burst.
   - Smooth opening transition revealing the main website.

2. **Section 2: Grand Wedding Hero**:
   - Bride & groom names in elegant serif typography (Cinzel & Cormorant Garamond).
   - Hijri & Gregorian wedding date badges.
   - Arabic names and translations.
   - Quick action buttons to view the timeline or confirm RSVP.

3. **Section 3: Bride & Groom Photography**:
   - Dedicated separate portrait cards with ornate gold borders and Islamic arch shapes.
   - Real photo support with `object-fit: cover` and zero image distortion.
   - Combined couple blessing banner.
   - Built-in photo asset upload guide.

4. **Section 4: Live Wedding Countdown**:
   - Real-time countdown clock (Days, Hours, Minutes, Seconds) updating every second.
   - Beveled burgundy and gold metallic cards.
   - Automatic celebration banner when the wedding day arrives.

5. **Section 5: Wedding Event Details & Timeline**:
   - Nikah ceremony and Walima (Reception) schedules.
   - Calendar, Clock, and Location badges.
   - **Working Add to Calendar**: 1-click RFC 5545 `.ics` file download (iOS, Android, Outlook, Mac) and direct Google Calendar link.

6. **Section 6: Google Maps Location & Directions**:
   - Complete venue address and landmark guidance.
   - Responsive embedded interactive Google Map.
   - **Prominent "GET DIRECTIONS" button** dynamically generating universal turn-by-turn directions:
     `https://www.google.com/maps/dir/?api=1&destination=ENCODED_VENUE_ADDRESS`
   - 1-click "Copy Full Address" with immediate toast notification.

7. **Section 7: Photo Gallery & Lightbox**:
   - Responsive grid with category filter tabs (`All`, `Couple`, `Nikah`, `Ceremony`, `Moments`).
   - Full-screen lightbox modal with image counter, captions, and keyboard navigation (Arrow keys and Escape).

8. **Section 8: Guest RSVP System**:
   - Attending / Regretfully Declining toggle.
   - Guest count selector and optional personal Duas/wishes.
   - Form validation with clear error states.
   - LocalStorage persistence with timestamp.
   - **Family Guest List Review Modal**: Allows the family to review all submitted RSVPs, see total guest count, and export responses to an Excel/CSV file!

9. **Section 9: Islamic Dua & Footer**:
   - Traditional Dua: *"Barakallahu laka wa baraka 'alayka wa jama'a baynakuma fee khayr"*.
   - Brother & family host announcement.
   - 1-click WhatsApp/System Share button and smooth scroll-to-top button.

10. **Ambient Audio Player**:
    - Soothing acoustic/ambient oriental wedding soundtrack synthesized via the browser's Web Audio API.
    - User-initiated (starts on opening the invitation or clicking play).
    - Floating controls for play/pause and mute.

---

## 📁 Project Folder Structure

```text
wedding-invitation/
|
|-- public/
|   |-- images/
|   |   |-- bride.jpg           # Real bride photograph (800x1000 recommended)
|   |   |-- groom.jpg           # Real groom photograph (800x1000 recommended)
|   |   |-- couple.jpg          # Combined couple photo (1200x800 recommended)
|   |   |-- gallery/            # Gallery photos (photo1.jpg - photo6.jpg)
|   |-- favicon.svg             # Royal gold & burgundy monogram icon
|
|-- src/
|   |-- components/
|   |   |-- OpeningInvitation.tsx   # Fullscreen envelope & wax seal opener
|   |   |-- Navbar.tsx              # Sticky header & mobile drawer
|   |   |-- WeddingHero.tsx         # Hero section & royal typography
|   |   |-- CoupleSection.tsx       # Bride & Groom portrait cards
|   |   |-- Countdown.tsx           # Live countdown timer
|   |   |-- EventDetails.tsx        # Nikah & Walima event cards with .ics download
|   |   |-- LocationSection.tsx     # Google Maps embed & directions link
|   |   |-- PhotoGallery.tsx        # Photo grid & full-screen lightbox
|   |   |-- RSVPForm.tsx            # RSVP form & family guest list viewer
|   |   |-- Footer.tsx              # Islamic Dua & gratitude note
|   |   |-- AudioPlayer.tsx         # Ambient background music controller
|   |   |-- IslamicOrnament.tsx     # Vector Bismillah SVG & gold ornaments
|   |   |-- PetalCanvas.tsx         # Falling flower petals particle canvas
|   |-- data/
|   |   |-- weddingData.ts          # ⭐ CENTRAL CONFIGURATION (All text, dates, venue)
|   |-- hooks/
|   |   |-- useCountdown.ts         # Live countdown hook
|   |-- utils/
|   |   |-- googleMaps.ts           # Dynamic Google Maps URL helpers
|   |   |-- calendar.ts             # RFC 5545 .ics generator & Google Calendar URL
|   |-- styles/
|   |   |-- global.css              # Custom Tailwind theme utilities & gradients
|   |   |-- animations.css          # Petal, shimmer, and wax seal keyframes
|   |-- App.tsx                     # Main application layout
|   |-- main.tsx                    # React root entry point
|
|-- .env.example
|-- .gitignore
|-- index.html
|-- package.json
|-- tailwind.config.js
|-- tsconfig.json
|-- vite.config.ts
```

---

## 🚀 Installation & Running Locally

### 1. Install Dependencies
```bash
cd wedding-invitation
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open your browser at the displayed local URL (usually `http://localhost:5173`).

### 3. Build for Production
```bash
npm run build
```
This produces an optimized production bundle inside the `dist/` directory.

---

## ✍️ How to Customize Wedding Information

All editable details are centralized inside **`src/data/weddingData.ts`**. You do **not** need to touch individual components!

### 1. Change Bride and Groom Names
Open `src/data/weddingData.ts` and modify the `couple` object:
```typescript
couple: {
  bride: {
    name: "Fatima",
    arabicName: "فَاطِمَة الزَّهْرَاء",
    fullName: "Fatima Zahra",
    parents: "Daughter of Mr. & Mrs. Mohammed Ibrahim",
    bio: "May Allah bestow His infinite grace upon her new journey."
  },
  groom: {
    name: "Zayan",
    arabicName: "زَيَّان أَحْمَد",
    fullName: "Zayan Ahmed",
    parents: "Son of Mr. & Mrs. Tariq Ahmed",
    bio: "Stepping forward in faith, devotion, and love."
  },
  monogram: "F & Z"
}
```

### 2. Change Wedding Date & Countdown Target
Update the `weddingDate` section in `src/data/weddingData.ts`:
```typescript
weddingDate: {
  targetIso: "2026-12-25T10:30:00+05:30", // ISO 8601 target for live countdown
  displayDate: "Friday, 25th December 2026",
  hijriDate: "15 Jumada al-Thani 1448 AH",
  dayOfWeek: "Friday"
}
```

### 3. Update the Venue Address & Google Maps Directions
Update the `venue` section in `src/data/weddingData.ts`:
```typescript
venue: {
  name: "The Grand Royal Palace Banquet & Convention",
  hall: "Noor Al-Huda & Al-Zahra Grand Halls",
  addressLine1: "Gate No. 3, Palace Gardens Road",
  addressLine2: "Near Central Boulevard, Vasanth Nagar",
  city: "Bengaluru",
  state: "Karnataka",
  country: "India",
  postalCode: "560052",
  fullAddress: "The Grand Royal Palace Banquet, Gate No. 3, Palace Gardens Road, Vasanth Nagar, Bengaluru, Karnataka 560052, India",
  contactPhone: "+91 98450 12345"
}
```
> The website dynamically encodes this address into:
> `https://www.google.com/maps/dir/?api=1&destination=...` so guests on iPhone, Android, or desktop can navigate directly to your venue with 1 click.

### 4. Replace Bride and Groom Photographs
Place your real high-resolution images directly in `public/images/`:
- **Bride's Photo**: save as `public/images/bride.jpg`
- **Groom's Photo**: save as `public/images/groom.jpg`
- **Couple Photo**: save as `public/images/couple.jpg`

The cards are pre-styled with `object-fit: cover` and gold arches, so your images will display with zero distortion.

### 5. Add or Update Gallery Photos
Place your gallery pictures in `public/images/gallery/`:
- `photo1.jpg`, `photo2.jpg`, `photo3.jpg`, etc.
Then edit the `gallery` array in `src/data/weddingData.ts` to customize titles and captions.

---

## 📋 RSVP System & Persistence

### Local Storage (Default Development Solution)
All RSVP responses are automatically saved in the visitor's / family's browser `localStorage`.
- Click **"Family Guest List & Responses"** beneath the RSVP form to open the family dashboard.
- View total guests attending.
- Click **"Export to Excel / CSV"** to download the complete guest list file.

### Connecting to a Production Database (Optional)
To save RSVPs centrally to Google Sheets, Supabase, or an Email Webhook:
1. In `src/components/RSVPForm.tsx`, inside `handleSubmit`, add a `fetch` call to your endpoint:
   ```typescript
   await fetch('https://your-api.com/rsvps', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify(newRecord),
   });
   ```
2. Or connect a free **Make.com** or **Zapier** webhook that automatically appends every RSVP submission to a Google Sheet.

---

## 🌐 Deployment Instructions

### Deploy to Vercel (Recommended)
1. Push your repository to GitHub or GitLab.
2. Visit [vercel.com](https://vercel.com) and log in.
3. Click **"Add New Project"** and select this repository.
4. Set the Framework Preset to **Vite**.
5. Set Root Directory to `wedding-invitation` (if part of a monorepo) or `./`.
6. Build Command: `npm run build`
7. Output Directory: `dist`
8. Click **Deploy**. Your wedding invitation website will be live with a free HTTPS URL!

### Deploy to Netlify
1. Log in to [netlify.com](https://netlify.com).
2. Click **"Add new site"** > **"Import an existing project"**.
3. Select your repository.
4. Base directory: `wedding-invitation`
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Click **Deploy Site**.

---

## 📱 WhatsApp Sharing Tip
When sharing the link on WhatsApp, the OpenGraph tags in `index.html` will automatically generate a preview with:
- **Title**: *The Wedding of Fatima & Zayan | Royal Invitation*
- **Description**: *In the Name of Allah, the Most Beneficent, the Most Merciful. Join us in celebrating this joyous union.*
