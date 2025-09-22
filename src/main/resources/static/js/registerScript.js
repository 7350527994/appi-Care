document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault(); // stop the form from reloading the page

  // Collect form data
  const user = {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value,
    username: document.getElementById("username").value,
    password: document.getElementById("password").value
  };

  try {
    // Call your backend signup API
    const response = await fetch("http://localhost:8080/api/users/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user)
    });

    if (response.ok) {
      const data = await response.json();
      //console.log("Saved user:", data);
      //alert(data.message);
      popup.success(data.message, {
                onConfirm: () => {
                    window.location.href = '/login'; // Redirect after OK is clicked
                }
            });
    } else {
        alert("Signup failed.");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Error occured.");
  }
});
