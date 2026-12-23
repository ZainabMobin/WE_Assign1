# GearRig: Event Equipment Checkout for University

[![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?logo=mongodb&logoColor=white)](#)
[![Express.js](https://img.shields.io/badge/Express.js-%23404d59.svg?logo=express&logoColor=%2361DAFB)](#)
[![React](https://img.shields.io/badge/React-%2320232a.svg?logo=react&logoColor=%2361DAFB)](#)
[![Node.test](https://img.shields.io/badge/Node.test-6DA55F?logo=node.js&logoColor=white)](#)

GearRig is the web system of a university event equipment depot. Students request spotlights, speakers and microphones for an event. Depot staff approve the request, pack it, hand it over and check it back in. At any moment the depot can see where every unit is: available, reserved, on loan, damaged or missing.

CS344 Web Engineering group project, 2026, NUST SEECS. It extends the individual Assignment 3 of Zainab Mobin (idea #30, Event Equipment Checkout).

![Staff dashboard](docs/img/project/dashboard.png)

## What the group project added

- **Event-linked requests:** students create events, and every request belongs to one.
- **Approval:** staff approve a request, or reject it with a reason.
- **Packing checklist:** each item's condition is recorded, and handover is blocked until everything is packed.
- **Returns:** partial or full, with a condition and notes. Damaged and missing units do not go back on the shelf.
- **Inventory reconciliation:** units owned are compared with where they are. Corrections need a note and are logged.
- **Equipment management:** staff add, edit and retire equipment.
- **Accounts:** registration, logout, and logins that survive a refresh or a server restart.
- **Student order page:** status, next step, condition record and history.
- **Security:** limits on password guessing, security headers and server-side role and ownership checks.

## Run it locally

You need Node.js 22 or newer and MongoDB running on your computer.

1. Install the packages:

   ```bash
   cd backend
   npm install
   cd ../react-frontend
   npm install
   ```

2. Copy `backend/.env.example` to `backend/.env` and edit it:
   - `MONGODB_URI`: for a MongoDB without a password, use `mongodb://127.0.0.1:27017/gearrig_db`
   - `SESSION_SECRET`: any long random text

3. Add the demo data, in `backend/`:

   ```bash
   node models/seed/seed.js
   ```

4. Start the backend, in `backend/`:

   ```bash
   npm run dev
   ```

5. Start the website in a second terminal, in `react-frontend/`:

   ```bash
   npm run dev
   ```

6. Open http://localhost:5173. Use `localhost`, not `127.0.0.1`, or the login cookie is not sent.

To run everything from one address, run `npm run build` in `react-frontend/`, restart the backend and open http://localhost:5000.

### Demo accounts

These are fictional and exist only in the seed data.

- Student: `aa.bese24seecs@nust.edu.pk`, password `Student1`
- Staff: `tariq.depot@nust.edu.pk`, password `Staff1`, at `/staff/login`

You can also register a new student with any `@nust.edu.pk` address.

## Run the tests

MongoDB must be running. The backend does not need to be running, and no seed data is needed.

```bash
cd backend
npm test
```

Each test file starts the app on a free port with its own temporary database, and removes that database afterwards. If MongoDB is not on port 27017, set `TEST_MONGODB_SERVER`, for example `mongodb://127.0.0.1:27117`.

- `login.test.js`, `checkout.test.js`: the Assignment 3 suites
- `account.test.js`: registration, sessions, rate limiting, headers
- `events.test.js`: events, ownership, event-linked checkout, student orders
- `fulfilment.test.js`: approval, rejection, cancellation, packing, handover, returns
- `inventory.test.js`: reconciliation and stock corrections
- `products.test.js`: equipment management

## Deploy

The website runs on Vercel, the API on Render (https://gearrig-api.onrender.com) and the data on MongoDB Atlas.

1. **Atlas:** create a cluster, a database user and a network access rule. Copy the connection string and add a database name to it.
2. **Demo data:** put that string in `backend/.env` as `MONGODB_URI` and run the seed script once from your own computer.
3. **Render:** create a Web Service with root directory `backend`, build command `npm ci` and start command `npm start`. Set `NODE_ENV=production`, `MONGODB_URI` and `SESSION_SECRET` (at least 32 random characters).
4. **Vercel:** import the repository with root directory `react-frontend` and set `VITE_API_URL=/api`.

`react-frontend/vercel.json` forwards `/api` to Render. The browser then sees one website, so the login cookie works. If the Render address changes, change it there too.

`render.yaml` is an alternative that runs the API and the website together as one Render service.

## Project structure

- `backend/app.js`: the Express app. `backend/server.js` connects to the database and starts it.
- `backend/routes/`: HTTP only. It reads the request and sends the response.
- `backend/services/`: business rules
- `backend/models/`: Mongoose schemas and the seed script
- `backend/middleware/`: login and role checks, rate limits, error handler
- `react-frontend/src/pages/`: one component per page
- `react-frontend/src/components/`: shared parts of pages
- `react-frontend/src/services/`: all API calls
- `test/`: API tests
- `docs/`: design documents and the report

## Documents

- [Project report](docs/report.md)
- [Design note and business rules](docs/design-note.md)
- [WDLC stages](docs/wdlc.md), [wireframes](docs/wireframe.md) and [responsive design](docs/responsive-design.md), from the individual assignments
- [User flow of Assignment 3](docs/userflow.md)

## History

- **Assignment 1:** static prototype, with data in `localStorage`
- **Assignment 2:** PHP and MySQL (branch `assignment2`)
- **Assignment 3:** React, Express and MongoDB, with login, checkout and a staff dashboard (branch `assignment3`)
- **Group project:** the features listed above

## AI assistance, assets and citations

- [Claude Code](https://claude.com/claude-code) was used in the group project to plan, write and test code, and to draft this README and the report.
- [Thaura.ai](https://thaura.ai/) and [Gemini](https://gemini.google.com/) were used in the assignments for debugging and for comparing schema designs.
- [Stack Overflow](https://stackoverflow.com/questions/74913209/how-to-bring-circles-to-a-vertical-line-in-css-for-vertical-timeline) was used for specific issues.
- [Google Fonts](https://fonts.google.com/) provides the typefaces.
- [Pinterest](https://www.pinterest.com/) is the source of the product images.
