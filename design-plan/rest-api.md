# Gen AI Plan Evaluation Part 1

Looking over ChatGPT's response, it got everything correct for each CRUD operation. It got HTTP methods correct: POST for Create, GET for Read, PUT and PATCH for Update, and DELETE for Delete. It also got the URI structure correct by including :id in the URI for operations that dealt with documents and excluding it for operations dealing with collections. The other parts of the table: Request Body Type, Status Code, and Response Body Type are correct as well.

# Gen AI Plan Evaluation Part 2

After asking ChatGPT to generate new rows for RSVP and Cancel RSVP in the table, it got some of the information correct, such as the URI structure for the RSVP action. It's correct because the URI includes a new verb at the end. However, some things that it got wrong was the HTTP method and request body type for the RVSP action endpoint, as it thought that it needed JSON with the user's information. I plan to correct this by changing the HTTP methods to POST and the request body type to none.

# Revised Plan

## Create an event document

- HTTP Method: POST
- URI: /api/events
- Query parameters: none
- Request body: JSON
- Response status: 201 for created
- Response body: JSON

## Read the event collection

- HTTP Method: GET
- URI: /api/events
- Query parameters: category
- Request body: none
- Response status: 200
- Response body: JSON

## Read an event document

- HTTP Method: GET
- URI: /api/events/:id
- Query parameters: none
- Request body: none
- Response status: 200 for success, 404 for not found
- Response body: JSON

## Replace an event document

- HTTP Method: PUT
- URI: /api/events/:id
- Query parameters: none
- Request body: JSON
- Response status: 200 for success, 404 for not found
- Response body: JSON

## Modify an event document

- HTTP Method: PATCH
- URI: /api/events/:id
- Query parameters: none
- Request body: JSON
- Response status: 200 for success, 404 for not found
- Response body: JSON

## Delete an event document

- HTTP Method: DELETE
- URI: /api/events/:id
- Query parameters: none
- Request body: none
- Response status: 204 for no content, 404 for not found
- Response body: none

## RSVP to an event

- HTTP Method: POST
- URI: /api/events/:id/rsvp
- Query parameters: none
- Request body: none
- Response status: 200 for success, 404 for not found
- Response body: JSON

## Cancel RSVP to an event

- HTTP Method: POST
- URI: /api/events/:id/cancelrsvp
- Query parameters: none
- Request body: none
- Response status: 200 for success, 404 for not found
- Response body: JSON
