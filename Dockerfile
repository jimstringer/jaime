FROM node:26.13.1-trixie AS builder
# Set the working dir, will creaate if missing
WORKDIR /app

# copy first to take advantage of docker layer cache
# 
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY --from=builder /app/dist /usr/share/nginx/html/jaime
COPY certs/192.168.1.7.pem /etc/nginx/certs/certificate.crt
COPY certs/192.168.1.7-key.pem /etc/nginx/certs/private.key

RUN echo 'server { \
    listen 443 ssl; \
    server_name 192.168.1.7; \
    ssl_certificate /etc/nginx/certs/certificate.crt; \
	ssl_certificate_key /etc/nginx/certs/private.key; \
    root /usr/share/nginx/html; \
    index index.html; \
    location /jaime/ { \
        try_files $uri $uri/ /jaime/index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]