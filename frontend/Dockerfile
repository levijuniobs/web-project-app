FROM node:14

WORKDIR /app

COPY public/ .

RUN npm install -g serve

CMD ["serve", "-s", "."]