
import { useState } from 'react';
import { useRouter } from 'next/router';
import { useAtom } from 'jotai';
import { Container, Form, Button, Alert } from 'react-bootstrap';

import { authenticateUser } from '../lib/authenticate';
import { getFavourites } from '../lib/userData';
import { favouritesAtom } from '../store';

export default function Login() {
    const router = useRouter();

    const [user, setUser] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);

    async function updateAtom() {
        setFavouritesList(await getFavourites());
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            const result = await authenticateUser(user, password);

            if (result) {
                await updateAtom();
                router.push('/');
            } else {
                setError('Invalid username or password.');
            }
        } catch (err) {
            setError('Unable to log in. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <Container className="mt-5">
            <h1>Login</h1>
            <p>Please enter your username and password to log in.</p>

            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>Username</Form.Label>
                    <Form.Control
                        type="text"
                        value={user}
                        onChange={(e) => setUser(e.target.value)}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </Form.Group>

                <Button
                    variant="primary"
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Logging in...' : 'Login'}
                </Button>
            </Form>
        </Container>
    );
}
