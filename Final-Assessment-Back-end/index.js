const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { userRoute } = require('./routes/user');
const { campaignRoute } = require('./routes/campaign');
const corsoptions = {
	origin: "http://localhost:5173"
};


dotenv.config();

const PORT = process.env.PORT || 4500;

const app = express();

app.use(cors(corsoptions));
app.use(express.urlencoded({ extended: true }));
app.use(express.json({ extended: true }));
app.use('/api/v1/users', userRoute);
app.use('/api/v1/campaigns', campaignRoute);




app.listen(PORT, () => console.log(`app is running on PORT ${PORT}`));