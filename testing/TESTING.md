# Travlr Getaways – Testing Write-Up

**Course:** CS 465 Full Stack Development
**Student:** Natalie
**Environment:** macOS 14 (Apple Silicon), Node.js, MongoDB (local, port 27017), Express (port 3000), Angular admin SPA (port 4200), Postman, MongoDB Compass, Google Chrome

Every screenshot listed below is in this `testing` folder, organized by module.

## How to run the application for testing

1. Start MongoDB: `mongod --dbpath ~/data/db`
2. (Optional) Reset the trip data: `node ./app_api/models/seed`
3. Start Express from the `travlr` folder: `npm start` → http://localhost:3000
4. Start the Angular admin app from `travlr/app_admin`: `ng serve` → http://localhost:4200
5. Test account used for authentication tests: `testing123@gmail.com`

---

## Module 2 – Express Server and Handlebars Views

| # | Test | Steps | Expected Result | Actual Result | Evidence |
|---|------|-------|-----------------|---------------|----------|
| 2.1 | Express server starts | Run `npm start` in the `travlr` folder | Server listens on port 3000; page and asset requests return 200 | Pass – "Listening on port 3000"; all GET requests returned 200 | `module2/m2-01-server-running.png` |
| 2.2 | Home page is served by Express | Open http://localhost:3000 | Home page loads with CSS, images and navigation | Pass – home page displays correctly | `module2/m2-02-home.png` |
| 2.3 | Routed page loads | Open http://localhost:3000/rooms | Rooms page loads through the Express route, not as a static file | Pass – Rooms page displays with "Rooms" selected in the nav | `module2/m2-03-rooms.png` |
| 2.4 | Views are rendered by Handlebars | View page source of /rooms | Full HTML assembled from the Handlebars layout and partials | Pass – source shows the rendered header, navigation and content | `module2/m2-04-view-source.png` |

## Module 3 – Static HTML to Dynamic Templates

| # | Test | Steps | Expected Result | Actual Result | Evidence |
|---|------|-------|-----------------|---------------|----------|
| 3.1 | Trip data moved to JSON and template uses it | Open `data/trips.json` and `app_server/views/travel.hbs` side by side | Trip data lives in JSON; template loops over it with `{{#each trips}}` | Pass – JSON holds the trips; template uses `{{this.name}}` and `{{{this.description}}}` | `module3/m3-01-trips-json-and-hbs.png` |
| 3.2 | Travel page renders dynamically | Open http://localhost:3000/travel | One trip block is rendered per trip in the data | Pass – Gale Reef, Dawson's Reef, Claire's Reef and an added trip all render | `module3/m3-02-travel-dynamic.png` |

## Module 4 – MongoDB and Mongoose

| # | Test | Steps | Expected Result | Actual Result | Evidence |
|---|------|-------|-----------------|---------------|----------|
| 4.1 | Seed script loads the database | Run `node ./app_api/models/seed` | Mongoose connects, inserts the trips and disconnects without errors | Pass – "Mongoose connected to mongodb://127.0.0.1/travlr" then "Mongoose disconnected" | `module4/m4-01-seed-output.png` |
| 4.2 | Trips stored in MongoDB | Open Compass → travlr → trips | The trips collection contains the seeded trip documents | Pass – trip documents present in the collection | `module4/m4-02-compass-trips.png` |

## Module 5 – RESTful API

| # | Test | Steps | Expected Result | Actual Result | Evidence |
|---|------|-------|-----------------|---------------|----------|
| 5.1 | Get all trips | Postman GET http://localhost:3000/api/trips | 200 OK with a JSON array of trips | Pass – 200 OK, all trips returned | `module5/m5-01-get-all-trips-200.png` |
| 5.2 | Get one trip by code | Postman GET http://localhost:3000/api/trips/GALR210214 | 200 OK with the single matching trip | Pass – 200 OK, Gale Reef returned | `module5/m5-02-get-one-trip-200.png` |
| 5.3 | Invalid endpoint | Postman GET http://localhost:3000/api/tripz | 404 Not Found | Pass – 404 Not Found | `module5/m5-03-get-bad-url-404.png` |
| 5.4 | Website consumes the API | Open http://localhost:3000/travel | Travel page is built from data fetched from `/api/trips` | Pass – page renders trips from the API | `module5/m5-04-travel-page-from-api.png` |

## Module 6 – Angular Admin SPA and Full CRUD

| # | Test | Steps | Expected Result | Actual Result | Evidence |
|---|------|-------|-----------------|---------------|----------|
| 6.1 | Add a trip in the SPA | Click Add Trip, fill in the form, save | New trip card appears in the trip listing | Pass – new trip card shown | `module6/m6-01-spa-added-trip.png` |
| 6.2 | Edit screen loads existing trip | Click Edit Trip on a card | Edit form opens pre-filled with that trip's data | Pass – edit form populated | `module6/m6-02-spa-edit-screen.png` |
| 6.3 | Update a trip in the SPA | Change fields on the edit form, save | Listing shows the updated trip values | Pass – updated values shown on the card | `module6/m6-03-spa-updated-trip.png` |
| 6.4 | Create a trip through the API | Postman POST http://localhost:3000/api/trips with Bearer token and JSON body (code TEST01) | 201 Created with the new trip returned | Pass – 201 Created | `module6/m6-04-post-trip-201.png` |
| 6.5 | Delete a trip through the API | Postman DELETE http://localhost:3000/api/trips/TEST01 with Bearer token | 200 OK and the trip is removed | Pass – 200 OK, deleted trip returned | `module6/m6-05-delete-trip-200.png` |
| 6.6 | Update a trip that does not exist | Postman PUT to a trip code that is not in the database | 400 with "Trip not found"; server does not crash | Pass – 400 with error message | `module6/m6-06-put-missing-trip-400.png` |

## Module 7 – Security and Authentication (JWT)

| # | Test | Steps | Expected Result | Actual Result | Evidence |
|---|------|-------|-----------------|---------------|----------|
| 7.1 | Register a user | Postman POST http://localhost:3000/api/register with name, email, password | 200 OK with a JWT token | Pass – token returned | `module7/m7-01-register-200.png` |
| 7.2 | Log in | Postman POST http://localhost:3000/api/login with email and password | 200 OK with a JWT token | Pass – token returned | `module7/m7-02-login-200.png` |
| 7.3 | Protected route without a token | Postman PUT /api/trips/:tripCode with no Authorization header | 401 Unauthorized | Pass – 401 | `module7/m7-03-put-no-token-401.png` |
| 7.4 | Protected route with a valid token | Same PUT with `Authorization: Bearer <token>` | Request succeeds and the trip is updated | Pass – trip updated | `module7/m7-04-put-with-token-201.png` |
| 7.5 | Protected route with an invalid token | Same PUT with an altered token | 401 Unauthorized | Pass – 401 | `module7/m7-05-put-bad-token-401.png` |
| 7.6 | Passwords are not stored in plain text | Compass → travlr → users | User document stores `salt` and `hash`, no plain password | Pass – only salt and hash stored | `module7/m7-06-compass-users.png` |
| 7.7 | Admin app when logged out | Open http://localhost:4200 while logged out | Trips visible; Log In link shown; no Add Trip or Edit Trip buttons | Pass – read-only listing with Log In link | `module7/m7-07-admin-logged-out.png` |
| 7.8 | Login form | Click Log In and enter credentials | Login form accepts name, email and password | Pass – form displayed and filled in | `module7/m7-08-login-form.png` |
| 7.9 | Admin app when logged in | Submit the login form | Returned to the listing; Add Trip and Edit Trip buttons now shown | Pass – Add Trip and Edit Trip visible | `module7/m7-09-admin-logged-in.png` |

---

## Summary

All 27 tests passed. The Express site, Handlebars views, MongoDB data layer, REST API (GET, POST, PUT, DELETE, plus error cases), Angular admin SPA, and JWT-protected routes all behaved as expected.
