pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                url: 'https://github.com/kavyasree011/nexa-ai-devops-kubernetes.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t nexa-ai:latest .'
            }
        }

        stage('Verify Docker Image') {
            steps {
                sh 'docker images nexa-ai'
            }
        }
    }
}
