<?php
/* Plugin Name: Settings for running inside a page. */

// The page around the site asks in the language chosen there.
add_filter('pre_determine_locale', function ($locale) {
    $asked = substr($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '', 0, 2);
    return ['en' => 'en_US', 'ja' => 'ja', 'zh' => 'zh_CN'][$asked] ?? $locale;
});
add_filter('locale', fn($locale) => apply_filters('pre_determine_locale', null) ?? $locale);

// Dates in the form of that language.
add_filter('option_date_format', fn() => __('F j, Y'));

// Over https the editor would cut itself off from the frames around and inside it, to handle
// images in the browser; the server does that instead.
add_filter('wp_client_side_media_processing_enabled', '__return_false');
