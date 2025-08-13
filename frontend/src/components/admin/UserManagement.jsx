import Input from '../common/Input';
import MyButton from '../common/Button';
import useUserManagement from '../../hooks/use-user-management';

const UserManagement = () => {
  const {
    allUsers,
    register,
    handleSubmit,
    errors,
    createUserFunc,
    handleDeleteUser,
    handleRoleChange
  } = useUserManagement();

  return (
    <div className='max-w-7xl mx-auto p-6'>
      <h2 className='text-2xl font-bold mb-6'>User Management</h2>
      {/* Add New User Form */}
      <div className='p-6 rounded-lg mb-6'>
        <h3 className='text-lg font-bold mb-4'>Add New User</h3>
        <form className='' onSubmit={handleSubmit(createUserFunc)}>
          <div className='mb-4'>
            <Input
              label={'Name'}
              labelClassName={`block text-sm font-semibold mb-2`}
              labelColor={'text-black'}
              placeholder="Enter user's name"
              borderColor='text-black'
              className='w-full p-2 bg-white border rounded'
              error={errors.name?.message}
              {...register('name', {
                required: 'Name is required',
                validate: {
                  matchPattern: value =>
                    /^[A-Za-z\s]{2,}$/.test(value) ||
                    'Name must contain only letters and be at least 2 characters'
                }
              })}
            />
          </div>
          <div className='mb-4'>
            <Input
              label={'Email'}
              labelClassName={`block text-sm font-semibold mb-2`}
              labelColor={'text-black'}
              type='email'
              placeholder='Enter your email address'
              borderColor='text-black'
              className={`w-full p-2 border bg-white rounded`}
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                validate: {
                  matchPattern: value =>
                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    'Email address must be a valid address'
                }
              })}
            />
          </div>
          <div className='mb-4'>
            <Input
              label={'Password'}
              labelColor={'text-black'}
              labelClassName={`block text-sm font-semibold mb-2`}
              type='password'
              placeholder='Enter your password'
              borderColor='text-black'
              className={`w-full p-2 border bg-white rounded`}
              error={errors.password?.message}
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 8,
                  message: 'Password must be at least 8 characters'
                },
                validate: {
                  hasUpperCase: value =>
                    /[A-Z]/.test(value) ||
                    'Must contain at least one uppercase letter',
                  hasLowerCase: value =>
                    /[a-z]/.test(value) ||
                    'Must contain at least one lowercase letter',
                  hasNumber: value =>
                    /[0-9]/.test(value) || 'Must contain at least one number',
                  hasSpecialChar: value =>
                    /[^A-Za-z0-9]/.test(value) ||
                    'Must contain at least one special character'
                }
              })}
            />
          </div>
          <div className='mb-4'>
            <label className='block text-sm font-semibold mb-2'>Role</label>
            <select
              name='role'
              id='role'
              defaultValue={''}
              className='w-full p-2 border rounded-md focus:outline-none'
              {...register('role', { required: 'Role is required' })}
            >
              <option value='' disabled>
                -- Select a role --
              </option>
              <option value={'customer'} className=''>
                Customer
              </option>
              <option value={'admin'} className=''>
                Admin
              </option>
            </select>
            {errors.role && (
              <p className='text-red-500 text-sm mt-1'>{errors.role.message}</p>
            )}
          </div>
          <MyButton
            type='submit'
            className='bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600'
            textColor='white'
            children='Add User'
          />
        </form>
      </div>

      {/* User List Management */}
      <div className='overflow-x-auto shadow-md sm:rounded-lg'>
        <table className='min-w-full text-left text-gray-500 whitespace-nowrap'>
          <thead className='bg-gray-100 text-xs uppercase text-gray-700'>
            <tr>
              <th className='py-3 px-4'>Name</th>
              <th className='py-3 px-4'>Email</th>
              <th className='py-3 px-4'>Role</th>
              <th className='py-3 px-4'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {allUsers.map((eachUser, idx) => (
              <tr key={idx} className='border-b hover:bg-gray-50'>
                <td className='p-4 font-md text-gray-900 whitespace-nowrap'>
                  {eachUser.name}
                </td>
                <td className='p-4 whitespace-nowrap'>{eachUser.email}</td>
                <td className='p-4 whitespace-nowrap'>
                  <select
                    name='role'
                    id='role'
                    defaultValue={eachUser.role}
                    onChange={e =>
                      handleRoleChange(eachUser._id, e.target.value)
                    }
                    className='p-2 border rounded focus:outline-none'
                  >
                    <option value='customer' className=''>
                      Customer
                    </option>
                    <option value='admin' className=''>
                      Admin
                    </option>
                  </select>
                </td>
                <td className='p-4 whitespace-nowrap'>
                  <button
                    onClick={() => handleDeleteUser(eachUser._id)}
                    className='bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600'
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;
