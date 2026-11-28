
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
                    test -f docker-compose.yml
                    test -f client/Dockerfile
                    test -f services/api-gateway/Dockerfile
                    test -f services/entries-service/Dockerfile
                    test -f services/moods-service/Dockerfile
                    test -f services/stats-service/Dockerfile
                    echo "Source verification successful."
                '''
            }
        }

        stage('Build Entries Service Image') {
            steps {
                sh '''
                    docker build \
                      -f services/entries-service/Dockerfile \
                      -t gratitude-entries-service:jenkins-test \
                      .
                '''
            }
        }
    }

    post {
        success {
            echo 'GratitudeApp CI pipeline completed successfully.'
        }
        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}
