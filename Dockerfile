FROM nginx:alpine
COPY index.html styles.css app.js services.json /usr/share/nginx/html/
EXPOSE 80
