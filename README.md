# Travlr Getaways – CS 465 Full Stack Development

Travlr Getaways is a full stack travel booking web application I built on the MEAN stack (MongoDB, Express, Angular, and Node.js) for CS 465 at SNHU. It has two sides: a public customer website built with Express and Handlebars, and an admin single-page application (SPA) built with Angular where logged-in staff can add and edit trips. Both sides share one MongoDB database through a RESTful API, and the admin side is protected with JWT login authentication.

## How to Run

1. Start MongoDB: `mongod --dbpath ~/data/db`
2. Install packages and seed the database from the `travlr` folder: `npm install` then `node ./app_api/models/seed`
3. Start the Express server: `npm start` (customer site at http://localhost:3000)
4. Start the admin SPA from `app_admin`: `npm install` then `ng serve` (admin site at http://localhost:4200)
5. Create a `.env` file in the `travlr` folder with a `JWT_SECRET` value before using login.

Testing screenshots for every module, plus a full test write-up, are in the `testing` folder.

---

## Architecture

**Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).**

I used three kinds of frontend development in this project. The customer site started as plain static HTML files with CSS, where every trip was typed directly into the page. I then moved it into Express with Handlebars templates, so the server builds each page with the latest trip data before sending it to the browser. That made the site dynamic, but every click still loads a whole new page from the server. JavaScript runs through all of it, on the server with Node and Express and in the browser. The admin side is an Angular SPA, which works the other way around. It loads once, and then Angular swaps components in and out and only updates the parts of the page that change. It talks to the backend through API calls instead of getting whole pages back. The Express site is simpler and works well for customers who just need to browse, while the SPA feels faster and more like an app, which fits admins who are adding and editing trips all day.

**Why did the backend use a NoSQL MongoDB database?**

MongoDB stores data as JSON-like documents, which lines up naturally with the JavaScript used everywhere else in the MEAN stack. A trip is one document with all of its details in one place, so there's no need to split it across tables or translate between formats. It's also flexible. If Travlr Getaways wants to add new fields to a trip later, the schema can grow without rebuilding the whole database. Mongoose sits on top of MongoDB and gives the data a schema and model, so I still had structure and validation while keeping that flexibility.

## Functionality

**How is JSON different from JavaScript and how does JSON tie together the frontend and backend development pieces?**

JavaScript is a programming language with variables, functions, and logic. JSON (JavaScript Object Notation) is just a text format for data. It borrows JavaScript's object syntax, but it can only hold data like strings, numbers, booleans, arrays, and objects. It can't run code. That simple, language-neutral format is what connects every layer of the app. The trip data started in a `trips.json` file, the seed script loaded that JSON into MongoDB, the API sends trips back as JSON, and both the Express site and the Angular SPA read that same JSON to display trips. When an admin adds or edits a trip, the SPA sends JSON to the API, which saves it to the database. Because every piece speaks JSON, the frontend and backend can be built separately and still work together.

**Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.**

I refactored the code several times as the project grew. First, I replaced the hard-coded trips in the static HTML with a Handlebars template that loops over trip data with `{{#each trips}}`, so one block of code displays any number of trips. Next, I moved the data out of the `trips.json` file and into MongoDB, then changed the Express travel controller to fetch trips from the API instead of reading the file. That way the customer site and the admin site always show the same data. On the Angular side, I moved all API calls into a trip data service instead of putting them in each component. When I added security, I used an HTTP interceptor to attach the login token to every request automatically instead of adding it to each call by hand.

The trip card component is a good example of a reusable UI component. I wrote it once, and the trip listing uses it for every trip in the database. Reusable components save time, keep the look consistent across the app, and make changes easier, since fixing or updating the card in one place updates it everywhere. They're also easier to test because each one has a single job.

## Testing

**Methods for request and retrieval necessitate various types of API testing of endpoints, in addition to the difficulties of testing with added layers of security. Explain your understanding of methods, endpoints, and security in a full stack application.**

An endpoint is a URL the API exposes, like `/api/trips` or `/api/trips/:tripCode`. A method is the type of action being requested at that endpoint. GET retrieves data, POST creates something new, PUT updates something that already exists, and DELETE removes it. I tested each method and endpoint in Postman and checked both the data and the status code that came back. For example, I made sure GET `/api/trips` returned all trips with a 200, a bad URL returned a 404, and updating a trip that doesn't exist returned a 400 with an error message instead of crashing the server.

Security added another layer to testing. Once I added JWT authentication, the POST, PUT, and DELETE routes required a valid token. I had to register a user, log in to get a token, and attach it as a Bearer token in Postman before those requests would work. I tested each protected route three ways: with no token (401 Unauthorized), with a valid token (success), and with a tampered token (401 again). The hard part is that security failures can look a lot like other bugs. A missing token, an expired token, or a server that isn't running can all make a request fail, so I had to check each layer one at a time. I also confirmed in MongoDB Compass that passwords were stored only as a salt and hash, never as plain text. Finally, I tested the full flow in the Angular app, making sure the Add Trip and Edit Trip buttons only show up after logging in.

## Reflection

**How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field?**

This course gave me hands-on experience building a complete web application from start to finish, which is exactly the kind of work I want to show employers. Before this class, I understood frontend and backend as separate ideas. Now I've built both and connected them through a database and an API. I learned how to set up a Node and Express server, use MVC routing and Handlebars templates, design a MongoDB database with Mongoose, build and test a RESTful API, create an Angular SPA with components and services, and secure it with JWT authentication and hashed passwords. I also got a lot of practice with professional tools like Git and GitHub, Postman, MongoDB Compass, and VS Code. Just as important, I got better at debugging. I worked through errors like connection refused, ports already in use, and broken routes by tracking down which layer was failing. These are skills I can use right away, and having a working full stack project in my GitHub portfolio makes me a stronger candidate for software development roles.
