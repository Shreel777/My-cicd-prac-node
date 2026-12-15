
pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'shreel1928/my-node-app-prac:1.0.0.26060009'
        APP_CONTAINER = 'node-cicd-app'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code'
                checkout scm
            }
        }

        stage('Build and Test') {
            steps {
                echo 'Building and testing Node.js application'
                sh 'chmod +x build-and-test.sh'
                sh './build-and-test.sh'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker image'
                sh 'docker build -t $DOCKER_IMAGE:$BUILD_NUMBER .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-credentials',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh '''
                        set +x
                        echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
                        docker push $DOCKER_IMAGE:$BUILD_NUMBER
                        docker logout
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying Node.js application'

                sh '''
                    docker rm -f $APP_CONTAINER || true

                    docker run -d \
                        --name $APP_CONTAINER \
                        -p 3007:3000 \
                        $DOCKER_IMAGE:$BUILD_NUMBER
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'CI/CD Pipeline failed!'
        }
    }
}

