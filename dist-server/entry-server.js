import { jsx, Fragment, jsxs } from "react/jsx-runtime";
import React, { useState, useRef, useEffect, createContext, useContext, useMemo, lazy, Suspense } from "react";
import { Writable } from "node:stream";
import { renderToString, renderToPipeableStream } from "react-dom/server";
import { NavLink, Routes, Route, Link, StaticRouter } from "react-router-dom";
import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { createPortal } from "react-dom";
import { Moon, Sun, Volume2, VolumeX, X, Menu } from "lucide-react";
const nav$1 = { "home": "Home", "pixelArt": "Pixel Art", "photography": "Photography", "astrophotography": "Astrophotography", "about": "About", "games": "Games", "sendMessage": "Send a Message", "mute": "Mute sounds", "unmute": "Unmute sounds", "online": "Online", "offline": "Offline", "privacy": "Privacy" };
const sendMessage$1 = { "title": "Send a Message", "description": "Have a question, feedback, or just want to say hi? You can leave a message through NGL below.", "openPrompt": "Open my NGL page to leave a message.", "openNgl": "Open NGL" };
const home$1 = { "title": "Hello, I'm", "description": `Hello, I'm Simon "simon1g", I'm cool and I like lots of things, I have lots of interests, I hope we can be friends :D`, "question": "Have a question for me? Send an", "toMe": "to me." };
const about$1 = { "title": "About", "intro": "Hi, I'm Simon! I enjoy exploring new things. Scroll down to learn more about my hobbies.", "mobileHint": "click to expand the intrest silly", "detailPlaceholder": "click on an interest to learn more silly", "socialsLinks": "Links to my socials:", "bio": "II enjoy hiking and stargazing as much as gaming and programming. I'm also a big anime fan and and my favorite color is maroon plus I love Monster Energy way too much.", "interests": { "astronomy": { "name": "Astronomy", "description": "Been into starts for a while, love everything about space, with my favorite being astrophotography. My favorite mission being ESA JUICE mission" }, "astrophotography": { "name": "Astrophotography", "description": "Same as astronomy but with photos, been at it for a while, all my photos have been taken with my phone, with favrite space objecting being The seven sisters, Pleiades" }, "programming": { "name": "Programming", "description": "Studied it for a while, i mostly use python but i also know html, css and javascript for web development" }, "pixelArt": { "name": "Pixel Art", "description": "Drawing pixel art is fun, doing it since i was 15 so for a while now" }, "gaming": { "name": "Gaming", "description": "And this one ive been for at for ages since i was maybe 4 with my first PC, love games mostly multipleyer with friends or singleplayer, playing just for fun" }, "hiking": { "name": "Hiking", "description": "Walking and hiking are fun, longest ive ever hiked was 15km nonstop 30k steps, love the nature so its natural to me" }, "cycling": { "name": "Cycling", "description": "Same with hiking, love it, longest ive ever cycled was 45km died after, but i was worth it" }, "anime": { "name": "Anime", "description": "Over 500 anime watched so yea i guess i like it" }, "music": { "name": "Music", "description": "EDM, hardstyle, electronic, pop, indie, rock, upbeat, AND MY BOY AVICII ◢◤ also i have like 30 albums on CDs so yeah" }, "animals": { "name": "Animals", "description": "I fuck heavy with all things alive. My favorites include: guinea pigs, seals, hamsters, seals, sea lions, seals, sunfish, seals, ducks, seals, frogs, seals, cats, seals and dogs and seals" }, "cooking": { "name": "Cooking", "description": "I ain't gordon ramsay but i know my way within a kitchen, it's relaxing and fun, i wish i knew how to bake too maybe one day" } } };
const common$1 = { "loading": "Loading...", "back": "Back" };
const games$1 = { "title": "Games I Play" };
const privacy$1 = /* @__PURE__ */ JSON.parse(`{"title":"Privacy Policy","lastUpdated":"Last Updated","section1":"1. Introduction","section1_text1":"This policy explains how Simon, who is responsible for this Site, and third-party services process personal data when you visit simon1g.xyz.","section1_text2":"The Site is a personal portfolio and blog hosted on Cloudflare Pages. Cloudflare Web Analytics provides me with aggregate visit statistics, and I do not operate other analytics tools. Cloudflare also processes visitor data as the hosting provider. Direct third-party requests described below may disclose connection data to those providers.","dataController":"Data Controller: Simon (contact: simon@simon1g.xyz)","section2":"2. Information We Collect","section2_1":"Automatically Processed Information","section2_1_text":"Cloudflare, as the hosting provider, processes information associated with requests to the Site, including:","section2_1_items":["Your IP address","Technical and request information, such as requested pages and standard browser request headers","Request timing and, where provided, referrer information"],"section2_1_note":"Cloudflare processes this information to provide and protect the Site. See Section 5 for information about Cloudflare and its retention practices.","section2_3":"Local Storage Data","section2_3_text":"The Site stores the following preferences in your browser's local storage:","section2_3_note":"These preferences are stored in your browser's local storage. You can remove them by clearing local storage in your browser settings.","section2_4":"Third-Party Integrations","section2_4_1":"Last.fm Integration","section2_4_1_intro":"The navigation checks only whether I am currently listening by requesting the Site's own /api/lastfm endpoint. A Cloudflare Function requests my current listening status from Last.fm using Cloudflare's servers, not your browser, so your IP address is not sent to Last.fm. I do not send visitor listening activity or message content to Last.fm. Cloudflare caches the API response for up to 15 seconds.","section2_4_1_items":[],"section2_4_1_privacy":"For more information about Last.fm's data practices, please visit their privacy policy: https://www.last.fm/about/privacy","section2_4_2":"NGL Contact Form","section2_4_2_text":"The /send-message page embeds NGL at ngl.link in an iframe that loads automatically. The connection to NGL happens as soon as /send-message loads, before any interaction. Visitors who do not want NGL to receive their data should not open that page. Messages are submitted to NGL, not to my server. NGL receives the message and, directly from your browser, your IP address and browser/device data. NGL Labs LLC is part of the Mode Mobile, Inc. family. NGL processes this data under its own privacy policy and legal bases; I do not control that processing, retention, or storage location. NGL says it does not store the sender's name or social media handle, but may reveal approximate location and device details to NGL Pro subscribers. I do not have NGL Pro and cannot see those details. I receive the message text and an indicator in NGL's own app showing whether someone is currently viewing the send form; that built-in indicator does not identify the person. NGL says it uses Hive Moderation's AI to moderate messages. I keep a message only as long as needed to read and reply; NGL's retention is governed by its policy. The form is not intended for people under 18. Do not include sensitive personal data. NGL's privacy contact is legal@modemobile.com.","section2_4_2_url":"https://ngl.link/files/ngl-privacy-policy.pdf","section2_4_2_link":"Read NGL's privacy policy (PDF).","section2_4_3":"Direct Email","section2_4_3_text":"If you email simon@simon1g.xyz, I use your email address and message only to read and reply. I keep the email until the issue is resolved, then delete it. I do not share it.","section3":"3. How We Use Your Information","section3_text":"I use information processed in connection with the Site for these purposes:","section3_items":["Hosting and delivery of the Site and its content","Security and troubleshooting of the Site","Reading and replying to messages sent through NGL or direct email","Displaying the Site owner's public Last.fm activity; visitor listening activity is not sent to music services","Obtaining aggregate visit statistics and page-load performance measurements through Cloudflare Web Analytics"],"section3_important":"I use Cloudflare Web Analytics for aggregate visit statistics and do not operate other analytics tools. The NGL iframe automatically loads third-party tracking and advertising-related resources, described in Sections 4 and 5.","section3_not_items":[],"section4":"4. Cookies and Tracking","section4_intro":"The Site's own code stores preferences in local storage and does not set application cookies. Cloudflare Web Analytics is described in Section 5.","section4_items":["Cloudflare Bot Fight Mode is enabled. Cloudflare documents that Bot Fight Mode sets the __cf_bm cookie.","Cloudflare AI Labyrinth and custom WAF/bot rules are also enabled. A Cloudflare challenge may set cf_clearance and related challenge cookies; whether that happens depends on the request and security rules. A browser test on 30 October 2026 did not show script-readable cookies.","The NGL iframe stores a deviceId value in ngl.link local storage and requests NGL's /api/fingerprint/web endpoint. NGL's policy describes cookies, local storage, pixels, device fingerprinting, Smart Recognition, and Rokt advertising. A browser test on 30 October 2026 recorded requests to tracking- and advertising-related resources; see Section 5 for the domains."],"section4_note":"A browser test on 30 October 2026 did not show script-readable cookies in the NGL frame. This does not rule out HTTP-only or conditionally set cookies. The NGL iframe loads automatically, so its requests occur when /send-message loads.","section5":"5. Third-Party Service Providers","section5_1":"Cloudflare Pages","section5_1_text":"Cloudflare Pages hosts the Site and processes IP addresses, request information, and security-related data. The Site also loads Cloudflare's Web Analytics beacon from static.cloudflareinsights.com. Cloudflare documents that Web Analytics collects page-load performance measurements and reports dimensions including country, page path, referring site, device type, browser, and operating system. These reports provide me with aggregate visit statistics.","section5_1_items":[],"section5_1_link":"Cloudflare privacy and data retention information","section5_1_url":"https://www.cloudflare.com/privacypolicy/#11-data-retention","section5_2":"Last.fm Activity API","section5_2_text":"The /api/lastfm endpoint runs as a Cloudflare Function and requests only the Site owner's current listening status from Last.fm. The request is made by Cloudflare's servers, not your browser, so your IP address is not sent to Last.fm. The endpoint response is cached for up to 15 seconds.","section5_2_items":[],"section5_2_note":"This service is subject to Cloudflare's terms and privacy policies.","section5_3":"Other Third Parties","section5_3_text":"The /games page is a static list and stores nothing. Its links and the Site's social links open external websites only when clicked. Destinations include minecraft.net, store.steampowered.com, hsr.hoyoverse.com, nintendo.com, twitter.com, youtube.com, instagram.com, soundcloud.com, reddit.com, steamcommunity.com, last.fm, and tenor.com. Those sites may receive connection data when you follow a link; their own privacy policies apply.","section5_4":"NGL Embedded Resources","section5_4_text":"The NGL iframe connects to NGL as soon as /send-message loads, before any interaction. A browser test on 30 October 2026 identified its Smart Recognition script, a Google tag/analytics script, Mixpanel, a fingerprint endpoint, and Rokt advertising resources. During that test, the frame requested resources from the following domains. Some requests did not complete in the browser environment. NGL may change its behavior at any time. NGL processes data under its own privacy policy and legal bases; that policy governs its processing, which I do not control:","section5_4_items":["ngl.link, including its pageview, ads-config, and fingerprint endpoints","ajax.googleapis.com, www.gstatic.com, and firebase.googleapis.com","firebasestorage.googleapis.com","cdn.simplelocalize.io and js.sentry-cdn.com","cdn.mxpnl.com and www.googletagmanager.com","apps.rokt-api.com","nglshare.sng.link (an outbound referral link displayed inside the NGL frame, followed only if clicked)"],"section6":"6. Your Privacy Rights","section6_1":"European Union (GDPR)","section6_1_text":"If the GDPR applies to the processing of your personal data, you have the following rights regardless of where you live:","section6_1_items":["Right of Access: You can request what personal data we hold about you","Right to Rectification: You can request corrections to inaccurate data","Right to Erasure: You can request deletion of your data (within legal limits)","Right to Restrict Processing: You can request limitations on how we use your data","Right to Data Portability: You can request your data in a portable format","Right to Object: You can object to certain types of processing"],"section6_1_contact":"To exercise these rights, contact me using the information in Section 12.","section6_1_complaint":"You may lodge a complaint with the data protection authority in your country if you believe your rights have been infringed.","section6_1_puodo":"In Poland, you may contact the President of the Personal Data Protection Office (UODO) at https://uodo.gov.pl.","section6_2":"United Kingdom (UK GDPR)","section6_2_text":"If you are in the United Kingdom, you have similar rights under the UK GDPR and Data Protection Act 2018.","section6_2_items":[],"section6_2_contact":"To exercise these rights, contact me using the information in Section 12 or contact the Information Commissioner's Office (ICO).","section6_3":"All Users","section6_3_items":["Clear local storage in your browser to remove the Site's saved preferences.","NGL's local storage is separate and controlled by ngl.link.","Third-party services have their own privacy choices and policies."],"section7":"7. Data Security","section7_text":"Connections to the Site use HTTPS/TLS, and Cloudflare provides hosting and security services. No method of internet transmission is completely secure.","section7_items":[],"section7_note":"Cloudflare's and NGL's security practices are described in their own policies.","section8":"8. Data Retention","section8_text":"Retention depends on the data and the service processing it:","section9":"9. Children's Privacy","section9_text":"The Site, other than the contact form, is intended for people aged 16 and over. The NGL contact form is intended for people aged 18 and over. I do not knowingly collect information from children under 16 through the Site.","section10":"10. International Data Transfers","section10_text":"For hosting, Cloudflare transfers rely on safeguards including its Standard Contractual Clauses and the EU-U.S. Data Privacy Framework, not on visitor consent. NGL states that its servers are in the United States and its policy describes adequacy decisions, standard contractual clauses, or consent as transfer mechanisms. This does not mean that you have consented to NGL's processing. I make no additional claim about NGL's transfer safeguards. See Section 5 for the providers' own policies.","section11":"11. Changes to This Privacy Policy","section11_text":"This policy may be updated to reflect changes in the Site, services, or legal requirements. The date at the top shows when it was last updated. It describes processing on the Site and by the third-party services identified above; it does not require your agreement.","section12":"12. Contact Us","section12_text":"For questions about this policy or to exercise your rights regarding processing for which I am responsible, contact:","section12_controller":"Data Controller: Simon","section12_email":"Email: simon@simon1g.xyz","section12_response":"For NGL's processing, contact NGL at legal@modemobile.com.","section13":"13. Legal Basis for Processing","section13_1":"European Union (GDPR)","section13_1_text":"Under GDPR, Simon processes data for Site operation and security on the basis of legitimate interests. When you contact me, I process your message to respond to your request, based on steps taken at your request. NGL processes data under its own privacy policy and legal bases; I do not control that processing. See Section 6 for information about complaints and the UODO.","section13_1_items":[],"section13_2":"United Kingdom (UK GDPR)","section13_2_text":"For people in the United Kingdom, the processing purposes and bases are as described above, subject to the UK GDPR. You may contact the Information Commissioner's Office (ICO).","section13_3":"Messages and Email","section13_3_text":"For messages and direct email, the legal basis is legitimate interest in reading and replying, and steps taken at your request where applicable. This retention statement applies only to direct email: it is deleted once the issue is resolved. NGL's retention of messages is governed by NGL's policy.","section13_3_items":[],"footer_copyright":"© 2026 simon1g. All rights reserved.","table_data":[{"headers":["Data Type","Purpose","Storage Location"],"rows":[["Theme Preference","Remember if you prefer dark or light mode","Your Browser (Local Storage)"],["Sound Settings","Remember if you have audio effects enabled/disabled","Your Browser (Local Storage)"],["Language Setting","Saved by i18next to remember your preferred language translation","Your Browser (Local Storage)"]]},{"headers":["Data Type","Retention Period"],"rows":[["Cloudflare request and security logs","See Cloudflare's privacy policy, Data retention section"],["Last.fm activity response cache","Up to 15 seconds (Cloudflare cache)"],["Local Storage Preferences","Until you clear browser storage manually"],["Direct email","Until the issue is resolved, then deleted"]]}]}`);
const footer$1 = { "credits": "Built with React. And some love hehehehe ❤️", "messages": ["hello", "how you doing?", "remember to drink water", "hope you're having a great day!", "stay hydrated", "you are awesome!", "take a break if you need to", "keep being you", "smile it looks good on you", "u're doing great!", "take a shower ok?", "i love you", "lowkey need a gf", "still single", "you are enough", "🦭🦭🦭"] };
const translationEN = {
  nav: nav$1,
  sendMessage: sendMessage$1,
  home: home$1,
  about: about$1,
  common: common$1,
  games: games$1,
  privacy: privacy$1,
  footer: footer$1
};
const nav = { "home": "Główna", "pixelArt": "Pixel Art", "photography": "Fotografia", "astrophotography": "Astrofotografia", "about": "O mnie", "games": "Gry", "sendMessage": "Wyślij wiadomość", "mute": "Wycisz dźwięki", "unmute": "Włącz dźwięki", "online": "Online", "offline": "Offline", "privacy": "Prywatność" };
const sendMessage = { "title": "Wyślij wiadomość", "description": "Masz pytanie, uwagę lub po prostu chcesz się przywitać? Możesz zostawić wiadomość przez NGL poniżej.", "openPrompt": "Otwórz moją stronę NGL, aby zostawić wiadomość.", "openNgl": "Otwórz NGL" };
const home = { "title": "Cześć, jestem", "description": 'Cześć, jestem Szymon "simon1g", jestem zajebisty i lubię mnóstwo rzeczy, mam wiele zainteresowań, mam nadzieję, że zostaniemy kumplami :D', "question": "Masz do mnie pytanie? Wyślij", "toMe": "do mnie." };
const about = { "title": "O mnie", "intro": "Cześć, jestem Szymon! Uwielbiam odkrywać nowe rzeczy. Przewiń niżej, aby dowiedzieć się więcej o moich pasjach.", "mobileHint": "kliknij, żeby rozwinąć zainteresowanie głuptasie", "detailPlaceholder": "kliknij zainteresowanie, żeby dowiedzieć się więcej głuptasie", "socialsLinks": "Linki do moich sociali:", "bio": "Lubię zarówno wycieczki do lasu jak i granie czy programowanie. Jestem wielkim fanem anime i i kocham kolor bordowy dodatkowo uwielbiam monsterki troechę za bardzo.", "interests": { "astronomy": { "name": "Astronomia", "description": "Interesuję się gwiazdami od dłuższego czasu, kocham wszystko co związane z kosmosem, a moją ulubioną częścią jest astrofotografia. Moją ulubioną misją jest ESA JUICE" }, "astrophotography": { "name": "Astrofotografia", "description": "To samo co astronomia, ale ze zdjęciami, bawię się w to od jakiegoś czasu, wszystkie moje zdjęcia zostały zrobione telefonem, a moim ulubionym obiektem kosmicznym są Plejady (Siedem Sióstr)" }, "programming": { "name": "Programowanie", "description": "Uczę się tego od dłuższego czasu, głównie używam pythona, ale znam też HTML, CSS i JavaScript do tworzenia stron internetowych" }, "pixelArt": { "name": "Pixel Art", "description": "Rysowanie pixel artu jest zajebiste, robię to odkąd skończyłem 15 lat, więc już całkiem długo" }, "gaming": { "name": "Gry", "description": "Gram od wieków, chyba od 4 roku życia, kiedy dostałem swój pierwszy PC. Kocham gry, głównie multiplayer ze znajomymi lub singleplayer, gram po prostu dla frajdy żaden sweat" }, "hiking": { "name": "Hiking", "description": "Spacerowanie i hiking są najlepsze, najdłuższa trasa jaką przeszedłem bez przerwy to 15km (30k kroków), kocham naturę więc to dla mnie naturalne" }, "cycling": { "name": "Jazda na rowerze", "description": "Podobnie jak z hikingiem, uwielbiam to. Najwięcej przejechałem 45km na raz, prawie mi sie umarło, ale było warto" }, "anime": { "name": "Anime", "description": "Obejrzałem ponad 500 tytułów, więc chyba można powiedzieć, że lubię to" }, "music": { "name": "Muzyka", "description": "EDM, hardstyle, electronic, pop, indie, rock, upbeat i MÓJ ULUBIONY AVICII ◢◤ mam też około 30 albumów na CD, więc no" }, "animals": { "name": "Zwierzęta", "description": "Bardzo lubię wszystkie żywe stworzonka, moje ulubione to: świnki morskie, foki, chomiki, foki, lwy morskie, foki, samogłowy (se wygoogluj), foki, kaczki, foki żaby, foki, koty, foki i psy i foki" }, "cooking": { "name": "Gotowanie", "description": "Nie jestem żadnym gordonem ramsayem, ale radzę sobie w kuchni, to relaksujące i przyjemne, chciałbym też kiedyś nauczyć się piec" } } };
const common = { "loading": "Ładowanie...", "back": "Wstecz" };
const games = { "title": "Gry w które gram" };
const privacy = /* @__PURE__ */ JSON.parse(`{"title":"Polityka Prywatności","lastUpdated":"Ostatnia aktualizacja","section1":"1. Wprowadzenie","section1_text1":"Ta polityka wyjaśnia, w jaki sposób Simon, osoba odpowiedzialna za tę Witrynę, oraz usługi zewnętrzne przetwarzają dane osobowe podczas odwiedzin simon1g.xyz.","section1_text2":"Witryna jest osobistym portfolio i blogiem hostowanym w Cloudflare Pages. Cloudflare Web Analytics dostarcza mi zagregowane statystyki odwiedzin; nie prowadzę innych narzędzi analitycznych. Cloudflare przetwarza również dane odwiedzających jako dostawca hostingu. Bezpośrednie połączenia z usługami zewnętrznymi opisanymi poniżej mogą ujawniać tym usługom dane o połączeniu.","dataController":"Administrator danych: Simon (kontakt: simon@simon1g.xyz)","section2":"2. Zbierane Informacje","section2_1":"Informacje Przetwarzane Automatycznie","section2_1_text":"Cloudflare, jako dostawca hostingu, przetwarza informacje związane z żądaniami kierowanymi do Witryny, w tym:","section2_1_items":["Twój adres IP","Informacje techniczne i dotyczące żądań, takie jak odwiedzane strony i standardowe nagłówki przeglądarki","Czas żądania oraz, jeśli jest przekazywany, adres strony odsyłającej"],"section2_1_note":"Cloudflare przetwarza te informacje, aby dostarczać i chronić Witrynę. Szczegóły dotyczące Cloudflare i okresów przechowywania opisuje Sekcja 5.","section2_3":"Dane Przechowywane w Local Storage","section2_3_text":"Witryna przechowuje następujące preferencje w local storage Twojej przeglądarki:","section2_3_note":"Te preferencje są zapisane w pamięci local storage przeglądarki. Możesz je usunąć, czyszcząc tę pamięć w ustawieniach przeglądarki.","section2_4":"Integracje Osób Trzecich","section2_4_1":"Integracja z Last.fm","section2_4_1_intro":"Nawigacja sprawdza wyłącznie, czy aktualnie słucham muzyki, wysyłając żądanie do własnego endpointu Witryny /api/lastfm. Cloudflare Function pobiera mój status słuchania z Last.fm na serwerach Cloudflare, a nie w Twojej przeglądarce, dlatego Twój adres IP nie jest przekazywany Last.fm. Nie przekazuję Last.fm informacji o aktywności słuchania odwiedzających ani treści wiadomości. Cloudflare buforuje odpowiedź API do 15 sekund.","section2_4_1_items":[],"section2_4_1_privacy":"Więcej informacji o praktykach przetwarzania danych przez Last.fm znajduje się w ich polityce prywatności: https://www.last.fm/about/privacy","section2_4_2":"Formularz NGL","section2_4_2_text":"Na stronie /send-message znajduje się osadzony formularz NGL pod adresem ngl.link. Ramka iframe ładuje się automatycznie, a połączenie z NGL następuje natychmiast po załadowaniu strony /send-message, jeszcze przed jakąkolwiek interakcją. Osoby, które nie chcą przekazywać danych NGL, nie powinny otwierać tej strony. Wiadomości trafiają do NGL, a nie na mój serwer. NGL otrzymuje treść wiadomości oraz bezpośrednio z Twojej przeglądarki adres IP i dane o przeglądarce/urządzeniu. NGL Labs LLC należy do grupy Mode Mobile, Inc. NGL przetwarza te dane na zasadach opisanych we własnej polityce prywatności i na podstawach prawnych; nie kontroluję tego przetwarzania, okresu przechowywania ani miejsca przechowywania danych. NGL informuje, że nie zapisuje imienia ani nazwy użytkownika nadawcy w mediach społecznościowych, ale może ujawniać przybliżoną lokalizację i szczegóły urządzenia osobom z NGL Pro. Nie mam NGL Pro i nie widzę tych informacji. Otrzymuję treść wiadomości oraz wskaźnik w aplikacji NGL informujący, czy ktoś aktualnie przegląda formularz; jest to wbudowana funkcja, która nie identyfikuje tej osoby. NGL informuje, że używa sztucznej inteligencji Hive Moderation do moderowania wiadomości. Wiadomość przechowuję tylko tak długo, jak jest to potrzebne do jej odczytania i odpowiedzi. Okres przechowywania przez NGL określa polityka NGL. Formularz nie jest przeznaczony dla osób poniżej 18 lat. Nie podawaj w nim danych wrażliwych. Kontakt w sprawach prywatności NGL: legal@modemobile.com.","section2_4_2_url":"https://ngl.link/files/ngl-privacy-policy.pdf","section2_4_2_link":"Przeczytaj politykę prywatności NGL (PDF).","section2_4_3":"Bezpośredni E-mail","section2_4_3_text":"Jeśli napiszesz na simon@simon1g.xyz, wykorzystam Twój adres e-mail i treść wiadomości wyłącznie do jej odczytania i odpowiedzi. Zachowam wiadomość do czasu rozwiązania sprawy, a potem ją usunę. Nie udostępniam jej innym podmiotom.","section3":"3. Wykorzystanie Informacji","section3_text":"Informacje przetwarzane w związku z Witryną wykorzystuję w następujących celach:","section3_items":["Dostarczanie Witryny i jej treści","Bezpieczeństwo Witryny i diagnozowanie problemów technicznych","Odczytanie i udzielenie odpowiedzi na wiadomości przesłane przez NGL lub bezpośrednio e-mailem","Wyświetlanie publicznej aktywności muzycznej właściciela Witryny w Last.fm; aktywność słuchania odwiedzających nie jest przekazywana serwisom muzycznym","Uzyskiwanie zagregowanych statystyk odwiedzin i pomiarów wydajności ładowania stron za pomocą Cloudflare Web Analytics"],"section3_important":"Korzystam z Cloudflare Web Analytics, aby uzyskiwać zagregowane statystyki odwiedzin; nie prowadzę innych narzędzi analitycznych. Ramka NGL automatycznie ładuje zewnętrzne zasoby związane ze śledzeniem i reklamami, opisane w Sekcjach 4 i 5.","section3_not_items":[],"section4":"4. Pliki Cookies i Śledzenie","section4_intro":"Kod Witryny zapisuje preferencje w pamięci local storage i nie ustawia własnych plików cookie. Informacje o Cloudflare Web Analytics znajdują się w Sekcji 5.","section4_items":["Funkcja Cloudflare Bot Fight Mode jest włączona. Z dokumentacji Cloudflare wynika, że ustawia ona plik cookie __cf_bm.","Włączone są również Cloudflare AI Labyrinth oraz własne reguły WAF i blokowania botów. Wyzwanie Cloudflare może ustawić cf_clearance i powiązane pliki cookie; zależy to od żądania i reguł bezpieczeństwa. Test przeglądarki z 30 października 2026 r. nie wykazał plików cookie dostępnych dla skryptów.","Ramka NGL zapisuje wartość deviceId w pamięci local storage domeny ngl.link i wysyła żądanie do endpointu /api/fingerprint/web. Polityka NGL opisuje pliki cookie, local storage, piksele, fingerprinting urządzeń, Smart Recognition i reklamy Rokt. Test przeglądarki z 30 października 2026 r. wykazał żądania do zasobów związanych ze śledzeniem i reklamami; lista domen znajduje się w Sekcji 5."],"section4_note":"Test przeglądarki z 30 października 2026 r. nie wykazał plików cookie dostępnych dla skryptów w ramce NGL. Nie wyklucza to plików HttpOnly ani plików ustawianych warunkowo. Ramka NGL ładuje się automatycznie, więc jej żądania są wysyłane przy ładowaniu strony /send-message.","section5":"5. Dostawcy Usług Zewnętrznych","section5_1":"Cloudflare Pages","section5_1_text":"Witryna jest hostowana w Cloudflare Pages. Cloudflare przetwarza adresy IP, informacje o żądaniach i dane związane z bezpieczeństwem. Witryna ładuje również beacon Cloudflare Web Analytics z adresu static.cloudflareinsights.com. Z dokumentacji Cloudflare wynika, że Web Analytics gromadzi pomiary wydajności ładowania stron i udostępnia wymiary raportowania obejmujące kraj, ścieżkę strony, stronę odsyłającą, typ urządzenia, przeglądarkę oraz system operacyjny. Raporty te dostarczają mi zagregowanych statystyk odwiedzin.","section5_1_items":[],"section5_1_link":"Polityka prywatności Cloudflare, w tym informacje o przechowywaniu danych","section5_1_url":"https://www.cloudflare.com/privacypolicy/#11-data-retention","section5_2":"API aktywności Last.fm","section5_2_text":"Endpoint /api/lastfm działa jako Cloudflare Function i pobiera wyłącznie status aktualnego słuchania właściciela Witryny z Last.fm. Żądanie wysyłają serwery Cloudflare, a nie Twoja przeglądarka, dlatego Twój adres IP nie jest przekazywany Last.fm. Odpowiedź endpointu jest buforowana do 15 sekund.","section5_2_items":[],"section5_2_note":"Ta usługa podlega warunkom i politykom prywatności Cloudflare.","section5_3":"Inne Osoby Trzecie","section5_3_text":"Strona /games zawiera statyczną listę i niczego nie zapisuje. Odnośniki do gier i profili społecznościowych prowadzą do zewnętrznych stron dopiero po kliknięciu. Są to między innymi minecraft.net, store.steampowered.com, hsr.hoyoverse.com, nintendo.com, twitter.com, youtube.com, instagram.com, soundcloud.com, reddit.com, steamcommunity.com, last.fm i tenor.com. Po przejściu do tych stron mogą one otrzymać dane o połączeniu; obowiązują na nich własne polityki prywatności.","section5_4":"Zasoby Osadzonego NGL","section5_4_text":"Ramka NGL łączy się z NGL natychmiast po załadowaniu strony /send-message, jeszcze przed jakąkolwiek interakcją. Test przeglądarki z 30 października 2026 r. wykazał skrypt Smart Recognition, skrypt Google tag/analityczny, Mixpanel, endpoint fingerprintingowy oraz zasoby reklamowe Rokt. Podczas testu ramka wysyłała żądania do poniższych domen. Część żądań nie zakończyła się powodzeniem w użytym środowisku przeglądarkowym. NGL może w każdej chwili zmienić sposób działania. NGL przetwarza dane na zasadach opisanych we własnej polityce prywatności i na podstawach prawnych; ta polityka reguluje przetwarzanie NGL, którego nie kontroluję:","section5_4_items":["ngl.link, w tym endpointy pageview, ads-config i fingerprint","ajax.googleapis.com, www.gstatic.com i firebase.googleapis.com","firebasestorage.googleapis.com","cdn.simplelocalize.io i js.sentry-cdn.com","cdn.mxpnl.com i www.googletagmanager.com","apps.rokt-api.com","nglshare.sng.link (zewnętrzny odnośnik polecający widoczny w ramce NGL; przejście następuje dopiero po kliknięciu)"],"section6":"6. Twoje Prawa","section6_1":"Unia Europejska (RODO)","section6_1_text":"Jeżeli do przetwarzania Twoich danych osobowych ma zastosowanie RODO, przysługują Ci następujące prawa niezależnie od miejsca zamieszkania:","section6_1_items":["Prawo Dostępu: Możesz zażądać informacji, jakie dane osobowe o Tobie przetwarzamy","Prawo do Sprostowania: Możesz zażądać poprawienia niedokładnych danych","Prawo do Usunięcia: Możesz zażądać usunięcia Twoich danych (w granicach prawa)","Prawo do Ograniczenia Przetwarzania: Możesz zażądać ograniczenia sposobu przetwarzania Twoich danych","Prawo do Przenoszalności Danych: Możesz zażądać swoich danych w formacie przenośnym","Prawo do Sprzeciwu: Możesz sprzeciwić się przetwarzaniu danych"],"section6_1_contact":"Aby skorzystać z tych praw, skontaktuj się ze mną, korzystając z danych podanych w Sekcji 12.","section6_1_complaint":"Jeśli uważasz, że doszło do naruszenia Twoich praw, możesz złożyć skargę do organu ochrony danych właściwego dla Twojego kraju.","section6_1_puodo":"W Polsce skargę możesz złożyć do Prezesa Urzędu Ochrony Danych Osobowych (UODO): https://uodo.gov.pl.","section6_2":"Wielka Brytania (UK GDPR)","section6_2_text":"Osobom w Wielkiej Brytanii przysługują podobne prawa na podstawie UK GDPR i Data Protection Act 2018.","section6_2_items":[],"section6_2_contact":"Aby skorzystać z tych praw, skontaktuj się ze mną, korzystając z danych w Sekcji 12, lub z Information Commissioner's Office (ICO).","section6_3":"Wszyscy Użytkownicy","section6_3_items":["Wyczyść pamięć local storage przeglądarki, aby usunąć zapisane preferencje Witryny.","Pamięć local storage NGL jest odrębna i zarządzana przez ngl.link.","Zewnętrzne usługi określają własne zasady prywatności i ustawienia ochrony danych."],"section7":"7. Bezpieczeństwo Danych","section7_text":"Połączenia z Witryną są szyfrowane za pomocą HTTPS/TLS, a Cloudflare zapewnia hosting i usługi bezpieczeństwa. Żadna metoda przesyłania danych przez Internet nie jest całkowicie bezpieczna.","section7_items":[],"section7_note":"Zasady bezpieczeństwa Cloudflare i NGL opisano w ich własnych politykach.","section8":"8. Okres Przechowywania Danych","section8_text":"Okres przechowywania zależy od rodzaju danych i usługi, która je przetwarza:","section9":"9. Prywatność Dzieci","section9_text":"Witryna, z wyjątkiem formularza kontaktowego, jest przeznaczona dla osób w wieku co najmniej 16 lat. Formularz NGL jest przeznaczony dla osób w wieku co najmniej 18 lat. Nie zbieram świadomie za pośrednictwem Witryny danych dzieci poniżej 16 lat.","section10":"10. Międzynarodowe Przekazywanie Danych","section10_text":"W przypadku hostingu przekazywanie danych przez Cloudflare opiera się na zabezpieczeniach, w tym standardowych klauzulach umownych i Unijno-Amerykańskich Ramach Ochrony Danych (Data Privacy Framework), a nie na zgodzie odwiedzającego. NGL informuje, że jego serwery znajdują się w Stanach Zjednoczonych, a jego polityka wymienia decyzje stwierdzające odpowiedni stopień ochrony, standardowe klauzule umowne lub zgodę jako mechanizmy przekazywania danych. Nie oznacza to, że wyrażono zgodę na przetwarzanie przez NGL. Nie formułuję innych twierdzeń o zabezpieczeniach transferów NGL. Polityki dostawców opisano w Sekcji 5.","section11":"11. Zmiany w Polityce Prywatności","section11_text":"Polityka może być aktualizowana w związku ze zmianami Witryny, usług lub przepisów. Data u góry wskazuje dzień ostatniej aktualizacji. Opisuje przetwarzanie danych w Witrynie i przez wskazane wyżej usługi zewnętrzne; nie wymaga akceptacji.","section12":"12. Kontakt","section12_text":"W sprawach dotyczących tej polityki lub realizacji praw związanych z przetwarzaniem, za które odpowiadam, skontaktuj się ze mną:","section12_controller":"Administrator danych: Simon","section12_email":"Email: simon@simon1g.xyz","section12_response":"W sprawach przetwarzania przez NGL skontaktuj się z NGL pod adresem legal@modemobile.com.","section13":"13. Podstawa Prawna Przetwarzania","section13_1":"Unia Europejska (RODO)","section13_1_text":"Zgodnie z RODO Simon przetwarza dane w celu prowadzenia i zabezpieczenia Witryny na podstawie prawnie uzasadnionego interesu. Gdy kontaktujesz się ze mną, przetwarzam wiadomość, aby odpowiedzieć na Twoje żądanie, w ramach działań podejmowanych na Twoje żądanie. NGL przetwarza dane na zasadach opisanych we własnej polityce prywatności i na podstawach prawnych; nie kontroluję tego przetwarzania. Informacje o skargach i Prezesie UODO znajdują się w Sekcji 6.","section13_1_items":[],"section13_2":"Wielka Brytania (UK GDPR)","section13_2_text":"W przypadku osób z Wielkiej Brytanii cele i podstawy przetwarzania są takie, jak opisano powyżej, z uwzględnieniem UK GDPR. Możesz skontaktować się z Information Commissioner's Office (ICO).","section13_3":"Wiadomości i E-mail","section13_3_text":"Podstawą prawną przetwarzania wiadomości jest prawnie uzasadniony interes polegający na ich odczytaniu i udzieleniu odpowiedzi, a w odpowiednich przypadkach także działania podejmowane na żądanie osoby. Informacja o usuwaniu po rozwiązaniu sprawy dotyczy wyłącznie bezpośrednich wiadomości e-mail. Wiadomości NGL są przechowywane zgodnie z polityką NGL.","section13_3_items":[],"footer_copyright":"© 2026 simon1g. Wszystkie prawa zastrzeżone.","table_data":[{"headers":["Typ Danych","Cel","Lokalizacja Przechowywania"],"rows":[["Preferencja Motywu","Zapamiętanie, czy preferujesz tryb jasny czy ciemny","Twoja Przeglądarka (Local Storage)"],["Ustawienia Dźwięku","Zapamiętanie, czy masz włączone/wyłączone efekty dźwiękowe","Twoja Przeglądarka (Local Storage)"],["Ustawienia Językowe","Zapisywane przez i18next w celu zapamiętania preferowanego tłumaczenia językowego","Twoja Przeglądarka (Local Storage)"]]},{"headers":["Typ Danych","Okres Przechowywania"],"rows":[["Logi żądań i bezpieczeństwa Cloudflare","Zobacz sekcję o przechowywaniu danych w polityce prywatności Cloudflare"],["Bufor odpowiedzi z Last.fm","Do 15 sekund (bufor Cloudflare)"],["Preferencje w Local Storage","Do momentu ręcznego wyczyszczenia local storage przeglądarki"],["Bezpośredni e-mail","Do rozwiązania sprawy, następnie usuwany"]]}]}`);
const footer = { "credits": "Zbudowane w React. i z użyciem miłości hehehehe ❤️", "messages": ["hejka", "co tam u cb?", "pamiętaj o piciu wody", "miłego dzionka!", "pij wodę", "jesteś super mordeczko!", "zazłogujsze na przerwę", "bądź sobą", "uśmiechnij się!", "świetnie ci idzie mordeczko!", "weź prysznic, co nie?", "kocham cię <3", "przydałaby mi się dziewczyna", "wciąż wolny", "jesteś wystarczający nie ważne co", "🦭🦭🦭"] };
const translationPL = {
  nav,
  sendMessage,
  home,
  about,
  common,
  games,
  privacy,
  footer
};
const resources = {
  en: {
    translation: translationEN
  },
  pl: {
    translation: translationPL
  }
};
i18n.use(LanguageDetector).use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});
const useSound$1 = () => {
  const [isEnabled, setIsEnabled] = useState(() => {
    const stored = localStorage.getItem("sound_enabled");
    return stored === null ? false : stored === "true";
  });
  const audioContext = useRef(null);
  useEffect(() => {
    localStorage.setItem("sound_enabled", isEnabled);
  }, [isEnabled]);
  const initAudio = () => {
    if (!audioContext.current) {
      audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioContext.current.state === "suspended") {
      audioContext.current.resume();
    }
  };
  const playHover = () => {
    if (!isEnabled) return;
    initAudio();
    const ctx = audioContext.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  };
  const playClick = () => {
    if (!isEnabled) return;
    initAudio();
    const ctx = audioContext.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  };
  const playSuccess = () => {
    if (!isEnabled) return;
    initAudio();
    const ctx = audioContext.current;
    const mainOsc = ctx.createOscillator();
    const secondOsc = ctx.createOscillator();
    const gain = ctx.createGain();
    mainOsc.frequency.setValueAtTime(523.25, ctx.currentTime);
    mainOsc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.2);
    secondOsc.frequency.setValueAtTime(659.25, ctx.currentTime);
    secondOsc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.2);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.3);
    mainOsc.connect(gain);
    secondOsc.connect(gain);
    gain.connect(ctx.destination);
    mainOsc.start();
    secondOsc.start();
    mainOsc.stop(ctx.currentTime + 0.3);
    secondOsc.stop(ctx.currentTime + 0.3);
  };
  const toggleSound = () => setIsEnabled((prev) => !prev);
  return { playHover, playClick, playSuccess, isEnabled, toggleSound };
};
const SoundContext = createContext();
const SoundProvider = ({ children }) => {
  const soundData = useSound$1();
  return /* @__PURE__ */ jsx(SoundContext.Provider, { value: soundData, children });
};
const useSound = () => {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSound must be used within a SoundProvider");
  }
  return context;
};
function ThemeToggle() {
  const { playHover, playSuccess } = useSound();
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      const stored = localStorage.getItem("theme");
      if (stored) return stored;
    }
    return "dark";
  });
  useEffect(() => {
    const root = document.documentElement;
    const meta = document.getElementById("theme-color-meta");
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      if (meta) meta.setAttribute("content", "#ffffff");
    } else {
      root.removeAttribute("data-theme");
      if (meta) meta.setAttribute("content", "#000000");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);
  const toggleTheme = () => {
    playSuccess();
    setTheme((prev) => prev === "light" ? "dark" : "light");
  };
  return /* @__PURE__ */ jsx(
    "button",
    {
      onClick: toggleTheme,
      onMouseEnter: playHover,
      className: "theme-toggle",
      "aria-label": `Switch to ${theme === "light" ? "dark" : "light"} mode`,
      children: theme === "light" ? /* @__PURE__ */ jsx(Moon, { size: 20 }) : /* @__PURE__ */ jsx(Sun, { size: 20 })
    }
  );
}
function LanguageToggle() {
  const { i18n: i18n2 } = useTranslation();
  const { playClick, playHover } = useSound();
  const toggleLanguage = () => {
    const newLang = i18n2.language === "en" ? "pl" : "en";
    i18n2.changeLanguage(newLang);
    playClick();
  };
  return /* @__PURE__ */ jsx(
    "button",
    {
      className: "theme-toggle language-toggle",
      onClick: toggleLanguage,
      onMouseEnter: playHover,
      title: i18n2.language === "en" ? "Przełącz na polski" : "Switch to English",
      "aria-label": "Toggle language",
      style: {
        fontSize: "0.8rem",
        fontWeight: "700",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: "32px"
      },
      children: i18n2.language.toUpperCase().substring(0, 2)
    }
  );
}
const MOBILE_BREAKPOINT = 768;
const LASTFM_ENDPOINT = "/api/lastfm";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { playHover, playClick, isEnabled, toggleSound } = useSound();
  const { t } = useTranslation();
  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
    const update = () => setIsMobile(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch(LASTFM_ENDPOINT);
        if (!res.ok) {
          setIsOnline(false);
          return;
        }
        const data = await res.json();
        setIsOnline(data?.active_activity?.is_now_playing === true);
      } catch (error) {
        console.error("Last.fm status error", error);
        setIsOnline(false);
      }
    };
    fetchStatus();
    const interval = setInterval(fetchStatus, 3e4);
    return () => clearInterval(interval);
  }, []);
  const toggleMenu = () => setIsOpen(!isOpen);
  const navItems = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.pixelArt"), path: "/pixelart" },
    { name: t("nav.photography"), path: "/photography" },
    { name: t("nav.astrophotography"), path: "/astropics" },
    { name: t("nav.about"), path: "/about" },
    { name: t("nav.games"), path: "/games" },
    { name: t("nav.sendMessage"), path: "/send-message" }
  ];
  const navLinksContent = /* @__PURE__ */ jsx(Fragment, { children: navItems.map((item) => /* @__PURE__ */ jsx(
    NavLink,
    {
      to: item.path,
      className: ({ isActive }) => `nav-link ${isActive ? "active" : ""}`,
      onClick: () => {
        playClick();
        setIsOpen(false);
      },
      onMouseEnter: playHover,
      children: item.name
    },
    item.name
  )) });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("nav", { className: "navbar", children: /* @__PURE__ */ jsxs("div", { className: "navbar-container", children: [
      /* @__PURE__ */ jsx(
        NavLink,
        {
          to: "/",
          className: "brand",
          onClick: () => {
            playClick();
            setIsOpen(false);
          },
          onMouseEnter: playHover,
          children: "simon1g"
        }
      ),
      !isMobile && /* @__PURE__ */ jsx("div", { className: "nav-links", children: navLinksContent }),
      /* @__PURE__ */ jsxs("div", { className: "mobile-right-group", children: [
        /* @__PURE__ */ jsxs("div", { className: "nav-actions", children: [
          /* @__PURE__ */ jsx(
            "span",
            {
              className: `status-indicator ${isOnline ? "status-online" : ""}`,
              title: isOnline ? t("nav.online") : t("nav.offline"),
              "aria-label": isOnline ? `${t("nav.online")}: ${isOnline ? t("nav.online") : t("nav.offline")}` : `${t("nav.online")}: ${t("nav.offline")}`
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              className: "theme-toggle",
              onClick: () => {
                playClick();
                toggleSound();
              },
              onMouseEnter: playHover,
              title: isEnabled ? t("nav.mute") : t("nav.unmute"),
              "aria-label": isEnabled ? t("nav.mute") : t("nav.unmute"),
              children: isEnabled ? /* @__PURE__ */ jsx(Volume2, { size: 20 }) : /* @__PURE__ */ jsx(VolumeX, { size: 20 })
            }
          ),
          /* @__PURE__ */ jsx(ThemeToggle, {}),
          /* @__PURE__ */ jsx(LanguageToggle, {})
        ] }),
        /* @__PURE__ */ jsx("div", { className: "hamburger", onClick: toggleMenu, children: isOpen ? /* @__PURE__ */ jsx(X, { size: 24 }) : /* @__PURE__ */ jsx(Menu, { size: 24 }) })
      ] })
    ] }) }),
    isMobile && createPortal(
      /* @__PURE__ */ jsx(
        "div",
        {
          className: `mobile-menu-portal ${isOpen ? "mobile-menu-portal--open" : ""}`,
          onClick: () => setIsOpen(false),
          "aria-hidden": !isOpen,
          children: /* @__PURE__ */ jsx("div", { className: "mobile-menu-glass", onClick: (e) => e.stopPropagation(), children: navLinksContent })
        }
      ),
      document.body
    )
  ] });
}
const PARABOLA_YMIN = 0.15;
const PARABOLA_YSPREAD = 0.55;
const PARABOLA_XRANGE = [0.06, 0.94];
const moduleSeed = Math.random() * 1e4;
const createPrng = (seed) => {
  let s = seed;
  return () => {
    const x = Math.sin(s++) * 1e4;
    return x - Math.floor(x);
  };
};
const randomPointOnParabola = (prng, yOffset = 0) => {
  const t = prng();
  const x = PARABOLA_XRANGE[0] + t * (PARABOLA_XRANGE[1] - PARABOLA_XRANGE[0]);
  const xNorm = x - 0.5;
  const y = PARABOLA_YMIN + PARABOLA_YSPREAD * (xNorm * xNorm) + yOffset;
  return { x: x * 100, y: y * 100 };
};
const randomCloudsOnParabola = (prng, count = 10) => Array.from({ length: count }, (_, i) => {
  const { x, y } = randomPointOnParabola(prng, (prng() - 0.5) * 0.04);
  return {
    id: i,
    left: x,
    top: y,
    scale: 0.5 + prng() * 0.9,
    opacity: 0.4 + prng() * 0.5
  };
});
const Background = () => {
  const bgRef = React.useRef(null);
  const targetPos = React.useRef({ x: 0, y: 0 });
  const currentPos = React.useRef({ x: 0, y: 0 });
  React.useEffect(() => {
    let rafId;
    const update = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.1;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.1;
      if (bgRef.current) {
        bgRef.current.style.setProperty("--mouse-x", currentPos.current.x.toString());
        bgRef.current.style.setProperty("--mouse-y", currentPos.current.y.toString());
      }
      rafId = requestAnimationFrame(update);
    };
    const handleMouseMove = (e) => {
      targetPos.current = {
        x: e.clientX / window.innerWidth * 2 - 1,
        y: e.clientY / window.innerHeight * 2 - 1
      };
    };
    const handleOrientation = (e) => {
      if (e.gamma === null || e.beta === null) return;
      targetPos.current = {
        x: Math.max(-1, Math.min(1, e.gamma / 30)),
        y: Math.max(-1, Math.min(1, (e.beta - 45) / 30))
      };
    };
    rafId = requestAnimationFrame(update);
    window.addEventListener("mousemove", handleMouseMove);
    const requestPermission = () => {
      if (typeof DeviceOrientationEvent.requestPermission === "function") {
        DeviceOrientationEvent.requestPermission().then((response) => {
          if (response === "granted") {
            window.addEventListener("deviceorientation", handleOrientation);
          }
        }).catch(console.error);
      }
      window.removeEventListener("click", requestPermission);
      window.removeEventListener("touchstart", requestPermission);
    };
    if (window.DeviceOrientationEvent) {
      window.addEventListener("deviceorientation", handleOrientation);
      window.addEventListener("click", requestPermission);
      window.addEventListener("touchstart", requestPermission);
    }
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("deviceorientation", handleOrientation);
      window.removeEventListener("click", requestPermission);
      window.removeEventListener("touchstart", requestPermission);
    };
  }, []);
  const stars = useMemo(() => {
    const prng = createPrng(moduleSeed + 1);
    return Array.from({ length: 150 }).map((_, i) => ({
      id: i,
      top: `${prng() * 100}%`,
      left: `${prng() * 100}%`,
      size: prng() * 2 + 1,
      duration: `${prng() * 3 + 2}s`,
      delay: `${prng() * 5}s`,
      parallax: prng() * 15 + 5
    }));
  }, []);
  const shootingStars = useMemo(() => {
    const prng = createPrng(moduleSeed + 2);
    return Array.from({ length: 3 }).map((_, i) => ({
      id: i,
      top: `${prng() * 50}%`,
      left: `${prng() * 80 + 20}%`,
      delay: `${prng() * 20}s`,
      duration: `${prng() * 2 + 3}s`
    }));
  }, []);
  const sunPosition = useMemo(() => {
    const prng = createPrng(moduleSeed + 3);
    const pos = randomPointOnParabola(prng);
    return { ...pos, parallax: 15 };
  }, []);
  const clouds = useMemo(() => {
    const prng = createPrng(moduleSeed + 4);
    const baseClouds = randomCloudsOnParabola(prng, 10);
    return baseClouds.map((c) => ({
      ...c,
      parallax: prng() * 20 + 10
    }));
  }, []);
  return /* @__PURE__ */ jsxs("div", { className: "background", ref: bgRef, children: [
    /* @__PURE__ */ jsxs("div", { className: "star-container", children: [
      stars.map((star) => /* @__PURE__ */ jsx(
        "div",
        {
          className: "star twinkle",
          style: {
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            "--duration": star.duration,
            "--parallax": star.parallax,
            animationDelay: star.delay,
            transform: `translate(calc(var(--mouse-x) * var(--parallax) * 1px), calc(var(--mouse-y) * var(--parallax) * 1px))`
          }
        },
        star.id
      )),
      shootingStars.map((sStar) => /* @__PURE__ */ jsx(
        "div",
        {
          className: "shooting-star",
          style: {
            top: sStar.top,
            left: sStar.left,
            animationDelay: sStar.delay,
            animationDuration: sStar.duration
          }
        },
        sStar.id
      ))
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "light-sun-wrap", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("div", { className: "light-sun-layer", children: /* @__PURE__ */ jsx(
        "div",
        {
          className: "sun",
          style: {
            left: `${sunPosition.x}%`,
            top: `${sunPosition.y}%`,
            "--parallax": sunPosition.parallax,
            transform: `translate(calc(-50% + var(--mouse-x) * var(--parallax) * 1px), calc(-50% + var(--mouse-y) * var(--parallax) * 1px))`
          }
        }
      ) }),
      /* @__PURE__ */ jsx("div", { className: "light-clouds-layer", children: clouds.map((cloud) => /* @__PURE__ */ jsx(
        "div",
        {
          className: "cloud",
          style: {
            left: `${cloud.left}%`,
            top: `${cloud.top}%`,
            "--parallax": cloud.parallax,
            transform: `translate(calc(-50% + var(--mouse-x) * var(--parallax) * 1px), calc(-50% + var(--mouse-y) * var(--parallax) * 1px)) scale(${cloud.scale})`,
            opacity: cloud.opacity
          }
        },
        cloud.id
      )) })
    ] })
  ] });
};
const FooterMessage = () => {
  const { t } = useTranslation();
  const messages = useMemo(() => {
    const msgs = t("footer.messages", { returnObjects: true });
    return Array.isArray(msgs) ? msgs : [];
  }, [t]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [key, setKey] = useState(0);
  useEffect(() => {
    const showNextMessage = () => {
      if (messages.length === 0) return;
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      setCurrentMessage(randomMsg);
      setKey((prev) => prev + 1);
    };
    showNextMessage();
    const interval = setInterval(showNextMessage, 1e4);
    return () => clearInterval(interval);
  }, [messages]);
  return /* @__PURE__ */ jsx("div", { className: "footer-message-container", children: currentMessage && /* @__PURE__ */ jsx("span", { className: "footer-message-text", children: currentMessage }, key) });
};
const Home = lazy(() => import("./assets/Home-B8bLYvxR.js"));
const PixelArt = lazy(() => import("./assets/PixelArt-D-riCsDC.js"));
const Photography = lazy(() => import("./assets/Photography-DU6p8kkT.js"));
const Astrophotography = lazy(() => import("./assets/Astrophotography-DH8L-Wfl.js"));
const About = lazy(() => import("./assets/About-DLWzfERm.js"));
const Games = lazy(() => import("./assets/Games-DGLCmnig.js"));
const Privacy = lazy(() => import("./assets/Privacy-DwH4VDoP.js"));
const SendMessage = lazy(() => import("./assets/SendMessage-D_-i20Ob.js"));
function PageLoader() {
  return /* @__PURE__ */ jsx("div", { className: "container section", style: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "50vh" }, children: /* @__PURE__ */ jsx("div", { style: { color: "var(--text-secondary)", fontSize: "1.1rem" }, children: "Loading..." }) });
}
function App() {
  const { t } = useTranslation();
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Background, {}),
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsx("main", { style: { minHeight: "calc(100vh - var(--navbar-height))" }, children: /* @__PURE__ */ jsx(Suspense, { fallback: /* @__PURE__ */ jsx(PageLoader, {}), children: /* @__PURE__ */ jsxs(Routes, { children: [
      /* @__PURE__ */ jsx(Route, { path: "/", element: /* @__PURE__ */ jsx(Home, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "/pixelart", element: /* @__PURE__ */ jsx(PixelArt, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "/photography", element: /* @__PURE__ */ jsx(Photography, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "/astropics", element: /* @__PURE__ */ jsx(Astrophotography, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "/about", element: /* @__PURE__ */ jsx(About, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "/games", element: /* @__PURE__ */ jsx(Games, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "/privacy", element: /* @__PURE__ */ jsx(Privacy, {}) }),
      /* @__PURE__ */ jsx(Route, { path: "/send-message", element: /* @__PURE__ */ jsx(SendMessage, {}) })
    ] }) }) }),
    /* @__PURE__ */ jsx(FooterMessage, {}),
    /* @__PURE__ */ jsxs("footer", { className: "footer-credits", style: { textAlign: "center", padding: "10px 0" }, children: [
      /* @__PURE__ */ jsxs("div", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " simon1g. ",
        t("footer.credits")
      ] }),
      /* @__PURE__ */ jsx("div", { style: { marginTop: "5px", fontSize: "0.9em" }, children: /* @__PURE__ */ jsx(Link, { to: "/privacy", style: { color: "inherit", textDecoration: "underline" }, children: "Privacy Policy" }) })
    ] })
  ] });
}
const tree = (url) => /* @__PURE__ */ jsx(StaticRouter, { location: url, children: /* @__PURE__ */ jsx(SoundProvider, { children: /* @__PURE__ */ jsx(App, {}) }) });
function warmUp(url) {
  return new Promise((resolve, reject) => {
    const errors = [];
    const sink = new Writable({
      write(_chunk, _enc, cb) {
        cb();
      }
    });
    sink.on("finish", () => errors.length ? reject(errors[0]) : resolve());
    const { pipe } = renderToPipeableStream(tree(url), {
      onAllReady() {
        pipe(sink);
      },
      onShellError: reject,
      onError(err) {
        errors.push(err);
      }
    });
  });
}
async function render(url) {
  await warmUp(url);
  return renderToString(tree(url));
}
export {
  render,
  useSound as u
};
