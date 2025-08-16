import { useState } from 'react';
import { useUsers } from '../hooks/useUsers';
import { Button } from '../components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Input } from '../components/ui/input';
import Loader from '../components/Loader';
import { ChevronRightIcon, ChevronLeftIcon } from 'lucide-react';

const Users = () => {
  const [page, setPage] = useState(1);
  const limit = 5;
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');

  const { users, total, loading } = useUsers(page, limit, search, role);
  const totalPages = Math.ceil(total / limit);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleRole = (val: string) => {
    setRole(val);
  };

  return (
    <div className='p-6'>
      <h1 className='text-2xl font-bold mb-4'>Users</h1>
      {/* Search and Filter */}
      <div className='flex gap-4 mb-4'>
        <Input
          placeholder='Search by name...'
          value={search}
          onChange={handleSearch}
        />
        <Select onValueChange={handleRole} defaultValue={role}>
          <SelectTrigger className='w-64'>
            <SelectValue placeholder='All Roles' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='admin'>Admin</SelectItem>
            <SelectItem value='editor'>Editor</SelectItem>
            <SelectItem value='viewer'>Viewer</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {/* Table */}
      {loading ? (
        <Loader />
      ) : (
        <table className='w-full border'>
          <thead>
            <tr className='bg-gray-100'>
              <th className='border p-2'>ID</th>
              <th className='border p-2'>Name</th>
              <th className='border p-2'>Role</th>
              <th className='border p-2'>Email</th>
              <th className='border p-2'>Date of birth</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((u) => (
                <tr key={u.id}>
                  <td className='border p-2 text-center'>{u.id}</td>
                  <td className='border p-2 text-center'>{u.name}</td>
                  <td className='border p-2 text-center'>{u.role}</td>
                   <td className='border p-2 text-center'>{u.email}</td>
                    <td className='border p-2 text-center'>{u.dob && new Date(u.dob).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className='text-center p-4'>
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
      {/* Pagination */}
      <div className='flex mt-4 gap-2 items-center'>
        <Button
          variant='secondary'
          size='icon'
          className='size-8'
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
        >
          {' '}
          <ChevronLeftIcon />
        </Button>
        <span>Page {page} of { totalPages}</span>
        <Button
          variant='secondary'
          size='icon'
          className='size-8'
          disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(p+1, totalPages))}
        >
          <ChevronRightIcon />
        </Button>
      </div>
    </div>
  );
};

export default Users;
