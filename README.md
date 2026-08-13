# docker-hub
Docker Learning Project — A hands-on project to learn Docker fundamentals, including creating Dockerfiles, building and running containers, managing images, tagging images, and pushing Docker images to Docker Hub.

📌 Dockerfile Explanation

FROM

FROM node:20

Uses the official Node.js 20 image as the base image.

WORKDIR

WORKDIR /app

Creates /app and makes it the working directory inside the container.

COPY

COPY package*.json ./

Copies package.json and package-lock.json into the container.

RUN

RUN npm install

Installs all Node.js dependencies inside the Docker image.

COPY

COPY . .

Copies the application source code into the container.

EXPOSE

EXPOSE 8000

Documents that the application listens on port 8000.

CMD

CMD ["node", "index.js"]

Runs the Node.js application when the container starts.

🚫 Step 5 — Create .dockerignore

Create:

.dockerignore

Add:

node_modules
npm-debug.log
.git
.gitignore
.env
README.md

This prevents unnecessary files from being copied into the Docker image.

🏗️ Step 1 — Build Docker Image

Run:

docker build -t docker-demo .

Explanation

docker build

Builds a Docker image.

-t docker-demo

Assigns the image name docker-demo.

.

Uses the current directory as the Docker build context.

Check the image:

docker images

Example:

REPOSITORY    TAG       IMAGE ID       CREATED        SIZE
docker-demo   latest    xxxxxxxx       1 minute ago   1.1GB

▶️ Step 2 — Run Docker Container

Run:

docker run -p 8000:8000 docker-demo

Port Mapping

Host Machine Port : Container Port
       8000       :      8000

Now open:

http://localhost:8000

You should see:

Hello from Docker 🚀

🔍 Step 3 — Check Running Containers

Open another terminal:

docker ps

Example:

CONTAINER ID   IMAGE         PORTS
2e2583ccb7e5   docker-demo   0.0.0.0:8000->8000/tcp

🛑 Step 4 — Stop Container

First get the container ID:

docker ps

Then:

docker stop <container_id>

Example:

docker stop 2e2583ccb7e5

Check again:

docker ps

📦 Step 5 — List Docker Images

Run:

docker images

You can see all available Docker images with their repository, tag, image ID, creation time, and size.

🏷️ Step 6 — Tag Docker Image

Before pushing the image to Docker Hub, tag it using:

DockerHubUsername/RepositoryName:Tag

Example:

docker tag docker-demo:latest username123/first-project:latest

Now check:

docker images

You should see:

REPOSITORY                 TAG       IMAGE ID
docker-demo                latest    xxxxxxxx
username123/first-project   latest    xxxxxxxx

Both images have the same IMAGE ID.

The tag gives the image a new name that can be pushed to Docker Hub.

🔐 Step 7 — Login to Docker Hub

Create an account on Docker Hub:

https://hub.docker.com/

Then login:

docker login

Enter your Docker Hub credentials.

Successful login:

Login Succeeded

📁 Step 8 — Create Docker Hub Repository

Create a repository on Docker Hub:

Repository Name:
first-project

If your Docker Hub username is:

username123

The full repository name becomes:

username123/first-project

☁️ Step 9 — Push Image to Docker Hub

Push the image:

docker push username123/first-project:latest

Docker will upload the image layers to Docker Hub.

Successful output will look similar to:

Preparing
Waiting
Pushed
Pushed
Pushed

latest: digest: sha256:xxxxxxxx

Now the image is available on Docker Hub.

⬇️ Step 10 — Pull Image from Docker Hub

To download the image:

docker pull username123/first-project:latest

Docker downloads the image from Docker Hub to your local machine.

▶️ Step 11 — Run Docker Hub Image

Run:

docker run -p 8000:8000 username123/first-project:latest

Open:

http://localhost:8000/api

You should see:

"Docker is Running here.."

🔄 Complete Docker Workflow

1. Create Node.js Application
          ↓
2. Create Dockerfile
          ↓
3. Create .dockerignore
          ↓
4. docker build
          ↓
5. Docker Image
          ↓
6. docker run
          ↓
7. Docker Container
          ↓
8. docker stop
          ↓
9. docker tag
          ↓
10. docker login
          ↓
11. docker push
          ↓
12. Docker Hub
          ↓
13. docker pull
          ↓
14. docker run

🧠 Important Docker Commands

Command

Purpose

docker --version

Check Docker version

docker images

List Docker images

docker ps

List running containers

docker ps -a

List all containers

docker build

Build an image

docker run

Create and start a container

docker stop

Stop a container

docker start

Start a stopped container

docker restart

Restart a container

docker rm

Remove a container

docker rmi

Remove an image

docker logs

View container logs

docker exec

Execute commands inside a container

docker tag

Create a new image tag

docker login

Login to Docker Hub

docker push

Push image to Docker Hub

docker pull

Pull image from Docker Hub
