let currentUser = null;
  let selectedSeats = [];
  let seatData = []; 

  document.getElementById("userForm").addEventListener("submit", function(e) {
    e.preventDefault();
  
    
    const name = document.getElementById("name").value.trim();
    const surname = document.getElementById("surname").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const phone = document.getElementById("phone").value.trim();
    const age = parseInt(document.getElementById("age").value.trim());
  
   
    const role = (email === "admin@admin.com") ? "admin" : "user";
    const price = (age < 18 || age >= 65) ? 10 : (age < 26 ? 15 : 25);
  
    currentUser = { name, surname, email, phone, age, role, price };
  
 
    const adminPanel = document.getElementById("adminPanel");
    if (role === "admin") {
      adminPanel.style.display = "block";
    } else {
      adminPanel.style.display = "none";
    }
  
  
    document.querySelectorAll('.seat.selected').forEach(seat => {
      seat.classList.remove('selected');
    });
    selectedSeats = [];
  
    
    const reservationInfo = document.getElementById("reservationInfo");
    reservationInfo.innerHTML = `
      <p><strong>${name} ${surname}</strong> (${role})</p>
      <p>Selected seats: <span id="seatList">-</span></p>
      <p>Total price: $<span id="totalPrice">0</span></p>
    `;
    document.querySelectorAll('.seat').forEach(seat => {
        seat.dataset.price = currentUser.price;
      });

    
  });
  

function createSeats() {
  const rows = parseInt(document.getElementById("rows").value);
  const cols = parseInt(document.getElementById("cols").value);
  const container = document.getElementById("seatContainer");
  container.innerHTML = "";
  selectedSeats = [];

  for (let r = 0; r < rows; r++) {
    document.getElementById("seatTitle").style.display = "block";
document.getElementById("seatInfo").style.display = "block";

    const rowDiv = document.createElement("div");
rowDiv.style.display = "flex";
rowDiv.style.justifyContent = "center"; 
rowDiv.style.flexWrap = "wrap";          
rowDiv.style.gap = "5px";
 

    for (let c = 0; c < cols; c++) {
      const seat = document.createElement("div");
      seat.classList.add("seat");
      seat.dataset.row = r;
      seat.dataset.col = c;
      seat.dataset.price = currentUser.price;
      seat.textContent = String.fromCharCode(65 + r) + (c + 1);

      seat.addEventListener("click", function () {
        const seatId = seat.textContent;
        if (seat.classList.contains("selected")) {
          seat.classList.remove("selected");
          selectedSeats = selectedSeats.filter(s => s !== seatId);
        } else {
          seat.classList.add("selected");
          selectedSeats.push(seatId);
        }
        updateReservation();
      });

      rowDiv.appendChild(seat);
    }

    container.appendChild(rowDiv);
  }
}

  function updateReservation() {
    document.getElementById("seatList").textContent = selectedSeats.join(", ");
    document.getElementById("totalPrice").textContent = selectedSeats.length * currentUser.price;
  }

function confirmReservation() {
  if (!currentUser) {
    alert("Please enter your user information first.");
    return;
  }
  if (selectedSeats.length === 0) {
    alert("Please select at least one seat.");
    return;
  }

  const seatList = selectedSeats.join(", ");
  const total = selectedSeats.length * currentUser.price;

  const message = `
Dear ${currentUser.role === "admin" ? "Admin Manager" : currentUser.name + " " + currentUser.surname}
${seatList}
Total amount is $${total}

Would you like to complete your purchase?`;

  const confirmed = confirm(message);

  if (confirmed) {
    alert("reservation completed successfully ✅");
  } else {
    alert("reservation canceled❌");
  }
}
