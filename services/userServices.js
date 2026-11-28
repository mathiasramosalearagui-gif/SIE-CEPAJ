import User from "../models/User.js";
import bcrypt from "bcryptjs";

const updateUser = async (userId, data) => {
    // 1. Remove campos que não devem ser alterados diretamente pelo usuário
    delete data.role;
    delete data.password;
    delete data.status;

    // 2. Busca o usuário atual para checagens de regras e perfil
    const currentUser = await User.findById(userId);
    if (!currentUser) {
        throw new Error("User not found.");
    }

    // 3. Se o e-mail foi alterado, checa duplicidade com outros usuários
    if (data.email && data.email !== currentUser.email) {
        const emailExists = await User.findOne({
            email: data.email,
            _id: { $ne: userId }
        });

        if (emailExists) {
            throw new Error("Already exists a user with this email.");
        }
    }

    // 4. Validações opcionais específicas por papel
    if (currentUser.role === "professor" && data.subject !== undefined && !data.subject) {
        throw new Error("The subject is required for teachers.");
    }

    if (currentUser.role === "monitor" && data.days !== undefined && (!Array.isArray(data.days) || data.days.length === 0)) {
        throw new Error("Days are required for monitors.");
    }

    // 5. Atualiza uma única vez no banco com os campos enviados e devolve o usuário atualizado
    const userUpdated = await User.findByIdAndUpdate(
        userId,
        { $set: data },
        { new: true, runValidators: true }
    );

    return userUpdated;
};

const getMe = async (userId) => {
    const user = await User.findById(userId);
    if (!user) {
        throw new Error("User not found.");
    }

    return user;
};

const updatePassword = async (userId, data) => {
    const user = await User.findById(userId);
    if (!user) {
        throw new Error("User not found.");
    }

    const { password, currentPassword } = data;
    if (!password) {
        throw new Error("Password is required.");
    }

    // Se você quiser conferir a senha atual antes de salvar a nova:
    if (currentPassword) {
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            throw new Error("Current password is incorrect.");
        }
    }

    const newPassword = await bcrypt.hash(password, 10);
    const updatedUser = await User.findByIdAndUpdate(
        userId,
        { password: newPassword },
        { new: true }
    );

    return updatedUser;
};

export default {
    updateUser,
    getMe,
    updatePassword
};
