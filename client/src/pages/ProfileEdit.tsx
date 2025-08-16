import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectItem,
  SelectValue,
} from '../components/ui/select';
import { Calendar } from '../components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../components/ui/popover';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import api from '../lib/api';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

const schema = yup.object({
  id: yup.number().required(),
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  role: yup.string().required('Role is required'),
  dob: yup.date().nullable().required('Date of birth is required'),
});

type ProfileForm = yup.InferType<typeof schema>;

const ProfileEdit = () => {
  const [date, setDate] = useState<Date | null>(null);
  const {user} = useAuth();
  const navigate = useNavigate();

  useEffect(()=>{

    if(!user) navigate("/");


  }, [user]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProfileForm>({
    resolver: yupResolver(schema),
    defaultValues: {
      id: user?.id || '',
      name: user?.name || "",
      email: user?.email || "",
      role: user?.role || "",
      dob: user?.dob || null ,
    }
  });

  const role = watch('role');
  const dob = watch('dob');

  const onSubmit = async (data: ProfileForm) => {
    try{
        const res = await api.put('profile' , data);
        console.log("Update Result: ", res.data);

        if(res.data.success){
          alert("Profile updated successfully!");
        }else{
          alert("Update failed");
        }


    }catch(err){
      console.log(err);
      alert("Error updating profile");
    }
  };

  return (
    <div className='mx-auto p-6 max-w-lg'>
      <h1 className='text-2xl font-bold mb-4'>Edit Profile</h1>
      <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
        {/* Name */}
        <div>
          <Label htmlFor='name'>Name</Label>
          <Input id='name' {...register('name')} />
          {errors.name && (
            <p className='text-red-500 text-sm'>{errors.name.message}</p>
          )}
        </div>
        {/* Email */}
        <div>
          <Label htmlFor='email'>Email</Label>
          <Input type='email' id='email' {...register('email')} />
          {errors.email && (
            <p className='text-red-500 text-sm'>{errors.email.message}</p>
          )}
        </div>
        {/** Role */}
        <div>
          <Label>Role</Label>
          <Select value={role} onValueChange={(value) => setValue('role', value)}>
            <SelectTrigger>
              <SelectValue placeholder='Select a role' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='admin'>Admin</SelectItem>
              <SelectItem value='editor'>Editor</SelectItem>
              <SelectItem value='viewer'>Viewer</SelectItem>
            </SelectContent>
          </Select>
          {errors.role && (
            <p className='text-red-500 text-sm'>{errors.role.message}</p>
          )}
        </div>
        {/** Date Picker */}
        <div>
          <Label>Date of Birth</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant='outline' className="w-full justify-start text-left font-normal">
                {dob ? format(dob, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
              mode="single"
              className="text-sm p-2"
              selected={date ?? undefined}
              onSelect={(d) =>{
                setDate(d || null);
                setValue("dob", d || null);
              }}
              />
            </PopoverContent>
          </Popover>
          {errors.dob && <p className="text-red-500 text-sm">{errors.dob.message}</p>}
        </div>
        {/* Submit */}
        <Button type='submit' className='w-full'>
          Save
        </Button>
      </form>
    </div>
  );
};

export default ProfileEdit;
