FROM node

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY ./services/auth/package*.json ./services/auth/
RUN npm --prefix ./services/auth install

COPY services/auth ./services/auth/
COPY shared ./shared/

WORKDIR /app/services/auth
CMD [ "npm", "start" ]