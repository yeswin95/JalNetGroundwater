import LoginForm from '../LoginForm';
import { useState } from 'react';

export default function LoginFormExample() {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (credentials: { username: string; password: string; role: string }) => {
    setIsLoading(true);
    // TODO: remove mock functionality
    setTimeout(() => {
      setIsLoading(false);
      console.log('Login successful:', credentials);
    }, 2000);
  };

  return (
    <LoginForm onLogin={handleLogin} isLoading={isLoading} />
  );
}