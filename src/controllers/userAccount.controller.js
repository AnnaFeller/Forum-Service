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
        const userAccount = await userAccountService.getUser(req.principal.username);
        return res.json(userAccount);
    }

    async deleteUser(req, res, next) {
        try {
            const userAccount = req.principal
            if (!userAccount) {
                return res.status(401).json({message: "unauthorized"})
            }
            const users = req.params.user;
            const owner = userAccount.username === users;
            const admin = userAccount.roles.includes("ADMINISTRATOR");
            if (!admin && !owner) {
                return res.status(403).json({message: "you cant update user"})
            }
            const result = await userAccountService.removeUser(user)
            return res.json(result)
        } catch (err) {
            return next(err);
        }
    }

    async updateUser(req, res, next) {
        try {
           const userAccount = req.principal
            if (!userAccount) {
                return res.status(401).json({message: "unauthorized"})
            }
            const users = req.principal.login;
            const owner = userAccount.username === users;
if (!owner) {
    return res.status(403).json({message: "you cant update only owner can "})
}
const result = await userAccountService.updateUser(users, req.body)

        } catch (err) {
            return next(err);
        }
    }

    async addRole(req, res, next) {
        const {user, role} = req.params;
        try {
            const userAccount = req.principal
            if (!userAccount.roles.includes("ADMINISTRATOR")) {
                return res.status(403).json({message: "only admin"})
            }
            const userRoles = await userAccountService.changeRoles(user, role, true);
            return res.json(userRoles);
        } catch (err) {
            return next(err);
        }
    }

    async deleteRole(req, res, next) {
        const {user, role} = req.params;
        try {
            const userAccount = req.principal
            if (!userAccount.roles.includes("ADMINISTRATOR")) {
                return res.status(403).json({message: "only admin"})
            }
            const userRoles = await userAccountService.changeRoles(user, role, false);
            return res.json(userRoles);
        } catch (err) {
            return next(err);
        }
    }

    async changePassword(req, res, next) {
        try{
            const userAccount = req.principal
            if(!userAccount){
                return res.status(401).json({message: "unauthorized"})
            }
            const admin = userAccount.username;
            const change = await userAccountService.changePassword(admin, req.body.password);
            return res.json(change)
        }catch (err){
            return next(err);
        }
    }

    async getUser(req, res, next) {
        try {
            const  userAccount = req.principal
            if (! userAccount) {
                return res.status(401).json({message:'unauthorized'});
            }
            const user = await userAccountService.getUser(req.principal.login);
            if (!user) {
                return res.status(404).json({message:'not found'});
            }
            return res.json(user);
        } catch (err) {
            return next(err);
        }
    }
}

export default new UserAccountController();