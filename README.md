Objective: To create a portal for teachers to log into so that they may update the names and details of their students taking part in a competition.

Focus: the focus of this project is to set up a webapp. the webapp is hosted on a local computer. Using CloudBtye tunnels, to point the url(domain) to this standalone server. 

Learning: how to host my own website on my own device. 


Smart move. As your lead dev, I never want you coding in the dark. Let’s look at the "Blueprint" of what’s currently sitting on your machine.

The Goal (The "North Star")
We are building a Scalable Personal Cloud Service.

The Function: A portal where teachers log in to assign students to specific team slots.

The Technical Goal: To move from a "volatile" app (data vanishes on restart) to a "persistent" cloud app (data is safe in a database) that is eventually accessible from anywhere in the world.

The Current Architecture
Think of your server like a restaurant.

1. docker-compose.yml (The Manager)
This is the "Boss." It defines which services need to run and how they talk to each other. It tells Docker: "I need a Node.js engine (App) and a PostgreSQL engine (DB). Connect them on a private internal network."

2. backend/Dockerfile (The Recipe)
This is the instruction manual for building the App container. It tells Docker:

Start with a computer that has Node.js installed.

Copy our code into it.

Install the libraries (like Express).

Run the server.

3. backend/package.json (The Inventory)
This is a manifest. It lists every external library (dependency) your app needs to function.

Express: The framework that lets us handle web requests (like "Add Student").

PG: (The one we're about to use) The driver that lets Node.js talk to PostgreSQL.

4. backend/server.js (The Brain)
This is where your logic lives. Currently, it:

Listens on Port 3000.

Routes traffic: It says "If someone sends a POST request to /add-student, take that name and put it in the teams list."

Responds: It sends a message back to the user saying "Success!"

Where we are heading next
Right now, your Brain (server.js) has "short-term memory." If the container restarts, it forgets everything.
