import React from 'react';
import AuthForm from './components/AuthForm/AuthForm';

const Login = () => {
  const fields = [
    { id: 'email', label: 'Email', type: 'email', placeholder: 'Enter email address' },
    { id: 'password', label: 'Password', type: 'password', placeholder: 'Enter password' }
  ];

  const handleLogin = (data) => {
    console.log('Logging in with:', data);
    return new Promise((resolve) => setTimeout(resolve, 1500));
  };

  return (
    <AuthForm
      title="Log in to continue"
      fields={fields}
      submitText="Log in"
      onSubmit={handleLogin}
      footerText="Can't log in?"
      footerLink="/signup"
      footerLinkText="Create an account"
      showSocialAuth={true}
    />
  );
};

export default Login;
