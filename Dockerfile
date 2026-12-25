# Stage 1: PHP dependencies and application
FROM php:8.4-fpm AS php-build

WORKDIR /var/www/html

COPY . .

# Stage 2: Nginx + PHP-FPM in one image
FROM nginx:alpine

RUN apk add --no-cache php84 php84-fpm php84-mysqli

COPY --from=php-build /var/www/html /var/www/html

COPY nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["sh", "-c", "php-fpm84 -D && nginx -g 'daemon off;'"]

