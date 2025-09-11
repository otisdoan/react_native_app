export interface LoginFormType {
  phone: string;
  password_login: string;
}

export interface RegisterFormType {
  full_name: string;
  phone: string;
  email: string;
  password: string;
  confirm_password: string;
  date_of_birth: string;
  gender: "male" | "female" | "other";
}
