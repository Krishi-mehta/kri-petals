"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPassword, resetPassword, reset } from '@/store/slices/authSlice';

export default function ForgotResetPassword() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [step, setStep] = useState(1); // 1: Forgot password, 2: Reset password
  const router = useRouter();
  const dispatch = useDispatch();

  const { 
    isLoading, 
    isSuccess, 
    isError, 
    message, 
    resetPasswordSuccess,
    forgotPasswordEmail 
  } = useSelector((state) => state.auth);

  useEffect(() => {
    // Reset state when component mounts
    dispatch(reset());
  }, [dispatch]);

  useEffect(() => {
    if (isSuccess && step === 1) {
      // OTP sent successfully, move to step 2
      setStep(2);
      alert(message || 'OTP sent to your email');
    }
    
    if (isSuccess && step === 2 && resetPasswordSuccess) {
      // Password reset successful
      alert(message || 'Password reset successful!');
      router.push('/login');
    }
    
    if (isError) {
      alert(message || 'An error occurred');
    }
  }, [isSuccess, isError, message, resetPasswordSuccess, step, router]);

  // Auto-fill email if coming back or refreshing
  useEffect(() => {
    if (forgotPasswordEmail) {
      setEmail(forgotPasswordEmail);
      setStep(2);
    }
  }, [forgotPasswordEmail]);

  const handleForgotPasswordSubmit = (e) => {
    e.preventDefault();
    
    if (!email) {
      alert('Please enter your email');
      return;
    }

    if (!email.includes('@')) {
      alert('Please enter a valid email address');
      return;
    }

    dispatch(forgotPassword(email));
  };

  const handleResetPasswordSubmit = (e) => {
    e.preventDefault();
    
    if (!otp) {
      alert('Please enter the OTP');
      return;
    }
    
    if (!newPassword) {
      alert('Please enter new password');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    if (newPassword.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }

    dispatch(resetPassword({ email, otp, newPassword }));
  };

  const handleBackToLogin = () => {
    router.push('/login');
  };

  const handleResendOTP = () => {
    if (!email) {
      alert('Email is required to resend OTP');
      return;
    }
    dispatch(forgotPassword(email));
  };

  const handleBackToEmailStep = () => {
    setStep(1);
    setOtp('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div style={{ 
      padding: '40px 20px', 
      maxWidth: '400px', 
      margin: '0 auto',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
        {step === 1 ? 'Forgot Password' : 'Reset Password'}
      </h1>

      {step === 1 ? (
        // Step 1: Forgot Password - Enter Email
        <form onSubmit={handleForgotPasswordSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <p style={{ marginBottom: '10px', color: '#666' }}>
              Enter your email address and we'll send you an OTP to reset your password.
            </p>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '16px',
                border: '1px solid #ccc',
                borderRadius: '8px',
                boxSizing: 'border-box'
              }}
              disabled={isLoading}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !email}
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '16px',
              backgroundColor: isLoading ? '#ccc' : '#0070f3',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              marginBottom: '15px'
            }}
          >
            {isLoading ? 'Sending OTP...' : 'Send OTP'}
          </button>

          <button
            type="button"
            onClick={handleBackToLogin}
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '16px',
              backgroundColor: 'transparent',
              color: '#0070f3',
              border: '1px solid #0070f3',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Back to Login
          </button>
        </form>
      ) : (
        // Step 2: Reset Password - Enter OTP and New Password
        <form onSubmit={handleResetPasswordSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <p style={{ marginBottom: '10px', color: '#666' }}>
              Enter the OTP sent to <strong>{email}</strong> and your new password.
            </p>
            
            <div style={{ marginBottom: '15px' }}>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  fontSize: '16px',
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                  boxSizing: 'border-box'
                }}
                disabled={isLoading}
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  fontSize: '16px',
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                  boxSizing: 'border-box'
                }}
                disabled={isLoading}
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  fontSize: '16px',
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                  boxSizing: 'border-box'
                }}
                disabled={isLoading}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <button
              type="submit"
              disabled={isLoading || !otp || !newPassword || !confirmPassword}
              style={{
                flex: 2,
                padding: '12px',
                fontSize: '16px',
                backgroundColor: isLoading ? '#ccc' : '#0070f3',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: isLoading ? 'not-allowed' : 'pointer'
              }}
            >
              {isLoading ? 'Resetting...' : 'Reset Password'}
            </button>

            <button
              type="button"
              onClick={handleResendOTP}
              disabled={isLoading}
              style={{
                flex: 1,
                padding: '12px',
                fontSize: '16px',
                backgroundColor: '#f0f0f0',
                color: '#333',
                border: '1px solid #ddd',
                borderRadius: '8px',
                cursor: isLoading ? 'not-allowed' : 'pointer'
              }}
            >
              Resend OTP
            </button>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={handleBackToEmailStep}
              style={{
                flex: 1,
                padding: '12px',
                fontSize: '16px',
                backgroundColor: 'transparent',
                color: '#0070f3',
                border: '1px solid #0070f3',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Change Email
            </button>

            <button
              type="button"
              onClick={handleBackToLogin}
              style={{
                flex: 1,
                padding: '12px',
                fontSize: '16px',
                backgroundColor: 'transparent',
                color: '#666',
                border: '1px solid #ddd',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {isLoading && (
        <div style={{ 
          textAlign: 'center', 
          marginTop: '20px', 
          color: '#0070f3' 
        }}>
          Please wait...
        </div>
      )}
    </div>
  );
}