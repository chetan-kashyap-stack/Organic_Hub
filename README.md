# Organic Hub

Ghaziabad (Janak Puri, Sahibabad) ke Organic Classes ki website. Isme enquiry form hai jo WhatsApp par message bhejta hai, aur ek alag dashboard hai jahan saari enquiries dikhti hain.

## Folder mein kya hai

```
organic-hub/
  index.html               poori website (HTML, CSS aur JS ek hi file mein)
  images/centre.jpg        board ki photo
  images/rajneesh.jpg      Rajneesh Sir ki photo (aap daaloge)
  images/sachin.jpg        Sachin Sir ki photo (aap daaloge)
  README.md                ye file
  dashboard/
    admin.html             enquiry dashboard (sirf owner ke liye)
    Code.gs                Google Sheet wala backend
    SETUP-DASHBOARD.md     dashboard setup ke steps
```

`index.html` aur `images` folder hamesha saath rakho, warna photo nahi dikhegi.

## Apne laptop par kaise dekhein

1. VS Code mein poora `organic-hub` folder kholo.
2. "Live Server" extension install karo (ek baar).
3. `index.html` par right click karke "Open with Live Server" dabao.

Bina Live Server ke bhi `index.html` par double click karke browser mein khol sakte ho.

Dhyan rakho: `localhost` wala link sirf aapke laptop par chalta hai. Kisi aur ko dikhane ke liye website online daalni padegi.

## Website online kaise daalein (free)

1. netlify.com/drop kholo.
2. Poora `organic-hub` folder drag and drop karo.
3. Kuch seconds mein ek link milega, jaise `kuchbhi.netlify.app`. Ye link kisi ke bhi phone par khulega.

Baad mein apna domain (jaise organicclasses.in) kharid kar Netlify ke Domain settings mein jod sakte ho.

Launch ke baad ye zaroor karo:
- Google Business listing mein website ka link daalo.
- Instagram bio mein link lagao.
- Google Search Console mein site add karo, taaki Google search mein dikhe.

## Enquiry kaise kaam karti hai

1. Student form bharta hai aur "Send on WhatsApp" dabata hai.
2. WhatsApp khulta hai aur poora message ready hota hai. Student ko bas send dabana hota hai.
3. Form mein student khud chunta hai ki kis teacher se baat karni hai: Rajneesh Pandey Sir (88024 28368) ya Sachin Pandey Sir (92891 38740). Subject chunne par matching teacher pehle se select ho jata hai, par student badal sakta hai.
4. Agar dashboard setup kiya hai, to enquiry Google Sheet mein bhi save hoti hai.

Teachers ke card par jo seedha WhatsApp button hai, wo chat seedha kholta hai. Wo enquiry dashboard mein save nahi hoti.

## Kya kahan badalna hai

Sab kuch `index.html` mein hai. VS Code mein `Ctrl + F` se dhundh lo.

| Kya badalna hai | Kahan dhundhein |
|---|---|
| WhatsApp numbers aur teachers | `TEACHERS` (script ke upar). Form ke dropdown ke naam `id="teacher"` mein |
| Phone number dikhane wali jagah | `088024 28368` aur `092891 38740` dhundho (hero, teachers, contact, footer) |
| Teachers ki details | `id="faculty"` |
| Classes aur subjects | `id="courses"` |
| Fees ya batch timings | `id="faq"`, "What are the fees" wala sawal |
| Reviews | `id="reviews"` |
| Instagram link | `instagram.com/organic_classes` dhundho (contact aur footer) |
| Address | contact section aur "Sunday Bazar Rd" dhundho |
| Google Map ka pin | `maps.google.com/maps?q=` dhundho |
| Board ki photo | `images/centre.jpg` ko nayi photo se badlo, wahi naam rakho |
| Teachers ki photo | `images/rajneesh.jpg` aur `images/sachin.jpg` naam se daalo. Photo na ho to initials dikhte hain |
| Rang | `:root` ke andar `--ink`, `--leaf`, `--sun` waghera |

Naya number daalte waqt WhatsApp links mein country code ke saath likho, bina plus ya space ke. Jaise `918802428368`.

Nayi teacher card jodni ho to `faculty` section mein ek `<article class="teacher">` poora copy karke naam aur number badal do.

## Dashboard

Dashboard se dekh sakte ho ki kisne enquiry daali aur wo solve hui ya nahi. Har enquiry par New, In progress ya Solved status laga sakte ho aur note likh sakte ho.

Setup ke steps `dashboard/SETUP-DASHBOARD.md` mein hain. Short mein:

1. Google Sheet banao aur Apps Script mein `Code.gs` paste karo.
2. `ADMIN_KEY` mein apna password rakho.
3. Web app ke roop mein deploy karo (Execute as: Me, Access: Anyone) aur URL copy karo.
4. Wohi URL `index.html` ke `ENQUIRY_API_URL` mein aur `admin.html` ke `API_URL` mein paste karo.

Dashboard ka link kahin public mat karo. Wo `yoursite.netlify.app/dashboard/admin.html` par milega.

## Agar kuch na chale

| Problem | Hal |
|---|---|
| Board ki photo nahi dikh rahi | `index.html` aur `images` folder ek hi folder mein hain ya nahi check karo |
| WhatsApp nahi khul raha | Browser ka popup block hataao, ya form ke neeche "tap here" link dabao |
| Galat number par message ja raha hai | Script ke upar `TEACHERS` mein numbers check karo |
| Map khali dikh raha hai | Internet check karo. Map ko net chahiye |
| Font alag dikh raha hai | Google Fonts net par aate hain. Net na ho to normal font dikhega, baaki sab chalega |
| Dashboard mein "Wrong password" | `Code.gs` mein `ADMIN_KEY` aur jo password dal rahe ho, dono same hone chahiye |
| Dashboard mein "API_URL is not set" | `admin.html` mein Web app URL paste karo |
| Form bharne par sheet mein enquiry nahi aa rahi | `ENQUIRY_API_URL` mein URL paste hai ya nahi dekho. Apps Script ka Access "Anyone" hona chahiye |
| `Code.gs` badalne ke baad purana chal raha hai | Deploy > Manage deployments > edit > New version > Deploy |

## Dhyan rakhne ki baatein

- Fees, batch timings aur results website par nahi likhe. Wo WhatsApp par share hote hain. Chaho to FAQ ya naye section mein daal sakte ho.
- Student WhatsApp par jo reply dega, dashboard wo nahi dekhta. Reply dene ke baad status khud badalna hoga.
- Google Sheet ek tarah se aapka backup hai. Usse Excel mein download kar sakte ho.
