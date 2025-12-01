// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

/**
 * Helper function to check if a Date object is invalid.
 * The standard way is to check if its internal time value is NaN.
 * @param {Date} date - The Date object to check.
 * @returns {boolean} True if the date is invalid.
 */
function isInvalidDate(date) {
    return isNaN(date.getTime());
}

// My first API endpoint... 
app.get("/api/:date", function (req, res) {
  const dateParam = req.params.date;
  let date;

  // Check if the parameter is a pure number (a Unix timestamp in milliseconds)
  if (!isNaN(dateParam) && /^\d+$/.test(dateParam)) {
    // If it's a timestamp string, parse it as an integer before passing to Date constructor
    date = new Date(parseInt(dateParam));
  } else {
    // Otherwise, treat it as a date string (e.g., "2015-12-25")
    date = new Date(dateParam);
  }

  // Check if the resulting date object is valid
  if (isInvalidDate(date)) {
    res.json({ error: "Invalid Date" });
    return;
  }

  // Return the Unix timestamp and UTC string
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// API endpoint for current time (empty parameter)
app.get("/api", (req, res) => {
  const now = new Date();
  res.json({
    unix: now.getTime(),
    utc: now.toUTCString()
  });
});


// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});