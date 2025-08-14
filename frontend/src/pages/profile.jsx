import { TEXTS } from '../constants/texts';
import MyOrders from './my-orders';

const Profile = () => {
  return (
    <div className='min-h-screen flex flex-col'>
      <div className='flex-grow container mx-auto p-4 md:p-'>
        <div className=' flex flex-col md:flex-row  md:items-start md:space-x-6 space-y-6 md:space-y-0'>
          {/* Left Part */}
          <div className=' w-full md:w-1/3 lg:w-1/4 shadow-md rounded-lg p-6'>
            <h1 className='text-2xl md:text-3xl font-bold mb-4'>
              {TEXTS.PROFILE.NAME_PLACEHOLDER}
            </h1>
            <p className='text-lg text-gray-600 mb-4'>
              {TEXTS.PROFILE.EMAIL_PLACEHOLDER}
            </p>
            <button className='w-full bg-red-500 text-white py-2 px-4  rounded hover:bg-red-600'>
              {TEXTS.PROFILE.LOGOUT_BUTTON}
            </button>
          </div>
          {/* Right Part Orders Table*/}
          <div className='w-full md:w-2/3 flex-grow'>
            <MyOrders />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
