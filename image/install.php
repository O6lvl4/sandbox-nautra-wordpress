<?php
define('WP_INSTALLING', true);
$_SERVER['HTTP_HOST'] = 'localhost';
require '/srv/sandbox-nautra-wordpress/app/wp-load.php';
require_once ABSPATH . 'wp-admin/includes/upgrade.php';
wp_install('WordPress on Nautra', 'demo', 'demo@example.com', false, '', 'demo');

require_once ABSPATH . 'wp-admin/includes/file.php';
require_once ABSPATH . 'wp-admin/includes/translation-install.php';
define('FS_METHOD', 'direct');
foreach (['ja', 'zh_CN'] as $language)
    if (wp_download_language_pack($language) !== $language) exit(1);

// The words of the theme are packs of their own, where it has been translated.
WP_Filesystem();
$theme = wp_get_theme();
foreach (translations_api('themes', ['slug' => $theme->get_stylesheet(), 'version' => $theme->get('Version')])['translations'] as $pack) {
    if (!in_array($pack['language'], ['ja', 'zh_CN'], true)) continue;
    $done = unzip_file(download_url($pack['package']), WP_LANG_DIR . '/themes');
    echo 'theme words: ', $pack['language'], ' ', $done === true ? 'added' : 'failed', "\n";
}
