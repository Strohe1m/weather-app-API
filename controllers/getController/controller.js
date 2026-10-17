import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../../.env') })

class GetController {

    async control ( req, res ) {
        const parsedUrl = new URL(req.url, `http://${req.headers.host}`);

        const city = parsedUrl.searchParams.get('city');
        const units = parsedUrl.searchParams.get('units');

        if (parsedUrl.pathname === '/weather') {
            this.getWeather( res, city, units )
        }
    }

    async getWeather ( res, city, units ) {
        const APIKey = process.env.API_KEY;
        const baseUrl = process.env.API_URL;

        const _24HB = new Date() // 24 houres before current date
        _24HB.setHours(_24HB.getHours() - 24);

        const _24HA = new Date() // 24 hours after current date
        _24HA.setHours(_24HA.getHours() + 24);
        
        const url = `${baseUrl}/${city}/${_24HB.toISOString().split('T')[0]}/${_24HA.toISOString().split('T')[0]}?key=${APIKey}&unitGroup=${units}`

        try {
            const response = await fetch(url)

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`API ERROR : ${response.status} - ${errorText}`);
            }

            const data = await response.json()
            
            res.writeHead(200, {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
            }) 

            res.end(JSON.stringify(data))

        } catch ( e ) {
            console.error(e)

            res.writeHead(400, {
                'Content-Type': 'plain/text',
            }) 

            res.end(e.message)
        }
    }

}

export default new GetController()
