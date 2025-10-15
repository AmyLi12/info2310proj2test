# Generate AI Usage Log

As required in the syllabus, log all generative AI usage in this file for this assignment.

# Milestone 1
I use Copilot for this milestone, as I was having trouble figuring out how to style my HTML the way I want to. This included styling a search bar, the aligning my "Upcoming Events" text, and centering the modal in the middle of the screen. Copilot was mostly successful in providing the help that I needed, as it provided enough pointers that I understood what to do.

# Milestone 2: Part 1
I used ChatGPT for part 1 of this milestone, and asked it the following prompt:

"hi chat, could you help me draft up a RESTful API for an events collection in MongoDB? It should be formatted like a table, with the following columns: the CRUD operations, the matching HTTP method, the structure of the URI, its query parameters, what type the request body should be, the status code, and what type the response body should be"

I received the following response:

"Absolutely! Here's a well-structured table outlining a RESTful API for managing an events collection in MongoDB:"

CRUD Operation | HTTP Method | URI Structure | Query Parameters | Request Body Type | Status Code | Response Body Type
Create Event   |    POST     | /api/events   |      None        | application/json  | 201 Created | application/json (created event object)
Read All Events|     GET     | /api/events   | ?date=YYYY-MM-DD, ?location=city, ?limit=n, ?page=n | None | 200 OK | application/json (array of events)
Read One Event |     GET     |/api/events/:id|      None        |         None      | 200 OK / 404 Not Found | application/json (single event or error message)
Update Event   |     PUT     |/api/events/:id|      None        | application/json  | 200 OK / 404 Not Found | application/json (updated event or error message)
Partial Update |    PATCH    |/api/events/:id|      None        | application/json  | 200 OK / 404 Not Found | application/json (updated fields)
Delete Event   |    DELETE   |/api/events/:id|      None        |         None      | 204 No Content / 404 Not Found | None


For adding in the RVSP and Cancel RVSP action endpoints, I asked ChatGPT the following:

"thanks! could you also add new action endpoints for "RVSP" and Cancel "RVSP" to the table?"

It gave me the following response:

"Of course! Here’s the updated table with RSVP and Cancel RSVP actions added, formatted with the same structure:"

CRUD/Action | HTTP Method | URI Structure | Query Parameters | Request Body Type | Status Code | Response Body Type
Create Event | POST | /api/events | None | application/json | 201 Created | application/json (created event)
Read All Events | GET | /api/events | ?date=YYYY-MM-DD, ?location=city, ?limit=n, ?page=n | None | 200 OK | application/json (array of events)
Read One Event | GET | /api/events/:id | None | None | 200 OK / 404 Not Found | application/json (event or error)
Update Event | PUT | /api/events/:id | None | application/json | 200 OK / 404 Not Found | application/json (updated event)
Partial Update | PATCH | /api/events/:id | None | application/json | 200 OK / 404 Not Found | application/json (updated fields)
Delete Event | DELETE | /api/events/:id | None | None | 204 No Content / 404 Not Found | None
RSVP to Event | POST | /api/events/:id/rsvp | None | application/json (user info or ID) | 200 OK / 400 Bad Request / 404 Not Found | application/json (confirmation or error)
Cancel RSVP | DELETE | /api/events/:id/rsvp | ?userId=abc123 | None | 200 OK / 404 Not Found | application/json (confirmation or error)

I was a bit confused on whether there would be a difference between using POST and DELETE for the RSVP action endpoints and PATCH, so I asked ChatGPT the following:

"hmmm let's say that RSVP-ing and canceling RSVP-ing increases and decreases the number of attendees for an event. Within an event document, there is a field keeping track of the number of attendees. Would there be a difference between using POST and DELETE for RSVP to event and Cancel RSVP, and PATCH?"

ChatGPT responded with:

"Great question — and you're absolutely right to think about the semantic and practical differences between POST/DELETE versus PATCH, especially when you're modifying a field (like attendee count) in the event document."

Let’s break it down:

🟦 POST / DELETE (Action-based endpoints)
You're treating RSVP as a sub-resource or action:

POST /api/events/:id/rsvp: "Create a new RSVP" → adds user, increments attendee count.

DELETE /api/events/:id/rsvp: "Remove an RSVP" → removes user, decrements attendee count.

✅ Pros:

Clear intent and action semantics.

Matches REST principles when treating RSVPs like sub-resources.

You can pass userId or auth context cleanly.

🚫 Cons:

Requires additional handling to ensure the parent event's attendeesCount is updated atomically.

🟨 PATCH /api/events/:id (Field update)
You're updating the attendeesCount directly:

PATCH /api/events/:id with something like:

{ "attendeesCount": 87 }

✅ Pros:

Simple for directly editing fields.

Standardized CRUD pattern.

🚫 Cons:

Doesn’t convey the action of an RSVP (it's just a field update).

Loses track of who RSVPed unless you manage a separate attendees array.

More prone to race conditions or overwrites if multiple users RSVP at once (e.g., two users update at the same time, one overwrites the other's count).

🔧 Which Should You Use?
👉 If you're tracking RSVP as an action, and need:
To associate RSVPs with users,

To validate RSVP eligibility (e.g. limits, duplicates),

To handle logic like "increment attendee count only if not already RSVPed"…

➡ Go with POST / DELETE to /events/:id/rsvp

Then, inside the handler logic, you’d:

Check if user already RSVPed.

Update the event’s attendeesCount (preferably via $inc in MongoDB for atomicity).

Return updated RSVP or event summary.

👉 If you're just editing the number manually/admin-style:
➡ Use PATCH /events/:id


# Milestone 2: Part 2

## Read operations
For this part, I asked Github Copilot the following prompt:

"Can you help me implement the read operations in the test.http file in server.jms?"

It responded with:

"To implement the read operations in your test.http file within the server.js file, you need to define the corresponding API endpoints for the GET requests. Below is an example implementation in server.js using Node.js and Express:"

const express = require('express');
const app = express();
const port = 8080;

// Sample data for demonstration
const events = [
    { id: '68005dd59fcf630547d861e0', name: 'Playtest Event', category: 'Playtest' },
    { id: '12345abcde67890fghijklmno', name: 'Launch Event', category: 'Launch' }
];

// Endpoint to get all events
app.get('/app/events', (req, res) => {
    res.json(events);
});

// Endpoint to get a specific event by ID
app.get('/app/events/:id', (req, res) => {
    const event = events.find(e => e.id === req.params.id);
    if (event) {
        res.json(event);
    } else {
        res.status(404).json({ error: 'Event not found' });
    }
});

// Endpoint to filter events by category
app.get('/app/events', (req, res) => {
    const { category } = req.query;
    if (category) {
        const filteredEvents = events.filter(e => e.category === category);
        res.json(filteredEvents);
    } else {
        res.json(events);
    }
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

Explanation:
GET /app/events: Returns all events.
GET /app/events/:id: Returns a specific event by its ID. If the event is not found, it returns a 404 error.
GET /app/events?category=Playtest: Filters events by the category query parameter. If no category is provided, it returns all events.
Steps to Test:
Save the above code in your server.js file.
Run the server using:
Use the test.http file to send requests to the server and verify the responses.
Let me know if you need further assistance!

## Delete operation
To implement the DELETE operation, I asked Copilot this:

"could you also try implementing the delete operation in test.http in server.mjs? try to follow the existing code style for the READ operations"

It responded with:

"Here’s how you can implement the DELETE operation in server.mjs to handle the request defined in test.http. The implementation follows the same style as the existing READ operations:"

// DELETE operation to remove an event by ID
app.delete('/api/events/:id', async (req, res) => {
  try {
    const id = new ObjectId(req.params.id);
    const result = await db.collection('events').deleteOne({ _id: id });

    if (result.deletedCount === 1) {
      res.status(200).json({ message: 'Event deleted successfully' });
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    console.error('Error deleting event:', error);
    res.status(500).send();
  }
});

Explanation:
Route: The route /api/events/:id matches the DELETE request in test.http.
Logic:
Converts the id parameter to a MongoDB ObjectId.
Attempts to delete the event with the matching _id in the events collection.
If deletedCount is 1, it means the event was successfully deleted, and a success message is returned.
If no document is deleted, a 404 status is returned with an appropriate message.
Error Handling: If an error occurs (e.g., invalid ObjectId), it logs the error and returns a 500 status.
Updated test.http for DELETE:
Ensure the DELETE request in test.http is correctly formatted:

@name delete_event
DELETE /api/events/68005dd59fcf630547d861e0

Steps to Test:
Save the changes to server.mjs.
Restart the server:
Use the test.http file to send the DELETE request and verify the response.
Let me know if you need further assistance!


## Create operation
To implement the create operation, I asked Copilot this:
"could you implement the create operation in server.mjs in a similar fashion as the read and delete operations?"

It responded with:
"Here’s how you can implement the CREATE operation in server.mjs, following the style of the existing READ and DELETE operations:"

// POST operation to create a new event
app.post('/api/events', async (req, res) => {
  try {
    const newEvent = req.body;

    // Validate required fields
    if (!newEvent.name || !newEvent.date || !newEvent.location || !newEvent.category || !newEvent.description) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Insert the new event into the database
    const result = await db.collection('events').insertOne(newEvent);

    if (result.acknowledged) {
      res.status(201).json({ message: 'Event created successfully', id: result.insertedId });
    } else {
      res.status(500).json({ message: 'Failed to create event' });
    }
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).send();
  }
});

Explanation:
Route: The route /api/events matches the POST request for creating a new event.
Validation:
Checks if all required fields (name, date, location, category, description) are present in the request body.
Returns a 400 Bad Request status if any required field is missing.
Database Insertion:
Uses insertOne to add the new event to the events collection.
If the operation is successful, it returns a 201 Created status with the new event's ID.
If the operation fails, it returns a 500 Internal Server Error status.
Error Handling: Logs any errors and returns a 500 status.
Updated test.http for CREATE:
Ensure the POST request in test.http is correctly formatted:

@createevent
POST /api/events
Content-Type: application/json

{
    "name": "Created Event",
    "date": "2025-04-16T23:00:00",
    "location": "Sample Location",
    "category": "Announcements",
    "description": "Testing creating a document",
    "attendees": 0
}

Steps to Test:
Save the changes to server.mjs.
Restart the server:
Use the test.http file to send the POST request and verify the response.
Let me know if you need further assistance!

I was also confused on how to return the JSON of the created document, so I asked Copilot this:
"how would i return the JSON of the result of the create operation?"

It gave me:
"To return the JSON of the result of the create operation, you can modify the POST /api/events endpoint to include the inserted document's ID and any other relevant information. Here's the updated code:"

app.post('/api/events', async (req, res) => {
  try {
    const newEvent = req.body;

    // Insert the new event into the database
    const createresult = await db.collection('events').insertOne(newEvent);

    if (createresult.acknowledged) {
      // Return the inserted document's ID and the original event data
      res.status(201).json({
        message: 'Event created successfully',
        event: { ...newEvent, _id: createresult.insertedId }
      });
    } else {
      res.status(500).json({ message: 'Failed to create event' });
    }
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).send();
  }
});

## Update operations
For the create operations, I asked Copilot this:

"could you also implement the update operations in test.http similarly?"

It responded with:

"To implement the UPDATE operations (PUT and PATCH) in server.mjs, you can follow the style of the existing READ and DELETE operations. Here's how you can implement them:"

// PUT operation to replace an event by ID
app.put('/api/events/:id', async (req, res) => {
  const id = new ObjectId(req.params.id);
  const updatedEvent = req.body;

  const result = await db.collection('events').replaceOne({ _id: id }, updatedEvent);

  if (result.matchedCount > 0) {
    res.status(200).json({ message: 'Event replaced successfully', event: { _id: id, ...updatedEvent } });
  } else {
    res.status(404).json({ message: 'Event not found' });
  }
});

// PATCH operation to modify an event by ID
app.patch('/api/events/:id', async (req, res) => {
  const id = new ObjectId(req.params.id);
  const updates = req.body;

  const result = await db.collection('events').updateOne({ _id: id }, { $set: updates });

  if (result.matchedCount > 0) {
    res.status(200).json({ message: 'Event updated successfully', updates });
  } else {
    res.status(404).json({ message: 'Event not found' });
  }
});

Explanation:
PUT /api/events/:id:

Replaces the entire event document with the new data provided in the request body.
Returns a 200 OK status with the updated event if successful.
Returns a 404 Not Found status if no matching event is found.
PATCH /api/events/:id:

Updates specific fields in the event document using the $set operator.
Returns a 200 OK status with the applied updates if successful.
Returns a 404 Not Found status if no matching event is found.
Updated test.http for Update Operations

@replaceevent
PUT /api/events/{{events[events.length - 1]._id}}
Content-Type: application/json

{
    "name": "Replaced Event",
    "date": "2025-04-16T24:00:00",
    "location": "Sample Location",
    "category": "Announcements",
    "description": "Testing replacing a document",
    "attendees": 0
}

@modifyevent
PATCH /api/events/{{events[events.length - 1]._id}}
Content-Type: application/json

{
    "name": "Modified Event"
}

Steps to Test:
Save the changes to server.mjs.
Restart the server:
Use the test.http file to send the PUT and PATCH requests and verify the responses.
Let me know if you need further assistance!

## RSVP and Cancel RSVP operations
For these operations I asked Copilot this:

"last thing! could you implement the rvsp and cancelrsvp action endpoints in test.http in server.mjs?"

It responded with:

"Here’s how you can implement the rsvp and cancelrsvp action endpoints in server.mjs to match the requests defined in test.http:"

// POST operation to RSVP to an event
app.post('/api/events/:id/rsvp', async (req, res) => {
  const id = new ObjectId(req.params.id);

  const result = await db.collection('events').updateOne(
    { _id: id },
    { $inc: { attendees: 1 } }
  );

  if (result.matchedCount > 0) {
    res.status(200).json({ message: 'RSVP successful' });
  } else {
    res.status(404).json({ message: 'Event not found' });
  }
});

// POST operation to cancel RSVP to an event
app.post('/api/events/:id/cancelrsvp', async (req, res) => {
  const id = new ObjectId(req.params.id);

  const result = await db.collection('events').updateOne(
    { _id: id, attendees: { $gt: 0 } },
    { $inc: { attendees: -1 } }
  );

  if (result.matchedCount > 0) {
    res.status(200).json({ message: 'RSVP cancellation successful' });
  } else {
    res.status(404).json({ message: 'Event not found or no RSVPs to cancel' });
  }
});

Explanation:
POST /api/events/:id/rsvp:

Increments the attendees field by 1 for the event with the specified ID.
Returns a 200 OK status with a success message if the event is found and updated.
Returns a 404 Not Found status if the event does not exist.
POST /api/events/:id/cancelrsvp:

Decrements the attendees field by 1 for the event with the specified ID, but only if attendees > 0.
Returns a 200 OK status with a success message if the event is found and updated.
Returns a 404 Not Found status if the event does not exist or if there are no RSVPs to cancel.

Updated test.http for RSVP and Cancel RSVP
@ref events
@name rsvp
POST /api/events/{{events[0]._id}}/rsvp

@ref events
@name cancelrsvp
POST /api/events/{{events[0]._id}}/cancelrsvp

Steps to Test:
Save the changes to server.mjs.
Restart the server:
Use the test.http file to send the POST requests for rsvp and cancelrsvp and verify the responses.
Let me know if you need further assistance!

# Milestone 3

I used generative AI to help create components for the loading and data failure parts of the milestone. I also used it to help implement the highlighting functionality of my FilterBubbles, as well as updating my API request to include the filter state as a query parameter. Copilot was very successful in providing me with the help that I needed for this assignment, with some slight adjustments to make it match with the class' teachings.
