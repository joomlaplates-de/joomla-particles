# WML Particles 2.0.1

Interaktive Partikel-Hintergründe für Joomla 5 und Joomla 6.

## Bestandteile

- **WML Particles Modul:** eigenständiges Joomla-Modul mit individuellen Einstellungen für Darstellung, Partikel, Hintergrund, Mausinteraktion und Mobilgeräte.
- **System-WML-Particles Plugin:** ergänzt normale Joomla-Module sowie Astroid Sections und Modulpositionen um einen Partikel- oder Winterhintergrund.

## Astroid und Modulklassen

Für Astroid Sections und Modulpositionen in Astroid unter **Benutzerdefinierte Klasse** die folgende Klasse eintragen:

`wml-particles`

Bei normalen Joomla-Modulen wird dieselbe Klasse unter **Erweitert → Modulklasse** eingetragen.

## Darstellungsebene

Die Partikelanimation liegt transparent über vorhandenen Bildern und Hintergrundflächen. Die Inhalte des Bereichs – einschließlich Texten, Bildern, Links und Buttons – bleiben sichtbar. Die Animation blockiert keine Links oder Bedienelemente.

## Plugin-Einstellungen

Unter **System → Verwalten → Plugins → System-WML-Particles** stehen unter anderem Standard- und Winterdarstellung, Partikelanzahl, Farben, Größe, Geschwindigkeit, Verbindungsabstand und Mausinteraktion zur Verfügung.

## Installation

Die Datei `pkg_wmparticles_v2.0.1.zip` über **System → Installieren → Erweiterungen installieren** installieren. Das Paket enthält das eigenständige Modul und das System-Plugin. Das Plugin wird bei der Paketinstallation automatisch aktiviert.

## Voraussetzungen

- Joomla 5 oder Joomla 6
- PHP 8.1 oder höher

## Deinstallation

Das Paket **WML Particles** über den Joomla-Erweiterungsmanager deinstallieren. Das Paket-Installationsskript entfernt zusätzlich die beiden zu WML Particles gehörenden Media-Verzeichnisse. Andere Joomla-Dateien und Verzeichnisse werden nicht verändert.

## Dokumentation

- [Bedienungsanleitung](BEDIENUNGSANLEITUNG_DE.md)
- [Beschreibung](BESCHREIBUNG_DE.md)
- [Changelog](CHANGELOG_DE.md)
