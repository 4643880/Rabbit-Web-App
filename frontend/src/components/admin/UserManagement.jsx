import Input from '../common/Input';
import MyButton from '../common/Button';
import useUserManagement from '../../hooks/use-user-management';
import { TEXTS } from '../../constants/texts';
import LoadingSpinner from '../common/LoadingSpinner';

const UserManagement = () => {
  const {
    register,
    handleSubmit,
    errors,
    createUserFunc,
    handleDeleteUser,
    handleRoleChange,
    loading,
    adminUsersList
  } = useUserManagement();
  return (
    <div className='max-w-7xl mx-auto p-6'>
      <h2 className='text-2xl font-bold mb-6'>{TEXTS.PAGES.USER_MANAGEMENT}</h2>
      {/* Add New User Form */}
      <div className='p-6 rounded-lg mb-6'>
        <h3 className='text-lg font-bold mb-4'>{TEXTS.FORMS.ADD_NEW_USER}</h3>
        {loading ? (
          <LoadingSpinner color='black' />
        ) : (
          <form className='' onSubmit={handleSubmit(createUserFunc)}>
            <div className='mb-4'>
              <Input
                label={TEXTS.FORMS.LABELS.NAME}
                labelClassName={`block text-sm font-semibold mb-2`}
                labelColor={'text-black'}
                placeholder={TEXTS.FORMS.PLACEHOLDERS.NAME}
                borderColor='text-black'
                className='w-full p-2 bg-white border rounded'
                error={errors.name?.message}
                {...register('name', {
                  required: TEXTS.FORMS.VALIDATIONS.NAME_REQUIRED,
                  validate: {
                    matchPattern: value =>
                      /^[A-Za-z\s]{2,}$/.test(value) ||
                      TEXTS.FORMS.VALIDATIONS.NAME_PATTERN
                  }
                })}
              />
            </div>
            <div className='mb-4'>
              <Input
                label={TEXTS.FORMS.LABELS.EMAIL}
                labelClassName={`block text-sm font-semibold mb-2`}
                labelColor={'text-black'}
                type='email'
                placeholder={TEXTS.FORMS.PLACEHOLDERS.EMAIL}
                borderColor='text-black'
                className={`w-full p-2 border bg-white rounded`}
                error={errors.email?.message}
                {...register('email', {
                  required: TEXTS.FORMS.VALIDATIONS.EMAIL_REQUIRED,
                  validate: {
                    matchPattern: value =>
                      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(
                        value
                      ) || TEXTS.FORMS.VALIDATIONS.EMAIL_PATTERN
                  }
                })}
              />
            </div>
            <div className='mb-4'>
              <Input
                label={TEXTS.FORMS.LABELS.PASSWORD}
                labelColor={'text-black'}
                labelClassName={`block text-sm font-semibold mb-2`}
                type='password'
                placeholder={TEXTS.FORMS.PLACEHOLDERS.PASSWORD}
                borderColor='text-black'
                className={`w-full p-2 border bg-white rounded`}
                error={errors.password?.message}
                {...register('password', {
                  required: TEXTS.FORMS.VALIDATIONS.PASSWORD_REQUIRED,
                  minLength: {
                    value: 8,
                    message: TEXTS.FORMS.VALIDATIONS.PASSWORD_MIN_LENGTH
                  },
                  validate: {
                    hasUpperCase: value =>
                      /[A-Z]/.test(value) ||
                      TEXTS.FORMS.VALIDATIONS.PASSWORD_UPPERCASE,
                    hasLowerCase: value =>
                      /[a-z]/.test(value) ||
                      TEXTS.FORMS.VALIDATIONS.PASSWORD_LOWERCASE,
                    hasNumber: value =>
                      /[0-9]/.test(value) ||
                      TEXTS.FORMS.VALIDATIONS.PASSWORD_NUMBER,
                    hasSpecialChar: value =>
                      /[^A-Za-z0-9]/.test(value) ||
                      TEXTS.FORMS.VALIDATIONS.PASSWORD_SPECIAL
                  }
                })}
              />
            </div>
            <div className='mb-4'>
              <label className='block text-sm font-semibold mb-2'>
                {TEXTS.FORMS.LABELS.ROLE}
              </label>
              <select
                name='role'
                id='role'
                defaultValue={''}
                className='w-full p-2 border rounded-md focus:outline-none'
                {...register('role', {
                  required: TEXTS.FORMS.VALIDATIONS.ROLE_REQUIRED
                })}
              >
                <option value='' disabled>
                  {TEXTS.FORMS.PLACEHOLDERS.ROLE_SELECT}
                </option>
                <option value={'customer'} className=''>
                  {TEXTS.FORMS.ROLES.CUSTOMER}
                </option>
                <option value={'admin'} className=''>
                  {TEXTS.FORMS.ROLES.ADMIN}
                </option>
              </select>
              {errors.role && (
                <p className='text-red-500 text-sm mt-1'>
                  {errors.role.message}
                </p>
              )}
            </div>
            <MyButton
              type='submit'
              className='bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600'
              textColor='white'
              children={TEXTS.FORMS.BUTTONS.ADD_USER}
            />
          </form>
        )}
      </div>

      {/* User List Management */}
      <div className='overflow-x-auto shadow-md sm:rounded-lg'>
        <table className='min-w-full text-left text-gray-500 whitespace-nowrap'>
          <thead className='bg-gray-100 text-xs uppercase text-gray-700'>
            <tr>
              <th className='py-3 px-4'>{TEXTS.TABLE.NAME}</th>
              <th className='py-3 px-4'>{TEXTS.TABLE.EMAIL}</th>
              <th className='py-3 px-4'>{TEXTS.TABLE.ROLE}</th>
              <th className='py-3 px-4'>{TEXTS.TABLE.ACTIONS}</th>
            </tr>
          </thead>
          <tbody>
            {adminUsersList &&
              adminUsersList?.map((eachUser, idx) => (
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
                        {TEXTS.FORMS.ROLES.CUSTOMER}
                      </option>
                      <option value='admin' className=''>
                        {TEXTS.FORMS.ROLES.ADMIN}
                      </option>
                    </select>
                  </td>
                  <td className='p-4 whitespace-nowrap'>
                    <button
                      onClick={() => handleDeleteUser(eachUser._id)}
                      className='bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600'
                    >
                      {TEXTS.TABLE.DELETE}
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
