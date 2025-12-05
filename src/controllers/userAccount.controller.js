import userAccountService from "../services/userAccount.service.js";

class UserAccountController {
    async register(req, res, next) {
        try {
            const userAccount = await userAccountService.register(req.body);
            return res.status(201).json(userAccount);
        } catch (err) {
            return next(err);
        }
    }

    async login(req, res, next) {
        // TODO login in controller
    }

    async deleteUser(req, res, next) {
        try {
            const userAccount = await userAccountService.removeUser(req.params.user);
            return res.json(userAccount);
        } catch (err) {
            return next(err);
        }
    }

    async updateUser(req, res, next) {
        try {
            const userAccount = await userAccountService.updateUser(req.params.user, req.body);
            return res.json(userAccount);
        } catch (err) {
            return next(err);
        }
    }

    async addRole(req, res, next) {
        try {
            const newUser =req.user;
            if(!["ADMIN", "MODERATOR"].includes(newUser.roles[0])) {
                return res.status(403).json({message:'only admin or moderator'})
            }
        const {user, role} = req.params;
            const userRoles = await userAccountService.changeRoles(user, role, true);
            return res.json(userRoles);
        } catch (err) {
            return next(err);
        }
    }

    async deleteRole(req, res, next) {
        try {
            const newUser =req.user;
            if(!["ADMIN", "MODERATOR"].includes(newUser.roles[0])) {
                return res.status(403).json({message:'only admin or moderator'})
            }
        const {user, role} = req.params;
            const userRoles = await userAccountService.changeRoles(user, role, false);
            return res.json(userRoles);
        } catch (err) {
            return next(err);
        }
    }

    async changePassword(req, res, next) {
       try {
           const {login, oldPassword,newPassword} = req.body;
           const userAccount = await userAccountService.changePassword(login, oldPassword, newPassword);
     return res.json(userAccount);
       }catch (err){
           return next(err);
       }
    }

    async getUser(req, res, next) {
        try {
            const userAccount = await userAccountService.getUser(req.params.user);
            return res.json(userAccount);
        } catch (err) {
            return next(err);
        }
    }
}

export default new UserAccountController();