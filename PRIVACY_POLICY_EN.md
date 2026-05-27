# Privacy Policy

**Last Updated:** May 2026

## Introduction

Welcome to simon1g.xyz (the "Site"). We respect your privacy and are committed to being transparent about our data practices. This Privacy Policy explains what information we collect, how we use it, and your rights regarding your data.

This Site is a personal portfolio and blog hosted on Cloudflare Pages. We do not sell your data to third parties and maintain minimal data collection practices.

**Data Controller:** simon1g (contact: szynka305@gmail.com)

## 1. Information We Collect

### 1.1 Automatically Collected Information

When you visit the Site, we automatically collect:

- **Browser and Device Information:** Your browser type, operating system, and device type
- **IP Address:** Your Internet Protocol (IP) address for server logging and security purposes
- **Page Access Information:** Which pages you visit and when
- **Referrer Information:** The website that referred you to our Site
- **Timestamps:** Date and time of your visit

This information is collected by Cloudflare Pages (our hosting provider) as part of standard web server operations. See Section 5 below for more information about Cloudflare.

### 1.2 Browser Language Detection

The Site uses i18next-browser-languagedetector to automatically detect your browser's language preference. This detection occurs entirely in your browser and is not transmitted to our servers.

### 1.3 Local Storage Data

The Site stores the following preferences in your browser's local storage:

| Data Type | Purpose | Storage Location |
|---|---|---|
| Theme Preference | Remember if you prefer dark or light mode | Your Browser (Local Storage) |
| Sound Settings | Remember if you have audio effects enabled/disabled | Your Browser (Local Storage) |

This data is stored only on your device and never transmitted to our servers. You can clear this data at any time by clearing your browser's local storage.

### 1.4 Third-Party Integrations

#### 1.4.1 Last.fm Integration

**IMPORTANT: NO visitor data is collected for this feature.**

The Site displays publicly available music activity belonging solely to the Site owner ("simon1g"). This feature:

- Fetches publicly available information from the Last.fm API using a fixed Last.fm user ID belonging to the Site owner
- Displays only the owner's aggregate music activity—**your listening activity is never sent to Last.fm**
- Is entirely optional and can be disabled by disabling JavaScript or blocking the Last.fm API
- Does not collect, process, or transmit any visitor data

If you visit this Site, your activity is never tracked, recorded, or sent to Last.fm or any third-party service for this widget.

For more information about Last.fm's data practices, please visit: https://www.last.fm/about/privacy

#### 1.4.2 Discord Rich Presence (PreMiD)

**IMPORTANT: NO visitor data is collected for this feature.**

The Site integrates with PreMiD to display Discord rich presence belonging solely to the Site owner ("simon1g"). This feature:

- Displays the owner's current activity on Discord only when the owner is actively using the Site
- **Only transmits the owner's activity data to the Cloudflare Workers API endpoint—visitor data is never sent**
- Stores the owner's activity temporarily on Cloudflare KV storage with a 15-minute timeout
- Is entirely optional and controlled by the Site owner's PreMiD configuration
- Does not collect, process, or transmit any visitor data

**For site visitors:** Your activity, presence, or any personal information is never transmitted to PreMiD, Cloudflare Workers, or Discord through this feature. You remain completely anonymous.

Data collected by PreMiD is governed by their privacy policy. For more information, visit: https://premid.app/privacy

## 2. How We Use Your Information

We use the collected information for the following purposes:

- **Hosting and Delivery:** To deliver the Site and its content to you efficiently
- **Security:** To protect against fraud, abuse, and unauthorized access
- **Site Maintenance:** To troubleshoot technical issues and maintain Site functionality
- **Legitimate Interests:** To understand Site usage patterns and improve user experience
- **Optional Features:** Last.fm and PreMiD widgets display only the Site owner's publicly available data and do not process visitor information

**Important:** We do NOT use your information for:

- Advertising or marketing
- Third-party tracking
- Selling or sharing your data
- Profiling or behavioral analysis
- Monitoring or tracking visitor activity through Last.fm or PreMiD

## 3. Cookies and Tracking

The Site does not use cookies for tracking purposes. We do not use:

- Google Analytics or similar analytics services
- Third-party advertising networks
- Tracking pixels or web beacons
- Marketing cookies

The Site may use essential cookies only for functionality (such as session management), if and when necessary. These are not used for tracking.

## 4. Third-Party Service Providers

### 4.1 Cloudflare Pages

The Site is hosted on Cloudflare Pages, which means:

- Cloudflare processes your IP address and server logs
- Cloudflare may use information in accordance with their privacy policy
- Your requests pass through Cloudflare's infrastructure

For details about Cloudflare's data practices, visit: https://www.cloudflare.com/privacypolicy/

### 4.2 Cloudflare Workers

The PreMiD API endpoint runs on Cloudflare Workers, which:

- Processes POST requests with activity data (only the Site owner's data)
- Stores data temporarily on Cloudflare KV storage
- Automatically expires data after 15 minutes of inactivity
- Does not receive or process visitor data

This service is subject to Cloudflare's terms and privacy policies.

### 4.3 Other Third Parties

The Site may include links to third-party websites. We are not responsible for their privacy practices. We encourage you to review their privacy policies before sharing any information.

## 5. Your Privacy Rights

### 5.1 European Users (GDPR)

If you are a resident of the European Union, you have the following rights:

- **Right of Access:** You can request what personal data we hold about you
- **Right to Rectification:** You can request corrections to inaccurate data
- **Right to Erasure:** You can request deletion of your data (within legal limits)
- **Right to Restrict Processing:** You can request limitations on how we use your data
- **Right to Data Portability:** You can request your data in a portable format
- **Right to Object:** You can object to certain types of processing

To exercise any of these rights, please contact us using the information in Section 8.

### 5.2 California Users (CCPA)

If you are a resident of California, you have the following rights:

- **Right to Know:** You can request what personal information we collect
- **Right to Delete:** You can request deletion of collected personal information
- **Right to Opt-Out:** You can opt out of the sale of your personal information (though we don't sell it)
- **Right to Non-Discrimination:** We will not discriminate against you for exercising your rights

To exercise any of these rights, please contact us using the information in Section 8.

### 5.3 All Users

- **Clear Browser Storage:** You can clear your local storage data at any time through browser settings
- **Disable Scripts:** You can disable JavaScript to prevent some features from functioning
- **Do Not Track:** You can set your browser's 'Do Not Track' preference (though this Site doesn't track)
- **Opt-Out of Optional Features:** You can disable PreMiD or prevent Last.fm integration by disabling JavaScript or blocking third-party requests

## 6. Data Security

We implement industry-standard security measures to protect your information:

- All communications are encrypted in transit using HTTPS/TLS
- Cloudflare provides DDoS protection and security services
- Cloudflare KV storage is encrypted at rest
- We maintain minimal data retention (15 minutes for PreMiD data)

However, no method of transmission over the internet is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.

## 7. Data Retention

We retain information as follows:

| Data Type | Retention Period |
|---|---|
| Cloudflare Server Logs | As per Cloudflare's standard retention policy |
| PreMiD Activity Data | 15 minutes (auto-expires) |
| Local Storage Preferences | Until you clear browser storage |
| Analytics Data | Not collected (no analytics service used) |

## 8. Contact Us

If you have questions about this Privacy Policy, wish to exercise your privacy rights, or have concerns about our privacy practices, please contact us:

**Data Controller:** simon1g

**Email:** szynka305@gmail.com

We will respond to your inquiries within 30 days or as required by applicable law.

## 9. Legal Basis for Processing

### 9.1 European Union (GDPR)

Under GDPR, the Data Controller (simon1g) processes your information based on the following legal bases:

- **Legitimate Interests:** Site operation, security, and improvement
- **Consent:** For optional features like PreMiD (governed by your browser extension settings and configuration)
- **Legal Obligation:** Compliance with law enforcement requests

You have the right to lodge a complaint with your local data protection authority if you believe we have violated your privacy rights.

**For Polish users:** You have the right to lodge a complaint with the President of the Personal Data Protection Office (PUODO) at https://uodo.gov.pl

### 9.2 United Kingdom (UK GDPR)

UK users have similar rights under the UK GDPR. The legal bases for processing are the same as described above for EU users. You may contact the Information Commissioner's Office (ICO) if you have concerns.

### 9.3 Brazil (LGPD)

Under the Brazilian LGPD, you have the right to:

- Access your personal information
- Correct inaccurate data
- Request deletion of your data
- Receive information about how your data is shared

## 10. Children's Privacy

The Site is not intended for children under the age of 13. We do not knowingly collect information from children under 13. If we become aware that we have collected information from a child under 13, we will promptly delete such information.

## 11. International Data Transfers

Your information may be transferred to, stored in, and processed in countries other than your country of residence. These countries may have data protection laws that differ from your home country. By using this Site, you consent to the transfer of your information to countries outside your country of residence.

## 12. Changes to This Privacy Policy

We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of material changes by updating the 'Last Updated' date at the top of this policy. Your continued use of the Site after any modifications constitutes your acceptance of the updated Privacy Policy.

## 13. Definitions

- **Personal Data:** Information that identifies you or can be used to identify you, including but not limited to: name, email address, IP address, and device information.
- **Processing:** Any operation performed on personal data, such as collection, storage, modification, retrieval, or deletion.
- **Data Controller:** The entity that determines the purposes and means of processing personal data (in this case: simon1g).
- **Data Processor:** The entity that processes personal data on behalf of the controller.

## 14. Acknowledgment

By accessing and using the Site, you acknowledge that you have read, understood, and agree to be bound by this Privacy Policy.

© 2026 simon1g. All rights reserved.
