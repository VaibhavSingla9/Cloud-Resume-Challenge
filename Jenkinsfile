    pipeline{
        agent any

        stages{
            stage("checkout"){
                steps{
                    git branch: "main",
                        url: "https://github.com/VaibhavSingla9/Cloud-Resume-Challenge.git"
                    }
                }

                stage("Validate Website Files"){
                    steps{
                        sh '''
                            test -f index.html
                            test -f style.css
                            test -f script.js
                            test -f assets/Vaibhav-Singla-Resume.pdf

                            echo "All website files are present!"
                        '''
                    }
                }


stage('AWS Authentication') {
    steps {
        withCredentials([
            usernamePassword(
                credentialsId: 'aws-s3-credentials',
                usernameVariable: 'AWS_ACCESS_KEY_ID',
                passwordVariable: 'AWS_SECRET_ACCESS_KEY'
            )
        ]) {
            sh '''
                export AWS_DEFAULT_REGION=ap-south-1
                aws sts get-caller-identity
            '''
        }
    }
}

            }
        }