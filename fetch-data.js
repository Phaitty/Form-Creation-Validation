async function fetchUserData() {
    // ---- Define API URL ----
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';

    // ---- Select the data container ----
    const dataContainer = document.getElementById('api-data');

    try {
        // ---- Fetch data ----
        const response = await fetch(apiUrl);
        const users = await response.json();

        // ---- Clear loading message ----
        dataContainer.innerHTML = '';

        // ---- Create user list ----
        const userList = document.createElement('ul');

        users.forEach(user => {
            const li = document.createElement('li');
            li.textContent = user.name; // display user name
            userList.appendChild(li);
        });

        // ---- Add list to page ----
        dataContainer.appendChild(userList);

    } catch (error) {
        // ---- Display error message ----
        dataContainer.innerHTML = '';
        dataContainer.textContent = 'Failed to load user data.';
        console.error(error);
    }
}

// ---- Run when DOM loads ----
document.addEventListener('DOMContentLoaded', fetchUserData);
