document.addEventListener("DOMContentLoaded", function () {

    // Select the list container where names will appear
    const userList = document.getElementById("api-data");

    // Async function to fetch and display users
    async function loadUsers() {
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            const users = await response.json();

            // Loop through the users and add each name to the list
            users.forEach(user => {
                const li = document.createElement("li");
                li.textContent = user.name;
                userList.appendChild(li);
            });

        } catch (error) {
            console.log("Error fetching users:", error);
        }
    }

    // Call the function
    loadUsers();
});
