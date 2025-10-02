document.getElementById("reportForm").addEventListener("submit", function(event){
    event.preventDefault();

    const report = {
        category: document.getElementById("category").value,
        description: document.getElementById("description").value,
        location: document.getElementById("address").value,
        email: document.getElementById("email").value,
        photo: document.getElementById("photo").value,
        name: document.getElementById("name").value
    }

    console.log("Report Submitted:", report);

    alert("Report submitted successfully!");

});