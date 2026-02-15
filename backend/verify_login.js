
async function login() {
    try {
        const response = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: 'admin',
                password: 'password123'
            })
        });

        if (response.ok) {
            const data = await response.json();
            console.log('Login successful! Token:', data.token);
        } else {
            const err = await response.text();
            console.error('Login failed:', response.status, err);
        }
    } catch (error) {
        console.error('Login error:', error.message);
    }
}

login();
