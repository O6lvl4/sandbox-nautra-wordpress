<?php
define('WP_INSTALLING', true);
$_SERVER['HTTP_HOST'] = 'localhost';
require '/srv/sandbox-nautra-wordpress/app/wp-load.php';
require_once ABSPATH . 'wp-admin/includes/upgrade.php';
wp_install('WordPress on Nautra', 'demo', 'demo@example.com', false, '', 'demo');
