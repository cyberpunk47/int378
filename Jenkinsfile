pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                bat 'docker build -t node-cicd .'
            }
        }
        stage('Test') {
            steps {
                bat 'docker run --rm node-cicd npm test'
            }
        }
        stage('Deploy') {
            steps {
                bat 'docker rm -f node-cicd || exit 0'
                bat 'docker run -d --name node-cicd -p 5000:5000 node-cicd'
            }
        }
    }
}
