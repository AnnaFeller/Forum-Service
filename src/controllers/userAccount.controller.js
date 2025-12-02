import userAccountService from '../services/userAccount.service.js'


class UserAccountController {
    async register(req, res, next) {
        try {
            const account = await userAccountService.register( req.body);
            return res.status(200).json(account);
        } catch (error) {
            return next(error);
        }
    }

    async getUser(req, res, next) {
        try {
            const account = await userAccountService.getUser(req.params.user);
            return res.json(account);
        } catch (error) {
            return next(error);
        }
    }

    async updateUser(req, res, next) {
        try {
            const account = await userAccountService.updateUser(req.params.user, req.body);
            return res.json(account);
        } catch (error) {
            return next(error);
        }
    }

    async removeUser(req, res, next) {
        try {
const account = await userAccountService.removeUser(req.params.user);
return res.json(account);
        } catch (error) {
            return next(error);
        }
    }

    async changeRole(req, res, next) {
        try {
            const { login, role } = req.params;
            const { isAddRole } = req.body;
            const account = await userAccountService.changeRole(login, role, isAddRole);
            return res.status(200).json(account);
        } catch (error) {
            return next(error);
        }
    }

    async changePassword(req, res, next) {
        //todo
    }
    async login(req, res, next) {
        //todo
    }



}
export default new UserAccountController();