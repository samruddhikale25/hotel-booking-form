document.getElementById("bookingForm").addEventListener("submit",function(e){

e.preventDefault()

let checkin=document.getElementById("checkin").value
let checkout=document.getElementById("checkout").value
let message=document.getElementById("message")

if(checkin=="" || checkout==""){

message.innerHTML="Please select both dates"
message.style.color="red"
return

}

if(new Date(checkout)<=new Date(checkin)){

message.innerHTML="Check-out date must be after check-in date"
message.style.color="red"
return

}

message.innerHTML="Booking Successful!"
message.style.color="green"

})