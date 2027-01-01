pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                sh 'docker build -t node-cicd .'
            }
        }
        stage('Test') {
            steps {
                sh 'docker run --rm node-cicd npm test'
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker rm -f node-cicd || true'
                sh 'docker run -d --name node-cicd -p 3000:3000 node-cicd'
            }
        }
    }
}
