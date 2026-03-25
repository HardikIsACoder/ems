const mongoose = require("mongoose");
const dotEnv = require('dotenv');

// We need to point to the .env file in the api directory
dotEnv.config({ path: './.env' }); 

const eventSchema = new mongoose.Schema({
  owner: String,
  title: String,
  description: String,
  organizedBy: String,
  eventDate: Date,
  eventTime: String,
  location: String,
  ticketPrice: Number,
  image: String,
  likes: { type: Number, default: 0 },
  likedBy: [String],
});

const Event = mongoose.model("Event", eventSchema);

const seedEvents = [
  // --- MARCH 2026 ---
  {
    owner: "System",
    title: "Mobile World Congress (MWC) 2026",
    description: "The world's largest gathering for the mobile industry, focusing on 5G/6G, IoT, edge computing, and modern telecom innovations.",
    organizedBy: "GSMA",
    eventDate: new Date("2026-03-02"),
    eventTime: "09:00",
    location: "Barcelona, Spain",
    ticketPrice: 850,
  },
  {
    owner: "System",
    title: "NVIDIA GTC 2026",
    description: "The premier global AI conference for developers, researchers, and business leaders exploring GPU computing, deep learning, and robotics.",
    organizedBy: "NVIDIA Corporation",
    eventDate: new Date("2026-03-16"),
    eventTime: "10:00",
    location: "San Jose, California",
    ticketPrice: 1200,
  },
  {
    owner: "System",
    title: "RSA Conference 2026",
    description: "The world's most influential cybersecurity event bringing together thousands of security professionals.",
    organizedBy: "RSA",
    eventDate: new Date("2026-03-23"),
    eventTime: "08:30",
    location: "San Francisco, USA",
    ticketPrice: 900,
  },
  {
    owner: "System",
    title: "Ultra Music Festival 2026",
    description: "The world's premier electronic music festival returning to Bayfront Park for 3 days of heavy bass and EDM.",
    organizedBy: "Ultra Worldwide",
    eventDate: new Date("2026-03-27"),
    eventTime: "16:00",
    location: "Miami, FL",
    ticketPrice: 350,
  },
  {
    owner: "System",
    title: "Tomorrowland Winter 2026",
    description: "Experience the magic of Tomorrowland combined with a winter wonderland at the Alpe d'Huez Ski Resort.",
    organizedBy: "Tomorrowland",
    eventDate: new Date("2026-03-21"),
    eventTime: "12:00",
    location: "Alpe d'Huez, France",
    ticketPrice: 400,
  },
  {
    owner: "System",
    title: "We Them One's Comedy Tour",
    description: "A hilarious night featuring Mike Epps, Karlous Miller, DC Young Fly, and Chico Bean.",
    organizedBy: "BMN Entertainment",
    eventDate: new Date("2026-03-14"),
    eventTime: "20:00",
    location: "Detroit, MI",
    ticketPrice: 75,
  },
  {
    owner: "System",
    title: "CRSSD Festival Spring",
    description: "San Diego's waterfront electronic music festival featuring the best in house, techno, and indie dance.",
    organizedBy: "FNGRS CRSSD",
    eventDate: new Date("2026-03-14"),
    eventTime: "12:00",
    location: "San Diego, CA",
    ticketPrice: 220,
  },

  // --- APRIL 2026 ---
  {
    owner: "System",
    title: "Google Cloud Next 2026",
    description: "Google's major cloud conference featuring vital keynotes and deep dive sessions on AI innovation and developer tools.",
    organizedBy: "Google",
    eventDate: new Date("2026-04-22"),
    eventTime: "09:00",
    location: "Las Vegas, NV",
    ticketPrice: 1500,
  },
  {
    owner: "System",
    title: "LEAP Tech Conference",
    description: "A massive tech event drawing over 200,000 attendees, focusing on startups, investors, and global innovation trends.",
    organizedBy: "Tahaluf",
    eventDate: new Date("2026-04-13"),
    eventTime: "10:00",
    location: "Riyadh, Saudi Arabia",
    ticketPrice: 50,
  },
  {
    owner: "System",
    title: "SIAM Songkran Music Festival",
    description: "Four days of electrifying beats and global electronic music culture celebrating the Thai New Year.",
    organizedBy: "SIAM",
    eventDate: new Date("2026-04-11"),
    eventTime: "15:00",
    location: "Bangkok, Thailand",
    ticketPrice: 180,
  },
  {
    owner: "System",
    title: "DAY6 10th Anniversary Tour (The DECADE)",
    description: "Celebrate a decade of amazing music with the incredible K-Pop rock band DAY6.",
    organizedBy: "JYP Entertainment",
    eventDate: new Date("2026-04-18"),
    eventTime: "19:00",
    location: "Singapore",
    ticketPrice: 150,
  },
  {
    owner: "System",
    title: "Kevin Hart: Acting My Age",
    description: "Kevin Hart returns to the stage with brand new material focusing on getting older and family dynamics.",
    organizedBy: "Live Nation",
    eventDate: new Date("2026-04-05"),
    eventTime: "19:30",
    location: "Chicago, IL",
    ticketPrice: 90,
  },
  {
    owner: "System",
    title: "Coachella Valley Music and Arts Festival - Weekend 1",
    description: "The ultimate desert music festival featuring massive headliners, interactive art, and unforgettable moments.",
    organizedBy: "Goldenvoice",
    eventDate: new Date("2026-04-10"),
    eventTime: "12:00",
    location: "Indio, CA",
    ticketPrice: 550,
  },
  {
    owner: "System",
    title: "John Mulaney In Concert",
    description: "An evening of sharp suits and sharper wit with Emmy-winning comedian John Mulaney.",
    organizedBy: "Mulaney Productions",
    eventDate: new Date("2026-04-25"),
    eventTime: "20:00",
    location: "Boston, MA",
    ticketPrice: 85,
  },

  // --- MAY 2026 ---
  {
    owner: "System",
    title: "Dell Technologies World 2026",
    description: "An immersive experience to discover the latest in edge computing, AI, and IT infrastructure solutions.",
    organizedBy: "Dell Technologies",
    eventDate: new Date("2026-05-18"),
    eventTime: "08:30",
    location: "Las Vegas, NV",
    ticketPrice: 1100,
  },
  {
    owner: "System",
    title: "Cisco Live 2026 (Launch Day)",
    description: "The premier networking and communications tech event where digital innovators come to connect.",
    organizedBy: "Cisco Systems",
    eventDate: new Date("2026-05-31"),
    eventTime: "09:00",
    location: "Las Vegas, NV",
    ticketPrice: 1400,
  },
  {
    owner: "System",
    title: "Kraftwerk: Multimedia Tour",
    description: "The legendary electronic pioneers bring their mind-bending 3D multimedia performance to Asia.",
    organizedBy: "Kling Klang",
    eventDate: new Date("2026-05-08"),
    eventTime: "20:00",
    location: "Singapore",
    ticketPrice: 130,
  },
  {
    owner: "System",
    title: "Vir Das: Hey Stranger",
    description: "International comedy star Vir Das brings his provocative and hilarious new show to Singapore.",
    organizedBy: "Live Nation",
    eventDate: new Date("2026-05-21"),
    eventTime: "19:00",
    location: "Singapore",
    ticketPrice: 65,
  },
  {
    owner: "System",
    title: "TREASURE TOUR [PULSE ON]",
    description: "Global K-Pop sensation TREASURE brings high-energy choreography and hit tracks to their 2026 tour.",
    organizedBy: "YG Entertainment",
    eventDate: new Date("2026-05-03"),
    eventTime: "18:00",
    location: "Singapore",
    ticketPrice: 160,
  },
  {
    owner: "System",
    title: "Electric Daisy Carnival (EDC) Las Vegas",
    description: "Dance Under the Electric Sky at the largest electronic dance music festival in North America.",
    organizedBy: "Insomniac Events",
    eventDate: new Date("2026-05-15"),
    eventTime: "17:00",
    location: "Las Vegas, NV",
    ticketPrice: 400,
  },
  {
    owner: "System",
    title: "Jerry Seinfeld Live",
    description: "The legendary comedian performs his iconic observational stand-up comedy.",
    organizedBy: "JS Touring",
    eventDate: new Date("2026-05-09"),
    eventTime: "20:00",
    location: "New York, NY",
    ticketPrice: 120,
  },

  // --- JUNE 2026 ---
  {
    owner: "System",
    title: "Apple Worldwide Developers Conference (WWDC26) Keynote",
    description: "Apple's highly anticipated annual event revealing the next major software updates for iOS, macOS, and visionOS.",
    organizedBy: "Apple Inc.",
    eventDate: new Date("2026-06-08"), 
    eventTime: "10:00",
    location: "Cupertino, CA",
    ticketPrice: 0,
  },
  {
    owner: "System",
    title: "Primavera Sound 2026",
    description: "Europe's most celebrated multi-genre music festival featuring massive global headliners like Doja Cat and The Cure.",
    organizedBy: "Primavera",
    eventDate: new Date("2026-06-03"),
    eventTime: "16:00",
    location: "Barcelona, Spain",
    ticketPrice: 280,
  },
  {
    owner: "System",
    title: "Bruno Mars: The Romantic Tour",
    description: "A spectacular live performance from Bruno Mars bringing 24K Magic to London's legendary stadium.",
    organizedBy: "Live Nation",
    eventDate: new Date("2026-06-20"),
    eventTime: "19:30",
    location: "Wembley Stadium, London",
    ticketPrice: 150,
  },
  {
    owner: "System",
    title: "Gabriel Iglesias and Jo Koy: One Night Only",
    description: "Two absolute titans of stand-up comedy share the stage for a massive historic show.",
    organizedBy: "Fluffy & Jo Koy",
    eventDate: new Date("2026-06-06"),
    eventTime: "20:00",
    location: "The O2 Arena, London",
    ticketPrice: 85,
  },
  {
    owner: "System",
    title: "BTS: WORLD TOUR IN BUSAN 2026",
    description: "The kings of K-Pop reunite for a highly anticipated stadium show.",
    organizedBy: "BIGHIT MUSIC",
    eventDate: new Date("2026-06-12"),
    eventTime: "19:00",
    location: "Busan, South Korea",
    ticketPrice: 180,
  },
  {
    owner: "System",
    title: "FinOps X 2026",
    description: "The premier conference for professionals managing cloud financial operations and maximizing cloud value.",
    organizedBy: "FinOps Foundation",
    eventDate: new Date("2026-06-08"),
    eventTime: "09:00",
    location: "San Diego, CA",
    ticketPrice: 950,
  },
  {
    owner: "System",
    title: "Jimmy Carr: Laughs Funny",
    description: "The UK's master of deadpan one-liners delivers an evening of uncompromising comedy.",
    organizedBy: "Chambers Management",
    eventDate: new Date("2026-06-14"),
    eventTime: "19:30",
    location: "Oxford, UK",
    ticketPrice: 40,
  },
  {
    owner: "System",
    title: "Ed Sheeran: The Loop Tour",
    description: "The opening night of the North American leg for Ed Sheeran's incredible mathematical and Loop Tour.",
    organizedBy: "AEG Presents",
    eventDate: new Date("2026-06-25"),
    eventTime: "19:00",
    location: "Foxborough, MA",
    ticketPrice: 110,
  }
];

mongoose.connect(process.env.MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log("Connected to MongoDB");

    // Clear existing system events (optional, but good for idempotency)
    const delRes = await Event.deleteMany({ owner: "System" });
    console.log(`Cleared ${delRes.deletedCount} old placeholder system events`);

    // Insert new events
    const docs = await Event.insertMany(seedEvents);
    console.log(`Successfully seeded ${docs.length} events!`);

    mongoose.disconnect();
    console.log("Disconnected from MongoDB");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Error connecting or seeding database:", err);
    process.exit(1);
  });
