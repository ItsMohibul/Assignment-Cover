let logoDataURL = null;

// Logo upload handler
document.getElementById("collegeLogo").addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (event) {
      logoDataURL = event.target.result;
      document.getElementById("logoPreview").innerHTML =
        `<img src="${logoDataURL}" alt="Logo Preview">`;
    };
    reader.readAsDataURL(file);
  }
});

// Template selector handler
document.querySelectorAll(".template-option").forEach(option => {
  option.addEventListener("click", function () {
    document
      .querySelectorAll(".template-option")
      .forEach(opt => opt.classList.remove("active"));
    this.classList.add("active");

    const templateName = this.dataset.template;
    document.getElementById("activeTemplateStyle").href =
      `templates/${templateName}.css`;

    // যদি প্রিভিউ থাকে তাহলে আপডেট করুন
    if (document.getElementById("coverPagePreview")) {
      generatePreview();
    }
  });
});

// Form submission handler
document
  .getElementById("coverPageForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    generatePreview();
  });

function generatePreview() {
  const data = {
    collegeName: document.getElementById("collegeName").value,
    departmentName: document.getElementById("departmentName").value,
    assignmentTitle: document.getElementById("assignmentTitle").value,
    studentName: document.getElementById("studentName").value,
    rollNumber: document.getElementById("rollNumber").value,
    session: document.getElementById("session").value,
    courseTitle: document.getElementById("courseTitle").value,
    courseCode: document.getElementById("courseCode").value,
    professorName: document.getElementById("professorName").value,
    professorDepartment: document.getElementById("professorDepartment").value,
    professorCollege: document.getElementById("professorCollege").value,
    submissionDate: formatDate(document.getElementById("submissionDate").value)
  };

  // একটিভ টেমপ্লেট চেক করুন
  const activeTemplate = document.querySelector(".template-option.active")
    .dataset.template;

  const previewHTML = `
                <div id="coverPagePreview" class="template-${activeTemplate}">
                    <div class="inner-border">
                        <div class="logo-section">
                            ${logoDataURL ? `<img src="${logoDataURL}" alt="College Logo">` : ""}
                            <div class="college-name">${data.collegeName}</div>
                            <div class="department-name">${data.departmentName}</div>
                        </div>

                        <div class="title-section">
                            <div class="title-heading">Assignment on:</div>
                            <div class="title-content">Course Title: ${data.courseTitle}</div>
                            <div class="title-content">Course Code: ${data.courseCode}</div>
                            <div class="title-heading-2">Assignment Title:</div>
                            <div class="title-content">${data.assignmentTitle
                              .split("\n")
                              .map(line => `➢ ${line}`)
                              .join("<br>")}</div>
                        </div>

                        <div class="submitted-by">
                            <div class="section-heading">Submitted by</div>
                            <div class="info-line">Name&nbsp;&nbsp;&nbsp;&nbsp;: ${data.studentName}</div>
                            <div class="info-line">Roll&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${data.rollNumber}</div>
                            <div class="info-line">Session : ${data.session}</div>
                            <div class="info-line">${data.departmentName}</div>
                            <div class="info-line">${data.collegeName}</div>
                        </div>

                        <div class="submitted-to">
                            <div class="section-heading">Submitted To</div>
                            <div class="info-line">${data.professorName}</div>
                            <div class="info-line">${data.professorDepartment}</div>
                            <div class="info-line">${data.professorCollege}</div>
                        </div>

                        <div class="submission-date">
                            Date of Submission: ${data.submissionDate}
                        </div>
                    </div>
                </div>
            `;

  document.getElementById("preview").innerHTML = previewHTML;
  document.getElementById("downloadBtn").style.display = "block";
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = date.toLocaleString("en-US", { month: "long" });
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

// Download PDF handler
document
  .getElementById("downloadBtn")
  .addEventListener("click", async function () {
    const coverPage = document.getElementById("coverPagePreview");
    const button = this;

    button.innerHTML = "<span>⏳ Generating PDF...</span>";
    button.disabled = true;

    try {
      const canvas = await html2canvas(coverPage, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff"
      });

      const imgData = canvas.toDataURL("image/png");
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      pdf.save("Assignment_Cover_Page.pdf");

      button.innerHTML = "<span>✅ Downloaded!</span>";
      setTimeout(() => {
        button.innerHTML = "<span>⬇️ Download PDF</span>";
        button.disabled = false;
      }, 2000);
    } catch (error) {
      console.error("Error generating PDF:", error);
      button.innerHTML = "<span>❌ Error! Try Again</span>";
      setTimeout(() => {
        button.innerHTML = "<span>⬇️ Download PDF</span>";
        button.disabled = false;
      }, 2000);
    }
  });
