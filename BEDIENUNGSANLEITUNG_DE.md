# WML Particles 2.0.1 – Bedienungsanleitung

Interaktive Partikel- und Winterhintergründe für Joomla 5 und Joomla 6.

## 1. Voraussetzungen

- Joomla 5 oder Joomla 6
- PHP 8.1 oder höher
- Zugriff auf die Joomla-Administration

WML Particles verwendet lokal mitgelieferte CSS- und JavaScript-Dateien. Ein externes CDN ist nicht erforderlich.

## 2. Installation

1. Im Joomla-Backend **System → Installieren → Erweiterungen** öffnen.
2. `pkg_wmparticles_v2.0.1.zip` auswählen und hochladen.
3. Die Paketinstallation installiert das eigenständige Modul und das System-Plugin.
4. Das System-Plugin **System-WML-Particles** wird während der Paketinstallation automatisch aktiviert.

Nach der Installation stehen zwei Möglichkeiten zur Verfügung: das eigenständige WML Particles Modul und das System-Plugin zur Ergänzung vorhandener Bereiche.

## 3. Eigenständiges WML Particles Modul

1. **Inhalt → Website-Module** öffnen und ein neues Modul vom Typ **WML Particles** erstellen.
2. Titel, Status, Menüzuweisung und Modulposition wie bei einem normalen Joomla-Modul festlegen.
3. Die Partikel- und Hintergrundoptionen im Modul konfigurieren.
4. Modul speichern und die Ausgabe im Frontend prüfen.

### Einstellungen des Moduls

- **Darstellungsart:** Standard (Partikel mit Verbindungslinien) oder Winter (fallende Schneeflocken).
- **Partikelanzahl:** Anzahl der Partikel im normalen Darstellungsmodus.
- **Partikelfarbe:** Farbe der Partikel.
- **Linienfarbe, Linien-Deckkraft und Linienstärke:** Darstellung der Verbindungslinien im Standardmodus.
- **Maximale Partikelgröße:** Obergrenze der Partikelgröße.
- **Bewegungsgeschwindigkeit:** Geschwindigkeit der Partikelbewegung.
- **Verbindungsabstand:** maximaler Abstand, bei dem Partikel miteinander verbunden werden.
- **Mindesthöhe:** Mindesthöhe des Modulbereichs in Pixeln.
- **Hintergrundtyp:** Farbe, Bild aus dem Joomla-Images-Ordner oder transparent.
- **Hintergrundfarbe:** dunkle, weiße oder eigene Farbe, wenn als Hintergrundtyp Farbe gewählt ist.
- **Hintergrundbild:** Bildauswahl aus dem Images-Ordner. Bildgröße und Bildposition können zusätzlich festgelegt werden.
- **Mausinteraktion:** Partikel ziehen, Verbindung zum Mauszeiger (Grab), beide Interaktionen oder keine Interaktion.
- **Beim Klicken Partikel hinzufügen:** aktiviert oder deaktiviert das Hinzufügen von Partikeln per Mausklick.
- **Ebene:** legt fest, ob die Animation innerhalb des Moduls über dem Hintergrund oder hinter dem Modulinhalt liegt.
- **Partikelanzahl auf Mobilgeräten:** separate Partikelanzahl für kleinere Geräte.
- **Animation bei „Bewegung reduzieren“ deaktivieren:** berücksichtigt die entsprechende Systemeinstellung des Besuchers.
- **Zusätzliche CSS-Klasse:** optionale eigene CSS-Klasse für das Modul.

Für das eigenständige Modul ist die Klasse `wml-particles` nicht erforderlich.

## 4. System-Plugin für vorhandene Module und Astroid-Bereiche

Das System-Plugin kann Partikel- oder Winteranimationen zu bereits vorhandenen Frontend-Bereichen hinzufügen. Dazu wird dem gewünschten Container die CSS-Klasse `wml-particles` zugewiesen.

### Normale Joomla-Module

1. Das gewünschte Modul im Backend öffnen.
2. Den Bereich **Erweitert** aufrufen.
3. Im Feld **Modulklasse** `wml-particles` eintragen.
4. Modul speichern.

### Astroid Sections und Modulpositionen

1. Die betreffende Section oder Modulposition in den Astroid-Template-Optionen bearbeiten.
2. Das Feld **Benutzerdefinierte Klasse** öffnen.
3. `wml-particles` eintragen. Weitere CSS-Klassen können, durch Leerzeichen getrennt, daneben stehen.
4. Einstellungen speichern und die Seite im Frontend prüfen.

Das Plugin unterstützt Frontend-Container mit dieser Klasse, darunter normale Joomla-Modulcontainer sowie Astroid Sections und Modulpositionen.

### Darstellung und Bedienbarkeit

Die Animation wird als transparente Ebene über vorhandenen Bildern und Hintergrundflächen angezeigt. Texte, Bilder, Links, Buttons und andere Inhalte bleiben sichtbar. Die Animation soll keine Links oder Bedienelemente blockieren.

## 5. Einstellungen des System-Plugins

Im Backend **System → Verwalten → Plugins** öffnen und **System-WML-Particles** bearbeiten.

Dort können unter anderem folgende Werte eingestellt werden:

- **Darstellungsart:** Standard oder Winter.
- **Partikelanzahl:** Anzahl der Partikel.
- **Partikelfarbe:** Farbe der Partikel.
- **Linienfarbe, Linien-Deckkraft und Linienstärke:** Verbindungslinien im Standardmodus.
- **Maximale Partikelgröße und Bewegungsgeschwindigkeit.**
- **Verbindungsabstand:** Abstand für Verbindungslinien.
- **Hintergrundtyp:** transparent oder Farbe; bei Farbe kann eine dunkle, weiße oder eigene Farbe gewählt werden.
- **Mausinteraktion:** Partikel ziehen, Grab-Linien, beide oder keine Interaktion.
- **Beim Klicken Partikel hinzufügen.**
- **Partikelanzahl auf Mobilgeräten.**
- **Animation bei „Bewegung reduzieren“ deaktivieren.**

Die Plugin-Einstellungen gelten für die vom Plugin erkannten Container mit der Klasse `wml-particles`. Das eigenständige Modul wird unabhängig davon in seinen eigenen Moduleinstellungen konfiguriert.

## 6. Hinweise zur Verwendung

- Die Klasse `wml-particles` beim Plugin nur dem Bereich zuweisen, der die Animation erhalten soll.
- Bei mehreren CSS-Klassen die Klassen mit Leerzeichen trennen.
- Nach Änderungen gegebenenfalls Joomla-, Template- oder Seiten-Caches leeren.
- Bei sehr vielen Partikeln kann die Darstellung auf älteren Mobilgeräten mehr Rechenleistung benötigen. Die separate Mobilgeräte-Partikelanzahl hilft, die Belastung zu reduzieren.
- Wenn ein Bereich nicht wie erwartet dargestellt wird, zunächst prüfen, ob das System-Plugin aktiviert ist und die Klasse korrekt am gewünschten Container ausgegeben wird.

## 7. Deinstallation

Das Paket **WML Particles** über **System → Verwalten → Erweiterungen** deinstallieren. Das Paket-Installationsskript entfernt die zu WML Particles gehörenden Media-Verzeichnisse. Andere Joomla-Dateien und Verzeichnisse werden nicht verändert.

## 8. Support und Projekt

Projekt: [WM-Loose / WML-Particles](https://github.com/WM-Loose/WML-Particles)
