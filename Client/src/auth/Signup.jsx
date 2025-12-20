import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from './components/AuthForm/AuthForm';

const Signup = () => {
  const navigate = useNavigate();
  const fields = [
    { id: 'email', label: 'Email', type: 'email', placeholder: 'Enter email address' }
  ];

  const handleSignup = async (data) => {
    console.log('Signing up with:', data);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    navigate('/verify-email', { state: { email: data.email } });
  };

  return (
    <AuthForm
      title="Sign up to continue"
      subtitle={true}
      fields={fields}
      submitText="Sign up"
      onSubmit={handleSignup}
      footerText="Already have a CollabSpace account?"
      footerLink="/login"
      footerLinkText="Log in"
      showSocialAuth={true}
    />
  );
};

export default Signup;
