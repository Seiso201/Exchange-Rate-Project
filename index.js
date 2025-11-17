import express from "express"
import axios from "axios"
import bodyParser from "body-parser";

const app = express()
const port = 3000
const api_key = "ccd38c85eb8d8f8612c1e87f"
let base_currency = "USD"
let target_currency = "THB"
let base_amount = 1

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get('/', async (req, res) => {
    try {
        const response = await axios.get(`https://v6.exchangerate-api.com/v6/${api_key}/pair/${base_currency}/${target_currency}`);
        res.render("index.ejs", {
            conversion_rate: response.data.conversion_rate,
            base_currency: base_currency,
            target_currency: target_currency,
            conversion_result: response.data.conversion_rate,
            base_amount: base_amount
        })
    } catch (error) {
        console.error(error)
    }
})

app.post('/calculate', async (req, res) => {
    try {
        base_amount = req.body.baseAmount;
        base_currency = req.body.baseCurrency;
        target_currency = req.body.targetCurrency;
        console.log(base_amount, base_currency, target_currency)
        const response = await axios.get(`https://v6.exchangerate-api.com/v6/${api_key}/pair/${base_currency}/${target_currency}/${base_amount}`);
        res.render("index.ejs", {
            conversion_rate: response.data.conversion_rate,
            base_currency: base_currency,
            target_currency: target_currency,
            conversion_result: response.data.conversion_result,
            base_amount: base_amount
        })
    } catch (error) {
        console.error(error)
    }
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})