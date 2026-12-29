

export type AuthUser = {
	id : string;
	username : string;
	email : string;
	password : string | null;
	createdAt : Date;
	updatedAt : Date;
}

export type AuthUserSocialAccount = {
	id : string;
	userId : string;
	provider : "google" | "github";
	accountId : string;
	createdAt : Date;
}
