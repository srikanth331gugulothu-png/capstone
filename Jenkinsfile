
pipeline {
    agent any

    options {
        timestamps()
        skipDefaultCheckout(true)
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Source') {
            steps {
                sh '''
                    set -e
                    test -f docker-compose.yml

                    for file in \
                        client/Dockerfile \
                        services/api-gateway/Dockerfile \
                        services/entries-service/Dockerfile \
                        services/files-service/Dockerfile \
                        services/moods-api/Dockerfile \
                        services/moods-service/Dockerfile \
                        services/server-main/Dockerfile \
                        services/stats-api/Dockerfile \
                        services/stats-service/Dockerfile
                    do
                        test -f "$file"
                    done

                    echo "All nine Dockerfiles verified."
                '''
            }
        }

        stage('Build Docker Images') {
            steps {
                sh '''
                    set -e

                    docker build -f client/Dockerfile \
                        -t gratitude-client:1.0.0 client

                    docker build -f services/api-gateway/Dockerfile \
                        -t gratitude-api-gateway:1.0.0 .

                    docker build -f services/entries-service/Dockerfile \
                        -t gratitude-entries-service:1.0.0 .

                    docker build -f services/files-service/Dockerfile \
                        -t gratitude-files-service:1.0.0 .

                    docker build -f services/moods-api/Dockerfile \
                        -t gratitude-moods-api:1.0.0 .

                    docker build -f services/moods-service/Dockerfile \
                        -t gratitude-moods-service:1.0.0 .

                    docker build -f services/server-main/Dockerfile \
                        -t gratitude-server-main:1.0.0 services/server-main

                    docker build -f services/stats-api/Dockerfile \
                        -t gratitude-stats-api:1.0.0 .

                    docker build -f services/stats-service/Dockerfile \
                        -t gratitude-stats-service:1.0.0 .

                    echo "All nine Docker images built successfully."
                    docker images | grep gratitude-
                '''
            }
        }
    }

    post {
        success {
            echo 'All GratitudeApp Docker images built successfully.'
        }
        failure {
            echo 'Docker image build failed. Check the console output.'
        }
    }
}
