FROM node:18-alpine

WORKDIR /app

# Install Angular CLI
RUN npm install -g @angular/cli@17

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Expose port
EXPOSE 4200

# Start dev server
CMD ["ng", "serve", "--host", "0.0.0.0", "--poll", "2000"]