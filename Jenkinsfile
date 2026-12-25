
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


        stage('Check Jenkins Deployment Tools') {
            steps {
                sh '''
                    echo "=== JENKINS AGENT ==="
                    hostname

                    echo "=== ANSIBLE ==="
                    if command -v ansible >/dev/null 2>&1; then
                        ansible --version
                    else
                        echo "Ansible is NOT installed"
                    fi

                    echo "=== SSH ==="
                    ssh -V
                '''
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

        stage('Push Docker Images') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-gratitude-credentials',
                        usernameVariable: 'DOCKERHUB_USER',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        set -eu

                        echo "$DOCKERHUB_TOKEN" | docker login \
                            --username "$DOCKERHUB_USER" \
                            --password-stdin

                        trap 'docker logout >/dev/null 2>&1 || true' EXIT

                        for image in \
                            gratitude-client \
                            gratitude-api-gateway \
                            gratitude-entries-service \
                            gratitude-files-service \
                            gratitude-moods-api \
                            gratitude-moods-service \
                            gratitude-server-main \
                            gratitude-stats-api \
                            gratitude-stats-service
                        do
                            echo "Tagging and pushing $image"

                            docker tag "$image:1.0.0" \
                                "$DOCKERHUB_USER/$image:1.0.0"

                            docker push "$DOCKERHUB_USER/$image:1.0.0"
                        done

                        echo "All nine Docker images pushed successfully."
                    '''
                }
            }
        }
    stage('Diagnose EC2 SSH Network') {
      steps {
        sh '''
            echo "=== DNS / HOST ==="
            getent hosts 13.206.85.109 || true
            echo "=== JENKINS PUBLIC EGRESS IP ==="
            curl -4 --max-time 10 https://checkip.amazonaws.com || true

            echo "=== SSH PORT TEST ==="
            nc -vz -w 5 13.206.85.109 22
        '''
    }
}

    stage('Test Ansible EC2 Connectivity') {
    steps {
        withCredentials([
            sshUserPrivateKey(
                credentialsId: 'gratitudeapp-ec2-ssh',
                keyFileVariable: 'EC2_SSH_KEY',
                usernameVariable: 'EC2_SSH_USER'
            )
        ]) {
            sh '''
                set -eu

                KNOWN_HOSTS=$(mktemp)
                trap 'rm -f "$KNOWN_HOSTS"' EXIT

                HOST_KEY=$(ssh-keyscan -t ed25519 13.206.85.109 2>/dev/null)

                FINGERPRINT=$(printf '%s\\n' "$HOST_KEY" | ssh-keygen -lf - | awk '{print $2}')

                EXPECTED="SHA256:GW7cz4pQjRjuYCKxY0ssb2+6Umg6vn8N6fVqqcaQQ2Q"

                if [ "$FINGERPRINT" != "$EXPECTED" ]; then
                    echo "ERROR: EC2 SSH host fingerprint mismatch"
                    exit 1
                fi

                printf '%s\\n' "$HOST_KEY" > "$KNOWN_HOSTS"

                export ANSIBLE_SSH_ARGS="-o UserKnownHostsFile=$KNOWN_HOSTS -o StrictHostKeyChecking=yes"

                ansible gratitudeapp \
                    -i ansible/inventory/hosts.ini \
                    -m ping \
                    --private-key "$EC2_SSH_KEY" \
                    -e "ansible_user=$EC2_SSH_USER"
            '''
        }
    }
}

        stage('Ansible Deployment Preparation') {
            steps {
                withCredentials([
                    sshUserPrivateKey(
                        credentialsId: 'gratitudeapp-ec2-ssh',
                        keyFileVariable: 'EC2_SSH_KEY',
                        usernameVariable: 'EC2_SSH_USER'
                    )
                ]) {
                    sh '''
                        set -eu
                        KNOWN_HOSTS=$(mktemp)
                        trap 'rm -f "$KNOWN_HOSTS"' EXIT

                        HOST_KEY=$(ssh-keyscan -t ed25519 13.206.85.109 2>/dev/null)
                        FINGERPRINT=$(printf '%s\n' "$HOST_KEY" | ssh-keygen -lf - | awk '{print $2}')
                        EXPECTED="SHA256:GW7cz4pQjRjuYCKxY0ssb2+6Umg6vn8N6fVqqcaQQ2Q"

                        if [ "$FINGERPRINT" != "$EXPECTED" ]; then
                            echo "ERROR: EC2 SSH host fingerprint mismatch"
                            exit 1
                        fi

                        printf '%s\n' "$HOST_KEY" > "$KNOWN_HOSTS"
                        export ANSIBLE_SSH_ARGS="-o UserKnownHostsFile=$KNOWN_HOSTS -o StrictHostKeyChecking=yes"

                        ansible-playbook -i ansible/inventory/hosts.ini ansible/playbooks/deploy-gratitudeapp.yml --private-key "$EC2_SSH_KEY" -e "ansible_user=$EC2_SSH_USER"




                    '''
                }
            }
        }

    }

    post {
        success {
            echo 'All GratitudeApp Docker images built and pushed successfully.'
        }
        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}
