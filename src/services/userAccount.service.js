import userRepository from '../repositories/userAccount.repositories.js';

class UserAccountService {

    async register (user){
            const users = await userRepository.register(user);
            if (!user) {
                throw new Error(`Failed to register user ${user.login}`);
            }
            return user;

    }
    // async login (user){}

    async getUser(user) {
        const users = await userRepository.getUser(user);
        if (!user) {
            throw new Error(`User with login ${user} not found`);
        }
        return user;
    }
    async updateUser(login, user) {
        const users = await userRepository.updateUser(login, user);
        if (!users) {
            throw new Error(`User with login ${login} not found`);
        }
        return users;
    }

    async removeUser(login){
        const deletedUser = await userRepository.removeUser(login);
        if (!deletedUser) {
            throw new Error(`User with login ${login} not found`);
        }
        return deletedUser;
    }


    async changeRole(login, role, isAddRole){
        const updatedUser = await userRepository.changeRole(login, role, isAddRole);
        if (!updatedUser) {
            throw new Error(`User with login ${login} not found`);
        }
        return updatedUser;
    }


    // async changePassword(login, newPassword){}

}
export default new UserAccountService ();