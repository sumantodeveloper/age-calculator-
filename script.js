function calculateAge() {
  let dob = document.getElementById("dob").value;
  let ageDate = document.getElementById("ageDate").value;

  if (!dob || !ageDate) {
    document.getElementById("result").innerText = "Please select both dates!";
    return;
  }

  let birth = new Date(dob);
  let target = new Date(ageDate);

 
  let diff = target - birth;

  if (diff < 0) {
    document.getElementById("result").innerText = "Age date must be after birth date!";
    return;
  }

  let years = target.getFullYear() - birth.getFullYear();
  let months = target.getMonth() - birth.getMonth();
  let days = target.getDate() - birth.getDate();

  if (days < 0) {
    months--;
    days += new Date(target.getFullYear(), target.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }


  let seconds = Math.floor(diff / 1000);
  let minutes = Math.floor(seconds / 60);
  let hours = Math.floor(minutes / 60);
  let daysTotal = Math.floor(hours / 24);
  let weeks = Math.floor(daysTotal / 7);

  document.getElementById("result").innerHTML =
    `<strong>Age Details:</strong><br>
     Years: ${years}<br>
     Months: ${months}<br>
     Days: ${days}<br>
     Weeks: ${weeks}<br>
     Total Days: ${daysTotal}<br>
     Hours: ${hours}<br>
     Minutes: ${minutes}<br>
     Seconds: ${seconds}`;
}