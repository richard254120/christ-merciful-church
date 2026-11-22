# Christ Merciful Church (CMC) - Official Website

The official, professional website for **CHRIST MERCIFUL CHURCH (CMC)**, headquartered in **Migori County, Muhuru Bay – Kastam**, with branches in **Winjo** and **Kikongo**.

---

## 🏛️ Church Leadership & Sanctuary Hierarchy

| Sanctuary | Role | Spiritual Leader | Weekly Key Gatherings |
| :--- | :--- | :--- | :--- |
| **Muhuru Bay – Kastam** | **Main Church (Headquarters)** | **BISHOP KEN OGUDA RUGARA** *(Presiding Bishop & Apostolic Overseer)* | **Sunday Celebration:** 8:30 AM – 1:00 PM<br>**Wednesday Bible Study:** 4:00 PM – 6:00 PM<br>**Member House Prayer:** Weekday 1:00 PM – 5:00 PM<br>**Friday Kesha:** 9:00 PM – 5:00 AM |
| **Winjo Branch** | **Sub-Branch Fellowship** | **PASTOR DANIEL OCHIEL** *(Resident Branch Pastor)* | **Sunday Celebration:** 9:00 AM – 12:30 PM<br>**Member House Prayer:** Weekday 1:00 PM – 5:00 PM<br>**Youth Alive Service:** Saturday 3:00 PM – 5:00 PM |
| **Kikongo Branch** | **Sub-Branch Fellowship** | **PASTOR DAVID ODOYO** *(Resident Branch Pastor)* | **Sunday Worship:** 9:00 AM – 1:00 PM<br>**Member House Prayer:** Weekday 1:00 PM – 5:00 PM<br>**Midweek Deliverance:** Wednesday 4:00 PM – 5:30 PM |

---

## 👥 Church Leadership Board & Ministry Roles (Mock Data)

The website features an editable Leadership Board section with defined roles ready for your final names:
- **Presiding Bishop:** Bishop Ken Oguda Rugara
- **Winjo Resident Pastor:** Pastor Daniel Ochiel
- **Kikongo Resident Pastor:** Pastor David Odoyo
- **Secretary General & Administration:** Rev. Stephen Otieno
- **Church Treasurer & Stewardship:** Elder Paul M. Onyango
- **Head of Intercessory & Prayer:** Pastor Grace A. Rugara
- **Director of Men's Fellowship (Men of Valor):** Elder Joshua A. Ouma
- **Director of Women's Fellowship (Daughters of Grace):** Deaconess Mary Atieno
- **President of Youth Ministry (Mercy Youth Generation):** Bro. Brian Odhiambo
- **Superintendent of Children Sunday School:** Sis. Dorcas Awuor
- **Choir & Worship Team Director:** Bro. Caleb Omondi

---

## 📅 Bi-Annual Conferences & Key Programs

1. **Bi-Annual Revival Conferences (Twice a Year: August & December):**
   - **Upcoming December Conference:**
     * **Venue:** Headquarters Sanctuary at **Muhuru Bay – Kastam**
     * **Dates:** **Tuesday 8th December to Sunday 13th December**
     * **Host:** Bishop Ken Oguda Rugara, branch pastors & anointed guest ministers.
     * Features a real-time countdown clock and free attendance registration.

2. **Monthly Love Offering to Church Top Leaders:**
   - Dedicated giving channel honoring Bishop Ken Oguda Rugara and resident pastors (*1 Timothy 5:17*).
   - Integrated into the M-Pesa Giving Calculator under Ref: **`CMC-LEADERS-LOVE`**.

3. **Weekday Member House Prayer Fellowships (1:00 PM – 5:00 PM):**
   - Held once a week rotating in a church member's home across all branches from 1:00 PM to 5:00 PM.

4. **Youth Services & Ministries:**
   - Active Youth Services on Saturday afternoons and Sunday after-service rallies with talent mentorship, praise music, and exams intercession.

---

## 📸 Church Photo & Media Gallery

Interactive filterable photo gallery:
- **Filters:** *All Photos*, *Muhuru Bay (HQ)*, *Winjo Branch*, *Kikongo Branch*, *Youth & Choir*, and *Annual Conferences*.
- **Interactive Lightbox:** Clicking any photo opens an enlarged modal with a descriptive caption.

---

## 🇰🇪 Kiswahili & English Translation Toggle

- Instant one-click switch between **🇬🇧 English** and **🇰🇪 Kiswahili** (`[ EN | SW ]` buttons).
- Dynamically translates navigation, hero headers, announcements, branch titles, and giving instructions.
- Saves the visitor's language preference in `localStorage`.

---

## 🚀 How to Run Locally

### Option 1: Python Simple Server
```bash
cd /home/oguda/Desktop/CMC
python3 -m http.server 8080
```
Open **`http://localhost:8080`** in your browser.

### Option 2: Direct File Viewing
Double-click [`index.html`](file:///home/oguda/Desktop/CMC/index.html) or open it with any web browser.

---

## 🗄️ Supabase Cloud Database Integration

The website is wired to **Supabase** for storing real-time church data:
1. **Prayer Requests** (`prayer_requests` table)
2. **VIP Guest Bookings** (`visit_bookings` table)
3. **Pastoral Contact Inquiries** (`contact_messages` table)
4. **Devotion / Newsletter Subscribers** (`newsletter_subscribers` table)

### Security Architecture
- **Publishable Key (`sb_publishable_...`)**: Safe for frontend use in [`assets/js/supabase-config.js`](file:///home/oguda/Desktop/CMC/assets/js/supabase-config.js). Respects Row Level Security (RLS).
- **Secret Key (`sb_secret_...`)**: Stored securely in [`.env`](file:///home/oguda/Desktop/CMC/.env) (git-ignored). Bypasses RLS and must NEVER be exposed in public frontend code.

### Initializing Tables in Supabase
1. Open your [Supabase Dashboard](https://supabase.com/dashboard).
2. Go to the **SQL Editor** tab on the left menu.
3. Click **New Query**.
4. Copy the entire contents of [`supabase_schema.sql`](file:///home/oguda/Desktop/CMC/supabase_schema.sql) and paste it into the editor.
5. Click **Run**. All tables and Row Level Security policies will be created immediately!

---

## 📤 Pushing Code to GitHub

Your local git repository is configured with remote origin:
`https://github.com/richard254120/christ-merciful-church`

To push all your changes from your local terminal:
```bash
cd /home/oguda/Desktop/CMC
git add .
git commit -m "feat: configure Supabase credentials and database integration"
git push -u origin main
```
*(Enter your GitHub username and Personal Access Token when prompted).*

---

## 🌐 Free 1-Click Hosting Options

1. **GitHub Pages (Fastest)**:
   - Go to your repository settings on GitHub: `Settings > Pages`.
   - Under **Build and deployment > Source**, select `Deploy from a branch`.
   - Under Branch, select `main` and folder `/ (root)`, then click **Save**.
   - Your website will be live in 1 minute at `https://richard254120.github.io/christ-merciful-church/`!

2. **Vercel or Netlify**:
   - Simply connect your GitHub repository `richard254120/christ-merciful-church` to Vercel or Netlify for free, high-speed CDN hosting with custom domains (e.g. `christmercifulchurch.org`).
