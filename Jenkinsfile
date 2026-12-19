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
            }
        }