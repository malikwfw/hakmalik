export function load({ cookies }) {
    // Clear authentication tokens
    cookies.delete('authToken', { path: '/' });
    
    return {
        status: 303,
        redirect: '/login'
    };
}
