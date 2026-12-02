FROM node:20-alpine
WORKDIR /app
COPY . .
ENV PORT=80
ENV NODE_ENV=production
ENV DISABLE_TUNNEL=true
EXPOSE 80
CMD ["node", "server.js"]
