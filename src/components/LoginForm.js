import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Input from './Input';
import Button from './Button';
import Card from './Card';

const LoginForm = ({ onLogin }) => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = e => {
    e.preventDefault();
    const { username, password } = form;

    // mock authentication logic
    if (username === 'admin' && password === 'password') {
      onLogin(username);
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <Card title="Project Gatekeeper">
      <form onSubmit={handleSubmit} className="login-form">
        <Input
          label="Username"
          name="username"
          value={form.username}
          onChange={handleChange}
          error={error && !form.username ? 'Required' : ''}
        />
        <Input
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          error={error && !form.password ? 'Required' : ''}
        />
        {error && <p className="error-message">{error}</p>}
        <Button type="submit" className="btn-primary">
          Log in
        </Button>
      </form>
    </Card>
  );
};


LoginForm.propTypes = {
  onLogin: PropTypes.func.isRequired,
};

export default LoginForm;
