let date=new Date().getFullYear()
document.getElementById("Date").innerHTML="Year:"+date;

function validateForm() {
      let name = document.getElementById("name").value;
      let email = document.getElementById("email").value;
      let message = document.getElementById("message").value;

      if (name === "" || email === "" || message === "") {
        alert("Please fill all fields!");
        return false;
      }

      if (email.indexOf("@") === -1) {
        alert("Invalid Email!");
        return false;
      }

      alert("Form submitted successfully!");
      return true;
    }

function checkStock(stock,button)
 {
let btn= document.querySelector( '#' + button);
let stk = document.querySelector('#' +stock);
    
let quantity = parseInt(stk.textContent);

    if (quantity > 0) {
        btn.innerText = "In Stock";
    } else {
        btn.innerText = "Out of Stock";
    }
}
function sendMessage() {
  let input = document.getElementById("user-input");
  let message = input.value.trim();
  let chatWindow = document.getElementById("chat-window");
 

    
 if (message === "") return; 


  chatWindow.innerHTML += "<div><b>You:</b> " + message + "</div>";

  
  chatWindow.innerHTML += "<div><b>Bot:</b> Thanks for your message! We will get back to you.</div>";

  
  chatWindow.scrollTop = chatWindow.scrollHeight;

  
  input.value = "";
}
