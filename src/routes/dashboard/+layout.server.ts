import { redirect } from '@sveltejs/kit';
import jwt from 'jsonwebtoken';
import type { RequestEvent } from '@sveltejs/kit';

const SECRET_KEY = 'NprVhfhyaZzUT7O9TSiEQyWXBFl1ZR4RM7oTl5S8yuSJT4LnO1T154Lc6X4UjtUG';

export function load({ cookies }: RequestEvent) {
    const token = cookies.get('authToken');

    if (!token) {
        throw redirect(303, '/login'); 
    }

    try {
        jwt.verify(token, SECRET_KEY);
    } catch (error) {
        throw redirect(303, '/login');
    }

    return {};
}
