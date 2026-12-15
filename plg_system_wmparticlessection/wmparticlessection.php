<?php
/** @package Joomla.Plugin */
\defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\Plugin\CMSPlugin;
use Joomla\CMS\Uri\Uri;

final class PlgSystemWmparticlessection extends CMSPlugin
{
    protected $autoloadLanguage = true;

    /**
     * Loads the particle engine on pages that use the public class wml-particles.
     *
     * Security note (2.0.1): the page markup is NOT rewritten any more. Earlier
     * versions parsed the rendered HTML with a regular expression and injected
     * attributes into matching tags. Because that regex did not respect quoted
     * attribute values, text such as class='wml-particles' inside another
     * attribute could break out of that attribute (mutation XSS). Now the plugin
     * only inserts its own fixed <link>/<script> tags and a JSON configuration
     * block before </head>; the browser script finds the containers via the DOM.
     */
    public function onAfterRender(): void
    {
        $app = Factory::getApplication();
        if (!$app || !$app->isClient('site')) { return; }

        // Only touch HTML documents; JSON, raw, feed or com_ajax responses stay untouched.
        $doc = $app->getDocument();
        if (!$doc || $doc->getType() !== 'html') { return; }

        $body = $app->getBody();
        if (!is_string($body) || stripos($body, 'wml-particles') === false) { return; }

        $p = $this->params;
        $int = static function ($key, $default, $min, $max) use ($p) { return max($min, min($max, (int) $p->get($key, $default))); };
        $float = static function ($key, $default, $min, $max) use ($p) { return max($min, min($max, (float) $p->get($key, $default))); };
        $hex = static function ($key, $default) use ($p) { $v = (string) $p->get($key, $default); return preg_match('/^#[0-9a-fA-F]{6}$/', $v) ? $v : $default; };

        $bgType = $p->get('background_type', 'transparent');
        $bg = 'transparent';
        if ($bgType === 'color') {
            $choice = $p->get('background', 'custom');
            $bg = $choice === 'dark' ? '#071923' : ($choice === 'white' ? '#ffffff' : $hex('background_color', '#071923'));
        }

        $interaction = (string) $p->get('interaction', 'none');
        $config = [
            'displayMode'   => $p->get('display_mode', 'standard') === 'winter' ? 'winter' : 'standard',
            'background'    => $bg,
            'count'         => $int('particle_count', 65, 10, 180),
            'mobileCount'   => $int('mobile_count', 30, 5, 100),
            'size'          => $int('particle_size', 4, 1, 10),
            'speed'         => $float('speed', 2, 0, 20),
            'distance'      => $int('link_distance', 140, 40, 300),
            'lineOpacity'   => $float('line_opacity', 0.35, 0, 1),
            'lineWidth'     => $float('line_width', 1, 0.25, 10),
            'particleColor' => $hex('particle_color', '#1aa4e0'),
            'lineColor'     => $hex('line_color', '#1aa4e0'),
            'interaction'   => in_array($interaction, ['drag', 'grab', 'both', 'none'], true) ? $interaction : 'none',
            'clickPush'     => (int) $p->get('click_push', 0) === 1,
            'reduceMotion'  => (int) $p->get('respect_motion', 1) === 1,
        ];

        // JSON_HEX_* encodes < > & ' " so the block can never close its <script> element.
        $json = json_encode($config, JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);
        if ($json === false) { return; }

        $base = rtrim(Uri::root(true), '/') . '/media/plg_system_wmparticlessection/';
        $ver = method_exists($doc, 'getMediaVersion') ? (string) $doc->getMediaVersion() : '';
        $q = $ver !== '' ? '?' . rawurlencode($ver) : '';
        $assets = '<script type="application/json" id="wm-particles-plugin-config">' . $json . '</script>'
            . '<link rel="stylesheet" href="' . htmlspecialchars($base . 'css/wm-particles-module.css' . $q, ENT_QUOTES, 'UTF-8') . '">'
            . '<script src="' . htmlspecialchars($base . 'js/wm-particles-module.js' . $q, ENT_QUOTES, 'UTF-8') . '" defer></script>';

        $pos = stripos($body, '</head>');
        if ($pos === false) {
            $pos = strripos($body, '</body>');
        }
        $body = $pos !== false ? substr_replace($body, $assets . "\n", $pos, 0) : $body . $assets;

        $app->setBody($body);
    }
}
