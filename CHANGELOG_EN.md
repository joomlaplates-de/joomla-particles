# Changelog – WML Particles

## 2.0.1 – Security update

- **Security:** The system plugin no longer rewrites page HTML with a regular expression. This closes a cross-site scripting (XSS) issue where text such as `class='wml-particles'` inside another attribute could break out of that attribute. The plugin now only adds its own fixed CSS/JS references and a JSON configuration block; the script finds containers with the `wml-particles` class through the DOM.
- The system plugin animates at most 30 containers per page.
- Installer script uses `Joomla\Filesystem\Folder` instead of `Joomla\CMS\Filesystem\Folder`, deprecated in Joomla 5 (uninstall on Joomla 6).
- Installer ZIPs rebuilt from the current source; the complete package is included as `pkg_wmparticles_v2.0.1.zip`.

## 2.0.0 – Final

- Bundled the standalone WML Particles module and system plugin in one installer package.
- Supports Joomla 5 and Joomla 6; PHP 8.1 or later.
- System plugin supports regular Joomla modules as well as Astroid sections and module positions through the `wml-particles` CSS class.
- Standard particle and winter display modes with central plugin settings.
- Particle animation is visible above existing images and background surfaces.
- Content, links and controls remain visible and usable.
- Particle engine and assets are served locally; no external CDN is required.
- Package installer script enables the system plugin during installation.
- Clean uninstallation removes the two WML Particles-owned media directories.
- German and English documentation.
