FROM node:24.22.1-bookworm-slim
ENV NODE_ENV=development
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY prisma ./prisma
RUN npx prisma generate
COPY src ./src
COPY tests ./tests
COPY eslint.config.js .prettierrc.json ./
RUN chown -R node:node /app
USER node
EXPOSE 3000
CMD ["sh", "-c", "npm run db:deploy-seed && npm start"]
