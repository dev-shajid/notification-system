import jwt from "jsonwebtoken";
import { AuthKit, CredentialsStrategy } from "auth-pipeline";
import { env } from "../../config/env";
import { userRepository } from "./user.repository";

const credentialsStrategy = new CredentialsStrategy({
    verify: async ({ email, password }) => {
        const user = await userRepository.findByEmail(email);
        if (!user) return null;

        const valid = await CredentialsStrategy.compare(password, user.password_hash);
        if (!valid) return null;

        return {
            id: user.id,
            email: user.email,
            name: user.name,
            picture: null,
            emailVerified: true,
        };
    },
});

const authKit = new AuthKit({
    strategies: { credentials: credentialsStrategy },
    onAuthenticate: async ({ user }, _req, res) => {
        const token = jwt.sign({ userId: user.id }, env.jwtSecret, { expiresIn: "7d" });

        res.status(200).json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
            token,
        });
    },
    onError: (err, _req, res) => {
        res.status(err.status ?? 500).json({
            error: err.message,
            code: err.code,
        });
    },
});

export const loginWithCredentials = authKit.complete("credentials");