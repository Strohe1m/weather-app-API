import getController from "./getController/controller.js";

class Controller {
    GET ({ req, res }) {
        getController.control(req, res)
    }
}

export default new Controller()
