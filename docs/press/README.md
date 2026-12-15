# Press kit / Pressemappe

Draft of 2026-12-15 for the release on 1 Jan 2027 (PRD M9). English first, German below.
Contact and the final screenshots are for the owner to fill. No images are committed: the repo has
no press-quality shots with a settled licence (`docs/images/task-008/` are internal before/after
comparisons). Take the screenshots from the release build with the list in section 6.

---

# English

## 1. Fact sheet

| | |
| --- | --- |
| Title | Karlsberg Quest (title screen: „Schloss Karlsberg Tour“) |
| Genre | Action RPG with a guided-tour opening, history and mystery |
| Platform | Web browser (desktop with keyboard and mouse; phones and tablets in landscape with touch). WebGL 2 needed. Tested in Chrome |
| Price | Free, no ads, no purchases, no account |
| Licence | Open source. Code and own content MIT; third-party art CC0; geodata dl-de/by-2-0; OpenStreetMap ODbL; palace data CC BY-SA 2.0 DE (see section 5) |
| Release date | 1 January 2027 (version 1.0.0) |
| Language | German (text and voice). English follows in version 1.1 (PRD D-013) |
| Age | The game shows a content note and recommends 16+; see [rating draft](../release/rating.md) |
| Play | <https://schloss-karlsberg.github.io/karlsberg-quest/> |
| Source | <https://github.com/schloss-karlsberg/karlsberg-quest> |
| Landing page, trailer | <https://schloss-karlsberg.github.io/> |
| Tech | TypeScript, Vite, three.js (WebGL 2); terrain from open 1 m LiDAR data; effects and ambience synthesised with Web Audio; dialogue as synthetic voice clips |
| Download size | about 55 MB, loaded per area and era |
| Contact | `<owner to fill>` |

## 2. Descriptions

**50 words**

Karlsberg Quest is a free browser action RPG set on the real Karlsberg near Homburg. You join a
guided tour, touch the water at the spring and wake up in 1789, when a duke's palace stood on the
hill. Take on quests, fight spectral shadows and find out what the 1793 fire did not consume.

**150 words**

Karlsberg Quest is a free, open-source action RPG for the browser, in German, set on the real
terrain of the Karlsberg near Homburg in Saarland. The landscape is built from open LiDAR
elevation data and historic maps.

You start as a visitor on a guided tour one November afternoon. At the Karlsbergquelle the land
begins to remember: you travel between five eras, from today to the summer of 1789, the winter
flight of February 1793, the night the palace burned on 28 July 1793, and the quarry of 1796.
The people you meet give you tasks. Along the way you fight invented spectral creatures with a
staff and a lantern, are hunted by a ghostly hound pack, and learn real regional history. Facts
come with sources, invented parts are labelled as fiction in the Codex. Every ending closes with
a party. Free, no account, no purchases.

**400 words**

Karlsberg Quest is a free, open-source action RPG that runs in the browser. It is in German and is
set on the real terrain of the Karlsberg near Homburg in Saarland, where a duke of Pfalz-Zweibrücken
had a vast palace built in the 1770s and 1780s and where, on 28 July 1793, it burned. Today
the hill is forest. The game rebuilds it from open 1 m LiDAR elevation data, historic survey maps
and a hypothetical reconstruction of the palace.

You play an ordinary visitor on a guided tour on a November afternoon. The guide walks the group
from the car park along the Felsenpfad and the Karlsbergweiher to the Karlsbergquelle. A brass
compass lies in the trough, a surveyor who vanished in 1840 speaks from it, and when you touch the
water it is the summer of 1789. You stay. From then on the time travel is a journey with a
destination: five eras, four chapters and three endings.

The people of each era ask you to act. You collect, reach, calm, escort and fight. Combat is real
time, short and readable: telegraphed attacks, a dodge roll, the lantern's Bannlicht that scatters
spirits, hit-stop and knockback. The enemies are invented spectral creatures that dissolve into
mist, sparks, ash, paper or grit. Nothing bleeds, and no enemy stands for a real person. Every
chapter ends with a boss. At night a ghostly hunt follows you through the forest, and on 28 July
1793 you escape from the burning palace through smoke. Gallows humour aims at power, vanity and
bureaucracy, never at the victims. Every ending closes with a party on the plateau.

History is the reward. Finishing a quest earns experience and loot and also the true story, told
by the person who gave the task, with sources, and stored as a Codex card. Facts carry a source
and a confidence label; fiction is marked as fiction. The tour's narration and the Codex cite
the city of Homburg, the palace's historic guides and Mannlich's memoirs.

The game was built to be played by everyone: keyboard and mouse or touch in landscape, subtitles
for all speech, remappable keys, a gentle mode with slower and weaker enemies, reduced motion
and reduced flashes, and quality tiers that adapt to weak hardware. All dialogue is voiced with
synthetic voices generated locally.

Karlsberg Quest is an independent fan project. It is free, has no ads, no account and no
purchases, and keeps your progress in your browser. Code and story are MIT licensed, so everyone
may read, learn from and improve it.

## 3. Key features

- The real Karlsberg in five eras, built from 1 m LiDAR terrain and historic maps.
- A guided-tour opening that turns into a time-travel action RPG: quests, real-time combat,
  talents, loot and boss fights.
- Four chapters, three endings, and a party at the end of each.
- A Codex of sourced history with fact and fiction clearly labelled.
- Fully voiced in German, subtitles for every line.
- Gentle mode, reduced motion, reduced flashes, remappable keys, touch controls for phones.
- Free, open source, no account, no purchases; progress stays in the browser.

## 4. Historical background and sources

All claims below are taken from the repo's own docs, which cite their sources. Check them there
before quoting.

- The Karlsberg palace above Homburg was built by the duke of Pfalz-Zweibrücken (see [PRD §2](../PRD.md) for the sources) and burned
  in the night of 28 July 1793. The site, the Baumagazin (today's Karlsberger Hof) and the palace
  history are cited line by line in [`docs/design/tour/sources.md`](../design/tour/sources.md)
  (city of Homburg palace page, "Historischer Führer").
- The court's flight in February 1793 (the date is contested: 9 or 3 Feb) and the farmer
  Nikel Pfeiffer's warning: [PRD §4.4, §5.1](../PRD.md), [story bible](../../content/bible/00-overview.md).
- The painter Johann Christian von Mannlich's memoirs are the main eyewitness source; the quotes
  come from the 1910 German edition (translation by Eugen Stollreither, public domain from
  1 Jan 2027, PRD Q-10).
- Terrain and maps: Landesamt für Vermessung, Geoinformation und Landentwicklung Saarland
  (LVGL-SL), dl-de/by-2-0. Paths and water: OpenStreetMap. The 1789 palace is a hypothesis.
- Fiction is labelled FIKTION in the sources and in the Codex: the surveyor Quirin Laub, the
  guide, the spectral creatures and the time travel are invented.

## 5. Credits and licences

- Full list in the game under „Lizenzen & Quellen“ and in the [README](../../README.md#credits).
- Every 3D model, texture and library: [`public/assets/LICENSES.json`](../../public/assets/LICENSES.json)
  (CC0 from Poly Haven and poly.pizza, Kenney, Quaternius and others; three.js MIT).
- Voices: synthetic voices generated locally with MOSS-TTS-v1.5 (Apache-2.0 model), output CC0;
  one entry per voice in `LICENSES.json` under `voices`. The one exception is the player's voice,
  used with the speaker's public permission and only inside Karlsberg Quest (credited there, not
  CC0).
- Fonts: IM Fell English and Caveat (OFL 1.1).
- Trademarks belong to their owners. The game is an independent fan project and not affiliated
  with or endorsed by the city of Homburg, the WaldPark Schloss Karlsberg, or any company.
- Press use of screenshots and the trailer: `<owner to fill>`.

## 6. Screenshots to take

Use a fresh profile, fullscreen at 1920 x 1080, quality Hoch, on the release build. Append the
flags to the game URL (`?nosave&fresh` keeps your saves untouched). Positions are game
coordinates (x / z in metres) from [`docs/design/tour/sources.md`](../design/tour/sources.md); a
flag combination can change, so open the page and check before relying on it. No HUD shots
unless a caption says so.

| # | Shot | How to reproduce |
| --- | --- | --- |
| 1 | Title screen | `?nosave`, wait for the title view |
| 2 | The guide and the group at the car park | `?nosave&fresh&notitle&x=524&z=-770` |
| 3 | The Karlsbergquelle today, spring and trough | `?nosave&fresh&notitle&era=today&x=1060&z=-834` |
| 4 | The same spot in 1789 with the palace on the hill | `?nosave&fresh&kapitel=2` (starts at the spring in 1789) |
| 5 | Court of 1789 in daylight | `?nosave&fresh&kapitel=2`, walk down to the Ehrenhof |
| 6 | First fight with the Nebellinge and the lantern's Bannlicht | `?nosave&fresh&kapitel=2` and the tour's first fight, or the first wave of „Der Hof“ |
| 7 | February 1793 winter flight | `?nosave&fresh&kapitel=3` |
| 8 | The burning palace (July 1793) | `?nosave&fresh&kapitel=4` and walk to the entrance |
| 9 | The photo mode viewfinder with the deer | tour, beat `t10`, `?nosave&fresh&notitle&x=727&z=-751` |
| 10 | The party at dusk with the credits | `?nosave&party=museum` (or `burn`, `keep`) |
| 11 | Phone in landscape with touch controls | any of the above on a phone, no flags needed |

Add `?q=high` to force the top quality tier. `?cam=first|third` switches the camera. Flags are listed
in [CONTRIBUTING.md](../../CONTRIBUTING.md).

---

# Deutsch

## 1. Steckbrief

| | |
| --- | --- |
| Titel | Karlsberg Quest (Titelbild: „Schloss Karlsberg Tour“) |
| Genre | Action-Rollenspiel mit Führung als Auftakt, Geschichte und Rätselspannung |
| Plattform | Webbrowser (Desktop mit Tastatur und Maus; Handy und Tablet im Querformat mit Touch). WebGL 2 nötig. Getestet in Chrome |
| Preis | Kostenlos, keine Werbung, keine Käufe, kein Konto |
| Lizenz | Open Source. Code und eigene Inhalte MIT; fremde Grafiken CC0; Geodaten dl-de/by-2-0; OpenStreetMap ODbL; Schlossdaten CC BY-SA 2.0 DE (siehe Abschnitt 5) |
| Erscheinungstermin | 1. Januar 2027 (Version 1.0.0) |
| Sprache | Deutsch (Text und Sprache). Englisch folgt mit Version 1.1 |
| Alter | Das Spiel zeigt einen Inhaltshinweis und empfiehlt 16+; siehe [Einstufungsentwurf](../release/rating.md) (englisch) |
| Spielen | <https://schloss-karlsberg.github.io/karlsberg-quest/> |
| Quellcode | <https://github.com/schloss-karlsberg/karlsberg-quest> |
| Startseite, Trailer | <https://schloss-karlsberg.github.io/> |
| Technik | TypeScript, Vite, three.js (WebGL 2); Gelände aus offenen 1-m-LiDAR-Daten; Effekte und Ambiente per Web Audio erzeugt; Dialoge als synthetische Sprachclips |
| Größe | etwa 55 MB, nach Gebiet und Epoche nachgeladen |
| Kontakt | `<owner to fill>` |

## 2. Beschreibungen

**50 Wörter**

Karlsberg Quest ist ein kostenloses Action-Rollenspiel im Browser, gespielt auf dem echten
Karlsberg bei Homburg. Du bist Gast einer Führung, berührst an der Quelle das Wasser und stehst
im Jahr 1789, als dort ein herzögliches Schloss thronte. Erledige Aufträge, wehre Schatten ab und
finde heraus, was das Feuer von 1793 übrig ließ.

**150 Wörter**

Karlsberg Quest ist ein kostenloses Open-Source-Action-Rollenspiel für den Browser. Es ist auf
Deutsch und spielt im echten Gelände des Karlsbergs bei Homburg im Saarland. Die Landschaft
entsteht aus offenen LiDAR-Höhendaten und historischen Karten.

An einem Novembernachmittag nimmst du an einer Führung teil. An der Karlsbergquelle beginnt das
Land sich zu erinnern: Du reist zwischen fünf Epochen, von heute über den Sommer 1789 und die
Flucht im Februar 1793 bis zur Brandnacht am 28. Juli 1793 und dem Steinbruch von 1796. Die
Menschen, denen du begegnest, geben dir Aufgaben. Du wehrst mit Stab und Laterne erfundene
Spukgestalten ab, wirst von einer geisterhaften Meute gejagt und lernst echte Regionalgeschichte
kennen. Fakten stehen mit Quellen im Codex, Erfundenes ist als Fiktion gekennzeichnet. Jedes Ende
schließt mit einem Fest. Kostenlos, ohne Konto, ohne Käufe.

**400 Wörter**

Karlsberg Quest ist ein kostenloses Open-Source-Action-Rollenspiel, das im Browser läuft. Es ist
auf Deutsch und spielt im echten Gelände des Karlsbergs bei Homburg im Saarland, wo ein Herzog von Pfalz-Zweibrücken in den
1770er und 1780er Jahren ein riesiges Schloss bauen ließ und wo es am 28. Juli 1793 brannte. Heute ist der Berg Wald. Das Spiel baut ihn aus offenen LiDAR-Höhendaten mit 1 m
Auflösung, historischen Karten und einer hypothetischen Rekonstruktion des Schlosses neu auf.

Du spielst eine gewöhnliche Besucherin oder einen Besucher einer Führung an einem Novembernachmittag.
Der Führer geht mit der Gruppe vom Parkplatz über den Felsenpfad und den Karlsbergweiher zur
Karlsbergquelle. Im Trog liegt eine Messing-Bussole, aus der ein 1840 verschollener Geometer
spricht, und wenn du das Wasser berührst, ist es Sommer 1789. Du bleibst dort. Die Zeitreise ist
von da an eine Reise mit Ziel: fünf Epochen, vier Kapitel und drei Enden.

Die Menschen jeder Epoche bitten dich zu handeln. Du sammelst, erreichst, beruhigst, begleitest und
kämpfst. Der Kampf läuft in Echtzeit, ist kurz und lesbar: angekündigte Angriffe, eine
Ausweichrolle, das Bannlicht der Laterne, das Geister vertreibt, Trefferstopp und Rückstoß. Die
Gegner sind erfundene Spukgestalten, die sich in Nebel, Funken, Asche, Papier oder Staub auflösen.
Nichts blutet, und kein Gegner steht für eine echte Person. Jedes Kapitel endet mit einem großen
Gegner. Nachts jagt dich eine geisterhafte Meute durch den Wald, und am 28. Juli 1793 fliehst du
durch den Rauch aus dem brennenden Schloss. Der Galgenhumor zielt auf Macht, Eitelkeit und
Bürokratie, nie auf die Opfer. Jedes Ende schließt mit einem Fest auf dem Plateau.

Die Geschichte ist die Belohnung. Wer einen Auftrag abschließt, bekommt Erfahrung und Beute und
dazu die wahre Geschichte, erzählt von der Person, die den Auftrag gab, mit Quellen und als
Karte im Codex. Fakten haben eine Quelle und eine Einschätzung der Sicherheit, Erfundenes ist als
Fiktion gekennzeichnet. Die Führung und der Codex stützen sich unter anderem auf die Stadt
Homburg, die historischen Führer zum Schloss und die Lebenserinnerungen Mannlichs.

Das Spiel ist für alle gebaut: Tastatur und Maus oder Touch im Querformat, Untertitel für jede
Sprachzeile, frei belegbare Tasten, ein sanfter Modus mit langsameren und schwächeren Gegnern,
weniger Bewegung und weniger Lichtblitze, und Grafikstufen, die sich schwacher Hardware anpassen.
Alle Dialoge sind mit synthetischen, lokal erzeugten Stimmen vertont.

Karlsberg Quest ist ein unabhängiges Fanprojekt. Es ist kostenlos, ohne Werbung, ohne Konto und
ohne Käufe und speichert den Fortschritt im Browser. Code und Geschichte stehen unter der
MIT-Lizenz, jeder darf sie lesen, daraus lernen und sie verbessern.

## 3. Die wichtigsten Merkmale

- Der echte Karlsberg in fünf Epochen, aus 1-m-LiDAR-Gelände und historischen Karten.
- Eine Führung als Auftakt, die in ein Zeitreise-Action-Rollenspiel übergeht: Aufträge,
  Echtzeitkampf, Talente, Beute und Bosskämpfe.
- Vier Kapitel, drei Enden und am Ende jeweils ein Fest.
- Ein Codex mit belegter Geschichte, Fakt und Fiktion klar getrennt.
- Vollständig auf Deutsch vertont, Untertitel für jede Zeile.
- Sanfter Modus, weniger Bewegung, weniger Lichtblitze, frei belegbare Tasten, Touch für Handys.
- Kostenlos, Open Source, kein Konto, keine Käufe; der Fortschritt bleibt im Browser.

## 4. Geschichtlicher Hintergrund und Quellen

Alles Folgende stammt aus den Dokumenten im Repository, die ihre Quellen nennen. Vor dem Zitieren
dort nachprüfen.

- Das Schloss Karlsberg über Homburg entstand unter dem Herzog von Pfalz-Zweibrücken (Quellen: [PRD §2](../PRD.md)) und
  brannte in der Nacht zum 28. Juli 1793. Ort, Baumagazin (heute Karlsberger Hof) und
  Schlossgeschichte sind zeilenweise belegt in
  [`docs/design/tour/sources.md`](../design/tour/sources.md) (Schlossseite der Stadt Homburg,
  „Historischer Führer“).
- Die Flucht des Hofes im Februar 1793 (das Datum ist umstritten: 9. oder 3. Februar) und die
  Warnung des Bauern Nikel Pfeiffer: [PRD §4.4, §5.1](../PRD.md),
  [Inhaltsbibel](../../content/bible/00-overview.md).
- Die Lebenserinnerungen des Malers Johann Christian von Mannlich sind die wichtigste
  Augenzeugenquelle; die Zitate stammen aus der deutschen Ausgabe von 1910 (Übersetzung Eugen
  Stollreither, gemeinfrei ab 1. Januar 2027, PRD Q-10).
- Gelände und Karten: Landesamt für Vermessung, Geoinformation und Landentwicklung Saarland
  (LVGL-SL), dl-de/by-2-0. Wege und Gewässer: OpenStreetMap. Das Schloss von 1789 ist eine Hypothese.
- Fiktion ist in den Quellen und im Codex mit FIKTION gekennzeichnet: Geometer Quirin Laub, der
  Führer, die Spukgestalten und die Zeitreise sind erfunden.

## 5. Mitwirkende und Lizenzen

- Vollständige Liste im Spiel unter „Lizenzen & Quellen“ und in der [README](../../README.md#credits).
- Jedes 3D-Modell, jede Textur und jede Bibliothek:
  [`public/assets/LICENSES.json`](../../public/assets/LICENSES.json) (CC0 von Poly Haven und
  poly.pizza, Kenney, Quaternius und anderen; three.js MIT).
- Stimmen: synthetische Stimmen, lokal mit MOSS-TTS-v1.5 erzeugt (Modell Apache-2.0), Ausgabe CC0;
  ein Eintrag je Stimme in `LICENSES.json` unter `voices`. Die Ausnahme ist die Stimme der
  Spielfigur: Sie wird mit öffentlicher Erlaubnis des Sprechers nur in Karlsberg Quest verwendet
  (dort genannt, nicht CC0).
- Schriften: IM Fell English und Caveat (OFL 1.1).
- Markennamen gehören ihren Inhabern. Das Spiel ist ein unabhängiges Fanprojekt und steht in keiner
  Verbindung zur Stadt Homburg, zum WaldPark Schloss Karlsberg oder zu einem Unternehmen.
- Nutzung von Screenshots und Trailer für die Presse: `<owner to fill>`.

## 6. Screenshots

Die Liste mit den URL-Flags steht oben in Abschnitt 6 des englischen Teils (gleiche Flags, gleiche
Reihenfolge). Auflösung 1920 x 1080, Vollbild, Grafikstufe Hoch, frisches Browserprofil, Release-Build.
