import users from '../../userData.js'

class GetController {

    control ( req, res ) {
        this.getWeather( req, res )
    }

    getWeather ( req, res ) {
        // API request ...
    }

}

export default new GetController()
