## Part 1 — Create the Project Folder

| Step | Tool / Package    | Command                    | Purpose                                   |
| ---- | ----------------- | -------------------------- | ----------------------------------------- |
| 1    | Node.js and npm   | `node -v` and `npm -v` | Check that Node.js and npm are installed. |
| 2    | Project folder    | `mkdir Sil`              | Create the project folder.                |
| 3    | Terminal location | `cd Sil`                 | Move into the project folder.             |



## Git and GitHub Setup

| Step | Action                  | Command / Instructions                                                                                                                                         | Purpose                                                                                                          |
| ---- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 1    | Check Git               | `git --version`                                                                                                                                              | Check that Git is installed.                                                                                     |
| 2    | Configure your name     | `git config --global user.name "Your Name"`                                                                                                                  | Set the author name for your commits. Run once per computer.                                                     |
| 3    | Configure your email    | `git config --global user.email "your-email@example.com"`                                                                                                    | Set your commit email. Run once per computer.                                                                    |
| 4    | Initialise Git          | `git init`                                                                                                                                                   | Start version control inside the project folder.                                                                 |
| 5    | Name the branch         | `git branch -M main`                                                                                                                                         | Set the branch name to`main`.                                                                                  |
| 6    | Create`.gitignore`    | Create the file with the content shown below.                                                                                                                  | Exclude dependencies, secrets, and generated files from Git.                                                     |
| 7    | Log in to GitHub        | Open[github.com](https://github.com/) and sign in.                                                                                                              | Access your GitHub account.                                                                                      |
| 8    | Create a repository     | Click**+ → New repository**, enter `Sil`, choose visibility, and click **Create repository**. Leave README, .gitignore, and license unselected. | Create an empty remote repository.                                                                               |
| 9    | Connect the repository  | `git remote add origin https://github.com/YOUR_USERNAME/Sil.git`                                                                                             | Link your local project to GitHub. Replace`YOUR_USERNAME`.                                                     |
| 10   | Stage`.gitignore`     | `git add .gitignore`                                                                                                                                         | Prepare the file for the first commit.                                                                           |
| 11   | Create the first commit | `git commit -m "Initial repository setup"`                                                                                                                   | Save the initial version locally.                                                                                |
| 12   | Upload to GitHub        | `git push -u origin main`                                                                                                                                    | Upload your commit and connect the local branch to the remote branch. Follow the authentication prompt if shown. |

Add this content to `.gitignore` and save it before step 10:

```gitignore
node_modules/
.env
dist/
coverage/
```

**Git identity is separate from login:** `user.name` and `user.email` identify your commits. They do not authenticate you with GitHub.

## Part 2 — Install the Backend Packages

Run these commands inside the `Sil` folder.

| Step | Tool / Package               | Command                                                           | Purpose                                                    |
| ---- | ---------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------- |
| 1    | npm                          | `npm init -y`                                                   | Create the`package.json` file.                           |
| 2    | TypeScript development tools | `npm install -D typescript tsx @types/node`                     | Add TypeScript support and a tool to run TypeScript files. |
| 3    | TypeScript configuration     | `npx tsc --init`                                                | Create the`tsconfig.json` file.                          |
| 4    | Express                      | `npm install express`                                           | Create the server and API routes.                          |
| 5    | Express types                | `npm install -D @types/express`                                 | Add TypeScript type definitions for Express.               |
| 6    | Mongoose                     | `npm install mongoose`                                          | Connect the application to MongoDB and define models.      |
| 7    | Zod                          | `npm install zod`                                               | Validate incoming data.                                    |
| 8    | dotenv                       | `npm install dotenv`                                            | Load environment variables from a`.env` file.            |
| 9    | Test runner                  | `npm install -D vitest`                                         | Run automated tests.                                       |
| 10   | Supertest                    | `npm install -D supertest @types/supertest`                     | Test API endpoints using HTTP requests.                    |
| 11   | Swagger                      | `npm install swagger-jsdoc swagger-ui-express`                  | Generate and display API documentation.                    |
| 12   | Swagger types                | `npm install -D @types/swagger-jsdoc @types/swagger-ui-express` | Add TypeScript type definitions for Swagger packages.      |

After installing the packages, save and upload the changes:

```bash
git add .
git commit -m "Install backend dependencies"
git push
```
