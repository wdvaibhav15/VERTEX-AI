FROM node

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY ./services/project/package*.json ./services/project/
RUN npm --prefix ./services/project install

COPY services/project ./services/project/
COPY shared ./shared/

WORKDIR /app/services/project
CMD [ "npm", "start" ]