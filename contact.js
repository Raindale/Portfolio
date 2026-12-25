// Contact form through EmailJS. Load AFTER script.js.
(()=>{
// PASTE YOUR THREE EMAILJS VALUES HERE
const EMAILJS={service:"service_b5dkcgw",template:"template_ynfta91",publicKey:"fp10KvxErJYeevhIE"};// Until all three are filled in, the form keeps its old behavior.
if(!EMAILJS.service||!EMAILJS.template||!EMAILJS.publicKey)return;

const form=document.querySelector("#form"),status=document.querySelector("#status"),button=form.querySelector("button");
form.onsubmit=async e=>{
  e.preventDefault();
  if(!form.checkValidity()){status.textContent="Enter your name, a valid email and a message of at least 10 characters.";return}
  button.disabled=true;
  status.textContent="Sending…";
  try{
    const r=await fetch("https://api.emailjs.com/api/v1.0/email/send",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({service_id:EMAILJS.service,template_id:EMAILJS.template,user_id:EMAILJS.publicKey,template_params:Object.fromEntries(new FormData(form))})
    });
    if(!r.ok)throw new Error(await r.text());
    form.reset();
    status.textContent="Message sent. Thank you!";
  }catch(err){
    console.error(err);
    status.textContent="Message not sent. Please email raindalecleivemarquez@gmail.com.";
  }
  button.disabled=false;
};
})();
