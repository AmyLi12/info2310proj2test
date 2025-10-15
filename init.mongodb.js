use("app")

db.events.drop()
db.createCollection("events")

db.events.insertMany([{
    name: "Le Goosery Store Playtesting",
    date: new Date("2025-04-16T16:20:00"),
    location: "Rhodes 253",
    category: "Playtest",
    description: "For Closed Beta Release, Le Goosery Store will be open to the public for playtesting! Come and give us your thoughts on the game",
    num_attendees: 8,
    imgURI:'/images/LeGooseCB.png'
},
{
    name: "Le Goosery Store Playtesting",
    date: new Date("2025-04-30T16:20:00"),
    location: "Rhodes 253",
    category: "Playtest",
    description: "For Open Beta, Le Goosery Store will be open to the public for playtesting! Come and give us your thoughts on the game",
    num_attendees: 8,
    imgURI:'/images/LeGooseOB.png'
},
{
    name: "Rocket Penguin will be at BOOM 2025!",
    date: new Date("2025-04-23T16:20:00"),
    location: "Duffield Atrium",
    category: "Announcements",
    description: "We'll be presenting Le Goosery Store and Le Petit Raccoon at BOOM 2025!",
    num_attendees: 8,
    imgURI:'/images/BOOM.png'
},
{
    name: "2025 GDIAC Showcase",
    date: new Date("2025-05-17T18:00:00"),
    location: "TBD",
    category: "Announcements",
    description: "Le Goosery Store will be tabling at Cornell's GDIAC Showcase! Show up for a great time playing games while supporting us! ",
    num_attendees: 13,
    imgURI:'/images/ShowcaseGoose.png'
},
{
    name: "Le Goosery Store Release",
    date: new Date("2025-05-20T18:00:00"),
    location: "N/A",
    category: "Announcements",
    description: "Le Goosery Store will be launching on iOS! Prepare for lots of papery fun!",
    num_attendees: 43,
    imgURI:'/images/LeGooseAnnounce.png'
},
{
    name: "Le Goosery Store Report #3",
    date: new Date("2025-03-26T18:00:00"),
    location: "N/A",
    category: "Reports",
    description: "We've added a lot of new features to the game! Read on to find out! ",
    num_attendees: 4,
    imgURI:'/images/LeGooseReport3.png'
},
{
    name: "Le Goosery Store Report #2",
    date: new Date("2025-03-15T18:00:00"),
    location: "N/A",
    category: "Reports",
    description: "We've added a lot of new features to the game! Read on to find out! ",
    num_attendees: 8,
    imgURI:'/images/LeGooseReport2.png'
},
{
    name: "Le Goosery Store Report #1",
    date: new Date("2025-03-01T18:00:00"),
    location: "N/A",
    category: "Reports",
    description: "Our first prototype! Check out what we have, and what our plans are! ",
    num_attendees: 30,
    imgURI:'/images/LeGooseReport1.png'
},
{
    name: "NEW GAME: Le Goosery Store",
    date: new Date("2025-02-04T18:00:00"),
    location: "N/A",
    category: "Announcements",
    description: "We are happy to announce that we have a new game in the works! Stay tuned to find out what it'll be about",
    num_attendees: 51,
    imgURI:'/images/LeGooseNewGame.png'
},
{
    name: "NEW GAME: Le Petit Raccoon",
    date: new Date("2024-02-04T18:00:00"),
    location: "N/A",
    category: "Announcements",
    description: "We are happy to announce our first game: Le Petit Raccoon! Stay tuned to find out what it'll be about",
    num_attendees: 3,
    imgURI:'/images/LePetitAnnounce.png'
},
{
    name: "Le Petit Raccoon Report #1",
    date: new Date("2024-02-18T18:00:00"),
    location: "N/A",
    category: "Reports",
    description: "We've made significant progress! Read to find out what we've added",
    num_attendees: 9,
    imgURI:'/images/LePetitReport1.png'
},
{
    name: "Le Petit Raccoon Report #2",
    date: new Date("2024-03-04T18:00:00"),
    location: "N/A",
    category: "Reports",
    description: "We've made significant progress! Read to find out what we've added",
    num_attendees: 15,
    imgURI:'/images/LePetitReport2.png'
},
{
    name: "Le Petit Raccoon Report #3",
    date: new Date("2024-03-18T18:00:00"),
    location: "N/A",
    category: "Reports",
    description: "We've made significant progress! Read to find out what we've added",
    num_attendees: 25,
    imgURI:'/images/LePetitReport3.png'
},
{
    name: "Le Petit Raccoon Playtesting",
    date: new Date("2024-03-20T18:00:00"),
    location: "Phillips 203",
    category: "Playtest",
    description: "Le Petit Raccoon will be open to the public for playtesting! Come and try our game!",
    num_attendees: 28,
    imgURI:'/images/LePetitPlaytest1.png'
},
{
    name: "Le Petit Raccoon Playtesting",
    date: new Date("2024-04-20T18:00:00"),
    location: "Phillips 203",
    category: "Playtest",
    description: "Le Petit Raccoon will be open to the public for playtesting! Come and try our game!",
    num_attendees: 28,
    imgURI:'/images/LePetitPlaytest2.png'
},
{
    name: "Le Petit Raccoon Report #4",
    date: new Date("2024-04-21T18:00:00"),
    location: "N/A",
    category: "Reports",
    description: "We've gathered valuable feedback from our playtesters! Here are the changes we're planning to implement",
    num_attendees: 30,
    imgURI:'/images/LePetitReport4.png'
},
{
    name: "2024 GDIAC Showcase",
    date: new Date("2024-05-18T18:00:00"),
    location: "Physical Sciences Building",
    category: "Announcements",
    description: "Le Petit Raccoon will be tabling at Cornell's GDIAC Showcase! Show up for a great time playing games while supporting us! ",
    num_attendees: 35,
    imgURI:'/images/LePetitShowcase.png'
},
{
    name: "Le Petit Raccoon Post-Showcase",
    date: new Date("2024-05-19T18:00:00"),
    location: "N/A",
    category: "Announcements",
    description: "Thank you everyone for a great time! We enjoyed seeing everyone there and having fun. Here's our future plans for Le Petit Raccoon",
    num_attendees: 53,
    imgURI:'/images/LePetitPostShowcase.png'
},
{
    name: "NEW GAME: Time Toad",
    date: new Date("2024-12-05T18:00:00"),
    location: "N/A",
    category: "Announcements",
    description: "We have an exciting new game in the works! Stay tuned to find out what it's about",
    num_attendees: 68,
    imgURI:'/images/TimeToadAnnounce.png'
},
{
    name: "Time Toad Report #1",
    date: new Date("2024-12-10T18:00:00"),
    location: "N/A",
    category: "Reports",
    description: "Here's our progress on the game, and future plans for it!",
    num_attendees: 35,
    imgURI:'/images/TimeToadReport1.png'
},
{
    name: "Time Toad Report #2",
    date: new Date("2024-12-16T18:00:00"),
    location: "N/A",
    category: "Reports",
    description: "Here's our progress on the game, and future plans for it!",
    num_attendees: 28,
    imgURI:'/images/TimeToadReport2.png'
},
{
    name: "Time Toad Playtesting",
    date: new Date("2024-12-20T18:00:00"),
    location: "Discord",
    category: "Playtest",
    description: "Time Toad is open to the public for playtesting! Come and give it a try!",
    num_attendees: 28,
    imgURI:'/images/TimeToadPlaytest.png'
}])

db.events.createIndex({
    name: "text", description: "text"
})
