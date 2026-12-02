pipeline {
  agent any
  environment {
    IMAGE = 'k8s-demo'
  }
  stages {
    stage('Build Image') {
      steps {
        bat 'docker build --build-arg APP_VERSION=%BUILD_NUMBER% -t %IMAGE%:%BUILD_NUMBER% .'
      }
    }
    stage('Deploy') {
      steps {
        bat 'kubectl apply -f k8s/service.yaml'
        powershell '(Get-Content k8s/deployment.yaml) -replace "IMAGE_PLACEHOLDER", "${env:IMAGE}:${env:BUILD_NUMBER}" | kubectl apply -f -'
      }
    }
    stage('Verify') {
      steps {
        bat 'kubectl rollout status deployment/demo-app --timeout=120s'
        bat 'kubectl get pods'
      }
    }
  }
}
