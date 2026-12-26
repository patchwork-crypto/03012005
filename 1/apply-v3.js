let folder_path = "/subserver/";
let streamSelect = document.getElementById("std_crs");
let courseSelect = document.getElementById("std_spl");
let collegeSelect = document.getElementById("std_clg");
let sourceContainer = document.querySelector('.source');
let referralSelect = document.getElementById("std_referral");
let otherInput = document.getElementById('std_others');
otherInput.remove();


collegeSelect.addEventListener("change", function () {
  let selectedCollege = this.value.replace(/\D/g, '');   
//  console.log(selectedCollege)
  $.ajax({
      method: "POST",
      url: folder_path+"api/admission.php",
      data:{
        selectedCollege
      },  
      success:function(result){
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
    // const nameRegex  = /^[A-Za-z ]{3,50}$/;
    const nameRegex = /^[A-Za-z. ]{3,50}$/;
    const emailRegex = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    // Get All Fields
    const nameField  = document.getElementById("std_nme");
    const emailField = document.getElementById("std_mail");
    const phoneField = document.getElementById("std_num");
    const captchaField = document.getElementById("std_cap");
    const studentReferral = document.getElementById("student-referral");
    // const empReferral = document.getElementById("emp-referral");


    // All inputs for empty validation
    const allFields = document.querySelectorAll("#admission input, #admission select");

    const ref_value = document.querySelectorAll("#student-referral input");
    
    ref_value.forEach(field => {
        field.addEventListener("input", () => emptyCheck(field));
    });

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
    //referral dropdown validation(26-12-2025)
    let other_reference_value = "";

    referralSelect.addEventListener('change', () => {

        if (referralSelect.value === "others") {
            referralSelect.style.display = "none";
            sourceContainer.appendChild(otherInput);
            other_reference_value = "others";
        } 
        else {
            referralSelect.style.display = "block";
            if (document.getElementById("std_others")) {
                otherInput.remove();
            }
            other_reference_value = referralSelect.value;
        }
        if(referralSelect.value == "Student Reference"){
            studentReferral.innerHTML='<div class="col-4"><input class="form-control ins" id="std_ref_name" placeholder="Student Name" name="stdName" type="text"></div><div class="col-4"><input class="form-control ins" id="std_ref_roll" placeholder="Student Roll No" name="stdRoll" type="text"></div><div class="col-4"><input class="form-control ins" id="std_ref_college" placeholder="College Name" name="refCollege" type="text"></div>';
        }
        else if(referralSelect.value == "Employee Reference"){
            studentReferral.innerHTML='<div class="col-4"><input class="form-control ins" id="emp_ref_name" placeholder="Employee Name" name="empName" type="text"></div><div class="col-4"><input class="form-control ins" id="emp_ref_roll" placeholder="Employee ID" name="empRoll" type="text"></div><div class="col-4"><input class="form-control ins" id="emp_ref_department" placeholder="Department" name="refDepart" type="text"></div>';
        }
        else {
            studentReferral.innerHTML='';
        }
    });
    // Form Submit
    const form = document.getElementById('admission');

    form.addEventListener('submit', async (e) => {
        // console.log(form);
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

        if(referralSelect.value.trim() == "others"){
            const other_reference_value = "others";
            const others_ref = document.getElementById("std_others");
            if (!others_ref.value.trim()) {
                toastr.error("Please fill all fields");
                return;
            }
        }

        if (referralSelect.value === "Student Reference") {
            const stdName = document.getElementById("std_ref_name");
            const stdRoll = document.getElementById("std_ref_roll");
            const stdCollege = document.getElementById("std_ref_college");

            if (!stdName.value.trim() || !stdRoll.value.trim() || !stdCollege.value.trim()) {
                toastr.error("Please fill all fields");
                return;
            }
        }

        if (referralSelect.value === "Employee Reference") {
            const empName = document.getElementById("emp_ref_name");
            const empRoll = document.getElementById("emp_ref_roll");
            const empDept = document.getElementById("emp_ref_department");

            if (!empName.value.trim() || !empRoll.value.trim() || !empDept.value.trim()) {
                toastr.error("Please fill all fields");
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

        const formData = new FormData(form);
        let selectedSource = referralSelect.value;
        let otherText = "";
        if (selectedSource === "others") {
            otherText = document.getElementById("std_others").value.trim();
        }
        formData.append("referral_source", selectedSource);
        formData.append("other_referral_text", otherText);  
        try {
            const response = await fetch(folder_path+'api/verify.php', {
                method: 'POST',
                body: formData,
                credentials: 'same-origin'
            });

            const result = await response.json();
            // console.log(result)
            if (result.status.toLowerCase().includes("success")) {
                toastr.success(result.msg);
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
            console.log(error)
            toastr.error(error);
            form.reset();
        }
    });



