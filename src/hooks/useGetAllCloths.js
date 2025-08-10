import { setAllCloths } from '@/redux/clothSlice';
import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';

const useGetAllCloths = () => {
  const dispatch = useDispatch();
  const { allCloths } = useSelector((store) => store.cloth);

  useEffect(() => {
    const fetchAllCloths = async () => {
      try {
        const res = await axios.get('/api/cloth/getAllCloths');
        if (res.data.success) {
          dispatch(setAllCloths(res.data.allCloths));
        } else {
          toast.error(res.data.message || 'Failed to fetch cloths');
        }
      } catch (error) {
        toast.error(error?.response?.data?.message || 'Something went wrong');
      }
    };

    fetchAllCloths();
  }, [dispatch]);

  return allCloths; // ✅ So components using this hook can access the data
};

export default useGetAllCloths;
