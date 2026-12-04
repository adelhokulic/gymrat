export type User = {
	id: number;
	name: string;
	username: string;
	password: string;
};

export type AuthState = {
	user: SessionUser | null;
};

export type AuthAction =
	| { type: "LOGIN"; payload: SessionUser }
	| { type: "LOGOUT" };

export type AuthContextType = {
	user: SessionUser | null;
	login: (username: string, password: string) => boolean;
	logout: () => void;
};

export type LoginFormValues = {
	username: string;
	password: string;
};
export type SessionUser = Omit<User, "password">;
