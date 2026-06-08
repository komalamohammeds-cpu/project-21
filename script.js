let requestId = 1;

const statuses = [
    "Branch Request",
    "Manager Approval",
    "Checkbook Unit Validation",
    "Printing",
    "Quality Control",
    "Distribution",
    "Branch Receipt",
    "Request Closed"
];

let currentStep = 1;

document.getElementById("requestForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const branch =
        document.getElementById("branchName").value;

    const type =
        document.getElementById("checkbookType").value;

    const quantity =
        document.getElementById("quantity").value;

    const table =
        document.querySelector("#requestTable tbody");

    const row = table.insertRow();

    row.innerHTML = `
        <td>${requestId++}</td>
        <td>${branch}</td>
        <td>${type}</td>
        <td>${quantity}</td>
        <td>Pending Approval</td>
    `;

    document.getElementById("requestForm").reset();

    alert("Checkbook Request Submitted Successfully");
});

document.getElementById("nextBtn")
.addEventListener("click", function(){

    if(currentStep < statuses.length){

        document
        .getElementById(`step${currentStep}`)
        .classList.remove("active");

        document
        .getElementById(`step${currentStep}`)
        .classList.add("completed");

        currentStep++;

        document
        .getElementById(`step${currentStep}`)
        .classList.add("active");

    } else {
        alert("Request Process Completed");
    }
});