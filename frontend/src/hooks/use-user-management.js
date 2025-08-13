import React from 'react';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import config from '../config/env.config';
import { allUsers as usersList } from '../data/all-users';

const useUserManagement = () => {
  const [allUsers, setAllUsers] = useState([]);
  useEffect(() => {
    setInterval(() => {
      setAllUsers(usersList);
    }, 1000);
  }, []);

  // const [formData, setFormData] = useState({
  //   name: '',
  //   email: '',
  //   passowrd: '',
  //   role: 'customer' // default
  // });

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues: config.defaultValuesForUserCreationFromAdmin });

  const createUserFunc = getData => {
    console.log(getData);
  };

  const handleDeleteUser = getUserId => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      console.log('User Id: ', getUserId);
    }
  };

  const handleRoleChange = (userId, newRole) => {
    console.log({ userId: userId, newRole: newRole });
  };

  return {
    allUsers,
    register,
    handleSubmit,
    errors,
    createUserFunc,
    handleDeleteUser,
    handleRoleChange
  };
};

export default useUserManagement;
