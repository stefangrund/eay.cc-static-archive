---
title: "Featured Posts, alte Embeds, englische Detail&shy;seiten, Lightbox-Navigation und JavaScript-Codesplitting"
date: "2026-11-18"
published_at: "2026-11-18T05:36:00Z"
id: "43815"
slug: "featured-posts-alte-embeds-englische-detailseiten-lightbox-navigation-und-javascript-codesplitting"
permalink: "https://eay.cc/2026/featured-posts-alte-embeds-englische-detailseiten-lightbox-navigation-und-javascript-codesplitting/"
author: "Stefan Grund"
format: "standard"
categories:
  - "08/15"
tags:
  - "blogging"
  - "changelog"
  - "eayz"
  - "in eigener sache"
short_url: "https://eay.li/48e"
content_copy:
  - "https://bsky.app/profile/eay.social/post/3n2ktwjc4r52f"
  - "https://eay.social/@eay/117635819923588400"
geo_latitude: "53.930459"
geo_longitude: "11.381582"
---

Das hier ist die letzten Tage über im Maschinenraum passiert:

-   Auf der [Startseite](https://eay.cc/) gibt es jetzt "Featured Posts", also Beiträge, auf die ich – weil besonders viel Arbeit reingeflossen ist – nochmal so hinweisen möchte, dass sie nicht direkt im Stream des täglichen Bloggings [^1] unter­gehen. Umgesetzt habe ich das ganze mit [WordPress' uralten Sticky-Posts](https://developer.wordpress.org/themes/classic-themes/functionality/sticky-posts/), für die ich bisher dachte, nie eine Verwendung zu finden. Jetzt, wo sie aber nur die Titel der Posts anzeigen, funktioniert's für mich. Bis zu drei Featured-Beiträge werden angezeigt. Den Anfang machen [Views](https://eay.cc/2026/introducing-views-by-hypercode/) und [Feed Key](https://eay.cc/2026/introducing-feed-key-for-stream-deck/):

    ![Screenshot-Ausschnitt der Featured Posts auf der Startseite.](https://eay.cc/uploads/2026/featured-posts.png)
-   Ich habe über [den MCP-Server](https://eay.cc/2026/sammelsurium-aus-dem-maschinenraum-mit-markdown-llms-txt-mcp-server-social-replies-und-bubbles/) sämtliche alten Posts raussuchen lassen, die noch Encoding-Fehler, alte Embed-Codes, usw. enthielten und diese, wo problemlos möglich, weil z.B. das YouTube-Video noch existiert, auto­matisiert korrigieren lassen. Jetzt habe ich noch eine Liste von 103 Posts mit alten Flash-Embeds (76), fehlerhaften Audioquellen (14), anderen alten Embeds (8) und nicht mehr aufgelöste Shortcodes (5), die ich als nächste angehe werde.
-   Bereits seit längerem werden Posts, die komplett in Englisch geschrieben sind, intern entsprechend getaggt, so dass ich irgen­dwann das tun konnte, was ich nun endlich getan habe: deren Detail­seiten komplett zu übersetzen. Siehe etwa [The Next Version of Yonks](https://eay.cc/2026/the-next-version-of-yonks/), wo nun auch der "Das Weblog von Stefan Grund…"-Teil, die Metadaten und das Kommentar­sektion komplett auf Englisch sind, inkl. entsprechender Meta Tags im HTML.
-   Im [Inhaltsverzeichnis](https://eay.cc/inhaltsverzeichnis/) werden diese englischen Posts/Detailseiten jetzt mit einem 🇬🇧 gekenn­zeichnet. Aktuell betrifft das rund 200 der über 4.700 Posts hier, aber per MCP habe ich noch ein paar Hundert ermittelt, die auch passende Kandidaten sein dürften, aber noch manueller Prüfung bedürfen. (In der Frühzeit des Blogs habe diese nämlich noch nicht entsprechend getaggt.)
-   Thema [Lightbox](https://eay.cc/2026/lightboxen/): Hat ein Post mehrere Lightbox-Inhalte, lassen sich diese nun über die links/rechts-Navigation per Klick, mit den Pfeiltasten oder auf Touchscreens per Wischgeste durch­blättern, siehe z.B. [den "Yonks for Tablets"-Blogpost](https://eay.cc/2026/yonks-for-tablets/).
-   Durch JavaScript-Codesplitting werden Lightbox, Inhalts­verzeichnis, [Bildarchiv](https://eay.cc/2026/eaystagram/) und Tooltips – auch neu – inklusive [Floating UI](https://floating-ui.com/) jetzt nur auf Seiten mit entsprechenden Inhalten nachgeladen. Das initiale JavaScript-Bundle schrumpft dadurch von eh schon kleinen **55,67 KB** auf noch kleinere **41,21 KB (−25 %)** – komprimiert sogar von 16,54 auf **nur noch 13,35 KB**.

[^1]: Hiermit ist Tag 322 in Folge erreicht – und damit bin ich für heute raus, weil mein (größerer) [Lieblingsmensch](https://eay.cc/tag/kira-und-ich/) heute einen runden Geburtstag feiert. 🎉
