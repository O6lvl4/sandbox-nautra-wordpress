# WordPress from its official image, on the stock PHP image, with SQLite in place of MySQL.
FROM docker.io/library/wordpress:php8.4-fpm-alpine AS wordpress
ADD https://downloads.wordpress.org/plugin/sqlite-database-integration.zip /tmp/sqlite.zip
COPY image/wp-config.php image/install.php image/nautra.php /tmp/
# The folder is the path of the application in the page around it: PHP serves files as they lie.
RUN mkdir -p /srv/sandbox-nautra-wordpress && cp -a /usr/src/wordpress /srv/sandbox-nautra-wordpress/app \
  && cd /srv/sandbox-nautra-wordpress/app && rm -f wp-config-docker.php && cp /tmp/wp-config.php . \
  && unzip -q /tmp/sqlite.zip -d wp-content/plugins \
  && sed -e "s#{SQLITE_IMPLEMENTATION_FOLDER_PATH}#$PWD/wp-content/plugins/sqlite-database-integration#g" -e "s#{SQLITE_PLUGIN}#sqlite-database-integration/load.php#g" wp-content/plugins/sqlite-database-integration/db.copy > wp-content/db.php \
  && php /tmp/install.php && mkdir -p wp-content/mu-plugins && cp /tmp/nautra.php wp-content/mu-plugins/ && test -s wp-content/database/db-path.php

FROM docker.io/library/php:8.4-cli-alpine
COPY --from=wordpress /srv /srv
WORKDIR /srv
EXPOSE 8000
CMD ["php", "-S", "0.0.0.0:8000", "-t", "/srv"]
