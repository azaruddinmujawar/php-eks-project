
pipeline {
    agent any

    environment {
        AWS_REGION = 'ap-south-1'
        EKS_CLUSTER = 'dev-eks'
        NAMESPACE = 'php-app'
        IMAGE_NAME = 'php-app'
        IMAGE_TAG = "${BUILD_NUMBER}"
    }

    triggers {
        githubPush()
    }

    stages {

        stage('Git Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Docker Build') {
            steps {
                bat '''
                    docker build -t %IMAGE_NAME%:%IMAGE_TAG% .
                '''
            }
        }

       
stage('Push to Docker Hub') {
    steps {
        withCredentials([
            usernamePassword(
                credentialsId: 'dockerhub-creds',
                usernameVariable: 'DH_USER',
                passwordVariable: 'DH_TOKEN'
            )
        ]) {
            bat '''
                @echo off

                powershell -NoProfile -NonInteractive -Command "$env:DH_TOKEN | docker login -u $env:DH_USER --password-stdin"
                if errorlevel 1 exit /b 1

                docker tag %IMAGE_NAME%:%IMAGE_TAG% %DH_USER%/%IMAGE_NAME%:%IMAGE_TAG%
                if errorlevel 1 exit /b 1

                docker push %DH_USER%/%IMAGE_NAME%:%IMAGE_TAG%
                if errorlevel 1 exit /b 1

                docker logout
            '''
        }
    }
}


        stage('Connect to EKS') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'aws-creds',
                        usernameVariable: 'AWS_ACCESS_KEY_ID',
                        passwordVariable: 'AWS_SECRET_ACCESS_KEY'
                    )
                ]) {
                    bat '''
                         set AWS_DEFAULT_REGION=%AWS_REGION%
                         aws sts get-caller-identity
                         aws eks update-kubeconfig --region %AWS_REGION% --name %EKS_CLUSTER%
                         kubectl get nodes
                      '''
                }
            }
        }

        stage('Helm Deployment') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'aws-creds',
                        usernameVariable: 'AWS_ACCESS_KEY_ID',
                        passwordVariable: 'AWS_SECRET_ACCESS_KEY'
                    ),
                    usernamePassword(
                        credentialsId: 'dockerhub-creds',
                        usernameVariable: 'DH_USER',
                        passwordVariable: 'DH_TOKEN'
                    )
                ]) {
                    bat '''
                        set AWS_DEFAULT_REGION=%AWS_REGION%

                        kubectl create namespace %NAMESPACE% --dry-run=client -o yaml | kubectl apply -f -

                        helm upgrade --install php-app ./helm/php-app --namespace %NAMESPACE% --set-string image.repository=%DH_USER%/%IMAGE_NAME% --set-string image.tag=%IMAGE_TAG% --wait --atomic --timeout 5m
                    '''
                }
            }
        }

stage('Verify Pods') {
    steps {
        withCredentials([
            usernamePassword(
                credentialsId: 'aws-creds',
                usernameVariable: 'AWS_ACCESS_KEY_ID',
                passwordVariable: 'AWS_SECRET_ACCESS_KEY'
            )
        ]) {
            bat '''
                set AWS_DEFAULT_REGION=%AWS_REGION%
                kubectl get pods -n %NAMESPACE%
                kubectl get svc -n %NAMESPACE%
            '''
        }
    }
}
    }

    post {
        success {
            echo 'PHP application deployed successfully on EKS!'
        }

        failure {
            echo 'Deployment failed. Check Jenkins console.'
        }
    }
}
