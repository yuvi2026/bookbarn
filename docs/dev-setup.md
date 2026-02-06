Backend:node src/app.js (run first)
Frontend:npm install to install packages.
         npm run dev to run front end.
DB: mysql -u bookuser -p
    SHOW DATABASES;
Tests:Backend-> npm install --save-dev jest supertest
                npm test
      Frontend-> npm install --save-dev vitest @testing-library/react
                npm test
Notes: Ensure all packages installed before running.
       Verify .env files and credentials seperately if DB error.
