# Node app with Jenkins CI/CD (using Docker)

**Question type:** Put a Node app on GitHub. On each push Jenkins builds, tests and deploys it.

Files: `server.js` (the `greet()` function + web server on port 3000), `test.js` (one test), `package.json`, `Dockerfile`, `Jenkinsfile`.

`require.main === module` in `server.js` means "only start the server when I run `node server.js`". When `test.js` loads the file, only `greet()` is used and no server starts.

## Words
1. **CI**: every push is built and tested automatically.
2. **CD**: if tests pass, it is deployed automatically.
3. **`npm test`**: runs the `test` script in `package.json` (here `node test.js`).
4. **assert**: Node's built-in check. If the value is wrong, it throws an error and the test fails.

Why Docker here: Jenkins doesn't need Node installed. Node runs inside the container, both for the test and the deploy.

## Steps
Jenkins install, Docker access and the ngrok webhook are the same as **Practical 6, steps 1, 2 and 5**.

1. GitHub → **New repository** → `node-cicd` → Public → **Create**. Clone it, copy the 5 files in, and push:
```powershell
git clone https://github.com/<github-user>/node-cicd.git
cd node-cicd
# copy the 5 files here
git add .
git commit -m "node app"
git push origin main
```
2. Jenkins → **New Item** → `node-cicd` → **Pipeline** → tick **GitHub hook trigger for GITScm polling** → **Pipeline script from SCM** → Git → your repo URL → branch `*/main` → **Save** → **Build Now**.
3. Stages **Build → Test → Deploy** all green. Console shows `Test passed`. Open `http://localhost:3000` → `Hello from Node CI/CD`.
4. Add the webhook on GitHub (`https://<ngrok-url>/github-webhook/`). From now on every push starts a build.

### The Jenkinsfile (short view to explain it, use the real `Jenkinsfile` file)
```groovy
stage('Build')  { sh 'docker build -t node-cicd .' }                 // make image
stage('Test')   { sh 'docker run --rm node-cicd npm test' }          // run test in a throwaway container
stage('Deploy') { sh 'docker rm -f node-cicd || true'                // remove old one
                  sh 'docker run -d --name node-cicd -p 3000:3000 node-cicd' }  // run new one
```

## Failing test → no deploy
1. In `server.js` change the text to `"Hello broken"`, then commit and push.
2. Test stage is red (`AssertionError`), and **Deploy is skipped**. The old version keeps running.
3. Put the text back, then commit and push. Everything is green again.

## Without Docker (if asked)
Install Node for Jenkins: `sudo apt install -y nodejs npm`. Use this Jenkinsfile:
```groovy
pipeline {
    agent any
    stages {
        stage('Install') { steps { sh 'npm install' } }
        stage('Test')    { steps { sh 'npm test' } }
    }
}
```
This is only CI (build + test). Deploying without Docker needs a server to copy the files to, which is why the Docker version is easier.

## Clean up
`docker rm -f node-cicd`, and delete the webhook.
