FROM node

WORKDIR /myproject

COPY package*.json ./

RUN npm install
 
COPY . .

ENV MONGO_URI=mongodb://akshith:1234@mongo:27017/customers?authSource=admin

ENTRYPOINT ["node"]

CMD ["index.js"]

EXPOSE 3000
