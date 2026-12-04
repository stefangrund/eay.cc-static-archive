---
title: "Introducing »Feed Key for Stream Deck«"
date: "2026-10-16"
published_at: "2026-10-16T13:00:07Z"
id: "43211"
slug: "introducing-feed-key-for-stream-deck"
permalink: "https://eay.cc/2026/introducing-feed-key-for-stream-deck/"
author: "Stefan Grund"
format: "standard"
categories:
  - "08/15"
tags:
  - "feed"
  - "feedreader"
  - "plugin"
  - "projekte"
  - "stream deck"
short_url: "https://eay.li/47b"
content_copy:
  - "https://bubbles.town/entry/44802732"
  - "https://bsky.app/profile/eay.social/post/3mxyndibzyy2w"
  - "https://eay.social/@eay/117450708837322853"
geo_latitude: "51.000103"
geo_longitude: "6.794006"
---

![„Feed Key for Stream Deck“ auf einem Stream Deck mit 15 Tasten: Die Tasten zeigen verschiedene Feeds und Kanäle mit Vorschaubildern, Plattform-Icons und roten Zählern für neue Beiträge.](https://eay.cc/uploads/2026/feedkey.png)

Vor rund sechs Wochen [spoilerte ich hier](https://eay.cc/2026/aktuelle-app-entwicklungen/):

> Spoiler: Wir haben u.a. einen Feedreader gebaut, aber anders als man denkt. Normaler­weise eher etwas, das unter dem „eay"-Dach und nicht bei Hypercode zuhause wäre, aber einfach­heits­halber ver­öffentlichen wir es jetzt im Firmen­kontext. Ich hab's aber alleine und nur für mich gebaut. 🤓 Sobald das so weit ist, steht es ebenfalls hier.

Und das ist jetzt soweit: Introducing »**Feed Key for Stream Deck**« einen Feedreader für Elgatos beliebtes Bedienpult – und damit nach »[awork for Stream Deck](https://eay.cc/2026/awork-for-stream-deck/)« das zweite der [Stream-Deck-Plugins, die wir bei Hypercode gebaut und veröffentlicht haben](https://hypercode.de/projekte/stream-deck-plugins/).

Der Use Case ist diesmal alles andere als Corporate: _Ich_ wollte eine Möglich­keit haben, schnell zu sehen, ob sich in meinen Feeds – seien das nun meine Projekte oder andere Favoriten – etwas Neues getan hat. Auf der Suche nach passenden RSS-Lösungen für's Stream Deck sah ich mich dann mit gähnender Leere konfrontiert. Und da wir gerade mit dem awork‑Plugin unsere erste Stream-Deck-Software gebaut hatten, wusste ich, wie das geht, kam auf "RSS-Feeds und Buttons plus Badges" und konnte das vergleichsweise schnell umsetzen.

![Ein Stream Deck mit Feed Key zeigt Feed-Vorschaubilder und rote Zähler für neue Beiträge. Daneben ist ein Screen Recording eines Macs zu sehen, auf dem bei Stream-Deck-Tastendruck diverse Browserfenster geöffnet werden.](https://eay.cc/uploads/2026/feedkey-demo.webp)

[Video](https://eay.cc/uploads/2026/feedkey-demo.mp4)

Bitte keine Kommentare über mein Office-Kabelmanagement. 😅

Das Feature Set ist dabei überschaubar wie mächtig:

-   Für jeden Feed Key kann man einen Feed hinterlegen, der dann periodisch überprüft wird. Unterstützt werden RSS- und Atom-Feeds, sowie Podcasts, YouTube-Kanäle, Mastodon-Profile und Github-Repositories.
-   Wird im Feed ein oder mehrere neue Items erkannt, wird ein roter Badge mit der entsprechenden Anzahl angezeigt. Grüße gehen raus nach Cupertino.
-   Sobald man auf den entsprechenden Feed Key klickt, wird die dazugehörige Website im Browser geöffnet und der Badge-Counter zurückgesetzt. Bis sich alles wiederholt.

Zusätzlich gibt es noch die Möglichkeit, die URL die geöffnet werden soll, zu überschreiben. Ebenso das automatisch ermittelte Icon. Im obigen Video seht ihr z.B., dass ich als zweiten Key die ["Letzte Interaktionen"-Ansicht](https://eay.cc/interactions/) dieses Blogs hinterlegt habe, mit Custom-Kommentar-Icon und überschreiben der Kommentar-Feed-URL, die nämlich einfach [auf sich selbst](https://eay.cc/comments/feed/) verweist. So habe ich nun immer im Blick, wenn sich hier etwas getan hat.

Wenn das kein sinnvoller Stream-Deck-Einsatz ist, weiß ich es auch nicht. Wer das genau so sieht, findet [**»Feed Key for Stream Deck« kostenlos im offiziellen Elgato-Marketplace**](https://marketplace.elgato.com/product/feed-key-13416304-06b3-4e3c-8497-17da1e18bd01).
