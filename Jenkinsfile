pipeline {
    agent any

    environment {
        IMAGE_NAME = 'novashop-jenkins-demo:latest'
        STAGING_HOST = 'ubuntu@54.165.84.140'
        CONTAINER_NAME = 'novashop-demo-app'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $IMAGE_NAME .'
            }
        }

        stage('Deploy to Staging') {
            steps {
                sshagent(credentials: ['staging-server-ssh']) {
                    sh '''
                    docker save "$IMAGE_NAME" | ssh -o StrictHostKeyChecking=no "$STAGING_HOST" "docker load && (docker stop $CONTAINER_NAME 2>/dev/null || true) && (docker rm $CONTAINER_NAME 2>/dev/null || true) && docker run -d --name $CONTAINER_NAME -p 3000:3000 $IMAGE_NAME"
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully.'
        }
        failure {
            echo 'Pipeline failed. Check the build logs.'
        }
    }
}
