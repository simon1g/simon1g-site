import { jsx, Fragment, jsxs } from "react/jsx-runtime";
import React, { useState, useRef, useEffect, createContext, useContext, useMemo, lazy, Suspense } from "react";
import { Writable } from "node:stream";
import { renderToString, renderToPipeableStream } from "react-dom/server";
import { NavLink, Routes, Route, Link, StaticRouter } from "react-router-dom";
import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { createPortal } from "react-dom";
import { Moon, Sun, Volume2, VolumeX, X, Menu, Activity, Music } from "lucide-react";
const nav$1 = { "home": "Home", "pixelArt": "Pixel Art", "photography": "Photography", "astrophotography": "Astrophotography", "about": "About", "games": "Games", "sendMessage": "Send a Message", "mute": "Mute sounds", "unmute": "Unmute sounds", "online": "Online", "offline": "Offline", "privacy": "Privacy" };
const sendMessage$1 = { "title": "Send a Message", "description": "Have a question, feedback, or just want to say hi? You can leave a message through NGL below.", "openPrompt": "Open my NGL page to leave a message.", "openNgl": "Open NGL" };
const home$1 = { "title": "Hello, I'm", "description": `Hello, I'm Simon "simon1g", I'm cool and I like lots of things, I have lots of interests, I hope we can be friends :D`, "question": "Have a question for me? Send an", "toMe": "to me." };
const about$1 = { "title": "About", "intro": "Hi, I'm Simon! I'm 24 and I enjoy exploring new things. Scroll down to learn more about my hobbies.", "mobileHint": "click to expand the intrest silly", "detailPlaceholder": "click on an interest to learn more silly", "socialsLinks": "Links to my socials:", "bio": "I'm from Poland. I enjoy hiking and stargazing as much as gaming and programming. I'm also a big anime fan, my favorite color is maroon, and I love Monster Energy.", "interests": { "astronomy": { "name": "Astronomy", "description": "Been into starts for a while, love everything about space, with my favorite being astrophotography. My favorite mission being ESA JUICE mission" }, "astrophotography": { "name": "Astrophotography", "description": "Same as astronomy but with photos, been at it for a while, all my photos have been taken with my phone, with favrite space objecting being The seven sisters, Pleiades" }, "programming": { "name": "Programming", "description": "Studied it for a while, i mostly use python but i also know html, css and javascript for web development" }, "pixelArt": { "name": "Pixel Art", "description": "Drawing pixel art is fun, doing it since i was 15 so for a while now" }, "gaming": { "name": "Gaming", "description": "And this one ive been for at for ages since i was maybe 4 with my first PC, love games mostly multipleyer with friends or singleplayer, playing just for fun" }, "hiking": { "name": "Hiking", "description": "Walking and hiking are fun, longest ive ever hiked was 15km nonstop 30k steps, love the nature so its natural to me" }, "cycling": { "name": "Cycling", "description": "Same with hiking, love it, longest ive ever cycled was 45km died after, but i was worth it" }, "anime": { "name": "Anime", "description": "Over 500 anime watched so yea i guess i like it" }, "music": { "name": "Music", "description": "EDM, hardstyle, electronic, pop, indie, rock, upbeat, AND MY BOY AVICII ◢◤ also i have like 30 albums on CDs so yeah" }, "animals": { "name": "Animals", "description": "I fuck heavy with all things alive. My favorites include: guinea pigs, seals, hamsters, seals, sea lions, seals, sunfish, seals, ducks, seals, frogs, seals, cats, seals and dogs and seals" }, "cooking": { "name": "Cooking", "description": "I ain't gordon ramsay but i know my way within a kitchen, it's relaxing and fun, i wish i knew how to bake too maybe one day" } } };
const common$1 = { "loading": "Loading...", "back": "Back" };
const games$1 = { "title": "Games I Play" };
const privacy$1 = /* @__PURE__ */ JSON.parse(`{"title":"Privacy Policy","lastUpdated":"Last Updated: 21 August 2026","section1":"Introduction","section1_text1":"Welcome to simon1g.xyz (the \\"Site\\"). We respect your privacy and are committed to being transparent about our data practices. This Privacy Policy explains what information we collect, how we use it, and your rights regarding your data.","section1_text2":"This Site is a personal portfolio and blog hosted on Cloudflare Pages. We do not sell your data to third parties and maintain minimal data collection practices.","dataController":"Data Controller: simon1g (contact: szynka305@gmail.com)","section2":"Information We Collect","section2_1":"Automatically Collected Information","section2_1_text":"When you visit the Site, we automatically collect:","section2_1_items":["Browser and Device Information: Your browser type, operating system, and device type","IP Address: Your Internet Protocol (IP) address for server logging and security purposes","Page Access Information: Which pages you visit and when","Referrer Information: The website that referred you to our Site","Timestamps: Date and time of your visit"],"section2_1_note":"This information is collected by Cloudflare Pages (our hosting provider) as part of standard web server operations. See Section 5 below for more information about Cloudflare.","section2_2":"Browser Language Detection","section2_2_text":"The Site uses i18next-browser-languagedetector to automatically detect your browser's language preference. This detection occurs entirely in your browser using local web APIs. To prevent re-detecting your language on every page load, this choice is saved directly to your device.","section2_3":"Local Storage Data","section2_3_text":"The Site stores the following preferences in your browser's local storage:","section2_3_note":"This data is stored only on your device and never transmitted to our servers. You can clear this data at any time by clearing your browser's local storage.","section2_4":"Third-Party Integrations","section2_4_1":"Last.fm Integration","section2_4_1_intro":"IMPORTANT: NO visitor data is collected for this feature. The Site displays publicly available music activity belonging solely to the Site owner (\\"simon1g\\"). This feature fetches publicly available information from the Last.fm API using a fixed Last.fm user ID belonging to the Site owner. It displays only the owner's aggregate music activity—your listening activity is never tracked or sent to Last.fm. This feature is entirely optional and can be disabled by disabling JavaScript or blocking the Last.fm API. It does not collect, process, or transmit any visitor data.","section2_4_1_items":[],"section2_4_1_privacy":"For more information about Last.fm's data practices, please visit their privacy policy: https://www.last.fm/about/privacy","section2_4_2":"Discord Rich Presence (PreMiD)","section2_4_2_intro":"IMPORTANT: NO visitor data is collected for this feature. The Site integrates with PreMiD to display Discord rich presence belonging solely to the Site owner (\\"simon1g\\"). This feature displays the owner's current activity on Discord only when the owner is actively using the Site. It only transmits the owner's activity data to the Cloudflare Workers API endpoint—visitor data is never sent. It stores the owner's activity temporarily on Cloudflare KV storage with a 15-minute timeout. It does not collect, process, or transmit any visitor data.","section2_4_2_items":[],"section2_4_2_note":"For site visitors: Your activity, presence, or any personal information is never transmitted to PreMiD, Cloudflare Workers, or Discord through this feature. You remain completely anonymous. Data collected by PreMiD is governed by their privacy policy. For more information, visit: https://premid.app/privacy","section3":"How We Use Your Information","section3_text":"We use the collected information for the following purposes:","section3_items":["Hosting and Delivery: To deliver the Site and its content to you efficiently","Security: To protect against fraud, abuse, and unauthorized access","Site Maintenance: To troubleshoot technical issues and maintain Site functionality","Legitimate Interests: To understand Site usage patterns and improve user experience","Optional Features: Last.fm and PreMiD widgets display only the Site owner's publicly available data and do not process visitor information"],"section3_important":"Important: We do NOT use your information for advertising, marketing, third-party tracking, selling or sharing your data, profiling, or behavioral analysis. We do not monitor or track visitor activity through Last.fm or PreMiD.","section3_not_items":[],"section4":"Cookies and Tracking","section4_intro":"The Site does not use cookies for tracking purposes. We do not use Google Analytics or similar analytics services, third-party advertising networks, tracking pixels, web beacons, or marketing cookies.","section4_items":[],"section4_note":"The Site may use essential cookies only for functionality (such as session management), if and when necessary. These are not used for tracking.","section5":"Third-Party Service Providers","section5_1":"Cloudflare Pages","section5_1_text":"The Site is hosted on Cloudflare Pages, which means Cloudflare processes your IP address and server logs, may use information in accordance with their privacy policy, and your requests pass through Cloudflare's infrastructure.","section5_1_items":[],"section5_1_link":"For details about Cloudflare's data practices, visit: https://www.cloudflare.com/privacypolicy/","section5_2":"Cloudflare Workers","section5_2_text":"The PreMiD API endpoint runs on Cloudflare Workers, which processes POST requests with activity data (only the Site owner's data), stores data temporarily on Cloudflare KV storage, automatically expires data after 15 minutes of inactivity, and does not receive or process visitor data.","section5_2_items":[],"section5_2_note":"This service is subject to Cloudflare's terms and privacy policies.","section5_3":"Other Third Parties","section5_3_text":"The Site may include links to third-party websites. We are not responsible for their privacy practices. We encourage you to review their privacy policies before sharing any information.","section6":"Your Privacy Rights","section6_1":"European Users (GDPR)","section6_1_text":"If you are a resident of the European Union, you have the following rights:","section6_1_items":["Right of Access: You can request what personal data we hold about you","Right to Rectification: You can request corrections to inaccurate data","Right to Erasure: You can request deletion of your data (within legal limits)","Right to Restrict Processing: You can request limitations on how we use your data","Right to Data Portability: You can request your data in a portable format","Right to Object: You can object to certain types of processing"],"section6_1_contact":"To exercise any of these rights, please contact us using the information in Section 12.","section6_2":"California Users (CCPA)","section6_2_text":"If you are a resident of California, you have the following rights:","section6_2_items":["Right to Know: You can request what personal information we collect","Right to Delete: You can request deletion of collected personal information","Right to Opt-Out: You can opt out of the sale of your personal information (though we don't sell it)","Right to Non-Discrimination: We will not discriminate against you for exercising your rights"],"section6_2_contact":"To exercise any of these rights, please contact us using the information in Section 12.","section6_3":"All Users","section6_3_items":["Clear Browser Storage: You can clear your local storage data at any time through browser settings","Disable Scripts: You can disable JavaScript to prevent some features from functioning","Do Not Track: You can set your browser's 'Do Not Track' preference (though this Site doesn't track)","Opt-Out of Optional Features: You can disable PreMiD or prevent Last.fm integration by disabling JavaScript or blocking third-party requests"],"section7":"Data Security","section7_text":"We implement industry-standard security measures to protect your information: all communications are encrypted in transit using HTTPS/TLS, Cloudflare provides DDoS protection, and Cloudflare KV storage is encrypted at rest. We maintain minimal data retention (15 minutes for PreMiD owner data).","section7_items":[],"section7_note":"However, no method of transmission over the internet is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.","section8":"Data Retention","section8_text":"We retain information as follows:","section9":"Children's Privacy","section9_text":"The Site is not intended for children under the age of 16. We do not knowingly collect information from children under 16. If we become aware that we have collected information from a child under 16, we will promptly delete such information.","section10":"International Data Transfers","section10_text":"Your information may be transferred to, stored in, and processed in countries other than your country of residence. These countries may have data protection laws that differ from your home country. By using this Site, you consent to the transfer of your information to countries outside your country of residence.","section11":"Changes to This Privacy Policy","section11_text":"We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of material changes by updating the 'Last Updated' date at the top of this policy. Your continued use of the Site after any modifications constitutes your acceptance of the updated Privacy Policy.","section12":"Contact Us","section12_text":"If you have questions about this Privacy Policy, wish to exercise your privacy rights, or have concerns about our privacy practices, please contact us:","section12_controller":"Data Controller: simon1g","section12_email":"Email: szynka305@gmail.com","section12_response":"We will respond to your inquiries within 30 days or as required by applicable law.","section13":"Legal Basis for Processing","section13_1":"European Union (GDPR)","section13_1_text":"Under GDPR, the Data Controller (simon1g) processes your information based on the following legal bases: Legitimate Interests (Site operation, security, and improvement) and Legal Obligation (Compliance with law enforcement requests). Consent is not explicitly requested from visitors as no visitor data is processed for optional features.","section13_1_items":[],"section13_1_complaint":"You have the right to lodge a complaint with your local data protection authority if you believe we have violated your privacy rights.","section13_1_puodo":"For Polish users: You may contact the President of the Personal Data Protection Office (PUODO) at https://uodo.gov.pl","section13_2":"United Kingdom (UK GDPR)","section13_2_text":"UK users have similar rights under the UK GDPR. The legal bases for processing are the same as described above for EU users. You may contact the Information Commissioner's Office (ICO) if you have concerns.","section13_3":"Brazil (LGPD)","section13_3_text":"Under the Brazilian LGPD, you have the right to access your personal information, correct inaccurate data, request deletion of your data, and receive information about how your data is shared.","section13_3_items":[],"section14":"Definitions","section14_items":["Personal Data: Information that identifies you or can be used to identify you, including but not limited to: name, email address, IP address, and device information.","Processing: Any operation performed on personal data, such as collection, storage, modification, retrieval, or deletion.","Data Controller: The entity that determines the purposes and means of processing personal data (in this case: simon1g).","Data Processor: The entity that processes personal data on behalf of the controller."],"section15":"Acknowledgment","section15_text":"By accessing and using the Site, you acknowledge that you have read, understood, and agree to be bound by this Privacy Policy.","footer_copyright":"© 2026 simon1g. All rights reserved.","table_data":[{"headers":["Data Type","Purpose","Storage Location"],"rows":[["Theme Preference","Remember if you prefer dark or light mode","Your Browser (Local Storage)"],["Sound Settings","Remember if you have audio effects enabled/disabled","Your Browser (Local Storage)"],["Language Setting","Saved by i18next to remember your preferred language translation","Your Browser (Local Storage)"]]},{"headers":["Data Type","Retention Period"],"rows":[["Cloudflare Server Logs","Retained according to Cloudflare's standard global privacy and security policies"],["PreMiD Activity Data","15 minutes (auto-expires, owner data only)"],["Local Storage Preferences","Until you clear browser storage manually"],["Analytics Data","Not collected (no analytics service used)"]]}]}`);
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
const about = { "title": "O mnie", "intro": "Cześć, jestem Szymon! Mam 24 lata i uwielbiam odkrywać nowe rzeczy. Przewiń niżej, aby dowiedzieć się więcej o moich pasjach.", "mobileHint": "kliknij, żeby rozwinąć zainteresowanie głuptasie", "detailPlaceholder": "kliknij zainteresowanie, żeby dowiedzieć się więcej głuptasie", "socialsLinks": "Linki do moich sociali:", "bio": "Jestem z Polski. Lubię zarówno piesze wędrówki, jak i granie czy programowanie. Jestem wielkim fanem anime, kocham kolor bordowy i uwielbiam Monsterki.", "interests": { "astronomy": { "name": "Astronomia", "description": "Interesuję się gwiazdami od dłuższego czasu, kocham wszystko co związane z kosmosem, a moją ulubioną częścią jest astrofotografia. Moją ulubioną misją jest ESA JUICE" }, "astrophotography": { "name": "Astrofotografia", "description": "To samo co astronomia, ale ze zdjęciami, bawię się w to od jakiegoś czasu, wszystkie moje zdjęcia zostały zrobione telefonem, a moim ulubionym obiektem kosmicznym są Plejady (Siedem Sióstr)" }, "programming": { "name": "Programowanie", "description": "Uczę się tego od dłuższego czasu, głównie używam pythona, ale znam też HTML, CSS i JavaScript do tworzenia stron internetowych" }, "pixelArt": { "name": "Pixel Art", "description": "Rysowanie pixel artu jest zajebiste, robię to odkąd skończyłem 15 lat, więc już całkiem długo" }, "gaming": { "name": "Gry", "description": "Gram od wieków, chyba od 4 roku życia, kiedy dostałem swój pierwszy PC. Kocham gry, głównie multiplayer ze znajomymi lub singleplayer, gram po prostu dla frajdy żaden sweat" }, "hiking": { "name": "Hiking", "description": "Spacerowanie i hiking są najlepsze, najdłuższa trasa jaką przeszedłem bez przerwy to 15km (30k kroków), kocham naturę więc to dla mnie naturalne" }, "cycling": { "name": "Jazda na rowerze", "description": "Podobnie jak z hikingiem, uwielbiam to. Najwięcej przejechałem 45km na raz, prawie mi sie umarło, ale było warto" }, "anime": { "name": "Anime", "description": "Obejrzałem ponad 500 tytułów, więc chyba można powiedzieć, że lubię to" }, "music": { "name": "Muzyka", "description": "EDM, hardstyle, electronic, pop, indie, rock, upbeat i MÓJ ULUBIONY AVICII ◢◤ mam też około 30 albumów na CD, więc no" }, "animals": { "name": "Zwierzęta", "description": "Bardzo lubię wszystkie żywe stworzonka, moje ulubione to: świnki morskie, foki, chomiki, foki, lwy morskie, foki, samogłowy (se wygoogluj), foki, kaczki, foki żaby, foki, koty, foki i psy i foki" }, "cooking": { "name": "Gotowanie", "description": "Nie jestem żadnym gordonem ramsayem, ale radzę sobie w kuchni, to relaksujące i przyjemne, chciałbym też kiedyś nauczyć się piec" } } };
const common = { "loading": "Ładowanie...", "back": "Wstecz" };
const games = { "title": "Gry w które gram" };
const privacy = /* @__PURE__ */ JSON.parse(`{"title":"Polityka Prywatności","lastUpdated":"Ostatnia aktualizacja: 21 Sierpnia 2026","section1":"Wprowadzenie","section1_text1":"Witamy na stronie simon1g.xyz (zwanej dalej \\"Witryną\\"). Szanujemy Twoją prywatność i jesteśmy zobowiązani do przejrzystości w kwestii przetwarzania Twoich danych. Niniejsza Polityka Prywatności wyjaśnia, jakie informacje zbieramy, jak je wykorzystujemy oraz jakie masz prawa dotyczące Twoich danych.","section1_text2":"Witryna to osobisty portfolio i blog hostowany na platformie Cloudflare Pages. Nie sprzedajemy Twoich danych osobom trzecim i utrzymujemy minimalne praktyki zbierania danych.","dataController":"Administrator Danych Osobowych: simon1g (kontakt: szynka305@gmail.com)","section2":"Zbierane Informacje","section2_1":"Informacje Zbierane Automatycznie","section2_1_text":"Gdy odwiedzasz Witrynę, automatycznie zbieramy:","section2_1_items":["Informacje o Przeglądarce i Urządzeniu: Typ przeglądarki, system operacyjny i typ urządzenia","Adres IP: Twój adres Protokołu Internetowego (IP) do celów logowania serwera i bezpieczeństwa","Informacje o Dostępie do Stron: Które strony odwiedzasz i kiedy","Informacje o Źródle Wizyty: Witryna, z której trafiłeś na naszą Witrynę","Znaczniki Czasowe: Data i godzina Twojej wizyty"],"section2_1_note":"Te informacje są zbierane przez Cloudflare Pages (naszego dostawcę hostingu) w ramach standardowych operacji serwera internetowego. Więcej informacji o Cloudflare znajduje się w Sekcji 5.","section2_2":"Automatyczne Rozpoznawanie Języka Przeglądarki","section2_2_text":"Witryna wykorzystuje i18next-browser-languagedetector do automatycznego rozpoznawania preferencji języka Twojej przeglądarki. To rozpoznawanie odbywa się wyłącznie w Twojej przeglądarce przy użyciu lokalnych web API. Aby zapobiec ponownemu rozpoznawaniu języka przy każdym załadowaniu strony, wybór ten jest zapisywany bezpośrednio na Twoim urządzeniu.","section2_3":"Dane Przechowywane w Local Storage","section2_3_text":"Witryna przechowuje następujące preferencje w local storage Twojej przeglądarki:","section2_3_note":"Dane te przechowywane są wyłącznie na Twoim urządzeniu i nigdy nie są przesyłane na nasze serwery. Możesz wyczyścić te dane w dowolnym momencie poprzez wyczyszczenie local storage w ustawieniach przeglądarki.","section2_4":"Integracje Osób Trzecich","section2_4_1":"Integracja z Last.fm","section2_4_1_intro":"WAŻNE: W ramach tej funkcji NIE są zbierane żadne dane odwiedzających. Strona wyświetla publicznie dostępną aktywność muzyczną należącą wyłącznie do właściciela Strony (\\"simon1g\\"). Ta funkcja pobiera publicznie dostępne informacje z API Last.fm przy użyciu stałego identyfikatora użytkownika Last.fm należącego do właściciela Strony. Wyświetla ona wyłącznie zbiorczą aktywność muzyczną właściciela — Twoja aktywność słuchania nie jest śledzona ani przesyłana do Last.fm. Funkcja ta jest całkowicie opcjonalna i może być wyłączona poprzez wyłączenie obsługi JavaScript lub zablokowanie API Last.fm. Nie zbiera, nie przetwarza ani nie przesyła żadnych danych odwiedzających.","section2_4_1_items":[],"section2_4_1_privacy":"Więcej informacji o praktykach przetwarzania danych przez Last.fm znajduje się w ich polityce prywatności: https://www.last.fm/about/privacy","section2_4_2":"Rich Presence na Discord (PreMiD)","section2_4_2_intro":"WAŻNE: W ramach tej funkcji NIE są zbierane żadne dane odwiedzających. Strona integruje się z systemem PreMiD w celu wyświetlania statusu Discord (rich presence) należącego wyłącznie do właściciela Strony (\\"simon1g\\"). Funkcja ta wyświetla aktualną aktywność właściciela na Discordzie tylko wtedy, gdy właściciel aktywnie korzysta ze Strony. Przesyła ona dane o aktywności wyłącznie do punktu końcowego Cloudflare Workers API należącego do właściciela — dane odwiedzających nie są wysyłane. Przechowuje aktywność właściciela tymczasowo w pamięci Cloudflare KV z 15-minutowym czasem wygaśnięcia. Nie zbiera, nie przetwarza ani nie przesyła żadnych danych odwiedzających.","section2_4_2_items":[],"section2_4_2_note":"Dla odwiedzających stronę: Twoja aktywność, status ani żadne dane osobowe nigdy nie są przesyłane do PreMiD, Cloudflare Workers ani Discord'a za pośrednictwem tej funkcji. Pozostajesz całkowicie anonimowy. Dane zbierane przez PreMiD podlegają ich polityce prywatności: https://premid.app/privacy","section2_4_2_privacy":"","section3":"Jak Wykorzystujemy Twoje Informacje","section3_text":"Wykorzystujemy zbierane informacje w następujących celach:","section3_items":["Hosting i Dostarczanie: Aby dostarczać Ci Witrynę i jej zawartość efektywnie","Bezpieczeństwo: Aby chronić przed oszustwami, nadużyciami i nieautoryzowanym dostępem","Utrzymanie Witryny: Aby rozwiązywać problemy techniczne i utrzymywać funkcjonalność Witryny","Prawnie Uzasadniony Interes: Aby zrozumieć wzorce wykorzystania Witryny i poprawić doświadczenie użytkownika","Funkcjonalności opcjonalne: Widgety Last.fm i PreMiD wyświetlają wyłącznie publicznie dostępne dane właściciela Strony i nie przetwarzają informacji odwiedzających"],"section3_important":"Ważne: NIE wykorzystujemy Twoich informacji do celów reklamowych, marketingowych, śledzenia przez podmioty trzecie, sprzedaży lub udostępniania danych, profilowania czy analizy behawioralnej. Nie monitorujemy ani nie śledzimy aktywności odwiedzających za pośrednictwem Last.fm lub PreMiD.","section3_not_items":[],"section4":"Ciasteczka i Śledzenie","section4_intro":"Witryna nie wykorzystuje ciasteczek do celów śledzenia. Nie używamy:","section4_items":["Google Analytics ani podobnych usług analitycznych","Sieci reklamowych osób trzecich","Pikseli śledzących lub majaków internetowych","Ciasteczek marketingowych"],"section4_note":"Witryna może wykorzystywać niezbędne ciasteczka wyłącznie do funkcjonalności (np. zarządzania sesją), jeśli jest to konieczne. Nie są one wykorzystywane do śledzenia.","section5":"Dostawcy Usług Osób Trzecich","section5_1":"Cloudflare Pages","section5_1_text":"Witryna jest hostowana na platformie Cloudflare Pages, co oznacza:","section5_1_items":["Cloudflare przetwarza Twój adres IP i dzienniki serwera","Cloudflare może wykorzystywać informacje zgodnie ze swoją polityką prywatności","Twoje żądania przesyłane są przez infrastrukturę Cloudflare"],"section5_1_link":"Szczegóły dotyczące praktyk przetwarzania danych przez Cloudflare: https://www.cloudflare.com/privacypolicy/","section5_2":"Cloudflare Workers","section5_2_text":"Punkt końcowy API PreMiD jest uruchamiany na Cloudflare Workers, który:","section5_2_items":["Przetwarza żądania POST z danymi aktywności (tylko dane właściciela Strony)","Przechowuje dane tymczasowo na Cloudflare KV storage","Automatycznie wygasza dane po 15 minutach bezczynności","Nie otrzymuje i nie przetwarza danych odwiedzających"],"section5_2_note":"Ta usługa podlega warunkom i politykom prywatności Cloudflare.","section5_3":"Inne Osoby Trzecie","section5_3_text":"Witryna może zawierać odnośniki do witryn osób trzecich. Nie jesteśmy odpowiedzialni za ich praktyki dotyczące prywatności. Zachęcamy Cię do zapoznania się z ich polityką prywatności przed udostępnieniem jakichkolwiek informacji.","section6":"Twoje Prawa do Prywatności","section6_1":"Użytkownicy z Unii Europejskiej (RODO)","section6_1_text":"Jeśli jesteś mieszkańcem Unii Europejskiej, masz następujące prawa:","section6_1_items":["Prawo Dostępu: Możesz zażądać informacji, jakie dane osobowe o Tobie przetwarzamy","Prawo do Sprostowania: Możesz zażądać poprawienia niedokładnych danych","Prawo do Usunięcia: Możesz zażądać usunięcia Twoich danych (w granicach prawa)","Prawo do Ograniczenia Przetwarzania: Możesz zażądać ograniczenia sposobu przetwarzania Twoich danych","Prawo do Przenoszalności Danych: Możesz zażądać swoich danych w formacie przenośnym","Prawo do Sprzeciwu: Możesz sprzeciwić się przetwarzaniu danych"],"section6_1_contact":"Aby skorzystać z tych praw, skontaktuj się z nami, używając informacji z Sekcji 12.","section6_2":"Użytkownicy z Kalifornii (CCPA)","section6_2_text":"Jeśli jesteś mieszkańcem Kalifornii, masz następujące prawa:","section6_2_items":["Prawo do Poznania: Możesz zażądać informacji, jakie dane osobowe zbieramy","Prawo do Usunięcia: Możesz zażądać usunięcia zebranych danych osobowych","Prawo do Rezygnacji: Możesz zrezygnować ze sprzedaży swoich danych osobowych (choć ich nie sprzedajemy)","Prawo do Niedyskryminacji: Nie będziemy dyskryminować Cię za wykonanie swoich praw"],"section6_2_contact":"Aby skorzystać z tych praw, skontaktuj się z nami, używając informacji z Sekcji 12.","section6_3":"Wszyscy Użytkownicy","section6_3_items":["Czyszczenie pamięci przeglądarki: Możesz wyczyścić dane pamięci lokalnej w dowolnym momencie w ustawieniach przeglądarki","Wyłączenie skryptów: Możesz wyłączyć obsługę JavaScript, aby zablokować działanie niektórych funkcji","Do Not Track: Możesz ustawić w przeglądarce preferencję 'Do Not Track' (choć ta Witryna nie śledzi)","Rezygnacja z opcjonalnych funkcji: Możesz wyłączyć PreMiD lub zapobiec integracji z Last.fm poprzez wyłączenie JavaScript lub zablokowanie żądań stron trzecich"],"section7":"Bezpieczeństwo Danych","section7_text":"Wdrażamy standardowe branżowe środki bezpieczeństwa w celu ochrony Twoich informacji:","section7_items":["Wszystkie komunikacje są szyfrowane w transicie przy użyciu HTTPS/TLS","Cloudflare zapewnia ochronę DDoS i usługi bezpieczeństwa","Magazyn Cloudflare KV jest szyfrowany w stanie spoczynku","Utrzymujemy minimalne przechowywanie danych (15 minut dla danych PreMiD)"],"section7_note":"Jednak żadna metoda transmisji przez Internet nie jest w 100% bezpieczna. Dążymy do ochrony Twoich informacji, ale nie możemy gwarantować absolutnego bezpieczeństwa.","section8":"Przechowywanie Danych","section8_text":"Przechowujemy informacje w następujący sposób:","section9":"Prywatność Dzieci","section9_text":"Witryna nie jest przeznaczona dla dzieci poniżej 16 lat. Nie zbieramy świadomie informacji od dzieci poniżej 16 lat. Jeśli dowiemy się, że zebraliśmy informacje od dziecka poniżej 16 lat, niezwłocznie je usuniemy.","section10":"Międzynarodowe Transfery Danych","section10_text":"Twoje informacje mogą być transferowane do, przechowywane w i przetwarzane w krajach innych niż kraj Twojego zamieszkania. Kraje te mogą mieć prawa do ochrony danych różniące się od prawa Twojego kraju. Korzystając z tej Witryny, wyrażasz zgodę na transfer Twoich informacji do krajów poza Twoim krajem zamieszkania.","section11":"Zmiany w Polityce Prywatności","section11_text":"Możemy aktualizować tę Politykę Prywatności od czasu do czasu, aby odzwierciedlać zmiany w naszych praktykach, technologii, wymogach prawnych lub innych czynnikach. O istotnych zmianach poinformujemy Cię poprzez aktualizację daty 'Ostatnia aktualizacja' na górze tej polityki. Dalsze korzystanie z Witryny po wprowadzeniu zmian stanowi przyjęcie zaktualizowanej Polityki Prywatności.","section12":"Skontaktuj Się z Nami","section12_text":"Jeśli masz pytania dotyczące tej Polityki Prywatności, chcesz skorzystać z praw do prywatności lub masz wątpliwości dotyczące naszych praktyk przetwarzania danych, skontaktuj się z nami:","section12_controller":"Administrator Danych Osobowych: simon1g","section12_email":"Email: szynka305@gmail.com","section12_response":"Odpowiemy na Twoje zapytania w ciągu 30 dni lub zgodnie z wymaganiami prawa.","section13":"Podstawa Prawna Przetwarzania","section13_1":"Unia Europejska (RODO)","section13_1_text":"Zgodnie z RODO, Administrator Danych Osobowych (simon1g) przetwarza Twoje informacje na następujących podstawach prawnych: Prawnie uzasadnione interesy (działanie Strony, bezpieczeństwo i ulepszenia) oraz Obowiązek prawny (zgodność z żądaniami organów ścigania). Zgoda nie jest wyraźnie żądana od odwiedzających, ponieważ żadne dane odwiedzających nie są przetwarzane na potrzeby funkcji opcjonalnych.","section13_1_items":[],"section13_1_complaint":"Masz prawo wnieść skargę do lokalnego organu ochrony danych, jeśli uważasz, że naruszyliśmy Twoje prawa do prywatności.","section13_1_puodo":"Użytkownicy z Polski mogą skontaktować się z Prezesem Urzędu Ochrony Danych Osobowych (PUODO) pod adresem: https://uodo.gov.pl","section13_2":"Wielka Brytania (UK GDPR)","section13_2_text":"Użytkownicy z Wielkiej Brytanii mają podobne prawa zgodnie z UK GDPR. Podstawy prawne przetwarzania są takie same jak opisane powyżej dla użytkowników UE. Możesz skontaktować się z Information Commissioner's Office (ICO), jeśli masz wątpliwości.","section13_3":"Brazylia (LGPD)","section13_3_text":"Zgodnie z brazylijską ustawą LGPD, masz prawo do dostępu do swoich danych osobowych, poprawiania nieprawidłowych danych, żądania usunięcia swoich danych oraz uzyskania informacji o tym, jak Twoje dane są udostępniane.","section13_3_items":[],"section14":"Definicje","section14_items":["Dane Osobowe: Informacje, które Cię identyfikują lub mogą być użyte do Twojej identyfikacji, w tym: imię i nazwisko, adres email, adres IP i informacje o urządzeniu.","Przetwarzanie: Każda czynność wykonana na danych osobowych, takie jak zbieranie, przechowywanie, modyfikacja, pobieranie lub usuwanie.","Administrator Danych Osobowych: Podmiot, który określa cele i sposoby przetwarzania danych osobowych (w tym przypadku: simon1g).","Procesor Danych Osobowych: Podmiot, który przetwarza dane osobowe w imieniu Administratora."],"section15":"Potwierdzenie","section15_text":"Uzyskując dostęp do Strony i korzystając z niej, potwierdzasz, że przeczytałeś, zrozumiałeś i zgadzasz się przestrzegać postanowień niniejszej Polityki Prywatności.","footer_copyright":"© 2026 simon1g. Wszystkie prawa zastrzeżone.","table_data":[{"headers":["Typ Danych","Cel","Lokalizacja Przechowywania"],"rows":[["Preferencja Motywu","Zapamiętanie, czy preferujesz tryb jasny czy ciemny","Twoja Przeglądarka (Local Storage)"],["Ustawienia Dźwięku","Zapamiętanie, czy masz włączone/wyłączone efekty dźwiękowe","Twoja Przeglądarka (Local Storage)"],["Ustawienia Językowe","Zapisywane przez i18next w celu zapamiętania preferowanego tłumaczenia językowego","Twoja Przeglądarka (Local Storage)"]]},{"headers":["Typ Danych","Okres Przechowywania"],"rows":[["Logi serwera Cloudflare","Przechowywane zgodnie ze standardową globalną polityką prywatności i bezpieczeństwa Cloudflare"],["Dane aktywności PreMiD","15 minut (automatyczne wygasanie, tylko dane właściciela)"],["Preferencje w Local Storage","Do momentu ręcznego wyczyszczenia local storage przeglądarki"],["Dane analityczne","Niezbierane (brak wdrożonych usług analitycznych)"]]}]}`);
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
const LASTFM_USER$1 = "simon1g";
const LASTFM_API_KEY$1 = "5a8eb143fc9244b8a8bd54f3472e3119";
const LASTFM_CHECK = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${LASTFM_USER$1}&api_key=${LASTFM_API_KEY$1}&format=json&limit=1`;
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
        const res = await fetch(LASTFM_CHECK);
        if (res.ok) {
          const data = await res.json();
          const track = data?.recenttracks?.track?.[0];
          setIsOnline(track?.["@attr"]?.nowplaying === "true");
        }
      } catch (error) {
        console.error("Last.fm status error", error);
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
const LASTFM_USER = "simon1g";
const LASTFM_API_KEY = "5a8eb143fc9244b8a8bd54f3472e3119";
const API_ENDPOINT = "/api/lastfm";
const DIRECT_LASTFM = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${LASTFM_USER}&api_key=${LASTFM_API_KEY}&format=json&limit=1`;
const ActivityContent = ({ activity }) => /* @__PURE__ */ jsxs(Fragment, { children: [
  activity.assets?.large_image ? /* @__PURE__ */ jsx("img", { src: activity.assets.large_image, alt: activity.name, className: "lastfm-icon" }) : /* @__PURE__ */ jsx("div", { className: "lastfm-icon-placeholder-wrapper", children: /* @__PURE__ */ jsx(Music, { size: 20, className: "lastfm-icon-placeholder" }) }),
  /* @__PURE__ */ jsxs("div", { className: "lastfm-details", children: [
    activity.details && /* @__PURE__ */ jsx("span", { className: "lastfm-name", children: activity.details }),
    activity.state && /* @__PURE__ */ jsx("span", { className: "lastfm-state", children: activity.state })
  ] })
] });
function LastFmBar() {
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const currentTrackRef = useRef({ id: null, artwork: null });
  useEffect(() => {
    let interval;
    const fetchData = async () => {
      try {
        let res = await fetch(API_ENDPOINT).catch(() => null);
        if (res && res.ok) {
          const data = await res.json();
          const newAct = data?.active_activity || null;
          if (newAct) {
            const songId = `${newAct.details}-${newAct.state}`;
            if (currentTrackRef.current.id === songId && currentTrackRef.current.artwork) {
              newAct.assets = {
                ...newAct.assets,
                large_image: currentTrackRef.current.artwork
              };
            } else {
              currentTrackRef.current = {
                id: songId,
                artwork: newAct.assets?.large_image || null
              };
            }
          } else {
            currentTrackRef.current = { id: null, artwork: null };
          }
          setActivity(newAct);
          return;
        }
        const directRes = await fetch(DIRECT_LASTFM);
        if (directRes.ok) {
          const directData = await directRes.json();
          const track = directData?.recenttracks?.track?.[0];
          if (track && track["@attr"]?.nowplaying === "true") {
            const songId = `${track.name}-${track.artist?.["#text"]}`;
            let artwork = null;
            if (currentTrackRef.current.id === songId && currentTrackRef.current.artwork) {
              artwork = currentTrackRef.current.artwork;
            } else {
              artwork = track.image?.[track.image.length - 1]?.["#text"] || null;
              if (!artwork || artwork === "" || artwork.includes("2a96cbd8b46e442fc41c2b86b821562f")) {
                try {
                  const term = encodeURIComponent(`${track.artist?.["#text"]} ${track.name}`);
                  const itunesRes = await fetch(`https://itunes.apple.com/search?term=${term}&media=music&entity=song&limit=1`);
                  if (itunesRes.ok) {
                    const itunesData = await itunesRes.json();
                    if (itunesData.resultCount > 0 && itunesData.results?.[0]?.artworkUrl100) {
                      artwork = itunesData.results[0].artworkUrl100.replace("100x100bb", "300x300bb");
                    }
                  }
                } catch {
                }
              }
              currentTrackRef.current = { id: songId, artwork };
            }
            setActivity({
              name: "Last.fm",
              details: track.name,
              state: track.artist?.["#text"] || "Unknown Artist",
              is_now_playing: true,
              assets: {
                large_image: artwork || null
              },
              details_url: track.url
            });
            return;
          }
        }
        currentTrackRef.current = { id: null, artwork: null };
        setActivity(null);
      } catch (error) {
        console.error("Last.fm fetch error", error);
        setActivity(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    interval = setInterval(fetchData, 2e4);
    return () => clearInterval(interval);
  }, []);
  if (!activity && !loading) return /* @__PURE__ */ jsx("div", { className: "lastfm-container", children: /* @__PURE__ */ jsxs("div", { className: "lastfm-content", children: [
    /* @__PURE__ */ jsx("span", { className: "lastfm-label", children: "OFFLINE" }),
    /* @__PURE__ */ jsx("div", { className: "lastfm-offline", children: /* @__PURE__ */ jsx(Activity, { size: 16 }) })
  ] }) });
  if (loading) return /* @__PURE__ */ jsx("div", { className: "lastfm-container", children: /* @__PURE__ */ jsxs("div", { className: "lastfm-content", children: [
    /* @__PURE__ */ jsx("span", { className: "lastfm-label", children: "OFFLINE" }),
    /* @__PURE__ */ jsx("div", { className: "lastfm-offline", children: /* @__PURE__ */ jsx("span", { children: "Checking activity..." }) })
  ] }) });
  return /* @__PURE__ */ jsx("div", { className: "lastfm-container", children: /* @__PURE__ */ jsxs("div", { className: "lastfm-content", children: [
    /* @__PURE__ */ jsx("span", { className: "lastfm-label", children: "Now listening to" }),
    /* @__PURE__ */ jsxs("div", { className: "lastfm-activity-wrapper", children: [
      activity.details_url ? /* @__PURE__ */ jsx(
        "a",
        {
          href: activity.details_url,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "lastfm-activity is-clickable",
          children: /* @__PURE__ */ jsx(ActivityContent, { activity })
        }
      ) : /* @__PURE__ */ jsx("div", { className: "lastfm-activity", children: /* @__PURE__ */ jsx(ActivityContent, { activity }) }),
      /* @__PURE__ */ jsx("div", { className: "lastfm-platform", children: /* @__PURE__ */ jsx("span", { children: "on Last.fm" }) })
    ] })
  ] }) });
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
const PixelArt = lazy(() => import("./assets/PixelArt-XLvRTXHk.js"));
const Photography = lazy(() => import("./assets/Photography-kWIUh0kB.js"));
const Astrophotography = lazy(() => import("./assets/Astrophotography-CTD9ANUO.js"));
const About = lazy(() => import("./assets/About-DLWzfERm.js"));
const Games = lazy(() => import("./assets/Games-E048zcH1.js"));
const Privacy = lazy(() => import("./assets/Privacy-vFTpT-hu.js"));
const SendMessage = lazy(() => import("./assets/SendMessage-LN9IS54p.js"));
function PageLoader() {
  return /* @__PURE__ */ jsx("div", { className: "container section", style: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "50vh" }, children: /* @__PURE__ */ jsx("div", { style: { color: "var(--text-secondary)", fontSize: "1.1rem" }, children: "Loading..." }) });
}
function App() {
  const { t } = useTranslation();
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Background, {}),
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsx(LastFmBar, {}),
    /* @__PURE__ */ jsx("main", { style: { minHeight: "calc(100vh - 70px - 60px)" }, children: /* @__PURE__ */ jsx(Suspense, { fallback: /* @__PURE__ */ jsx(PageLoader, {}), children: /* @__PURE__ */ jsxs(Routes, { children: [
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
