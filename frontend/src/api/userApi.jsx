import API from "./apiConfig";

export const getProfile = async () => {
  const response = await API.get('/users/profile');
  return response.data;
};

export const updateProfile = async (username, contactInfo, avatar) => {
  const response = await API.put('/users/profile', {
    username,
    contactInfo,
    avatar
  });
  return response.data;
};

export const updateAvatar = async (avatar) => {
  const response = await API.put('/users/profile/avatar', { avatar });
  return response.data;
};

export const changedPassword = async (oldPassword, newPassword) => {
  const response = await API.put('/users/profile/change-password', {
    oldPassword,
    newPassword
  });
  return response.data;
};

export const GetAllUser = async (role, accountStatus, isVerifiedSeller, search, sort) => {
  const response = await API.get('/users/', {
    params: { role, accountStatus, isVerifiedSeller, search, sort }
  });
  return response.data;
};

export const GetUserById = async (userId)=>{
  const response = await API.get(`/users/${userId}`);
  return response.data;
}

export const updateUserRole = async (userId, role) => {
  const response = await API.put(`/users/${userId}/role`, { role });
  return response.data;
};

export const updateAccountStatus = async (userId, accountStatus) => {
  const response = await API.put(`/users/${userId}/status`, { accountStatus });
  return response.data;
};

export const deleteUserAccount = async (userId) => {
  const response = await API.delete(`/users/${userId}`);
  return response.data;
};
