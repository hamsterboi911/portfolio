# Fahad's Portfolio

A personal portfolio website made for the Operating Systems Lab open-ended project.

- Live website (GitHub Pages): https://hamsterboi911.github.io/portfolio/
- Source code: https://github.com/hamsterboi911/portfolio

## What is inside

- index.html: the page and all its content
- style.css: colors, fonts and layout (works on phone and desktop)
- script.js: highlights the current section in the menu and shows the year
- Dockerfile: the recipe that packs the site into a Docker container with Nginx

## Run it locally with Docker

Build the image:

    docker build -t portfolio .

Start a container:

    docker run -d --name portfolio-site -p 8080:80 portfolio

Then open http://localhost:8080 in your browser.

Stop and remove it:

    docker stop portfolio-site
    docker rm portfolio-site

## Publish with GitHub Pages

In the repository go to Settings, then Pages. Choose "Deploy from a branch", pick the main branch and the root folder, then save.

## Notes

No passwords, tokens or private keys are stored in this repository.
