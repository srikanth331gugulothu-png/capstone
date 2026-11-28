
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
                    echo "GratitudeApp CI/CD Pipeline"
                    echo "Checking repository files..."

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
    }

    post {
        success {
            echo 'GratitudeApp pipeline completed successfully.'
        }
        failure {
            echo 'GratitudeApp pipeline failed. Check the console output.'
        }
    }
}
