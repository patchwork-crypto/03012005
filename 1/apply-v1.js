// EmailJS integration
var emailjs=function(e){"use strict";class t{constructor(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"Network Error";this.status=e,this.text=t}}const i={origin:"https://api.emailjs.com",blockHeadless:!1,storageProvider:(()=>{if("undefined"!=typeof localStorage)return{get:e=>Promise.resolve(localStorage.getItem(e)),set:(e,t)=>Promise.resolve(localStorage.setItem(e,t)),remove:e=>Promise.resolve(localStorage.removeItem(e))}})()},r=e=>e?"string"==typeof e?{publicKey:e}:"[object Object]"===e.toString()?e:{}:{},o=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"https://api.emailjs.com";if(!e)return;const o=r(e);i.publicKey=o.publicKey,i.blockHeadless=o.blockHeadless,i.storageProvider=o.storageProvider,i.blockList=o.blockList,i.limitRate=o.limitRate,i.origin=o.origin||t},a=async function(e,r){let o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};const a=await fetch(i.origin+e,{method:"POST",headers:o,body:r}),s=await a.text(),n=new t(a.status,s);if(a.ok)return n;throw n},s=(e,t,i)=>{if(!e||"string"!=typeof e)throw"The public key is required. Visit https://dashboard.emailjs.com/admin/account";if(!t||"string"!=typeof t)throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!i||"string"!=typeof i)throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates"},n=e=>e.webdriver||!e.languages||0===e.languages.length,l=()=>new t(451,"Unavailable For Headless Browser"),c=(e,t)=>{if((e=>!e.list?.length||!e.watchVariable)(e))return!1;((e,t)=>{if(!Array.isArray(e))throw"The BlockList list has to be an array";if("string"!=typeof t)throw"The BlockList watchVariable has to be a string"})(e.list,e.watchVariable);const i=(r=t,o=e.watchVariable,r instanceof FormData?r.get(o):r[o]);var r,o;return"string"==typeof i&&e.list.includes(i)},d=()=>new t(403,"Forbidden"),m=async(e,t,i)=>{if(!t.throttle||!i)return!1;((e,t)=>{if("number"!=typeof e||e<0)throw"The LimitRate throttle has to be a positive number";if(t&&"string"!=typeof t)throw"The LimitRate ID has to be a non-empty string"})(t.throttle,t.id);const r=t.id||e,o=await(async(e,t,i)=>{const r=Number(await i.get(e)||0);return t-Date.now()+r})(r,t.throttle,i);return o>0||(await i.set(r,Date.now().toString()),!1)},h=()=>new t(429,"Too Many Requests"),p=async(e,t,o,p)=>{const u=r(p),b=u.publicKey||i.publicKey,g=u.blockHeadless||i.blockHeadless,f=u.storageProvider||i.storageProvider,w={...i.blockList,...u.blockList},y={...i.limitRate,...u.limitRate};if(g&&n(navigator))return Promise.reject(l());if(s(b,e,t),(e=>{if(e&&"[object Object]"!==e.toString())throw"The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/"})(o),o&&c(w,o))return Promise.reject(d());if(await m(location.pathname,y,f))return Promise.reject(h());const v={lib_version:"4.4.1",user_id:b,service_id:e,template_id:t,template_params:o};return a("/api/v1.0/email/send",JSON.stringify(v),{"Content-type":"application/json"})},u=async(e,t,o,p)=>{const u=r(p),b=u.publicKey||i.publicKey,g=u.blockHeadless||i.blockHeadless,f=i.storageProvider||u.storageProvider,w={...i.blockList,...u.blockList},y={...i.limitRate,...u.limitRate};if(g&&n(navigator))return Promise.reject(l());const v=(e=>"string"==typeof e?document.querySelector(e):e)(o);s(b,e,t),(e=>{if(!e||"FORM"!==e.nodeName)throw"The 3rd parameter is expected to be the HTML form element or the style selector of the form"})(v);const j=new FormData(v);return c(w,j)?Promise.reject(d()):await m(location.pathname,y,f)?Promise.reject(h()):(j.append("lib_version","4.4.1"),j.append("service_id",e),j.append("template_id",t),j.append("user_id",b),a("/api/v1.0/email/send-form",j))};var b={init:o,send:p,sendForm:u,EmailJSResponseStatus:t};return e.EmailJSResponseStatus=t,e.default=b,e.init=o,e.send=p,e.sendForm=u,Object.defineProperty(e,"__esModule",{value:!0}),e}({});
(function(){
    emailjs.init({
      publicKey: "Ljz0Xg7DbLOM_AUcX",
    });
 })();

let streamSelect = document.getElementById("std_crs");
let courseSelect = document.getElementById("std_spl");
let collegeSelect = document.getElementById("std_clg");

collegeSelect.addEventListener("change", function () {
    let selectedCollege = this.value.replace(/\D/g, '');   

  $.ajax({
      method: "POST",
      url: "/controls/admission.php",
      data:{
        selectedCollege
      },
      success:function(result){
        // test
        let data = JSON.parse(result);  // your response

        // Load Streams
        streamSelect.innerHTML = '<option value="">Select Stream</option>';
        courseSelect.innerHTML = '<option value="">Select Course</option>';

        if (data.status === "success") {
            let streams = new Set();

            data.courses.forEach(c => streams.add(c.stream));

            streams.forEach(stream => {
              let opt = document.createElement("option");
              opt.value = stream;
              opt.textContent = stream;
              streamSelect.appendChild(opt);
            });
        }

        // On Stream Select → Load Courses
        streamSelect.addEventListener("change", function () {
            let selectedStream = this.value;

            courseSelect.innerHTML = '<option value="">Select Course</option>';

            data.courses.forEach(course => {
              if (course.stream === selectedStream) {
                    let opt = document.createElement("option");
                    opt.value = course.course_name;
                    opt.textContent = course.course_name;
                    courseSelect.appendChild(opt);
              }
            });
        });
        //test
      }
  });

});

// new logic for form with regex and empty validation with toaster
toastr.options = {
    "closeButton": true,
    "progressBar": true,
    "positionClass": "toast-bottom-left",
    "timeOut": "3000"
};

    // REGEX patterns
    const nameRegex  = /^[A-Za-z ]{3,20}$/;
    const emailRegex = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    // Get All Fields
    const nameField  = document.getElementById("std_nme");
    const emailField = document.getElementById("std_mail");
    const phoneField = document.getElementById("std_num");
    const captchaField = document.getElementById("std_cap");


    // All inputs for empty validation
    const allFields = document.querySelectorAll("#admission input, #admission select");

    // Live empty validation
    allFields.forEach(field => {
        field.addEventListener("input", () => emptyCheck(field));
        field.addEventListener("change", () => emptyCheck(field));
    });

    function emptyCheck(field) {
        if (field.value.trim() === "") {
            field.style.border = "2px solid red";
        } else {
            field.style.border = "2px solid #28a745";
        }
    }

    // Validate field by regex
    function validateRegex(field, regex, msg) {
        if (!regex.test(field.value.trim())) {
            field.style.border = "2px solid red";
            toastr.error(msg);
            return false;
        }
        field.style.border = "2px solid #28a745";
        return true;
    }

    // Form Submit
    const form = document.getElementById('admission');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Empty check
        for (const f of allFields) {
            if (f.value.trim() === "") {
                toastr.error("Please fill all fields.");
                f.style.border = "2px solid red";
                f.focus();
                return;
            }
        }

        // Regex validation
        if (!validateRegex(nameField, nameRegex, "Enter a valid name (min 3 letters).")) return;
        if (!validateRegex(emailField, emailRegex, "Enter a valid email address.")) return;
        if (!validateRegex(phoneField, phoneRegex, "Enter a valid 10-digit mobile number.")) return;

        if (captchaField.value.trim() === "") {
            toastr.error("Enter the captcha.");
            return;
        }

        // Submit form via fetch
        const formData = new FormData(form);
        try {
            const response = await fetch('/controls/verify.php', {
                method: 'POST',
                body: formData,
                credentials: 'same-origin'
            });

            const result = await response.text();
            if (result.toLowerCase().includes("success")) {
                
                
                emailjs.send("service_4lulqkm","template_7fwei6k",{
                    name: std_nme.value,
                    email: std_mail.value,
                    number: std_num.value,
                    college: std_clg.value,
                    course: std_crs.value,
                    specialization: std_spl.value
                });
                
                toastr.success(result);
                form.reset();
                setTimeout(function() {
                  window.location.reload();
                }, 3000);

                
            } else {
                toastr.error(result);
                form.reset();
                setTimeout(function() {
                  window.location.reload();
                }, 3000);
            }

        } catch (error) {
            toastr.error("Server error! Try again later.");
            form.reset();
        }
    });

