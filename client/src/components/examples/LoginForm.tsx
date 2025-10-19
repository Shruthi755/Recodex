import { LoginForm } from "../LoginForm";

export default function LoginFormExample() {
  return (
    <LoginForm 
      onLogin={(participant) => console.log("Login:", participant)} 
    />
  );
}
