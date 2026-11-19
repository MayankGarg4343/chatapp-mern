pipeline {
    agent any

    options {
        timestamps()
        timeout(time: 30, unit: 'MINUTES')
    }

    environment {
        REGISTRY              = "dockercontainerpractice-gdfvepeggefmdwes.azurecr.io"
        ACR_NAME              = "dockercontainerpractice"
        AZURE_SUBSCRIPTION_ID = "06bd843a-1daf-42de-8098-16a83d65f23a"
        RESOURCE_GROUP        = "docker-practice"
        DEPLOY_HOST           = "20.2.91.198"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Set Image Tag') {
            steps {
                script {
                    env.IMAGE_TAG = sh(
                        script: 'git rev-parse --short=12 HEAD',
                        returnStdout: true
                    ).trim()

                    env.API_IMAGE = "${env.REGISTRY}/chatapp-api:${env.IMAGE_TAG}"
                    env.FRONTEND_IMAGE = "${env.REGISTRY}/chatapp-frontend:${env.IMAGE_TAG}"

                    echo "Image tag:      ${env.IMAGE_TAG}"
                    echo "API Image:      ${env.API_IMAGE}"
                    echo "Frontend Image: ${env.FRONTEND_IMAGE}"
                }
            }
        }

        stage('Validate Project Files') {
            steps {
                sh '''
                    set -e
                    test -f backend/Dockerfile
                    test -f backend/server.js
                    test -f frontend/Dockerfile
                    test -f frontend/nginx.conf
                    test -f deploy/compose.yaml

                    # The MongoDB container must be defined in the compose file
                    grep -Eq "image:[[:space:]]*mongo:" deploy/compose.yaml \
                        || { echo "ERROR: no mongo image service found in deploy/compose.yaml"; exit 1; }

                    # Safety checks: the database must have a password and must not be published to the internet
                    grep -q "MONGO_INITDB_ROOT_PASSWORD" deploy/compose.yaml \
                        || { echo "ERROR: deploy/compose.yaml has no MONGO_INITDB_ROOT_PASSWORD (database would run without auth)"; exit 1; }
                    if grep -Eq '27017:27017' deploy/compose.yaml; then
                        echo "ERROR: deploy/compose.yaml publishes port 27017; remove the ports section from the database service"
                        exit 1
                    fi

                    echo "All required MERN project and Docker files found."
                '''
            }
        }

        stage('Build & Test Verification') {
            steps {
                sh '''
                    set -e
                    echo "Verifying backend Node.js syntax..."
                    docker run --rm \
                        -v "$WORKSPACE/backend:/app" \
                        -w /app \
                        node:22-alpine \
                        sh -c "node --check server.js && node --check src/app.js && echo 'Backend syntax OK'"

                    echo "Verifying frontend build compilation..."
                    docker run --rm \
                        -v "$WORKSPACE/frontend:/app" \
                        -w /app \
                        node:22-slim \
                        sh -c "npm ci && npm run build && echo 'Frontend build OK'"
                '''
            }
        }

        stage('Build Docker Images') {
            steps {
                sh '''
                    set -e
                    echo "Building backend container image..."
                    docker build \
                        -f backend/Dockerfile \
                        -t "$API_IMAGE" backend/

                    echo "Building frontend container image..."
                    docker build \
                        -f frontend/Dockerfile \
                        -t "$FRONTEND_IMAGE" frontend/
                '''
            }
        }

        stage('Validate Frontend Nginx') {
            steps {
                sh '''
                    docker run --rm \
                        --add-host chatapp-api:127.0.0.1 \
                        --entrypoint nginx \
                        "$FRONTEND_IMAGE" -t
                '''
            }
        }

        stage('Login to Azure and Push Images') {
            steps {
                sh '''
                    set -e
                    az login --identity --allow-no-subscriptions
                    az account set --subscription "$AZURE_SUBSCRIPTION_ID"
                    az acr login --name "$ACR_NAME" --resource-group "$RESOURCE_GROUP"

                    docker push "$API_IMAGE"
                    docker push "$FRONTEND_IMAGE"

                    echo "Both ChatApp MERN images pushed successfully to ACR."
                '''
            }
        }

        stage('Transfer Deployment Files') {
            steps {
                withCredentials([
                    sshUserPrivateKey(
                        credentialsId: 'chatapp-deploy-ssh',
                        keyFileVariable: 'SSH_KEY',
                        usernameVariable: 'SSH_USER'
                    ),
                    usernamePassword(
                        credentialsId: 'chatapp-mongo-creds',
                        usernameVariable: 'MONGO_ROOT_USER',
                        passwordVariable: 'MONGO_ROOT_PASSWORD'
                    )
                ]) {
                    sh '''
                        set -e
                        SSH_OPTIONS="-i $SSH_KEY -o BatchMode=yes -o StrictHostKeyChecking=yes"

                        ssh $SSH_OPTIONS "$SSH_USER@$DEPLOY_HOST" "mkdir -p /opt/chatapp"
                        scp $SSH_OPTIONS deploy/compose.yaml "$SSH_USER@$DEPLOY_HOST:/opt/chatapp/compose.yaml"

                        # Build a temporary .env with the MongoDB credentials (never echoed to the log)
                        umask 077
                        ENV_FILE="$(mktemp)"
                        trap 'rm -f "$ENV_FILE"' EXIT
                        printf 'MONGO_ROOT_USER=%s\\nMONGO_ROOT_PASSWORD=%s\\n' \
                            "$MONGO_ROOT_USER" "$MONGO_ROOT_PASSWORD" > "$ENV_FILE"

                        scp $SSH_OPTIONS "$ENV_FILE" "$SSH_USER@$DEPLOY_HOST:/opt/chatapp/.env"
                        ssh $SSH_OPTIONS "$SSH_USER@$DEPLOY_HOST" "chmod 600 /opt/chatapp/.env"

                        echo "Deployment configuration and database credentials transferred."
                    '''
                }
            }
        }

        stage('Deploy to Azure VM') {
            steps {
                withCredentials([
                    sshUserPrivateKey(
                        credentialsId: 'chatapp-deploy-ssh',
                        keyFileVariable: 'SSH_KEY',
                        usernameVariable: 'SSH_USER'
                    )
                ]) {
                    sh '''
                        set -e
                        SSH_CMD="ssh -i $SSH_KEY -o BatchMode=yes -o StrictHostKeyChecking=yes $SSH_USER@$DEPLOY_HOST"

                        # "compose pull" fetches the app images from ACR and the mongo image from Docker Hub.
                        # The mongo_data volume keeps database data across deployments (never use "down -v").
                        $SSH_CMD "az login --identity --allow-no-subscriptions && \
                                  az account set --subscription $AZURE_SUBSCRIPTION_ID && \
                                  az acr login --name $ACR_NAME --resource-group $RESOURCE_GROUP && \
                                  cd /opt/chatapp && \
                                  REGISTRY='$REGISTRY' IMAGE_TAG='$IMAGE_TAG' docker compose -f compose.yaml pull && \
                                  REGISTRY='$REGISTRY' IMAGE_TAG='$IMAGE_TAG' docker compose -f compose.yaml up -d --remove-orphans && \
                                  docker compose -f compose.yaml ps"
                    '''
                }
            }
        }

        stage('Verify Deployment') {
            steps {
                withCredentials([
                    sshUserPrivateKey(
                        credentialsId: 'chatapp-deploy-ssh',
                        keyFileVariable: 'SSH_KEY',
                        usernameVariable: 'SSH_USER'
                    )
                ]) {
                    sh '''
                        set -e
                        SSH_CMD="ssh -i $SSH_KEY -o BatchMode=yes -o StrictHostKeyChecking=yes $SSH_USER@$DEPLOY_HOST"

                        echo "Checking MongoDB container health..."
                        for i in $(seq 1 12); do
                            STATUS=$($SSH_CMD "docker inspect -f '{{.State.Health.Status}}' chatapp-db" 2>/dev/null || echo "missing")
                            echo "MongoDB status: $STATUS (attempt $i/12)"
                            [ "$STATUS" = "healthy" ] && break
                            sleep 5
                        done
                        if [ "$STATUS" != "healthy" ]; then
                            echo "MongoDB container is not healthy. Recent logs:"
                            $SSH_CMD "docker logs chatapp-db --tail 50" || true
                            exit 1
                        fi

                        echo "Checking frontend availability..."
                        $SSH_CMD "curl -fsS --retry 12 --retry-connrefused --retry-delay 5 http://localhost/ > /dev/null"

                        echo "Checking database health endpoint..."
                        $SSH_CMD "curl -fsS --retry 12 --retry-connrefused --retry-delay 5 http://localhost/health/database"

                        echo ""
                        echo "ChatApp MERN deployment verification successful."
                    '''
                }
            }
        }
    }

    post {
        success {
            echo '=================================================='
            echo 'ChatApp MERN CI/CD pipeline completed successfully!'
            echo 'Images published to Azure ACR, MongoDB container running, deployment verified.'
            echo '=================================================='
        }

        failure {
            echo '=================================================='
            echo 'ChatApp MERN CI/CD pipeline failed. Check stage logs.'
            echo '=================================================='
        }
    }
}