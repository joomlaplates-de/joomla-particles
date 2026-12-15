<?php
/**
 * Package installer script for WM Particles.
 * Checks minimum versions and enables the system plugin after the package
 * has installed its extensions.
 */
defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\Filesystem\Folder;
use Joomla\Database\DatabaseInterface;

class pkg_wmparticlesInstallerScript
{
    private string $minimumJoomla = '5.0.0';
    private string $minimumPhp = '8.1.0';

    public function preflight($type, $parent): bool
    {
        if ($type === 'uninstall') {
            return true;
        }

        $app = Factory::getApplication();

        if (version_compare(PHP_VERSION, $this->minimumPhp, '<')) {
            $app->enqueueMessage(sprintf('WML Particles benötigt mindestens PHP %s (vorhanden: %s).', $this->minimumPhp, PHP_VERSION), 'error');
            return false;
        }

        if (version_compare(JVERSION, $this->minimumJoomla, '<')) {
            $app->enqueueMessage(sprintf('WML Particles benötigt mindestens Joomla %s (vorhanden: %s).', $this->minimumJoomla, JVERSION), 'error');
            return false;
        }

        return true;
    }

    public function postflight($type, $parent): void
    {
        // Remove only the two media directories owned by WML Particles.
        // Joomla may leave these directories behind when uninstalling the
        // package because media folders are not always removed recursively.
        if ($type === 'uninstall') {
            $mediaDirectories = [
                JPATH_ROOT . '/media/plg_system_wmparticlessection',
                JPATH_ROOT . '/media/mod_wmparticles',
            ];

            foreach ($mediaDirectories as $directory) {
                // Never follow a symlink and never touch any parent/shared folder.
                if (is_dir($directory) && !is_link($directory)) {
                    try {
                        Folder::delete($directory);
                    } catch (\Throwable $e) {
                        // Leave the folder in place rather than aborting the uninstall.
                    }
                }
            }

            return;
        }

        if ($type !== 'install' && $type !== 'discover_install') {
            return;
        }

        $db = Factory::getContainer()->get(DatabaseInterface::class);

        $query = $db->getQuery(true)
            ->update($db->quoteName('#__extensions'))
            ->set($db->quoteName('enabled') . ' = 1')
            ->where($db->quoteName('type') . ' = ' . $db->quote('plugin'))
            ->where($db->quoteName('folder') . ' = ' . $db->quote('system'))
            ->where($db->quoteName('element') . ' = ' . $db->quote('wmparticlessection'));

        $db->setQuery($query)->execute();
    }
}
