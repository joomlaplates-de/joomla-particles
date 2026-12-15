# Changelog – WML Particles

## 2.0.1 – Sicherheitsupdate

- **Sicherheit:** Das System-Plugin schreibt das HTML der Seite nicht mehr per regulärem Ausdruck um. Dadurch ist eine Cross-Site-Scripting-Lücke (XSS) geschlossen, bei der Text wie `class='wml-particles'` innerhalb eines anderen Attributs dieses Attribut aufbrechen konnte. Das Plugin fügt nur noch eigene, feste CSS-/JS-Verweise und einen JSON-Konfigurationsblock ein; das JavaScript findet die Container mit der Klasse `wml-particles` selbst über das DOM.
- Höchstens 30 Container pro Seite werden vom System-Plugin animiert.
- Installationsskript nutzt `Joomla\Filesystem\Folder` statt der in Joomla 5 veralteten Klasse `Joomla\CMS\Filesystem\Folder` (Deinstallation unter Joomla 6).
- Installations-ZIPs aus dem aktuellen Quellcode neu gebaut; das vollständige Paket liegt als `pkg_wmparticles_v2.0.1.zip` bei.

## 2.0.0 – Final

- Eigenständiges WML Particles Modul und System-Plugin in einem Installationspaket.
- Unterstützung von Joomla 5 und Joomla 6; PHP 8.1 oder höher.
- System-Plugin unterstützt normale Joomla-Module sowie Astroid Sections und Modulpositionen über die CSS-Klasse `wml-particles`.
- Partikel- und Winterdarstellung mit zentralen Plugin-Einstellungen.
- Partikelanimation liegt sichtbar über vorhandenen Bildern und Hintergrundflächen.
- Inhalte, Links und Bedienelemente bleiben sichtbar und bedienbar.
- Partikel-Engine und Medien werden lokal ausgeliefert; kein externes CDN erforderlich.
- Paket-Installationsskript aktiviert das System-Plugin bei der Installation.
- Bereinigte Deinstallation mit Entfernung der beiden WML-Particles-eigenen Media-Verzeichnisse.
- Deutsche und englische Dokumentation.
