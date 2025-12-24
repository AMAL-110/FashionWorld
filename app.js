
// app.js 
document.addEventListener("DOMContentLoaded", () => { 
  const registrationForm = document.getElementById("registration-form"); 
  const statusEl = document.getElementById("registration-status"); 
 
  // Helper to show status messages under the form 
  function showStatus(type, message) { 
    if (!statusEl) return; 
    statusEl.className = "status" + (type || ""); 
    statusEl.textContent = message; 
  } 
 
  // ===== Registration form submit handler ===== 
  if (registrationForm) { 
    registrationForm.addEventListener("submit", async (event) => { 
      // Prevent normal form submit (page reload) 
      event.preventDefault(); 
 
      showStatus("info", "Submitting your registration..."); 
 
      // Read values from the form inputs 
      const fullName = document.getElementById("fullName").value.trim(); 
      const era = document.getElementById("era").value; 
      const reason = document.getElementById("reason").value.trim(); 
 
      // Basic front-end validation 
      if (!fullName || !era || !reason) { 
        showStatus( 
          "error", 
          "Please fill in all fields" 
        ); 
        return; 
      } 
 
      // An object (when using Postman) 
      const registrationData = { 
        fullName,
        era, 
        reason, 
      }; 
      //register
 
      try { 
        const response = await fetch("http://localhost:5000/api/register", { 
 
          method: "POST", 
          headers: { 
            "Content-Type": "application/json", 
          }, 
          body: JSON.stringify(registrationData), 
        }); 
 
        // Try to parse JSON response (may fail if server error) 
        const data = await response.json().catch(() => ({})); 
 
        if (!response.ok) { 
          const msg = data.message || "Failed to submit registration."; 
          throw new Error(msg); 
        } 
 
        // Success: show message and clear form 
        showStatus("success", data.message || "Registration saved successfully."); 
        registrationForm.reset(); 
      } catch (err) { 
        console.error("Error sending registration:", err); 
        showStatus("error", "Error: " + err.message); 
      } 
    }); 
  } 
 
  console.log("CS3810T front-end app.js loaded"); 
});