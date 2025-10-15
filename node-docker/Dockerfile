# Multi-State Dockerfile

# Dev State
FROM node:22-alpine AS dev

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Prod Stage
FROM node:22-alpine AS prod

WORKDIR /app

COPY --from=dev /app /app

# Expose PORT
EXPOSE 3000

# Environment Variables
ENV PORT=5000

# Application Run Command
CMD [ "npm", "start" ]