const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const searchInput = document.getElementById("searchInput");

if (!currentUser) {
    window.location.href = "login.html";
} else {
    document.getElementById("welcome").innerText = "Welcome " + (currentUser.name || "admin");
    loadUsers();
}

document.getElementById("logoutBtn").addEventListener("click", logout);
searchInput.addEventListener("input", displayUsers);

function loadUsers() {
    const users = localStorage.getItem("dummyUsers");
    if (!users) {
        const dummyUsers = [
            { id: 1, name: "Santosh Sharma", email: "santosh@mail.com", city: "delhi" },
            { id: 2, name: "Rohan Mathur", email: "rohan@mail.com", city: "pune" },
            { id: 3, name: "Priyanshi", email: "priya@mail.com", city: "Chennai" }
        ];
        localStorage.setItem("dummyUsers", JSON.stringify(dummyUsers));
    }
    displayUsers();
}

function displayUsers() {
    const users = JSON.parse(localStorage.getItem("dummyUsers")) || [];
    const query = searchInput.value.trim().toLowerCase();
    const table = document.getElementById("userTable");
    table.innerHTML = "";

    document.getElementById("totalUsers").innerText = users.length;

    const filteredUsers = users.filter((user) => {
        const name = (user.name || "").toLowerCase();
        const email = (user.email || "").toLowerCase();
        const city = (user.city || "").toLowerCase();
        return name.includes(query) || email.includes(query) || city.includes(query);
    });

    if (filteredUsers.length === 0) {
        document.getElementById("emptyMessage").innerText = query
            ? "No matching user found"
            : "No User Available";
        return;
    }

    document.getElementById("emptyMessage").innerText = "";

    filteredUsers.forEach((user) => {
        const row = `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.city}</td>
                <td>
                    <button type="button" class="btn action-btn edit-btn" onclick="editUser(${user.id})">Edit</button>
                    <button type="button" class="btn action-btn delete-btn" onclick="deleteUser(${user.id})">Delete</button>
                </td>
            </tr>
        `;
        table.innerHTML += row;
    });
}

function deleteUser(id) {
    const result = confirm("Are you sure you want to delete this record?");
    if (!result) return;

    let users = JSON.parse(localStorage.getItem("dummyUsers")) || [];
    users = users.filter((user) => user.id !== id);
    localStorage.setItem("dummyUsers", JSON.stringify(users));
    displayUsers();
    alert("User deleted");
}

function editUser(id) {
    const users = JSON.parse(localStorage.getItem("dummyUsers")) || [];
    const user = users.find((u) => u.id === id);
    if (!user) return;

    const newName = prompt("Enter Name:", user.name);
    if (newName === null) return;

    const newCity = prompt("Enter City:", user.city);
    if (newCity === null) return;

    if (newName.trim() === "" || newCity.trim() === "") {
        alert("Name and city cannot be empty");
        return;
    }

    user.name = newName.trim();
    user.city = newCity.trim();

    localStorage.setItem("dummyUsers", JSON.stringify(users));
    displayUsers();
    alert("User updated");
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
}