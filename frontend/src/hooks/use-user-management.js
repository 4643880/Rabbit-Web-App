import React from 'react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import { selectUser } from '../features/auth/auth-selectors';
import {
  selectAdminUsersError,
  selectAdminUsersList,
  selectAdminUsersLoading
} from '../features/adminUsers/admin-users-selectors';
import { ROUTES } from '../routes/routes';
import {
  createUser,
  deleteUser,
  fetchUsers,
  updateUser
} from '../features/adminUsers/admin-users-thunk';
import { toast } from 'sonner';

const useUserManagement = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const adminUsersList = useSelector(selectAdminUsersList);
  const loading = useSelector(selectAdminUsersLoading);
  const error = useSelector(selectAdminUsersError);

  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate(ROUTES.HOME);
    }
  }, [user, navigate]);

  useEffect(() => {
    if (user && user.role === 'admin') {
      dispatch(fetchUsers());
    }
  }, [user, navigate, dispatch]);

  // const [formData, setFormData] = useState({
  //   name: '',
  //   email: '',
  //   passowrd: '',
  //   role: 'customer' // default
  // });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();
  // { defaultValues: config.defaultValuesForUserCreationFromAdmin }

  const createUserFunc = async getData => {
    try {
      console.log(getData);

      const response = await dispatch(createUser(getData)).unwrap();

      toast.success(response.message || 'User created successfully');

      if (response) {
        dispatch(fetchUsers());
      }

      reset();
    } catch (err) {
      console.log(err);
      toast.error(err || err?.message || 'Failed to create user');
    }
  };

  const handleDeleteUser = async getUserId => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        console.log('User Id: ', getUserId);

        const response = await dispatch(deleteUser({ id: getUserId })).unwrap();

        toast.success(response.message || 'User deleted successfully');
        dispatch(fetchUsers());
      } catch (err) {
        toast.error(err || err?.message || 'Failed to delete user');
      }
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      console.log({ userId: userId, newRole: newRole });

      const response = await dispatch(
        updateUser({
          id: userId,
          role: newRole
        })
      ).unwrap();

      toast.success(response.message || 'User role updated successfully');
    } catch (err) {
      console.log(err);
      toast.error(err?.message || 'Failed to update user role');
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    createUserFunc,
    handleDeleteUser,
    handleRoleChange,
    loading,
    adminUsersList,
    error
  };
};

export default useUserManagement;
