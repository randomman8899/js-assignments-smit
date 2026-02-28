// Global array to store user objects
let users = [];

// 1. Constructor Function for User (Chapter 70-75 concepts)
function User(first, last, email, dob) {
    this.firstName = first;
    this.lastName = last;
    this.email = email;
    this.dob = dob;
}

// 2. Add User Function
function addUser() {
    const fName = document.getElementById('firstName').value;
    const lName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const dob = document.getElementById('dob').value;

    if (!fName || !lName || !email || !dob) {
        alert("Please fill all fields!");
        return;
    }

    const newUser = new User(fName, lName, email, dob);
    users.push(newUser);
    
    document.getElementById('output').innerHTML = `<p class="text-success">User <b>${fName}</b> added successfully!</p>`;
    document.getElementById('userForm').reset();
}

// 3. Show Image Function
function showImage() {
    const output = document.getElementById('output');
    output.innerHTML = `<img src="https://picsum.photos/400/200" alt="Random" class="img-fluid rounded shadow-sm">`;
}

// 4. Show Table Function
function showTable() {
    const output = document.getElementById('output');
    if (users.length === 0) {
        output.innerHTML = `<p class="text-danger">No users found. Please add a user first!</p>`;
        return;
    }

    let tableHTML = `
        <table class="table table-striped table-bordered mt-3">
            <thead class="table-dark">
                <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Date of Birth</th>
                </tr>
            </thead>
            <tbody>
    `;

    users.forEach(user => {
        tableHTML += `
            <tr>
                <td>${user.firstName}</td>
                <td>${user.lastName}</td>
                <td>${user.email}</td>
                <td>${user.dob}</td>
            </tr>
        `;
    });

    tableHTML += `</tbody></table>`;
    output.innerHTML = tableHTML;
}

// 5. Print Users in Console
function printUsers() {
    if (users.length === 0) {
        console.log("No users in the list.");
        alert("Check console: No users found.");
    } else {
        console.table(users);
        alert("User list has been printed to the console (F12).");
    }
}

// 6. Clear Output
function clearOutput() {
    document.getElementById('output').innerHTML = "";
}