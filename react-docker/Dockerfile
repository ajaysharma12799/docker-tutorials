
# Use the official Node.js 22 image with Alpine Linux (lightweight)
FROM node:22-alpine

# Set the working directory inside the container to /app
WORKDIR /app

# Copy package.json and package-lock.json (if present) to the working directory
COPY package*.json ./

# Install dependencies listed in package.json
RUN npm install

# Copy all other project files to the working directory
COPY . .

# Expose port 5173 (used by Vite dev server)
EXPOSE 5173

# Start the app using npm run dev
CMD [ "npm", "run", "dev" ]