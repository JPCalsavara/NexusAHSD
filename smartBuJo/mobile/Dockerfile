FROM node:22-alpine
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
EXPOSE 19006
EXPOSE 8081

CMD ["npm", "run", "web", "--", "--host", "lan", "--port", "19006"]
