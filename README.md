# SettleUp

Split group bills in seconds, then clear every debt with the fewest payments.

## Run it

**Backend** (Spring Boot 4, Java 21) on http://localhost:8080

```bash
cd backend
./mvnw spring-boot:run        # Windows: mvnw.cmd spring-boot:run
```

Health check: http://localhost:8080/api/health. H2 console: http://localhost:8080/h2-console (JDBC URL `jdbc:h2:mem:settleup`, user `sa`, no password).

**Frontend** (React + Vite) on http://localhost:5173

```bash
cd frontend
npm install
npm run dev
```
