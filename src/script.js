const hamburgers = document.querySelector('.hamburger');
const menulinks = document.querySelector('.menu1');
hamburgers.addEventListener('click',  () =>  { 
    hamburgers.classList.toggle('active');
    menulinks.classList.toggle('active');

    if (hamburger.classList.contains('active')) {
        hamburger.innerHTML = '&#10005;'; // Change to "X"
    } else {
        hamburger.innerHTML = '&#9776;'; // Change back to hamburger
    }
});


// document.write(new Date().getFullYear(year));

document.getElementById('year').textContent = new Date().getFullYear();




// var emailfield = document.getElementById("email");
// emailfield.addEventListener("input", 
//     function validateEmail () {
//         var emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    
//         if (!emailfield.value.match(emailRegex)) {
//             emailfield.style.borderColor = 'red'; // Correct property: borderColor
//             return false;
//         }
    
//         emailfield.style.borderColor = 'green'; // Correct property: borderColor
//         return true;
//     }
    
// )



// var emailField = document.getElementById("email");
// var form = document.getElementById("myForm");

// // Real-time validation using 'input' event
// emailField.addEventListener("input", function () {
//     var emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

//     if (!emailField.value.match(emailRegex)) {
//         emailField.style.borderColor = 'red'; // Highlight invalid input
//     } else {
//         emailField.style.borderColor = 'green'; // Indicate valid input
//     }
// });

// // Prevent form submission if email is invalid
// form.addEventListener("submit", function (event) {
//     var emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

//     if (!emailField.value.match(emailRegex)) {
//         emailField.style.borderColor = 'red'; // Ensure red border
//         alert("Please enter a valid email address."); // Show error message
//         event.preventDefault(); // Stop form submission
//     } else {
//         emailField.style.borderColor = 'green'; // Indicate valid input
//     }
// });

