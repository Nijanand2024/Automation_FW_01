
pipeline {
    agent any

    stages {

        stage('Checkout GitHub Code') {
            steps {
                echo 'Checking out automation framework'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing npm dependencies'
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browser') {
            steps {
                echo 'Installing Chromium browser'
                bat 'npx playwright install chromium'
            }
        }

        stage('Execute Automation Tests') {
            steps {
                echo 'Running Playwright automation tests'
                bat 'npx playwright test --reporter=html'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**',
                allowEmptyArchive: true
        }

        success {
            echo 'Automation execution successful!'
        }

        failure {
            echo 'Automation execution failed!'
        }
    }
}
