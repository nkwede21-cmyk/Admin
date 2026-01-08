   (function(){
            emailjs.init("00qh4R82wh8nzyt_t") 
             })
        async function sendEmail(){
            const recipient = document.getElementById("recipient").value;
            const subject = document.getElementById("subject").value;
            const message = document.getElementById("message").value;
            
            if (!recipient || !subject || !message){
                alert("Please fill in all fields");
                return false;
            }

            const templateParams = {
                to_email: recipient,
                subject: subject,
                message: message
            };

            try {
                const response = await emailjs.send('service_7lc6ehr', 'template_e4y7qqe', templateParams);
                alert("Email sent successfully!");
                console.log('SUCCESS!', response.status, response.text);
                
                // Clear the form
                document.getElementById("recipient").value = "";
                document.getElementById("subject").value = "";
                document.getElementById("message").value = "";
                
                return false;
            } catch (error) {
                alert("Failed to send Email. Please try again.");
                console.log('FAILED...', error);
                document.getElementById("recipient").value = "";
                document.getElementById("subject").value = "";
                document.getElementById("message").value = "";
                return false
            }

        }
        document.addEventListener("DOMContentLoaded",()=>{
            const percentagetxt=document.querySelector(".percentage");
            let percentage=50
            let months=1
            const interval=setInterval(()=>{
                if(percentage<100){
                    percentage++
                    // progressBar.style.width=`${percentage}%`
                    percentagetxt.textContent=`${percentage}%`
                }else{
                    clearInterval(interval)
                }
            },30)
            
        })
        document.addEventListener("DOMContentLoaded",()=>{
            const progressBar=document.querySelector(".months");
            let months=1
            const interval=setInterval(()=>{
                if(months<8){
                    months++
                    // progressBar.style.width=`${percentage}%`
                    progressBar.textContent=`${months}+`
                }else{
                    clearInterval(interval)
                }
            },70)
            
        })
          document.addEventListener("DOMContentLoaded",()=>{
            const progress =document.querySelector(".project");
            let project =1
            const interval=setInterval(()=>{
                if(project<5){
                   project ++
                    // progressBar.style.width=`${percentage}%`
                    progress.textContent=`${project}+`
                }else{
                    clearInterval(interval)
                }
            },100)
            
        })