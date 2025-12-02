import User from '../models/userAccount.model.js'

class userRepository {
    async register(user) {
        const users = new User(user);
        return users.save();
    }

    async getUser(user) {
        return User.findOne({user})
    }

    async updateUser(user,login) {
return User.findOneAndUpdate({user},login,{new:true})
    }

    async removeUser(user) {
        return User.findOneAndDelete({ login });

    }

    async changeRole(login, role, isAddRole) {
        if (isAddRole) {
            return User.findOneAndUpdate(
                { login },
                { $addToSet: { roles: role } },
                { new: true }
            );
        } else {
            return User.findOneAndUpdate(
                { login },
                { $pull: { roles: role } },
                { new: true }
            );
        }
    }


    // async changePassword(login, newPassword){}
    // async login(login){}


}

export default userRepository();