# WML Particles 2.0.1 – User Guide

Interactive particle and winter backgrounds for Joomla 5 and Joomla 6.

## 1. Requirements

- Joomla 5 or Joomla 6
- PHP 8.1 or later
- Access to the Joomla administrator area

WML Particles ships its CSS and JavaScript files locally. No external CDN is required.

## 2. Installation

1. In the Joomla administrator area, open **System → Install → Extensions**.
2. Select and upload `pkg_wmparticles_v2.0.1.zip`.
3. The package installs the standalone module and the system plugin.
4. The **System-WML-Particles** plugin is enabled automatically during package installation.

After installation, you can use the standalone WML Particles module or add particle backgrounds to existing areas with the system plugin.

## 3. Standalone WML Particles module

1. Open **Content → Site Modules** and create a new module of type **WML Particles**.
2. Set its title, status, menu assignment and module position as you would for any Joomla module.
3. Configure the particle and background options in the module.
4. Save the module and check its output on the frontend.

### Module settings

- **Display mode:** Standard (particles with connecting lines) or Winter (falling snowflakes).
- **Particle count:** number of particles in the selected display mode.
- **Particle color:** particle color.
- **Line color, line opacity and line width:** connecting-line appearance in Standard mode.
- **Maximum particle size:** upper limit for particle size.
- **Movement speed:** particle movement speed.
- **Link distance:** maximum distance at which particles are connected.
- **Minimum height:** minimum height of the module area in pixels.
- **Background type:** color, image from the Joomla Images folder, or transparent.
- **Background color:** dark, white or custom, when Color is selected.
- **Background image:** select an image from the Images folder. Image size and position can also be configured.
- **Mouse interaction:** drag particles, connect lines to the pointer (Grab), both interactions, or none.
- **Add particles on click:** enables or disables adding particles with a mouse click.
- **Layer:** places the animation inside the module above its background or behind the module content.
- **Particle count on mobile devices:** separate particle count for smaller devices.
- **Disable animation when “Reduce Motion” is enabled:** respects the visitor's system preference.
- **Additional CSS class:** optional custom CSS class for the module.

The standalone module does not require the `wml-particles` class.

## 4. System plugin for existing modules and Astroid areas

The system plugin adds particle or winter animation to existing frontend areas. Assign the CSS class `wml-particles` to the container you want to enhance.

### Regular Joomla modules

1. Open the required module in the administrator area.
2. Open the **Advanced** section.
3. Enter `wml-particles` in the **Module Class** field.
4. Save the module.

### Astroid sections and module positions

1. Edit the relevant section or module position in the Astroid template options.
2. Find the **Custom Class** field.
3. Enter `wml-particles`. Other CSS classes may be entered alongside it, separated by spaces.
4. Save the settings and check the page on the frontend.

The plugin supports frontend containers carrying this class, including regular Joomla module containers as well as Astroid sections and module positions.

### Layer and content interaction

The animation is displayed as a transparent layer over existing images and background surfaces. Text, images, links, buttons and other content remain visible. The animation is designed not to block links or controls.

## 5. System plugin settings

In the administrator area, open **System → Manage → Plugins** and edit **System-WML-Particles**.

The plugin provides settings including:

- **Display mode:** Standard or Winter.
- **Particle count and particle color.**
- **Line color, line opacity and line width:** connecting lines in Standard mode.
- **Maximum particle size and movement speed.**
- **Link distance:** distance used for connecting lines.
- **Background type:** transparent or color; for Color, choose dark, white or a custom color.
- **Mouse interaction:** drag particles, Grab lines, both, or no interaction.
- **Add particles on click.**
- **Particle count on mobile devices.**
- **Disable animation when “Reduce Motion” is enabled.**

These plugin settings apply to the containers detected by the plugin through the `wml-particles` class. The standalone module is configured independently in its own module settings.

## 6. Usage notes

- Assign `wml-particles` only to the area that should receive the animation.
- Separate multiple CSS classes with spaces.
- After making changes, clear Joomla, template or page caches if necessary.
- A high particle count may require more processing power on older mobile devices. Use the separate mobile particle count to reduce the load.
- If an area does not display as expected, first check that the system plugin is enabled and that the class is present on the intended frontend container.

## 7. Uninstallation

Uninstall the **WML Particles** package through **System → Manage → Extensions**. The package installer script removes the media directories owned by WML Particles. No unrelated Joomla files or directories are modified.

## 8. Support and project

Project: [WM-Loose / WML-Particles](https://github.com/WM-Loose/WML-Particles)
