FROM node:16.13-alpine3.12 as build
COPY package*.json ./
RUN npm install
COPY . .
RUN rm -rf .next/ && npm run build


FROM node:16.13-alpine3.12
WORKDIR /app

COPY package*.json ./
RUN npm install 

COPY --from=build .next .

EXPOSE 3000
CMD ["npm", "start"]