import { User } from "../model/userModel.js";

export async function getAllUsers(req, res) {
  try {
    const users = await User.getAll(req.pagination);

    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get users",
    });
  }
}
export async function createUser(req, res) {
  const { firstName, lastName, email, tel } = req.body;
  try {
    if (Object.keys(req.body).length === 0) {
      res.status(400).json({
        message: "Please enter a valid data",
      });
    }
    const user = await User.create({ firstName, lastName, email, tel });
    res.status(200).json({
      user,
      message: "User created successfully",
    });
  } catch (e) {
    res.status(500).json({
      message: "Failed to create user",
    });
  }
}
export async function getUserById(req, res) {
  const { id } = req.params;
  try {
    const user = await User.getById(id);
    if (!user) {
      res.status(404).json({
        message: "User not found",
      });
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({
      message: "Failed to get user",
    });
  }
}
export async function updateUserById(req, res) {
  const { id } = req.params;
  const { firstName, lastName, email, tel } = req.body;
  try {
    const user = await User.getById(id);
    if (!user) {
      res.status(404).json({
        message: "User not found",
      });
    }
    const updatedUser = await User.updateById(id, {
      firstName,
      lastName,
      email,
      tel,
    });
    res.status(200).json({
      user: updatedUser,
      message: "User successfully updated",
    });
  } catch (e) {
    res.status(500).json({
      message: "Failed to get user",
    });
  }
}
export async function deleteUserById(req, res) {
  const { id } = req.params;
  try {
    const deletedUser = await User.deleteById(id);

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User deleted successfully",
      user: deletedUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete user",
    });
  }
}
