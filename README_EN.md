# WML Particles 2.0.1

Interactive particle backgrounds for Joomla 5 and Joomla 6.

## Components

- **WML Particles module:** standalone Joomla module with individual settings for display mode, particles, background, mouse interaction and mobile devices.
- **System-WML-Particles plugin:** adds particle or winter backgrounds to regular Joomla modules as well as Astroid sections and module positions.

## Astroid and module classes

For Astroid sections and module positions, enter the following class in Astroid's **Custom Class** field:

`wml-particles`

For regular Joomla modules, enter the same class under **Advanced → Module Class**.

## Animation layer

The particle animation is displayed as a transparent layer over existing images and background surfaces. Content inside the area—including text, images, links and buttons—remains visible. The animation does not block links or controls.

## Plugin settings

Under **System → Manage → Plugins → System-WML-Particles**, you can configure standard and winter modes, particle count, colors, size, speed, link distance and mouse interaction, among other options.

## Installation

Install `pkg_wmparticles_v2.0.1.zip` through **System → Install → Extensions**. The package contains both the standalone module and the system plugin. The plugin is enabled automatically during package installation.

## Requirements

- Joomla 5 or Joomla 6
- PHP 8.1 or later

## Uninstallation

Uninstall the **WML Particles** package through Joomla's Extensions Manager. The package installer script also removes the two media directories owned by WML Particles. No unrelated Joomla files or directories are touched.

## Documentation

- [User guide](USER_GUIDE_EN.md)
- [Description](DESCRIPTION_EN.md)
- [Changelog](CHANGELOG_EN.md)
