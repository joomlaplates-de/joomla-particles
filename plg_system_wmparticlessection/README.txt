# System-WML-Particles – Plugin 2.0.1

Das System-Plugin ergänzt markierte Frontend-Container um einen Partikel- oder Winterhintergrund. Es unterstützt:

- normale Joomla-Module: unter **Erweitert → Modulklasse** die Klasse `wml-particles` eintragen;
- Astroid Sections und Astroid-Modulpositionen: in Astroid unter **Benutzerdefinierte Klasse** die Klasse `wml-particles` eintragen.

Die Plugin-Einstellungen befinden sich unter **System → Verwalten → Plugins → System-WML-Particles**. Die Darstellungsart kann auf **Standard** (Partikel mit Verbindungslinien) oder **Winter** (fallende Schneeflocken) gestellt werden. Weitere Optionen steuern Anzahl, Größe, Farbe, Geschwindigkeit, Verbindungsabstand, Mausinteraktion und reduzierte Bewegung.

Die Animation wird als transparente Ebene über vorhandenen Bildern und Hintergrundflächen angezeigt. Texte, Bilder, Links, Buttons und andere Bedienelemente bleiben sichtbar bzw. bedienbar. Das Plugin verwendet eine eigene lokal eingebundene Partikel-Engine und ist unabhängig vom eigenständigen WML Particles Modul.
Version 2.0.1 ist ein Sicherheitsupdate: Das Plugin verändert das HTML der Seite nicht mehr, sondern das JavaScript findet die Container mit der Klasse `wml-particles` selbst.

Version 2.0.0 enthält die Unterstützung beliebiger Frontend-Container mit der Klasse `wml-particles`, einschließlich Astroid Sections und Modulpositionen, sowie die korrigierte Ebenen-Reihenfolge der Animation.
