import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { MongoClient, ObjectId } from 'mongodb';
const port = process.env.PORT || 8080;
const app = express();
app.use(cors());
app.use(express.json());

// log every request to the console
app.use((req, res, next) => {
  console.log('>', req.method, req.path);
  next();
});

// --- Change nothing above this line ---

// Delay every request by a few seconds
// app.use((req, res, next) => {
//   const delay = Math.floor(Math.random() * 4) * 1000;
//   setTimeout(() => {
//       next();
//   }, delay);
// });

// Connect to MongoDB
const client = new MongoClient('mongodb://localhost:27017');
const conn = await client.connect();
const db = conn.db('app');

// GitHub Copilot produced code that didn't follow the way that was taught in class, so I modified it to better align with the class's teachings. This implementation of reading a collection with and without a filter is correct as it searches for a category query parameter. If it is found, it gets all events with that category, else it returns all events.
app.get('/api/events', async (req, res) => {
  const category = req.query.category;
  const q = req.query.q;

  let filter = {};
  if (category) {
    filter.category = category;
  }
  if (q) {
    filter.$text = { $search: q };
  }

  const events = await db.collection('events').find(filter).toArray();
  res.status(200).json(events);
})

// As with the previous implementation, I had to modify some of Copilot's code in order to match the class's teachings. This code is correct because it uses the provided id to find a matching event. It also produces the correct status codes for when a document is and isn't found.
app.get('/api/events/:id', async (req, res) => {
  const id = new ObjectId(req.params.id)
  const event = await db.collection('events').findOne({_id: id});

  if (event) {
    res.status(200).json(event);
  } else {
    res.status(404).send()
  }
})

// By instructing Copilot to use the existing framework from the implementations of my Read operations, I was able to get much better code that was close to the class's teachings. This code runs correctly as it uses the provided id to find a specific event and delete it. It then detects if an event really has been deleted, and sends the corresponding status code.
app.delete('/api/events/:id', async (req, res) => {
  const id = new ObjectId(req.params.id);
  const deleteresult = await db.collection('events').deleteOne({ _id: id });

  if (deleteresult.deletedCount > 0 ) {
    res.status(204).send()
  } else {
    res.status(404).send()
  }
})

// From the code that Copilot provided me, I took out the JSON object validation since it's not required, and the try catch statement since we didn't learn that in class. This code works because it retrieves the JSON body from the request, uses it to insert a new event into the collection, and only outputs a status code of 201 when it successfully adds the new event to the events collection. It also outputs the new event's JSON when it successfully adds it to the collection.
app.post('/api/events', async (req, res) => {
    const newEvent = req.body;

    // Insert the new event into the database
    const createresult = await db.collection('events').insertOne(newEvent);

    if (createresult) {
      res.status(201).json({_id: createresult.insertedId, ...newEvent});
    }
});


// Looking over the code that Copilot gave me, it was mostly accurate. It works because it gets the provided id and JSON, deletes any _id that might've been in the JSON, and replaces the event with the same id as the provided id with the given JSON. Then, it checks if the operation executed successfully, in which it returns a JSON of the replaced event and otherwise, an error code.
app.put('/api/events/:id', async (req, res) => {
  const id = new ObjectId(req.params.id);
  const updatedEvent = req.body;

  delete updatedEvent._id

  const result = await db.collection('events').replaceOne({ _id: id }, updatedEvent);

  if (result.matchedCount > 0) {
    res.status(200).json({ _id: id, ...updatedEvent });
  } else {
    res.status(404).send();
  }
});

// Copilot did a good job on this function as well, as I didn't have to change much. This code works because it receives the provided id and JSON and updates the event that matches the provided id with the provided JSON. Afterwards, it checks if the operation ran successfully, in which it returns a status code of 200 and the JSON of the modified event and otherwise, a 404 status code.
app.patch('/api/events/:id', async (req, res) => {
  const id = new ObjectId(req.params.id);
  const modifiedEvent = req.body;

  const result = await db.collection('events').updateOne({ _id: id }, { $set: modifiedEvent });

  if (result.matchedCount > 0) {
    res.status(200).json( modifiedEvent );
  } else {
    res.status(404).send();
  }
});


// Copilot got a lot of this code correct, as I only had to adjust the field name for the number of attendees and the outputs for both status codes. Also, in order to output the JSON when the operation completes successfully, I created a new constant that retrieved the event based on its id. This code works because it uses the given id to increment the number of attendees of the event matching that id by 1, then checks whether or not incrementing was successfully completed. If it did, it finds the event by the given id, then outputs its JSON with a status code of 200, and if not, it gives a 404 status code.
app.post('/api/events/:id/rsvp', async (req, res) => {
  const id = new ObjectId(req.params.id);

  const result = await db.collection('events').updateOne(
    { _id: id },
    { $inc: { num_attendees: 1 } }
  );

  if (result.matchedCount > 0) {
    const updatedEvent = await db.collection('events').findOne({ _id: id });
    res.status(200).json( updatedEvent );
  } else {
    res.status(404).send();
  }
});

// Copilot did a great job on this operation as well, as I only had to change what it outputted once it finished running and the field name of the number of attendees. This code works because it uses the given id to find an event with a matching id and checks if the number of attendees is greater than 0 before decrementing the number of attendees by 1. Then, it checks if the operation executed successfully: if it did, it finds the event again and outputs its JSON with a status code of 200, otherwise it outputs a status code of 404.
app.post('/api/events/:id/cancelrsvp', async (req, res) => {
  const id = new ObjectId(req.params.id);

  const result = await db.collection('events').updateOne(
    { _id: id, num_attendees: { $gt: 0 } },
    { $inc: { num_attendees: -1 } }
  );

  if (result.matchedCount > 0) {
    const updatedEvent = await db.collection('events').findOne({ _id: id });
    res.status(200).json(updatedEvent);
  } else {
    res.status(404).send();
  }

});
// --- Change nothing below this line ---

// 404 - not found
app.use((req, res, next) => {
  res.status(404).json({ message: 'resource ' + req.url + ' not found' });
});

// 500 - Any server error
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send()
});

// start server on port
const server = app.listen(port, () => {
  console.log(`app listening on http://localhost:${port}/`);
});
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`error: port ${port} is already in use!`, 'kill this server! (control + c)');
    process.exit(1);
  } else {
    console.error('Server error:', error);
  }
});
