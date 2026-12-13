# Use a tiny, ready-made web server (Nginx) as the base.
FROM nginx:1.27-alpine

# Copy only the website files into the folder Nginx serves.
COPY index.html style.css script.js /usr/share/nginx/html/

# The web server listens on port 80 inside the container.
EXPOSE 80

# Docker checks every 30 seconds that the site still answers.
HEALTHCHECK --interval=30s --timeout=3s CMD wget -q --spider http://localhost/ || exit 1
