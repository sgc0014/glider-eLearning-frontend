import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box, IconButton } from '@mui/material';
import { UserRole } from 'constant';
import { useMutation } from '@tanstack/react-query';
import { deleteUsers } from 'api/api';

export default function CustomTable({
  users,
  setActiveId,
  setOpenEditModal,
  isStudent,
  setOpenDeleteModal,
  setIsOnlyView,
  isOnlyView
}: any) {
  const handleEdit = (id: any) => {
    setActiveId(id);
    setOpenEditModal(true);
    setIsOnlyView(false);
  };
  const handleView = (id: any) => {
    setActiveId(id);
    setOpenEditModal(true);
    setIsOnlyView(true);
  };
  const handleDelete = (id: any) => {
    setActiveId(id);
    setIsOnlyView(false);
    setOpenDeleteModal(id);
  };
  {
    console.log('users', users);
  }
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>S.N</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Phone Number</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Password</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users &&
            users
              .filter((item: any) =>
                isStudent
                  ? item?.role === UserRole.MEMBER
                  : item?.role === UserRole.INSTRUCTOR
              )
              .map((user: any, index: number) => (
                <TableRow
                  key={user?.id}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {index + 1}
                  </TableCell>
                  <TableCell component="th" scope="row">
                    {user?.name}
                  </TableCell>
                  <TableCell>{user?.phonenumber ?? ''}</TableCell>
                  <TableCell>{user?.email ?? ''}</TableCell>
                  <TableCell>{user?.displayPassword ?? ''}</TableCell>

                  <TableCell>
                    <Box display={'flex'}>
                      <IconButton onClick={() => handleEdit(user)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton onClick={() => handleView(user)}>
                        <VisibilityIcon />
                      </IconButton>
                      <IconButton onClick={() => handleDelete(user)}>
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
