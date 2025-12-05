FROM node:20.10.0-alpine

WORKDIR /app

# Copy dependency files first
COPY package*.json ./

RUN npm install

# Copy the rest of the app
COPY . .

# Run the app
CMD ["npm", "start"]