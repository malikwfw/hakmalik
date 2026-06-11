import { redirect } from '@sveltejs/kit';
import type { RequestEvent } from '@sveltejs/kit';

import jwt from 'jsonwebtoken';

const SECRET_KEY = 'NprVhfhyaZzUT7O9TSiEQyWXBFl1ZR4RM7oTl5S8yuSJT4LnO1T154Lc6X4UjtUG'; // Replace with the same secret key

export async function load({ cookies }: RequestEvent) {
    const token = cookies.get('authTokenAdmin');

    if (!token) {
        throw redirect(303, 'login');
    }

    try {
        const user = jwt.verify(token, SECRET_KEY);
        return { user };
    } catch {
        throw redirect(303, 'login');
    }
}