import userAccountRepository from '../repositories/userAccount.repositories.js';
import bcrypt from "bcrypt";

const rolesValid = ["USER", "MODERATOR", "ADMIN"];

class UserAccountService {
    async register(user) {
        try {
            return await userAccountRepository.addUser(user);
        } catch (e) {
            console.log(e);
            throw new Error('User with this login already exists');
        }
    }

    async getUser(login) {
        const userAccount =
            await userAccountRepository.findUser(login);
        if (!userAccount) {
            throw new Error(`User with login ${login} not found`);
        }
        return userAccount;
    }

    async removeUser(login) {
        const userAccount =
            await userAccountRepository.removeUser(login);
        if (!userAccount) {
            throw new Error(`User with login ${login} not found`);
        }
        return userAccount;
    }

    async updateUser(login, user,newUser) {
      if(newUser._id !== login && !newUser.roles.includes('ADMIN')) {
          throw new Error('Can update only your profile ');
      }

        const userAccount = await userAccountRepository.updateUser(login, user);
        if (!userAccount) {
            throw new Error(`User with login ${login} not found`);
        }
        return userAccount;
    }


    async changeRoles(login, role, isAddRole) {
        role = role.toUpperCase();

        if (!rolesValid.includes(role)) {
            throw new Error(`Allowed to user , moderator and admin `);
        }

        let userAccount;
        if (isAddRole) {
            userAccount = await userAccountRepository.addRole(login, role);
        } else {
            userAccount = await userAccountRepository.removeRole(login, role);
        }
        if (!userAccount) {
            throw new Error(`User with login ${login} not found`);
        }
        const {roles, userName = login} = userAccount;
        return {roles, login: userName};
    }

    async changePassword(login, newPassword, oldPassword) {
        const userAccount = await userAccountRepository.findUser(login);
        if (!userAccount) {
            throw new Error(`User with login ${login} not found`);
        }
        const valid = await bcrypt.compare(oldPassword, userAccount.password);
        if (!valid) {
            throw new Error(`old`);
        }
    }
}

export default new UserAccountService();